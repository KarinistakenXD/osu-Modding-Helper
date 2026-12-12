(() => {
    'use strict';
    const discussionBar = {};
    const pageBar = {};
    let beatmapset;

    function stripe(track, active, selector, carry = false) {
        const row = active?.closest(selector);
        const changed = track.row !== row;
        if (changed) {
            track.row?.removeAttribute('data-kmh-moving-stripe');
            track.row = row;
        }
        if (!row) return;
        const frame = row.getBoundingClientRect();
        const tab = active.getBoundingClientRect();
        if (!tab.width) return;
        const left = tab.left - frame.left + row.scrollLeft;
        const draw = (x, width) => {
            row.style.setProperty('--kmh-tab-x', x + 'px');
            row.style.setProperty('--kmh-tab-width', width + 'px');
        };
        if (changed && carry && track.left !== undefined) {
            draw(track.left, track.width);
            row.setAttribute('data-kmh-moving-stripe', '');
            void getComputedStyle(row, '::after').transform;
        }
        draw(left, tab.width);
        row.setAttribute('data-kmh-moving-stripe', '');
        track.left = left;
        track.width = tab.width;
    }

    function reconcile(discussion, setId) {
        if (beatmapset !== setId) {
            beatmapset = setId;
            pageBar.left = undefined;
        }
        const discussionTab = discussion ? document.querySelector('.page-mode--sticky-toolbar .page-mode-link--is-active[data-mode]') ||
            document.querySelector('.beatmap-discussions .page-mode-link--is-active') : null;
        stripe(discussionBar, discussionTab, '.page-mode');
        const pageTab = setId ? document.querySelector('.header-nav-v4--list .header-nav-v4__link--active[href*="/beatmapsets/' + setId + '"]') : null;
        stripe(pageBar, pageTab, '.header-nav-v4--list', true);
    }

    function highlight(container, active) {
        if (!container) return;
        if (!active) {
            container.removeAttribute('data-kmh-sliding-nav');
            return;
        }
        const row = container.getBoundingClientRect(), tab = active.getBoundingClientRect();
        if (!tab.width || !tab.height) return;
        container.style.setProperty('--kmh-nav-x', tab.left - row.left - container.clientLeft + container.scrollLeft + 'px');
        container.style.setProperty('--kmh-nav-y', tab.top - row.top - container.clientTop + container.scrollTop + 'px');
        container.style.setProperty('--kmh-nav-width', tab.width + 'px');
        container.style.setProperty('--kmh-nav-height', tab.height + 'px');
        container.setAttribute('data-kmh-sliding-nav', '');
    }

    function dismiss(layer, panel = layer, finish = () => layer.remove()) {
        if (layer.hasAttribute('data-kmh-closing')) return;
        if (document.documentElement.hasAttribute('data-kmh-reduce-motion') ||
            matchMedia('(prefers-reduced-motion: reduce)').matches || !layer.isConnected) {
            finish();
            return;
        }
        layer.setAttribute('data-kmh-closing', '');
        layer.setAttribute('data-turbo-temporary', '');
        layer.inert = true;
        const timing = { duration: 165, easing: 'ease-in', fill: 'forwards' };
        const down = { translate: '0 7px', scale: '.975' };
        if (panel !== layer) panel.animate([{}, down], timing);
        const fade = layer.animate([{}, panel === layer ? { ...down, opacity: 0 } : { opacity: 0 }], timing);
        void fade.finished.then(finish, finish);
    }

    window.addEventListener('resize', () => {
        const match = /^\/beatmapsets\/(\d+)(?:\/(discussion)(?:\/|$)|\/?$)/.exec(location.pathname);
        reconcile(Boolean(match?.[2]), match?.[1]);
        for (const nav of document.querySelectorAll('[data-kmh-sliding-nav]')) {
            highlight(nav, nav.querySelector('[aria-current="page"],[aria-pressed="true"]'));
        }
    });
    window.KmhMotion = { reconcile, highlight, dismiss };
})();
