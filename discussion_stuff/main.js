// Reconcile after navigation/render changes, without rebuilding controls every 250 ms.
let kmhInjectionTimer;
let kmhCurrentSet;
let kmhLastPath = location.pathname;
let kmhCaching = false;
const kmhUISelector = '.kmh-editor-actions, .kmh-linked-preview, .kmh-attachments-inline, .kmh-review-workspace, .custom-metadata-block, #custom-beatmap-advanced-stats, #custom-rc-panel, .kmh-markdown-preview, .kmh-mod-workspace, .kmh-workspace-launcher, .kmh-related, .kmh-draft-bar';
let kmhOutsideDiscussion = false;
function runInjections() {
    if (document.hidden || kmhCaching) return;
    const discussion = /^\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(location.pathname);
    const beatmapPage = /^\/beatmapsets\/\d+(?:\/discussion(?:\/|$)|\/?$)/.test(location.pathname);
    document.documentElement.toggleAttribute('data-kmh-reduce-motion', window.modHelperSettings?.reduceMotion === true);
    window.KmhMotion?.reconcile(discussion, beatmapPage ? location.pathname.split('/')[2] : undefined);
    try {
        window.KmhDiscussionAppearance?.reconcile(discussion);
    } catch (error) { console.error('Modding Helper discussion appearance:', error); }
    if (!discussion) {
        window.KmhBeatmapToolkit?.reconcile();
        window.KmhTour?.stop?.(false);
        // Body-mounted popovers must not survive leaving the discussion view.
        window.KmhLinkPreview?.disposeAll?.();
        document.querySelectorAll('.kmh-download-container').forEach(node => node.remove());
        window.Kmh111Download?.reconcile?.();
        ensureHelperEntry();
        window.KmhWorkspace?.scan(); 
        window.KmhPostTranslation?.reconcile();
        kmhOutsideDiscussion = true;
        document.querySelectorAll(kmhUISelector).forEach(node => node.hidden = true);
        if (!beatmapPage && !window.KmhTranslation.kinds(location.pathname).length) {
            document.querySelector('#mod-helper-settings-modal .kmh-settings-close')?.click();
        }
        return;
    }
    if (kmhOutsideDiscussion) document.querySelectorAll(kmhUISelector).forEach(node => node.hidden = false);
    kmhOutsideDiscussion = false;
    try {
        ensureHelperEntry();
        const set = location.pathname.match(/\/beatmapsets\/(\d+)/)?.[1];
        if (kmhCurrentSet && kmhCurrentSet !== set) { document.querySelector('.custom-metadata-block')?.remove(); document.getElementById('custom-beatmap-advanced-stats')?.remove(); window.customMapCache = null; }
        kmhCurrentSet = set;
        if (isModHelperFeatureEnabled('headerMetadata')) { if (!document.querySelector('.custom-metadata-block')) injectMetadataBox(); updateSelectedBeatmapStats(); }
        else { document.querySelector('.custom-metadata-block')?.remove(); document.getElementById('custom-beatmap-advanced-stats')?.remove(); }
        if (isModHelperFeatureEnabled('discussionDownload')) upgradeDownloadButton();
        else {
            document.querySelectorAll('.kmh-download-container').forEach(node => node.remove());
        }
        window.Kmh111Download?.reconcile?.();
        injectToolbar();
        window.KmhBeatmapToolkit?.reconcile();
        window.KmhLinkPreview?.reconcileReplies?.();
        window.KmhReviewTools?.reconcile?.();
        window.KmhMarkdownOverlay?.reconcile?.();
        window.KmhTour?.maybeStart?.();
        ensureHelperEntry();
        if (isModHelperFeatureEnabled('rcBook')) toggled_RC_book();
        else { document.querySelectorAll('.rc-lens-btn').forEach(node => node.remove()); document.getElementById('custom-rc-panel')?.remove(); }
         window.KmhWorkspace?.scan();
         window.KmhSyncQuickToggles?.();
         window.KmhPostTranslation?.reconcile();
    } catch (error) { console.error('Modding Helper:', error); }
}
function scheduleInjections() {
    if (kmhCaching) return;
    // A continuous stream of React mutations must not postpone recovery forever.
    if (kmhInjectionTimer != null) return;
    kmhInjectionTimer = setTimeout(() => { kmhInjectionTimer = null; runInjections(); }, 100);
}
function resumeInjections() {
    if (document.hidden) return;
    clearTimeout(kmhInjectionTimer); kmhInjectionTimer = null;
    runInjections();
}
new MutationObserver(records => {
    if (records.some(record => {
        if (record.attributeName === 'style') return record.target.matches('.beatmap-discussion, .beatmapset-cover');
        if (record.type === 'characterData') {
            return record.target.parentElement?.closest('.osu-md--discussions, .beatmap-discussion-post__actions') &&
                !record.target.parentElement.closest('[data-kmh-code-copy]');
        }
        return !record.target.closest?.('.kmh-editor-actions, .custom-metadata-block, #custom-beatmap-advanced-stats, #custom-rc-panel, .kmh-markdown-preview, .kmh-mod-workspace, .kmh-workspace-launcher, .kmh-related, .kmh-draft-bar, .kmh-image-popup, .kmh-inline-mirror, .kmh-md-portal, #mod-helper-settings-modal, .kmh-tour-shade, .kmh-tour-outline, .kmh-tour-bubble, .kmh-linked-preview, .kmh-attachments-inline, .kmh-review-workspace, .kmh-attachment-gallery-backdrop, .kmh-preview-lightbox, .kmh-reply-tools, .kmh-beatmap-toolkit, #kmh-upload-status-toast, [data-kmh-code-copy], [data-kmh-code-status], .kmh-discussion-link-icon');
    })) scheduleInjections();
}).observe(document.documentElement, {
    childList: true, subtree: true, attributes: true, characterData: true,
    attributeFilter: ['class', 'data-id', 'data-action', 'href', 'style']
});
document.addEventListener('turbo:before-cache', () => {
    kmhCaching = true;
    clearTimeout(kmhInjectionTimer);
    kmhInjectionTimer = null;
    window.KmhBeatmapToolkit?.beforeCache();
    window.KmhPostTranslation?.clear();
    window.KmhDiscussionAppearance?.reconcile(false);
    window.KmhWorkspace?.close?.();
    window.KmhLinkPreview?.disposeAll?.();
    window.Kmh111Popover?.close?.();
    document.querySelector('#mod-helper-settings-modal .kmh-settings-close')?.click();
    document.querySelectorAll('#kmh-helper-entry, .kmh-editor-actions').forEach(node => node.remove());
});
document.addEventListener('turbo:render', () => { kmhCaching = false; scheduleInjections(); });
document.addEventListener('turbo:load', () => { kmhCaching = false; scheduleInjections(); });
window.addEventListener('popstate', scheduleInjections);
window.addEventListener('hashchange', scheduleInjections);
window.addEventListener('mod-helper-settings-changed', scheduleInjections);
window.addEventListener('mod-helper-osu-auth-changed', () => { document.querySelector('.custom-metadata-block')?.remove(); scheduleInjections(); });
window.addEventListener('focus', resumeInjections);
window.addEventListener('pageshow', () => { kmhCaching = false; resumeInjections(); });
document.addEventListener('visibilitychange', resumeInjections);
document.addEventListener('resume', resumeInjections);
window.navigation?.addEventListener('currententrychange', scheduleInjections);
// History-only navigation may not produce mutations or popstate. This checks
// just the path; full UI recovery remains event driven, with a slow fallback.
setInterval(() => {
    if (document.hidden) return;
    if (kmhLastPath !== location.pathname) { kmhLastPath = location.pathname; scheduleInjections(); }
}, 1000);
setInterval(() => { if (!document.hidden) runInjections(); }, 15000);
runInjections();

