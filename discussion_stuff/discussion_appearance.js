// Soft Tint styling and reading tools for native, published discussion posts.
(() => {
    'use strict';

    const root = document.documentElement;
    const message = '.beatmap-discussion-post__message:not(.beatmap-discussion-post__message--editor) .osu-md--discussions';
    const editable = '[contenteditable]:not([contenteditable="false"])';
    const replyReopen = '.beatmap-discussion-post--new-reply .btn-osu-big[data-action="reply_reopen"]';
    const copySelector = 'button[data-kmh-code-copy]';
    const linkIcon = '.kmh-discussion-link-icon';
    const coverProperty = '--kmh-discussion-cover';
    const copyTimers = new WeakMap();
    // ReportReportable exposes its translated label and type="button" in
    // this footer, but no report-specific class or action attribute.
    // Labels from ppy/osu-web resources/lang/*/report.php.
    const reportLabels = new Set([
        'รายงาน', 'Anmäl', 'Anmeld', 'Báo cáo', 'Bildir', 'Denuncia', 'Denunciar', 'Ilmianna',
        'Isumbong', 'Jelentés', 'Lapor', 'Laporkan', 'Melden', 'Nahlásit', 'Nahlásiť',
        'Nosūdzēt', 'Pranešti', 'Prijavi', 'Raportează', 'Rapporteer', 'Rapportér', 'Report',
        'Reportar', 'Segnala', 'Signaler', 'Zgłoś', 'Αναφορά', 'Докладване', 'Паскардзіцца',
        'Пожаловаться', 'Поскаржитись', 'Пријавите', 'דווח', 'إبلاغ', 'گزارش', '신고', '举报', '報告', '檢舉'
    ].map(label => label.toLowerCase()));

    function artwork() {
        const id = /^\/beatmapsets\/(\d+)\/discussion(?:\/|$)/.exec(location.pathname)?.[1];
        const cover = document.querySelector('.beatmap-discussions-header-top__cover .beatmapset-cover');
        const bg = cover?.style.getPropertyValue('--bg').trim();
        const nativeUrl = /^url\(\s*(['"]?)(.*?)\1\s*\)$/i.exec(bg)?.[2];
        const metaUrl = document.querySelector('meta[property="og:image"]')?.content;
        for (const source of [nativeUrl, metaUrl]) {
            try {
                const url = new URL(source);
                if (url.origin === 'https://assets.ppy.sh' && !url.username && !url.password &&
                    url.pathname.startsWith('/beatmaps/' + id + '/covers/')) return url.href;
            } catch { /* A native cover may be absent while the next set loads. */ }
        }
        return '';
    }

    function setData(node, name, value) {
        if (value) {
            if (node.dataset[name] !== value) node.dataset[name] = value;
        } else {
            delete node.dataset[name];
        }
    }

    function reconcileLinks(container, showIcons) {
        for (const link of document.querySelectorAll('[data-kmh-link-chip], .beatmap-discussions ' + message + ' a[href]')) {
            const icon = link.querySelector(':scope > ' + linkIcon);
            const text = link.textContent.trim();
            let url;
            try { url = new URL(link.href); } catch { /* React may remove the href. */ }
            if (!container?.contains(link) || !link.closest(message) || link.closest(editable) ||
                !text || link.querySelector('img:not(.kmh-discussion-link-icon img), picture, video, svg') ||
                !url || !['https:', 'http:'].includes(url.protocol) || url.username || url.password ||
                link.getAttribute('href')?.startsWith('#')) {
                delete link.dataset.kmhLinkChip;
                delete link.dataset.kmhLinkDomain;
                icon?.remove();
                continue;
            }
            const host = url.hostname.replace(/^www\./, '');
            setData(link, 'kmhLinkChip', 'true');
            setData(link, 'kmhLinkDomain', text.toLowerCase().includes(host) ? '' : host);
            if (icon && (!showIcons || icon.dataset.kmhFaviconUrl !== url.href)) icon.remove();
            if (showIcons && (!icon || !icon.isConnected)) {
                const favicon = window.KmhLinkPreview.createFavicon({ href: url.href, host: url.hostname });
                favicon.classList.add('kmh-discussion-link-icon');
                favicon.dataset.kmhFaviconUrl = url.href;
                link.prepend(favicon);
            }
        }
    }

    function codeKind(code) {
        if (code.closest(editable)) return '';
        if (code.parentElement?.matches('pre')) return 'block';
        if (code.closest('a, pre') || code.textContent.length > 72) return '';
        return 'inline';
    }

    function reconcileCode(container) {
        const controls = new Set(document.querySelectorAll(copySelector));
        for (const code of container?.querySelectorAll(message + ' code') ?? []) {
            const kind = codeKind(code);
            if (!kind || !code.textContent.trim()) continue;
            const existing = code.nextElementSibling;
            if (existing?.matches(copySelector) && existing.dataset.kmhCodeCopy === kind) {
                controls.delete(existing);
                continue;
            }
            const button = document.createElement('button');
            button.type = 'button';
            button.dataset.kmhCodeCopy = kind;
            button.setAttribute('aria-label', kind === 'block' ? 'Copy code block' : 'Copy inline code');
            if (kind === 'block') {
                button.textContent = 'Copy';
            } else {
                const icon = document.createElement('i');
                icon.className = 'far fa-copy';
                icon.setAttribute('aria-hidden', 'true');
                button.append(icon);
            }
            code.after(button);
        }
        controls.forEach(button => button.remove());
    }

    async function copyCode(text) {
        try {
            await navigator.clipboard.writeText(text);
            return true;
        } catch {
            const selection = document.getSelection();
            const ranges = Array.from({ length: selection?.rangeCount ?? 0 }, (_, i) => selection.getRangeAt(i));
            const focused = document.activeElement;
            const field = document.createElement('textarea');
            field.value = text;
            field.readOnly = true;
            field.style.cssText = 'position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none';
            document.body.append(field);
            try {
                field.focus({ preventScroll: true });
                field.select();
                return document.execCommand('copy');
            } catch {
                return false;
            } finally {
                field.remove();
                focused?.focus({ preventScroll: true });
                if (selection) {
                    selection.removeAllRanges();
                    ranges.forEach(range => selection.addRange(range));
                }
            }
        }
    }

    document.addEventListener('click', async event => {
        const button = event.target.closest?.(copySelector);
        const code = button?.previousElementSibling;
        if (!code?.matches('code') || !code.closest(message) || !root.matches('[data-kmh-discussion-appearance~="copy"]')) return;
        // Prevent the native discussion card click from highlighting/navigating.
        event.stopPropagation();
        const copied = await copyCode(code.textContent);
        if (!button.isConnected) return;
        let status = document.querySelector('[data-kmh-code-status]');
        if (!status) {
            status = document.createElement('span');
            status.dataset.kmhCodeStatus = '';
            status.setAttribute('role', 'status');
            document.body.append(status);
        }
        status.textContent = copied ? 'Code copied.' : 'Could not copy code.';
        button.dataset.kmhCopyResult = copied ? 'success' : 'error';
        if (button.dataset.kmhCodeCopy === 'block') button.textContent = copied ? 'Copied' : 'Copy failed';
        clearTimeout(copyTimers.get(button));
        copyTimers.set(button, setTimeout(() => {
            delete button.dataset.kmhCopyResult;
            if (button.dataset.kmhCodeCopy === 'block') button.textContent = 'Copy';
            status.textContent = '';
        }, 1800));
    }, true);

    function reconcile(discussion) {
        const enabled = discussion && isModHelperFeatureEnabled('discussionAppearance');
        const container = enabled ? document.querySelector('.beatmap-discussions') : null;
        const intensity = getDiscussionAppearanceIntensity();
        const setting = feature => Boolean(container && isModHelperFeatureEnabled(feature));
        const soft = container && intensity !== 'native';
        const links = setting('discussionLinkChips');
        const copy = setting('discussionCodeCopy');
        const actions = setting('discussionActionColors');
        const reopen = setting('discussionReopenColors');
        const cover = soft && setting('discussionCoverAtmosphere') ? artwork() : '';
        setData(root, 'kmhDiscussionAppearance', container ? [
            intensity, links && 'links', copy && 'copy', actions && 'actions', reopen && 'reopen',
            soft && setting('discussionResolvedGlow') && 'resolved',
            soft && setting('discussionTypeAccents') && 'accents',
            soft && setting('discussionImageFrames') && 'images',
            soft && setting('discussionTypography') && 'type', cover && 'cover'
        ].filter(Boolean).join(' ') : '');
        const coverValue = cover ? 'url(' + JSON.stringify(cover) + ')' : '';
        if (root.style.getPropertyValue(coverProperty) !== coverValue) root.style.setProperty(coverProperty, coverValue);
        reconcileLinks(links ? container : null, setting('discussionLinkFavicons'));
        reconcileCode(copy ? container : null);
        if (!copy) document.querySelector('[data-kmh-code-status]')?.remove();
        for (const button of document.querySelectorAll(replyReopen + ', [data-kmh-reopen-type]')) {
            const type = button.closest('.beatmap-discussion')?.style.getPropertyValue('--discussion-colour');
            const match = /^var\(\s*--beatmapset-discussion-colour--(suggestion|problem)\s*\)$/.exec(type?.trim());
            setData(button, 'kmhReopenType', reopen && container.contains(button) && button.matches(replyReopen) ? match?.[1] : '');
        }
        for (const button of document.querySelectorAll('.beatmap-discussion-post__actions button.beatmap-discussion-post__action--button[type="button"], [data-kmh-report-action]')) {
            setData(button, 'kmhReportAction', actions && container.contains(button) && reportLabels.has(button.textContent.trim().toLowerCase()) ? 'true' : '');
        }
    }

    window.KmhDiscussionAppearance = { reconcile };
})();
