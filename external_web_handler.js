// external_web_handler.js - The Background Service Worker

// Chromium runs this file as an MV3 service worker and needs importScripts().
// Firefox / Zen runs the manifest's background.scripts in order in a
// background event page, where importScripts() is not available.
if (typeof importScripts === 'function') {
    try {
        importScripts('osu_auth_manager.js', 'osu_api_client.js', 'upload_limits.js', 'upload_providers.js',
            'vendor/rosu-pp.js', 'beatmap_performance.js');
    } catch (e) {
        console.error('Modding Helper: Failed to import background scripts', e);
    }
} else if (!self.OsuAuthManager || !self.OsuApiClient) {
    console.error('Modding Helper: Firefox background dependencies were not loaded');
}

let discussionWrite = Promise.resolve();
function queueDiscussionWrite(update) {
    const write = discussionWrite.then(update);
    discussionWrite = write.catch(() => {});
    return write;
}

function updateSavedThread(id, entry) {
    if (!Number.isSafeInteger(id) || id < 1) throw Error('Invalid discussion ID');
    if (entry) {
        if (entry.id !== id || !Number.isSafeInteger(entry.setId) || entry.setId < 1) throw Error('Invalid saved discussion');
        const url = new URL(entry.url);
        if (url.origin !== 'https://osu.ppy.sh' || url.username || url.password ||
            !new RegExp('^/beatmapsets/' + entry.setId + '/discussion(?:/|$)').test(url.pathname) ||
            url.hash !== '#/' + id) throw Error('Invalid discussion link');
        for (const [field, limit] of Object.entries({ map: 240, difficulty: 140, type: 20, excerpt: 1000, note: 500 })) {
            if (typeof entry[field] !== 'string' || entry[field].length > limit) throw Error('Invalid saved discussion');
        }
        entry = {
            id, setId: entry.setId, url: url.href, map: entry.map, difficulty: entry.difficulty, type: entry.type,
            excerpt: entry.excerpt, note: entry.note,
            timestamp: Number.isSafeInteger(entry.timestamp) ? entry.timestamp : null,
            resolved: typeof entry.resolved === 'boolean' ? entry.resolved : null,
            savedAt: Number.isSafeInteger(entry.savedAt) ? entry.savedAt : Date.now()
        };
    }
    const key = 'kmhSavedThreads';
    return queueDiscussionWrite(async () => {
        const stored = await chrome.storage.local.get({ [key]: {} });
        const saved = { ...stored[key] };
        if (entry) saved[id] = entry;
        else delete saved[id];
        await chrome.storage.local.set({ [key]: saved });
    });
}

const modpostTextKey = 'kmhModSnippets';
async function readModpostText() {
    const { [modpostTextKey]: entries } = await chrome.storage.local.get({ [modpostTextKey]: [] });
    if (!Array.isArray(entries) || !entries.every(entry => entry && typeof entry.id === 'string' &&
        typeof entry.name === 'string' && typeof entry.text === 'string')) throw Error('Invalid saved text');
    return entries;
}

function updateModpostText(original, replacement) {
    if (replacement !== null && (!replacement || typeof replacement.name !== 'string' ||
        !replacement.name.trim() || replacement.name.length > 80 || typeof replacement.text !== 'string' ||
        !replacement.text.trim())) throw Error('Invalid saved text');
    if (!original && !replacement) throw Error('Missing saved text');
    return queueDiscussionWrite(async () => {
        const entries = await readModpostText();
        if (original) {
            const index = entries.findIndex(entry => entry.id === original.id);
            const current = entries[index];
            if (!current || current.name !== original.name || current.text !== original.text) {
                return { snippets: entries, conflict: true };
            }
            if (replacement) entries[index] = { id: current.id, name: replacement.name, text: replacement.text };
            else entries.splice(index, 1);
        } else {
            entries.push({ id: crypto.randomUUID(), name: replacement.name, text: replacement.text });
        }
        await chrome.storage.local.set({ [modpostTextKey]: entries });
        return { snippets: entries };
    });
}

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    // Only our own popup and content scripts should reach the token and upload handlers.
    if (sender.id !== chrome.runtime.id) return false;
    if (request.action === 'estimateBeatmapPerformance') {
        self.KmhBeatmapPerformance.estimate(request.text, request.mods)
            .then(data => sendResponse({ data }), error => sendResponse({ error: error.message }));
        return true;
    }
    if (request.action === 'readModpostText' || request.action === 'updateModpostText') {
        Promise.resolve().then(() => request.action === 'readModpostText'
            ? readModpostText() : updateModpostText(request.original, request.replacement))
            .then(data => sendResponse({ data }), error => sendResponse({ error: error.message }));
        return true;
    }
    if (request.action === 'updateSavedThread') {
        Promise.resolve().then(() => updateSavedThread(request.id, request.entry))
            .then(() => sendResponse({ success: true }), error => sendResponse({ error: error.message }));
        return true;
    }
    
    // 1. Auth Flow Actions
    if (request.action === 'startAuthFlow') {
        self.OsuAuthManager.startAuthFlow()
            .then(async () => { self.OsuApiClient.clearCache(); sendResponse({ data: await self.OsuAuthManager.getAuthStatus() }); })
            .catch(err => sendResponse({ error: err.message }));
        return true; 
    }

    if (request.action === 'disconnectAuth') {
        self.OsuAuthManager.disconnect()
            .then(() => { self.OsuApiClient.clearCache(); sendResponse({ data: { connected: false }, success: true }); })
            .catch(err => sendResponse({ error: err.message }));
        return true;
    }

    if (request.action === 'getAuthStatus') {
        self.OsuAuthManager.getAuthStatus()
            .then(data => sendResponse({ data }))
            .catch(err => sendResponse({ error: err.message }));
        return true;
    }

    // 2. osu! API Actions
    if (request.action === 'fetchProfile') {
        self.OsuApiClient.fetchCurrentProfile()
            .then(data => sendResponse({ data }))
            .catch(err => sendResponse({ error: err.message }));
        return true;
    }

    if (request.action === 'fetchBeatmap') {
        self.OsuApiClient.fetchBeatmapset(request.setId)
            .then(data => sendResponse({ data }))
            .catch(err => sendResponse({ error: err.message }));
        return true;
    }

    const readers = {
        fetchDiscussions: () => self.OsuApiClient.fetchDiscussions(request.filters),
        fetchDiscussionPosts: () => self.OsuApiClient.fetchDiscussionPosts(request.discussionId, request.cursor, request.limit, request.sort),
        fetchFavourites: () => self.OsuApiClient.fetchFavourites(request.page),
        fetchPublicUser: () => self.OsuApiClient.fetchPublicUser(request.userId),
        fetchKudosuHistory: () => self.OsuApiClient.fetchKudosuHistory(request.userId),
        fetchNominatedSets: () => self.OsuApiClient.fetchNominatedSets(request.userId),
        fetchBeatmapsetEvents: () => self.OsuApiClient.fetchBeatmapsetEvents(request.userId),
        fetchBeatmapsetEventsForSet: () => self.OsuApiClient.fetchBeatmapsetEventsForSet(request.setId)
    };
    if (Object.prototype.hasOwnProperty.call(readers, request.action)) {
        Promise.resolve().then(readers[request.action]).then(data => sendResponse({ data })).catch(err => sendResponse({ error: err.message, status: err.status, retryAfter: err.retryAfter }));
        return true;
    }

    // 3. s-ul Image Uploader
    if (request.action === 'uploadImage' || request.action === 'uploadFile') {
        handleImageUpload(request, sendResponse);
        return true; // Keep message channel open for async
    }
    sendResponse({ error: 'Unknown extension action. Reload the extension and this osu! tab.' });
});

async function handleImageUpload(request, sendResponse) {
    try {
        const result=await self.KmhUploadProviders.upload(request);
        sendResponse(result);
    } catch(error) {
        console.warn('Modding Helper: image/file hosting failed:', error.message);
        sendResponse({ error:error.message, code:error.code||null });
    }
}
