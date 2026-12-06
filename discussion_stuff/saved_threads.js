(() => {
    'use strict';
    const key = 'kmhSavedThreads';
    const action = '[data-kmh-save-thread]';
    const types = new Set(['problem', 'suggestion', 'mapper_note', 'praise', 'hype', 'review']);
    let saved = {};
    let editor;
    let loaded = false;

    const make = (tag, text, className) => {
        const node = document.createElement(tag);
        if (text) node.textContent = text;
        if (className) node.className = className;
        return node;
    };
    function changed(value) {
        saved = value || {};
        loaded = true;
        window.dispatchEvent(new Event('kmh-saved-threads-changed'));
    }
    chrome.storage.local.get({ [key]: {} }, result => {
        if (!chrome.runtime.lastError && !loaded) changed(result?.[key]);
    });
    chrome.storage.onChanged.addListener((changes, area) => {
        if (area === 'local' && changes[key]) changed(changes[key].newValue);
    });

    function threadURL(raw, id, setId) {
        try {
            const url = new URL(raw, location.origin);
            if (url.origin === 'https://osu.ppy.sh' && !url.username && !url.password &&
                new RegExp('^/beatmapsets/' + setId + '/discussion(?:/|$)').test(url.pathname) &&
                url.hash === '#/' + id) return url.href;
        } catch { /* Native content may still be loading. */ }
        return '';
    }
    function fromDiscussion(discussion, rawURL, set = discussion.beatmapset || {}) {
        const id = Number(discussion.id);
        const setId = Number(discussion.beatmapset_id || set.id);
        if (!Number.isSafeInteger(id) || id < 1 || !Number.isSafeInteger(setId) || setId < 1) return null;
        const url = threadURL(rawURL, id, setId);
        if (!url) return null;
        const beatmap = discussion.beatmap || set.beatmaps?.find(map => Number(map.id) === Number(discussion.beatmap_id));
        const first = discussion.starting_post || discussion.posts?.[0];
        const type = types.has(discussion.message_type) ? discussion.message_type : '';
        return {
            id, setId, url, type,
            map: [set.artist, set.title].filter(Boolean).join(' – ').slice(0, 240) || 'Beatmapset #' + setId,
            difficulty: String(beatmap?.version || (discussion.beatmap_id ? 'Difficulty #' + discussion.beatmap_id : 'All difficulties')).slice(0, 140),
            timestamp: discussion.timestamp != null && Number.isSafeInteger(Number(discussion.timestamp)) ? Number(discussion.timestamp) : null,
            resolved: ['problem', 'suggestion'].includes(type) && typeof discussion.resolved === 'boolean' ? discussion.resolved : null,
            excerpt: typeof first?.message === 'string' ? first.message.slice(0, 1000) : '',
        };
    }
    function timestamp(value) {
        if (value == null || value < 0) return '';
        return [Math.floor(value / 60000), Math.floor(value / 1000) % 60, value % 1000]
            .map((part, index) => String(part).padStart(index === 2 ? 3 : 2, '0')).join(':');
    }
    function fromPost(button) {
        const card = button.closest('.beatmap-discussion__discussion');
        const id = Number(card?.dataset.id);
        const permalink = card?.querySelector(':scope > .beatmap-discussion__top .click-to-copy[href]');
        if (!id || !permalink) return null;
        let set;
        try { set = JSON.parse(document.getElementById('json-beatmapset')?.textContent || 'null'); } catch { /* Use the rendered post below. */ }
        const setId = Number(location.pathname.match(/^\/beatmapsets\/(\d+)\/discussion(?:\/|$)/)?.[1]);
        if (Number(set?.id) !== setId) set = { id: setId };
        const existing = Array.isArray(set.discussions) && set.discussions.find(item => Number(item.id) === id);
        const beatmapId = Number(permalink.pathname.match(/\/discussion\/(\d+)/)?.[1]) || null;
        const discussion = card.closest('.beatmap-discussion');
        const type = discussion?.style.getPropertyValue('--discussion-colour').match(/--beatmapset-discussion-colour--(\w+)/)?.[1];
        const resolved = Boolean(card.querySelector(':scope > .beatmap-discussion__line--resolved'));
        if (existing) return fromDiscussion({ ...existing, resolved }, permalink.href, set);
        const message = card.querySelector(':scope > .beatmap-discussion__top .beatmap-discussion-post__message')?.textContent.trim();
        return fromDiscussion({ id, beatmap_id: beatmapId, message_type: type, resolved, starting_post: { message } }, permalink.href, set);
    }
    function open(entry) {
        if (!loaded || !entry || !threadURL(entry.url, entry.id, entry.setId)) return;
        editor?.close();
        const previous = saved[entry.id];
        const dialog = make('dialog', '', 'kmh-bookmark-dialog');
        editor = dialog;
        dialog.setAttribute('aria-label', 'Save for recheck');
        const form = make('form');
        const heading = make('h2', previous ? 'Edit saved thread' : 'Save for recheck');
        const noteLabel = make('label', 'Private note');
        const note = make('textarea');
        note.rows = 3;
        note.maxLength = 500;
        note.value = previous?.note || '';
        noteLabel.append(note);
        const description = make('p', entry.map + ' · ' + entry.difficulty);
        const status = make('p');
        status.setAttribute('role', 'status');
        const controls = make('div', '', 'kmh-bookmark-actions');
        const save = make('button', 'Save');
        save.type = 'submit';
        const cancel = make('button', 'Cancel');
        cancel.type = 'button';
        cancel.onclick = () => dialog.close();
        if (previous) {
            const remove = make('button', 'Remove');
            remove.type = 'button';
            remove.onclick = () => update(true);
            controls.append(remove);
        }
        controls.append(cancel, save);
        function update(remove) {
            controls.querySelectorAll('button').forEach(button => { button.disabled = true; });
            const fail = () => {
                status.textContent = 'Couldn’t update saved threads. Try again.';
                controls.querySelectorAll('button').forEach(button => { button.disabled = false; });
            };
            try {
                chrome.runtime.sendMessage({ action: 'updateSavedThread', id: entry.id,
                    entry: remove ? null : { ...entry, note: note.value.trim(), savedAt: previous?.savedAt || Date.now() } }, response => {
                    if (chrome.runtime.lastError || !response?.success) { fail(); return; }
                    dialog.close();
                });
            } catch { fail(); }
        }
        form.onsubmit = event => { event.preventDefault(); update(false); };
        dialog.addEventListener('close', () => {
            if (editor === dialog) editor = null;
            dialog.remove();
        }, { once: true });
        form.append(heading, description, noteLabel, controls, status);
        dialog.append(form);
        document.body.append(dialog);
        dialog.showModal();
        note.focus();
    }
    function reconcile(active) {
        if (!active || !loaded || !isModHelperFeatureEnabled('modWorkspace')) {
            document.querySelectorAll(action).forEach(button => button.remove());
            editor?.close();
            return;
        }
        const setId = Number(location.pathname.match(/^\/beatmapsets\/(\d+)\/discussion(?:\/|$)/)?.[1]);
        for (const group of document.querySelectorAll('.beatmap-discussions .beatmap-discussion__top .beatmap-discussion-post__actions-group')) {
            const card = group.closest('.beatmap-discussion__discussion');
            let button = group.querySelector(action);
            const id = Number(card?.dataset.id);
            const link = group.querySelector('.click-to-copy[href]');
            if (!id || !link || !threadURL(link.href, id, setId)) {
                button?.remove();
                continue;
            }
            if (!button) {
                button = make('button', '', 'beatmap-discussion-post__action beatmap-discussion-post__action--button kmh-save-thread');
                button.type = 'button';
                button.dataset.kmhSaveThread = '';
                group.append(button);
            }
            const label = saved[card.dataset.id] ? 'Saved' : 'Save for recheck';
            if (button.textContent !== label) button.textContent = label;
        }
    }
    document.addEventListener('click', event => {
        const button = event.target.closest?.(action);
        if (!button) return;
        const entry = fromPost(button);
        if (entry) { event.stopPropagation(); open(entry); }
    }, true);
    window.KmhSavedThreads = {
        fromDiscussion, open, reconcile, timestamp,
        list: () => Object.values(saved).filter(item => item && threadURL(item.url, item.id, item.setId)),
        get: id => saved[id]
    };
})();
