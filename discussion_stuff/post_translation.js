(() => {
    const { kinds, maxLength, maxParts, providers } = window.KmhTranslation;
    const selectors = {
        'beatmap discussion': '.beatmap-discussion-post:not(.beatmap-discussion-post--deleted) .beatmap-discussion-post__message:not(.beatmap-discussion-post__message--editor)',
        'forum post': '.forum-post__content--main > .forum-post-content',
        description: '.beatmapset-info .bbcode--normal-line-height',
        comment: '.comment__message > .osu-md--comment',
    };
    const excluded = 'a,button,input,textarea,select,label,pre,code,kbd,samp,summary,script,style,[contenteditable],[hidden],[aria-hidden=true],[role=button],[data-kmh-code-copy],.beatmap-discussion-timestamp-decoration';
    const entries = new Map();

    function selectionIn(source) {
        const selection = getSelection();
        if (selection?.rangeCount && !selection.isCollapsed &&
            source.contains(selection.anchorNode) && source.contains(selection.focusNode)) return selection.getRangeAt(0);
    }

    function textParts(source, range) {
        const parts = [];
        const walker = document.createTreeWalker(source, NodeFilter.SHOW_TEXT);
        for (let node; (node = walker.nextNode());) {
            const parent = node.parentElement;
            if (parent.closest(excluded) || !parent.getClientRects().length ||
                getComputedStyle(parent).visibility !== 'visible' || (range && !range.intersectsNode(node))) continue;
            const original = node.data;
            const start = range?.startContainer === node ? range.startOffset : 0;
            const end = range?.endContainer === node ? range.endOffset : original.length;
            const selected = original.slice(start, end);
            const text = selected.trim();
            if (text) {
                const offset = start + selected.indexOf(text);
                parts.push({ node, original, text, start: offset, end: offset + text.length });
            }
        }
        return parts;
    }

    function restore(entry) {
        for (const part of entry.parts || []) {
            if (part.node.data === part.translated) part.node.data = part.original;
        }
        entry.parts = null;
        entry.button.setAttribute('aria-pressed', 'false');
        entry.button.removeAttribute('title');
        entry.label.textContent = 'Translate';
    }

    function actions(source, kind) {
        if (kind === 'beatmap discussion') {
            return source.parentElement.querySelector(':scope > .beatmap-discussion-post__actions > .beatmap-discussion-post__actions-group:last-of-type');
        }
        if (kind === 'comment') {
            return source.closest('.comment__container')?.querySelector(':scope > .comment__row--footer');
        }
        if (kind === 'forum post') {
            const body = source.closest('.forum-post__body');
            return body?.querySelector('.forum-post__actions') || body?.querySelector('.forum-post__content--footer') ||
                body?.querySelector('.forum-post__header-content');
        }
    }

    function mount(source, kind) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'kmh-translate-action';
        button.setAttribute('aria-pressed', 'false');
        const icon = document.createElement('i');
        icon.className = 'fas fa-language';
        icon.setAttribute('aria-hidden', 'true');
        const label = document.createElement('span');
        label.textContent = 'Translate';
        button.append(icon, label);

        const status = document.createElement('div');
        status.className = 'kmh-translate-status';
        status.hidden = true;
        status.setAttribute('role', 'status');
        const message = document.createElement('span');
        const setup = document.createElement('button');
        setup.type = 'button';
        setup.className = 'kmh-translate-action';
        setup.textContent = 'Open settings';
        setup.addEventListener('click', () => window.KmhOpenSettings(setup, 'translation'));
        status.append(message, setup);
        const fallback = document.createElement('div');
        fallback.className = 'kmh-translate-footer';

        const entry = { kind, button, label, status, fallback, parts: null };
        const feedback = (text, needsSetup = false) => {
            if (message.textContent !== text) message.textContent = text;
            setup.hidden = !needsSetup;
            status.hidden = !text;
        };
        button.addEventListener('mousedown', event => {
            if (selectionIn(source)) event.preventDefault();
        });
        button.addEventListener('click', async event => {
            if (!event.isTrusted || button.disabled) return;
            event.stopPropagation();
            if (entry.parts) {
                restore(entry);
                return;
            }
            const parts = textParts(source, selectionIn(source));
            if (!parts.length) {
                feedback('There is no visible prose to translate in this selection.');
                return;
            }
            if (parts.length > maxParts || parts.reduce((length, part) => length + part.text.length, 0) > maxLength) {
                feedback('Select a shorter passage and try again.');
                return;
            }
            const path = location.pathname;
            button.disabled = true;
            label.textContent = 'Translating…';
            feedback('Translating…');
            try {
                const result = await chrome.runtime.sendMessage({ action: 'translatePost', kind, parts: parts.map(part => part.text) });
                if (entries.get(source) !== entry || path !== location.pathname) return;
                if (result?.error) {
                    feedback(result.error, result.needsSetup);
                    return;
                }
                if (!result?.translations || result.translations.length !== parts.length ||
                    parts.some(part => !source.contains(part.node) || part.node.data !== part.original)) {
                    feedback('This post changed or the translation was unavailable. Try again.');
                    return;
                }
                parts.forEach((part, i) => {
                    part.translated = part.original.slice(0, part.start) + result.translations[i] + part.original.slice(part.end);
                    part.node.data = part.translated;
                });
                entry.parts = parts;
                button.setAttribute('aria-pressed', 'true');
                button.title = 'AI translation · ' + result.language;
                feedback('');
            } catch {
                feedback('Translation is unavailable. Refresh the page and try again.');
            } finally {
                button.disabled = false;
                label.textContent = entry.parts ? 'Show original' : 'Translate';
            }
        });
        return entry;
    }

    function remove(source, entry) {
        restore(entry);
        entry.button.remove();
        entry.status.remove();
        entry.fallback.remove();
        entries.delete(source);
    }

    function reconcile() {
        const available = isModHelperFeatureEnabled('postTranslation') ? kinds(location.pathname) : [];
        for (const [source, entry] of entries) {
            if (!available.includes(entry.kind) || !source.isConnected || !source.matches(selectors[entry.kind])) {
                remove(source, entry);
            } else if (entry.parts?.some(part => !source.contains(part.node) || part.node.data !== part.translated)) {
                restore(entry);
            }
        }
        for (const kind of available) {
            for (const source of document.querySelectorAll(selectors[kind])) {
                let entry = entries.get(source);
                if (!entry) {
                    if (!source.textContent.trim()) continue;
                    entry = mount(source, kind);
                    entries.set(source, entry);
                }
                const { status, button, fallback } = entry;
                if (source.nextElementSibling !== status) source.after(status);
                const group = actions(source, kind);
                button.classList.toggle('beatmap-discussion-post__action', kind === 'beatmap discussion' && !!group);
                button.classList.toggle('beatmap-discussion-post__action--button', kind === 'beatmap discussion' && !!group);
                if (group) fallback.remove();
                else if (status.nextElementSibling !== fallback) status.after(fallback);
                const target = group || fallback;
                if (target.lastElementChild !== button) target.append(button);
            }
        }
    }

    const clear = () => { for (const [source, entry] of entries) remove(source, entry); };
    chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local') return;
        if (['kmhTranslateProvider', 'kmhTranslateLanguage', ...Object.values(providers).map(provider => provider.key)]
            .some(key => Object.hasOwn(changes, key))) {
            clear();
            reconcile();
        }
    });
    window.KmhPostTranslation = { reconcile, clear };
})();
