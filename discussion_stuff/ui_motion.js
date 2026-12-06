// Move the native tab stripe without replacing osu!web's tabs or click handlers.
(() => {
    'use strict';
    let nav;
    function reconcile(enabled = true) {
        const active = enabled ? document.querySelector('.page-mode--sticky-toolbar .page-mode-link--is-active[data-mode]') ||
            document.querySelector('.beatmap-discussions .page-mode-link--is-active') : null;
        const current = active?.closest('.page-mode');
        if (nav !== current) {
            nav?.removeAttribute('data-kmh-moving-stripe');
            nav = current;
        }
        if (!nav) return;
        const box = nav.getBoundingClientRect(), tab = active.getBoundingClientRect();
        nav.style.setProperty('--kmh-tab-x', tab.left - box.left + nav.scrollLeft + 'px');
        nav.style.setProperty('--kmh-tab-width', tab.width + 'px');
        nav.setAttribute('data-kmh-moving-stripe', '');
    }
    window.addEventListener('resize', () => reconcile(/^\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(location.pathname)));
    window.KmhMotion = { reconcile };
})();
