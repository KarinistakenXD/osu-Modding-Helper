(() => {
    'use strict';

    function settingsSafeImage(raw) {
        try { const u=new URL(String(raw||''));
            return u.protocol==='https:' && ['osu.ppy.sh','a.ppy.sh','assets.ppy.sh'].includes(u.hostname) ? u.href : null;
        } catch { return null; }
    }
    function settingsNode(tag,cls,text){const n=document.createElement(tag);if(cls)n.className=cls;if(text!=null)n.textContent=text;return n;}
    function renderSettingsAccount(host, user) {
        host.replaceChildren();
        host.hidden = !user?.id;
        if (host.hidden) return;
        const cover = settingsSafeImage(user.cover?.url || user.cover?.custom_url || user.cover_url);
        host.style.setProperty('--kmh-settings-cover', cover ? `url(${JSON.stringify(cover)})` : '');
        const avatar = settingsSafeImage(user.avatar_url);
        if (avatar) {
            const img = settingsNode('img', 'kmh-settings-avatar');
            img.src = avatar;
            img.alt = '';
            host.append(img);
        }
        const details = settingsNode('div', 'kmh-settings-identity');
        const line = settingsNode('div', 'kmh-settings-name-line');
        const a = settingsNode('a', 'kmh-settings-username', String(user.username || 'osu! account'));
        a.href = `https://osu.ppy.sh/users/${Number(user.id)}`;
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
        line.append(a);
        if (user.is_supporter) {
            const support = settingsNode('a', 'kmh-settings-supporter');
            support.href = 'https://osu.ppy.sh/home/support';
            support.setAttribute('aria-label', 'osu!supporter');
            const count = Math.max(1, Math.min(3, Number(user.support_level) || 1));
            for (let i = 0; i < count; i++) support.append(settingsNode('i', 'fas fa-heart'));
            line.append(support);
        }
        const badges = settingsNode('span', 'kmh-settings-groups');
        for (const group of Array.isArray(user.groups) ? user.groups : []) {
            const badge = window.KmhGroupBadges?.make?.(group);
            if (badge) badges.append(badge);
        }
        line.append(badges);
        details.append(line);
        if (user.title) {
            const title = settingsNode('span', 'kmh-settings-title', String(user.title));
            if (/^#[a-f0-9]{6}$/i.test(user.profile_colour || '')) title.style.color = user.profile_colour;
            details.append(title);
        }
        host.append(details);
    }

    function bindSettingsAccount(modal) {
        const button = modal.querySelector('#mod-helper-osu-connect');
        const icon = button.querySelector('i');
        const caption = button.querySelector('.kmh-auth-button-label');
        const status = modal.querySelector('#mod-helper-osu-status');
        const profile = modal.querySelector('#kmh-settings-account');
        const connectHint = modal.querySelector('#kmh-connect-hint');
        let connected = false;
        let revision = 0;
        let needsConnectionCheck = false;

        function setButton(busy) {
            button.disabled = busy;
            button.classList.toggle('kmh-is-loading', busy);
            button.setAttribute('aria-busy', String(busy));
            button.dataset.kmhAction = connected ? 'disconnect' : 'connect';
            icon.className = busy ? 'fas fa-spinner fa-spin' : connected ? 'fas fa-unlink' : 'fas fa-link';
            caption.textContent = busy ? (connected ? 'Disconnecting…' : 'Connecting…') : (connected ? 'Disconnect osu!' : 'Connect osu!');
        }
        function setStatus(text, state) {
            status.textContent = text;
            status.className = 'kmh-auth-status-' + state;
        }
        function refresh() {
            const request = ++revision;
            button.disabled = true;
            kmhReadRuntime({ action: 'getAuthStatus' }, (reply, transport) => {
                if (!modal.isConnected || request !== revision) return;
                needsConnectionCheck = Boolean(transport || reply?.error || !reply?.data);
                if (needsConnectionCheck) {
                    setStatus(/context invalidated/i.test(transport || '') ? 'Reload this discussion to reconnect the extension.' : 'Couldn’t check the connection', 'error');
                    setButton(false);
                    caption.textContent = 'Retry connection check';
                    renderSettingsAccount(profile, null);
                    return;
                }
                const { expired, refreshable } = reply.data;
                connected = Boolean(reply.data.connected);
                connectHint.hidden = connected;
                setButton(false);
                if (!connected) {
                    setStatus(expired ? 'Session expired. Connect again.' : 'Not connected', expired ? 'error' : 'idle');
                    renderSettingsAccount(profile, null);
                    return;
                }
                setStatus(expired && refreshable ? 'Connected. Session can be refreshed.' : 'Connected', 'ok');
                kmhReadRuntime({ action: 'fetchProfile' }, (result, profileTransport) => {
                    const user = profileTransport || result?.error ? null : result?.data;
                    if (modal.isConnected && request === revision) renderSettingsAccount(profile, user);
                });
            });
        }
        button.addEventListener('click', () => {
            if (needsConnectionCheck) { refresh(); return; }
            setButton(true);
            chrome.runtime.sendMessage({ action: connected ? 'disconnectAuth' : 'startAuthFlow' }, reply => {
                const error = chrome.runtime.lastError?.message || reply?.error;
                if (error || !reply) {
                    if (modal.isConnected) {
                        setStatus(reply?.error || (connected ? 'Couldn’t disconnect. Try again.' : 'Couldn’t connect. Try again.'), 'error');
                        setButton(false);
                    }
                    return;
                }
                window.dispatchEvent(new CustomEvent('mod-helper-osu-auth-changed'));
            });
        });
        return refresh;
    }

    function bindTranslationSettings(modal) {
        const { providers, defaults, maxLanguage } = window.KmhTranslation;
        const provider = modal.querySelector('#kmh-translation-provider');
        const language = modal.querySelector('#kmh-translation-language');
        const key = modal.querySelector('#kmh-translation-key');
        const clear = modal.querySelector('#kmh-translation-clear');
        if (!CSS.supports('-webkit-text-security', 'disc')) {
            for (const input of modal.querySelectorAll('.kmh-secret-input')) input.type = 'password';
        }
        const saved = {};
        const edits = {};
        const refresh = () => {
            const id = provider.value;
            key.value = edits[id] || '';
            key.placeholder = saved[id] ? 'Key saved. Enter a new key to replace it.' : 'Paste an API key';
            clear.checked = edits[id] === '';
            clear.disabled = !saved[id];
        };
        provider.addEventListener('change', refresh);
        key.addEventListener('input', () => {
            if (key.value.trim()) edits[provider.value] = key.value.trim();
            else delete edits[provider.value];
            clear.checked = false;
        });
        clear.addEventListener('change', () => {
            if (clear.checked) edits[provider.value] = '';
            else delete edits[provider.value];
            refresh();
        });
        const ready = chrome.storage.local.get({
            ...defaults, ...Object.fromEntries(Object.values(providers).map(item => [item.key, ''])),
        }).then(values => {
            const id = values.kmhTranslateProvider;
            provider.value = Object.hasOwn(providers, id) ? id : defaults.kmhTranslateProvider;
            language.value = values.kmhTranslateLanguage;
            for (const [name, item] of Object.entries(providers)) saved[name] = Boolean(values[item.key]);
            refresh();
            return true;
        }, () => false);
        return { ready, values: () => ({
            kmhTranslateProvider: provider.value,
            kmhTranslateLanguage: language.value.trim().slice(0, maxLanguage) || defaults.kmhTranslateLanguage,
            ...Object.fromEntries(Object.entries(edits).map(([id, value]) => [providers[id].key, value])),
        }) };
    }

    function settingsMarkup() {
        const sections={
            general:{name:'Tools',icon:'fa-sliders-h',features:[
                ['modWorkspace','Recent Activity','Find your modposts, replies, and modding history.'],
                ['rcBook','Ranking Criteria','Open the rules next to the beatmap.'],
                ['discussionDownload','Download options','Add mirrors, cover art and metadata exports.'],
                ['headerMetadata','Metadata inspector','Copy or export beatmap metadata.']
            ]},
            viewer:{name:'Beatmap Viewer',icon:'fa-play-circle',features:[]},
            translation:{name:'Translation',icon:'fa-language',features:[
                ['postTranslation','Translate posts','Show Translate on descriptions, comments, forum posts and modposts.']
            ]},
            appearance:{name:'Appearance',title:'Discussion appearance',icon:'fa-palette'},
            integrations:{name:'Account & uploads',icon:'fa-plug',features:[
                ['imageUploader','Attachment uploads','Paste, drop or browse for files in the editor.']
            ]}
        };
        const postFeatures=[
            ['discussionResolvedGlow','Resolved glow','Add a soft green outline to resolved threads.'],
            ['discussionTypeAccents','Thread colors','Tint each card by discussion type.'],
            ['discussionCoverAtmosphere','Beatmap cover','Show faint cover art behind the discussion list.'],
            ['discussionImageFrames','Image frames'],
            ['discussionTypography','More space between lines']
        ];
        const readingFeatures=[
            ['discussionLinkChips','Link chips','Put links in small boxes so they’re easier to spot.'],
            ['discussionLinkFavicons','Website favicons'],
            ['discussionActionColors','Action colors','Color actions like Report and Delete on hover or focus.'],
            ['discussionReopenColors','Reply and Reopen colors','Use amber for suggestions and coral for problems.'],
            ['discussionCodeCopy','Copy code','Add copy buttons to code blocks and short inline code.']
        ];
        const rows = features => features.map(([key, title, hint]) => `
            <label class="kmh-feature-row">
              <span class="kmh-feature-copy"><strong id="kmh-label-${key}">${title}</strong>${hint ? `<small id="kmh-hint-${key}">${hint}</small>` : ''}</span>
              <input type="checkbox" data-feature="${key}" aria-labelledby="kmh-label-${key}" ${hint ? `aria-describedby="kmh-hint-${key}"` : ''} ${isModHelperFeatureEnabled(key) ? 'checked' : ''}>
              <span class="kmh-switch" aria-hidden="true"></span>
            </label>`).join('');
        return `
          <section class="kmh-modal" role="dialog" aria-modal="true" aria-labelledby="kmh-settings-title">
            <header class="kmh-settings-hero"><h2 id="kmh-settings-title">osu! Modding &amp; Mapping extension settings</h2>
            <button class="kmh-settings-close" type="button" aria-label="Close settings">×</button></header>
            <div class="kmh-settings-layout"><nav class="kmh-settings-nav" aria-label="Settings categories">
              ${Object.entries(sections).map(([id,s])=>`<button type="button" class="kmh-settings-tab" data-settings-tab="${id}"><i class="fas ${s.icon}" aria-hidden="true"></i>${s.name}</button>`).join('')}
            </nav><div class="kmh-settings-content">
              ${Object.entries(sections).map(([id,s])=>`<section data-settings-section="${id}" class="kmh-settings-section"><h3 class="kmh-settings-section-heading">${s.title || s.name}</h3>
              ${id==='appearance'?`
              <div class="kmh-feature-list">${rows([['discussionAppearance','Style discussions'],['reduceMotion','Reduce motion','Skip the extension’s slides and fades. Your system setting is also respected.']])}</div>
              <div class="kmh-appearance-intensity">
                <label for="kmh-appearance-intensity">Post style</label>
                <select id="kmh-appearance-intensity" class="kmh-host-select" aria-describedby="kmh-appearance-intensity-help">
                  <option value="native">Native</option><option value="subtle">Subtle</option><option value="enhanced">Enhanced</option>
                </select>
                <small id="kmh-appearance-intensity-help">Native keeps osu!’s post styling. Link chips, action colors and copy buttons have their own switches.</small>
              </div>
              <fieldset class="kmh-appearance-group" id="kmh-post-options"><legend>Posts</legend><div class="kmh-feature-list">${rows(postFeatures)}</div></fieldset>
              <fieldset class="kmh-appearance-group" id="kmh-reading-options"><legend>Links and actions</legend><div class="kmh-feature-list">${rows(readingFeatures)}</div></fieldset>
              `:`<div class="kmh-feature-list">${rows(s.features)}</div>`}
              ${id==='viewer'?`<fieldset class="kmh-appearance-group"><legend>Gameplay</legend><div class="kmh-feature-list">${rows([['previewHumanAuto','osu! Accurate Player Gameplay','Automatic gameplay preview for all four modes. Standard cursor motion is replay-informed and approximate, not an actual player replay.']])}</div></fieldset>
              <fieldset class="kmh-appearance-group kmh-preview-audio"><legend>Audio</legend>
                <p>Shared across beatmap previews. Alt+wheel adjusts music; Alt+Shift+wheel adjusts effects in the preview.</p>
                <label>Music <input type="range" min="0" max="100" data-preview-volume="previewMusicVolume" aria-label="Preview music volume"><output></output></label>
                <label>Effects <input type="range" min="0" max="100" data-preview-volume="previewEffectsVolume" aria-label="Preview effects volume"><output></output></label>
              </fieldset>`:''}
              ${id==='general'?`<button type="button" id="kmh-replay-tour" class="btn-osu-big kmh-settings-secondary kmh-replay-tour">Show tour</button>`:''}
              ${id==='translation'?`<div class="kmh-settings-integration kmh-host-settings">
                <p>Translate sends the visible prose or your selected passage to your chosen AI provider. Your key is saved in local extension storage and used to connect to that provider.</p>
                <div class="kmh-translation-fields">
                  <label>AI provider <select id="kmh-translation-provider" class="kmh-host-select">
                    <option value="openrouter">OpenRouter</option><option value="gemini">Google Gemini (direct)</option>
                  </select></label>
                  <label>Translate to <input type="text" id="kmh-translation-language" maxlength="72" placeholder="English" autocomplete="off"></label>
                  <label>API key <input type="text" class="kmh-secret-input" id="kmh-translation-key" maxlength="512" autocomplete="off" autocapitalize="off" spellcheck="false"></label>
                  <label><input type="checkbox" id="kmh-translation-clear"> Remove this provider’s saved key</label>
                </div>
                <details class="kmh-tutorial"><summary>Get an API key and translate your first post</summary>
                  <ol>
                    <li>For <strong>OpenRouter</strong>, sign in, open <a href="https://openrouter.ai/settings/keys" target="_blank" rel="noopener noreferrer">API Keys</a>, then create and copy a key. Check <a href="https://openrouter.ai/settings/credits" target="_blank" rel="noopener noreferrer">Credits</a> for the selected model.</li>
                    <li>For <strong>Google Gemini</strong>, sign in to <a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener noreferrer">AI Studio → API keys</a>, create a key in a Google project, and check its Gemini API quota or billing.</li>
                    <li>Select the matching provider above, enter a target language, paste the key, and select <strong>Save changes</strong>.</li>
                    <li>Select <strong>Translate</strong> on a post, or highlight a passage first. Select <strong>Show original</strong> to restore the wording.</li>
                  </ol>
                </details>
              </div>`:''}
              ${id==='integrations'?`<div class="kmh-settings-integration kmh-auth-settings"><h4>osu! account</h4>
              <div class="kmh-settings-account" id="kmh-settings-account" hidden></div>
              <p id="kmh-connect-hint">Connect to see your modposts and replies.</p><p class="kmh-trust-note">Login uses a third-party Cloudflare Worker. Connect only if you trust the proxy.</p>
              <div class="kmh-integration-controls">
                <button type="button" id="mod-helper-osu-connect" class="btn-osu-big kmh-auth-native-button" disabled><span class="btn-osu-big__content"><span class="btn-osu-big__icon-inline btn-osu-big__icon-inline--left"><i class="fas fa-link" aria-hidden="true"></i></span><span class="kmh-auth-button-label">Connect osu!</span></span></button>
                <span id="mod-helper-osu-status" role="status">Checking connection…</span>
              </div></div>
              <div class="kmh-settings-integration kmh-host-settings"><h4>Uploads</h4>
              <p>Anyone with the link can open an uploaded file. Auto picks a host before sending the file. A failed request won’t switch hosts.</p>
              <label for="modal-upload-provider">Upload host</label>
              <select id="modal-upload-provider" class="kmh-host-select" data-upload-setting="uploadProvider">
                <option value="smart">Auto (s-ul.eu, Catbox, ImgBB)</option>
                <option value="sul">s-ul.eu</option>
                <option value="catbox">Catbox</option>
                <option value="imgbb">ImgBB (images only)</option>
                <option value="litterbox">Litterbox (temporary)</option>
              </select>
              <div class="kmh-host-credentials">
                <label for="modal-sul-key">s-ul.eu API key</label><input type="text" class="kmh-secret-input" id="modal-sul-key" data-upload-setting="sulApiKey" autocomplete="off" autocapitalize="off" spellcheck="false">
                <label for="modal-catbox-key">Catbox userhash (optional)</label><input type="text" class="kmh-secret-input" id="modal-catbox-key" data-upload-setting="catboxUserhash" autocomplete="off" autocapitalize="off" spellcheck="false">
                <label for="modal-imgbb-key">ImgBB API key</label><input type="text" class="kmh-secret-input" id="modal-imgbb-key" data-upload-setting="imgbbApiKey" autocomplete="off" autocapitalize="off" spellcheck="false">
                <label for="modal-litterbox-expiry">Litterbox expiry</label><select id="modal-litterbox-expiry" class="kmh-host-select" data-upload-setting="uploadLitterboxExpiry"><option value="1h">1 hour</option><option value="12h">12 hours</option><option value="24h">24 hours</option><option value="72h">72 hours</option></select>
              </div>
              <small class="kmh-host-note">Files must be 48 MB or smaller. Use a permanent host for screenshots you want to keep in a modpost.</small>
              <details class="kmh-tutorial"><summary>Host setup and Markdown</summary><ul>
                <li>Use a <a href="https://catbox.moe/tools.php" target="_blank" rel="noopener noreferrer">Catbox</a> userhash if you want to manage your uploads later.</li>
                <li><a href="https://api.imgbb.com/" target="_blank" rel="noopener noreferrer">ImgBB</a> and <a href="https://s-ul.eu/" target="_blank" rel="noopener noreferrer">s-ul.eu</a> need API keys. The extension can’t check how much space you have left.</li>
                <li>Images use <code>![name](direct-url)</code>. Other files use regular links.</li>
              </ul></details></div>`:''}</section>`).join('')}
            </div></div><footer class="kmh-settings-footer"><a href="https://osu.ppy.sh/users/28330584" target="_blank" rel="noopener noreferrer">Made by Karin-</a><div><span id="modal-settings-status" role="status"></span><button type="button" class="btn-osu-big kmh-settings-secondary kmh-settings-cancel">Cancel</button><button type="button" id="modal-settings-save" class="btn-osu-big" disabled>Save changes</button></div></footer>
          </section>`;
    }

    function toggleModHelperSettings(opener, section) {
        window.KmhWorkspace?.close?.();
        const old = document.getElementById('mod-helper-settings-modal');
        if (old && !old.hasAttribute('data-kmh-closing')) {
            if(section)old.querySelector(`[data-settings-tab="${section}"]`)?.click();
            else old.querySelector('.kmh-settings-close').click();
            return;
        }
        old?.remove();
        const modal = document.createElement('div');
        modal.id = 'mod-helper-settings-modal';
        modal.className = 'kmh-overlay kmh-settings-redesign';
        modal.innerHTML = settingsMarkup();
        document.body.append(modal);
        const editedVolumes=new Set();
        let editedHumanAuto=false;
        modal.querySelector('[data-feature="previewHumanAuto"]').addEventListener('change',()=>{editedHumanAuto=true;});
        for (const input of modal.querySelectorAll('[data-preview-volume]')) {
            const stored=window.modHelperSettings?.[input.dataset.previewVolume];
            input.value=Number.isFinite(stored) ? Math.max(0,Math.min(100,stored)) : input.dataset.previewVolume==='previewMusicVolume' ? 70 : 38;
            const show=()=>{input.nextElementSibling.textContent=input.value+'%';};
            input.addEventListener('input',()=>{editedVolumes.add(input.dataset.previewVolume);show();});
            show();
        }
        const intensity = modal.querySelector('#kmh-appearance-intensity');
        intensity.value = getDiscussionAppearanceIntensity();
        const appearance = modal.querySelector('[data-settings-section="appearance"]');
        const master = appearance.querySelector('[data-feature="discussionAppearance"]');
        const linkChips = appearance.querySelector('[data-feature="discussionLinkChips"]');
        const favicons = appearance.querySelector('[data-feature="discussionLinkFavicons"]');
        const postOptions = modal.querySelector('#kmh-post-options');
        const readingOptions = modal.querySelector('#kmh-reading-options');
        const syncAppearance = () => {
            intensity.disabled = readingOptions.disabled = !master.checked;
            postOptions.disabled = !master.checked || intensity.value === 'native';
            favicons.disabled = !linkChips.checked;
        };
        appearance.addEventListener('change', syncAppearance);
        syncAppearance();
        const replay = modal.querySelector('#kmh-replay-tour');
        if(replay) replay.addEventListener('click',()=>{modal.querySelector('.kmh-settings-close').click();window.KmhTour?.start?.();});
        const close = () => {
            window.removeEventListener('mod-helper-osu-auth-changed', onProfileChange);
            document.removeEventListener('keydown', handleKey);
            window.KmhMotion.dismiss(modal, modal.querySelector('.kmh-modal'));
            opener?.focus?.();
        };
        modal.querySelector('.kmh-settings-close').onclick=close;
        modal.querySelector('.kmh-settings-cancel').onclick=close;
        modal.addEventListener('click',event=>{if(event.target===modal)close();});
        const handleKey=event=>{
           if(event.key==='Escape'){event.preventDefault();close();return;}
           if(event.key==='Tab'){
             const focusable=[...modal.querySelectorAll('button,input,select,summary,a[href]')].filter(element=>!element.matches(':disabled') && element.getClientRects().length);
             if(!focusable.length)return;
             const first=focusable[0],last=focusable.at(-1);
             if(event.shiftKey&&document.activeElement===first){event.preventDefault();last.focus();}
             else if(!event.shiftKey&&document.activeElement===last){event.preventDefault();first.focus();}
           }
        };
        document.addEventListener('keydown',handleKey);
        const setSection=id=>{
            modal.querySelectorAll('[data-settings-tab]').forEach(button=>{
               const active=button.dataset.settingsTab===id;
               button.classList.toggle('is-active',active);button.setAttribute('aria-current',active?'page':'false');
            });
            modal.querySelectorAll('[data-settings-section]').forEach(section=>section.hidden=section.dataset.settingsSection!==id);
            modal.querySelector('.kmh-settings-content').scrollTop=0;
            window.KmhMotion.highlight(modal.querySelector('.kmh-settings-nav'), modal.querySelector('[aria-current="page"]'));
        };
        modal.querySelectorAll('[data-settings-tab]').forEach(button=>button.onclick=()=>setSection(button.dataset.settingsTab));
        setSection(section || 'general');
        const onProfileChange=bindSettingsAccount(modal);
        window.addEventListener('mod-helper-osu-auth-changed',onProfileChange);
        onProfileChange();

        const save = modal.querySelector('#modal-settings-save');
        const status = modal.querySelector('#modal-settings-status');
        const translation = bindTranslationSettings(modal);
        KmhUploadPreferences.load(modal, async loaded => {
            const ready = await translation.ready && loaded;
            save.disabled = !ready;
            if (!ready) status.textContent = 'Couldn’t load settings. Reopen this window to try again.';
        });
        save.onclick=()=>{
            save.disabled=true;
            const values={
                ...KmhUploadPreferences.values(modal),
                ...translation.values(),
                discussionAppearanceIntensity:intensity.value
            };
            modal.querySelectorAll('[data-feature]').forEach(input=>{
                if(input.dataset.feature!=='previewHumanAuto'||editedHumanAuto)values[input.dataset.feature]=input.checked;
            });
            modal.querySelectorAll('[data-preview-volume]').forEach(input=>{if(editedVolumes.has(input.dataset.previewVolume))values[input.dataset.previewVolume]=Number(input.value);});
            chrome.storage.local.set(values,()=>{
                save.disabled=false;
                if(chrome.runtime.lastError){status.textContent='Couldn’t save settings. Try again.';return;}
                status.textContent='Saved.';
                window.dispatchEvent(new CustomEvent('mod-helper-settings-changed'));
                setTimeout(()=>{if(modal.isConnected)close();},550);
            });
        };
        modal.querySelector('.kmh-settings-close').focus();
    }

    window.KmhOpenSettings = toggleModHelperSettings;
    // A fallback path from the extension action popup when the native page rerenders.
    chrome.runtime.onMessage.addListener((request, _sender, respond) => {
        if(!['openPageSettings','openPageWorkspace','openPageTour'].includes(request?.action)) return false;
        if(request.action === 'openPageSettings' && window.KmhTranslation.kinds(location.pathname).length) {
            toggleModHelperSettings(null, 'general');respond({success:true});return false;
        }
        if(!/^\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(location.pathname)) {
            respond({error:'Open a beatmap discussion on osu! first.'});return false;
        }
        if(request.action==='openPageWorkspace'){
            if (window.KmhWorkspace?.open?.('mine')) respond({success:true});
            else respond({error: isModHelperFeatureEnabled('modWorkspace')
                ? 'Wait for the discussion page to finish loading, then try again.'
                : 'Turn on Recent Activity in Settings to use it.'});
            return false;
        }
        if(request.action==='openPageTour'){window.KmhTour?.start?.();respond({success:true});return false;}
        toggleModHelperSettings();respond({success:true});return false;
    });
})();
