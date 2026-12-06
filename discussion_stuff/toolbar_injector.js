// The official osu! editor owns its formatting toolbar, heading/pin and posting controls.
// Place extension tools in a separate group INSIDE the native message toolbar.
// Always-on, independent entry: never rely on the site's editor hierarchy.
let kmhDockAuthLastChecked = 0;
let kmhDockAuthRequest = false;
let kmhDockAuthRetry = null;
let kmhDockAuthFailures = 0;
function ensureHelperEntry() {
    const isDiscussion = /^\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(location.pathname);
    const isReviewEditor = !!document.querySelector('.beatmap-discussion-editor:not([hidden])');
    let entry = document.getElementById('kmh-helper-entry');
    if (!isDiscussion || isReviewEditor) { if (entry) entry.hidden = true; return; }
    if (!entry) {
        entry = document.createElement('div');
        entry.id = 'kmh-helper-entry';
        entry.setAttribute('data-turbo-temporary', '');
        entry.innerHTML = '<button type="button" class="kmh-entry-main" aria-label="Open extension settings"><i class="fas fa-cog" aria-hidden="true"></i><span>Extension settings</span></button><button type="button" class="kmh-entry-connect" title="See your modposts and replies" hidden>Connect osu! <i class="fas fa-arrow-right" aria-hidden="true"></i></button>';
        const opener = entry.querySelector('.kmh-entry-main');
        opener.addEventListener('click', () => window.KmhOpenSettings(opener));
        entry.querySelector('.kmh-entry-connect').addEventListener('click', () => {
            window.KmhOpenSettings(opener);
            const target = document.querySelector('#mod-helper-settings-modal [data-settings-tab="integrations"]');
            target?.click();
            document.getElementById('mod-helper-osu-connect')?.focus();
        });
        document.body.append(entry);
    }
    // Do not display a disconnected CTA until the initial auth lookup finishes.
    entry.hidden = entry.classList.contains('is-connected') && !!document.querySelector('.beatmap-discussion-new .kmh-editor-actions');
    if (!kmhDockAuthLastChecked || Date.now() - kmhDockAuthLastChecked > 60000) refreshHelperEntryAuth();
}
function refreshHelperEntryAuth(force = false) {
    const entry = document.getElementById('kmh-helper-entry');
    if (!entry || !/^\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(location.pathname)) return;
    if (kmhDockAuthRequest) return;
    if (!force && kmhDockAuthLastChecked && Date.now() - kmhDockAuthLastChecked < 60000) return;
    kmhDockAuthRequest = true;
    try { chrome.runtime.sendMessage({ action: 'getAuthStatus' }, response => {
        kmhDockAuthRequest = false;
        if (!entry.isConnected) return;
        if(document.querySelector('.beatmap-discussion-editor:not([hidden])')){entry.hidden=true;return;}
        if (chrome.runtime.lastError || response?.error || !response?.data || typeof response.data.connected !== 'boolean') {
            // A service-worker startup interruption is unknown, not 'disconnected'.
            // Do not lock in a false negative by updating the successful-check clock.
            kmhDockAuthFailures++;
            entry.querySelector('.kmh-entry-connect').hidden = true;
            entry.querySelector('.kmh-entry-main').title = 'Extension settings · connection status unavailable';
            clearTimeout(kmhDockAuthRetry);
            kmhDockAuthRetry = setTimeout(() => refreshHelperEntryAuth(true), Math.min(12000, 800 * 2 ** Math.min(kmhDockAuthFailures, 4)));
            return;
        }
        clearTimeout(kmhDockAuthRetry);
        kmhDockAuthFailures = 0;
        kmhDockAuthLastChecked = Date.now();
        const connected = response.data.connected;
        entry.classList.toggle('is-connected', connected);
        entry.hidden = connected && !!document.querySelector('.beatmap-discussion-new .kmh-editor-actions');
        entry.querySelector('.kmh-entry-connect').hidden = connected;
        entry.querySelector('.kmh-entry-main').title = connected ? 'Extension settings · osu! connected' : 'Extension settings · osu! not connected';
    }); } catch {
        kmhDockAuthRequest = false;
        clearTimeout(kmhDockAuthRetry);
        kmhDockAuthRetry = setTimeout(() => refreshHelperEntryAuth(true), 2000);
    }
}
function invalidateHelperAuth() { kmhDockAuthLastChecked = 0; clearTimeout(kmhDockAuthRetry); refreshHelperEntryAuth(true); }
window.addEventListener('mod-helper-osu-auth-changed', invalidateHelperAuth);
window.addEventListener('focus', invalidateHelperAuth);
window.addEventListener('pageshow', invalidateHelperAuth);
document.addEventListener('visibilitychange', () => { if (!document.hidden) invalidateHelperAuth(); });
chrome.storage?.onChanged?.addListener?.((changes, area) => { if (area === 'local' && changes.osuAuthToken) invalidateHelperAuth(); });
// The toolbar represents actual open panels, not merely the last button clicked.
window.KmhSyncQuickToggles = function syncQuickToggles() {
    const rc = document.getElementById('custom-rc-panel');
    const rcOpen = !!rc && rc.isConnected && rc.style.display !== 'none' && !rc.hidden;
    const workspace = document.querySelector('.kmh-workspace-overlay');
    const mineOpen = !!workspace && !workspace.hidden && workspace.isConnected;
    document.querySelectorAll('.kmh-editor-actions').forEach(actions => {
        for (const [selector, active] of [
            ['[data-kmh-open-rc]', rcOpen],
            ['[data-kmh-open-finder]', mineOpen]
        ]) {
            const button = actions.querySelector(selector);
            if (!button) continue;
            button.classList.toggle('is-active', active);
            button.setAttribute('aria-pressed', String(active));
        }
    });
};
// Stable edit-area anchor. Does not change the native New Discussion heading,
// pin button, formatting icons, or submission buttons.
function injectToolbar() {
    document.querySelectorAll('.beatmap-discussion-new').forEach(box => {
        // Slate Review is not a native Markdown textarea. Never inject tools
        // into React-managed Review markup even if it gains a toolbar.
        if (/^\s*New Review\b/i.test(box.querySelector('.page-title')?.textContent||'') || box.querySelector('[data-slate-editor="true"]')) return;
        const nativeToolbar = box.querySelector('.beatmap-discussion-new__message .beatmap-discussion-new__toolbar');
        if (!nativeToolbar) return;
        // Remove earlier header controls if the extension is hot-reloaded.
        box.querySelectorAll('.page-title .kmh-discussion-shortcuts').forEach(node => node.remove());
        let actions = nativeToolbar.querySelector(':scope > .kmh-editor-actions');
        if (actions && actions.querySelector('[data-kmh-open-settings]') && actions.querySelector('[data-kmh-toggle-markdown]') && actions.querySelector('[data-kmh-open-snippets]')) {
            actions.querySelector('[data-kmh-open-finder]').hidden = !isModHelperFeatureEnabled('modWorkspace');
            actions.querySelector('[data-kmh-open-rc]').hidden = !isModHelperFeatureEnabled('rcBook');
            const browse = actions.querySelector('[data-kmh-browse-files]');if (browse) browse.hidden = !isModHelperFeatureEnabled('imageUploader');
            window.KmhMarkdownOverlay?.reconcile?.();
            // React may replace only the textarea; rebind the existing toolbar
            // toggle without moving any native editor DOM nodes.
            const activeHighlight = actions.querySelector('[data-kmh-toggle-markdown]');
            const activeField = box.querySelector('.beatmap-discussion-new__message textarea');
            if (activeHighlight && activeField) {
                activeHighlight._kmhField = activeField;
                const enabled = !!window.KmhMarkdownOverlay?.isEnabled?.(activeField);
                activeHighlight.setAttribute('aria-pressed', String(enabled));
                activeHighlight.classList.toggle('is-active', enabled);
            }
            window.KmhLinkPreview?.reconcile?.(box);
            actions.hidden = false;
            window.KmhSyncQuickToggles?.();
            return;
        }
        nativeToolbar.querySelectorAll(':scope > .kmh-editor-actions').forEach(node => node.remove());
        actions = document.createElement('div');
        actions.className = 'kmh-editor-actions';
        actions.setAttribute('data-turbo-temporary', '');
        actions.setAttribute('role','group');
        actions.setAttribute('aria-label','Modding and mapping tools');
        const makeButton = (name, icon, handler, marker, label) => {
            const b=document.createElement('button');
            b.type='button';b.className='kmh-editor-tool';
            b.setAttribute('aria-label',name);b.title=name;
            b.setAttribute('data-kmh-open-'+marker,'');
            b.innerHTML='<span class="kmh-tool-icon" aria-hidden="true"><i class="fas '+icon+'"></i></span>';
            if (label) {const l=document.createElement('span');l.textContent=label;l.className='kmh-tool-label';b.append(l);}
            b.addEventListener('click',e=>{e.preventDefault();e.stopPropagation();handler(b);});
            return b;
        };
        const finder = makeButton('Recent Activity','fa-comments',b=>window.KmhWorkspace?.open?.('mine',b),'finder');
        const book = makeButton('Ranking Criteria','fa-book',b=>{window.KmhOpenRC?.(b);window.KmhSyncQuickToggles?.();},'rc');
        const md = makeButton('Highlight Markdown in editor','fa-highlighter',b=>{const textarea=b.closest('.beatmap-discussion-new')?.querySelector('.beatmap-discussion-new__message textarea');if(textarea)window.KmhMarkdownOverlay?.toggle?.(textarea);},'markdown');
        md.setAttribute('data-kmh-toggle-markdown','');md._kmhField=box.querySelector('.beatmap-discussion-new__message textarea');
        const snippets = makeButton('Saved modpost text', 'fa-sticky-note', button => {
            window.KmhModSnippets?.open(button, box.querySelector('.beatmap-discussion-new__message textarea'));
        }, 'snippets', 'Saved text');
        snippets.setAttribute('aria-haspopup', 'dialog');
        const settings = makeButton('Extension settings','fa-cog',b=>window.KmhOpenSettings(b),'settings','Settings');
        settings.classList.add('btn-osu-big','kmh-editor-action-large');
        const browse = makeButton('Browse files to upload', 'fa-plus', () => {
            const field = box.querySelector('.beatmap-discussion-new__message textarea');
            if (!field || field.disabled || !window.KmhPasteUpload?.uploadFile) return;
            const picker = document.createElement('input');
            picker.type = 'file';picker.multiple = true;picker.tabIndex = -1;
            picker.style.display = 'none';
            // Leave file type selection open. The uploader validates supported files.
            picker.addEventListener('change', () => {
                [...picker.files].slice(0, 8).forEach(file => {const current=box.querySelector('.beatmap-discussion-new__message textarea');if(current&&!current.disabled)window.KmhPasteUpload.uploadFile(current,file);});
                picker.remove();
            }, { once: true });
            document.body.append(picker);
            picker.click();
            window.addEventListener('focus', () => setTimeout(() => picker.remove(), 5000), {once:true});
        }, 'browse', 'Browse files');
        browse.dataset.kmhBrowseFiles = '';
        browse.classList.add('kmh-editor-browse');
        finder.hidden = !isModHelperFeatureEnabled('modWorkspace');
        book.hidden = !isModHelperFeatureEnabled('rcBook');
        browse.hidden = !isModHelperFeatureEnabled('imageUploader');
        actions.append(finder,book,md,snippets,browse,settings);
        nativeToolbar.append(actions);
        window.KmhMarkdownOverlay?.reconcile?.();
        window.KmhLinkPreview?.reconcile?.(box);
        window.KmhSyncQuickToggles?.();
    });
}
