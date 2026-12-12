(() => {
    'use strict';

    const engine = window.KmhPreviewEngine;
    const transport = window.KmhEditorTransport;
    const mirror = 'https://mirror.hinamizawa.ai';
    const mirrors = [mirror + '/api/v1/hinai/d/', 'https://osu.direct/api/d/'];
    const decoder = new TextDecoder();
    const presetSkins = new Map();

    function loadPreviewHitsounds(context) {
        const folder = chrome.runtime.getURL('assets/preview-hitsounds/');
        const sounds = new Map();
        const loads = [];
        for (const bank of ['normal', 'soft', 'drum']) {
            for (const hit of ['normal', 'whistle', 'finish', 'clap']) {
                const name = bank + '-hit' + hit + '.wav';
                loads.push(fetch(folder + name).then(async response => {
                    if (response.ok) sounds.set(name, await context.decodeAudioData(await response.arrayBuffer()));
                }));
            }
        }
        // One unavailable sound falls through to the engine's per-hit fallback.
        return Promise.allSettled(loads).then(() => sounds);
    }

    async function fetchBytes(url, signal, limit, timeout = 12000) {
        const controller = new AbortController();
        const abort = () => controller.abort(signal.reason);
        if (signal.aborted) abort();
        else signal.addEventListener('abort', abort, { once: true });
        const timer = setTimeout(() => controller.abort(), timeout);
        try {
            const response = await fetch(url, { credentials: 'omit', referrerPolicy: 'no-referrer', signal: controller.signal });
            if (!response.ok || !response.body || Number(response.headers.get('content-length')) > limit) {
                throw Error('The map media is unavailable or too large.');
            }
            const reader = response.body.getReader();
            const chunks = [];
            let length = 0;
            for (;;) {
                const { done, value } = await reader.read();
                if (done) break;
                length += value.length;
                if (length > limit) {
                    await reader.cancel();
                    throw Error('The map media is too large.');
                }
                chunks.push(value);
            }
            return new Blob(chunks).arrayBuffer();
        } finally {
            clearTimeout(timer);
            signal.removeEventListener('abort', abort);
        }
    }

    async function readArchive(setId, signal) {
        let failure;
        for (const mirror of mirrors) {
            try {
                return engine.openArchive(await fetchBytes(mirror + setId, signal, engine.archiveLimit));
            }
            catch (error) {
                if (signal.aborted) throw error;
                failure = error;
            }
        }
        throw failure;
    }

    async function completeAudio(files, setId, text, signal) {
        const name = text.match(/^[^\S\r\n]*AudioFilename:[^\S\r\n]*([^\r\n]+)/m)?.[1].trim();
        if (!Number.isSafeInteger(setId) || setId < 1 || !name) return files;
        const path = name.split(/[\\/]/);
        if (path.some(part => !part || part === '.' || part === '..')) return files;
        const basename = path.at(-1).toLowerCase();
        if (files && Object.keys(files).some(file => file.split(/[\\/]/).at(-1).toLowerCase() === basename)) return files;
        try {
            const url = mirror + '/v3/osu/storyboard/' + setId + '/asset/' + path.map(encodeURIComponent).join('/');
            const bytes = await fetchBytes(url, signal, 32 * 1024 * 1024, 6500);
            return { ...files, [name]: new Uint8Array(bytes) };
        } catch {
            return files;
        }
    }

    const metadata = text => Object.fromEntries((text.match(/^\s*\[Metadata\][^\S\r\n]*\r?\n([^\[]*)/m)?.[1] || '')
        .split(/\r?\n/).map(line => [line.slice(0, line.indexOf(':')).trim(), line.slice(line.indexOf(':') + 1).trim()]));
    function chartEntries(files) {
        return Object.entries(files).filter(([name]) => /\.osu$/i.test(name)).map(([name, bytes]) => {
            const text = decoder.decode(bytes);
            const data = metadata(text);
            const mode = Number(text.match(/^Mode:\s*([0-3])\s*$/m)?.[1] ?? 0);
            return { name, bytes, id: Number(data.BeatmapID), version: data.Version || name.replace(/\.osu$/i, ''),
                mode: ['osu', 'taiko', 'fruits', 'mania'][mode] };
        });
    }

    async function originalSkin(preset = 'lazer', mode = 0) {
        if (preset === 'default') {
            const folder=chrome.runtime.getURL('assets/default-skin/');
            const response=await fetch(folder+'textures.json');
            if(!response.ok)throw Error('Default skin textures are unavailable.');
            const families=[/^(?:hitcircle|approachcircle|cursor|default-|followpoint|reversearrow|slider|spinner-)/,/^(?:taiko|spinner-)/,/^fruit-/,/^(?:mania-|lighting[NL])/i];
            const files=(await response.json()).filter(name=>families[mode].test(name)),images=new Map();
            let index=0;
            const results=await Promise.allSettled(Array.from({length:4},async()=>{
                while(index<files.length){
                    const name=files[index++];
                    const texture=await fetch(folder+name);
                    if(!texture.ok)throw Error('Missing default skin texture: '+name);
                    images.set(name.toLowerCase(),await createImageBitmap(await texture.blob()));
                }
            }));
            const failed=results.find(result=>result.status==='rejected');
            if(failed){for(const image of images.values())image.close();throw failed.reason;}
            const config={name:'Default (osu! legacy)',version:'2.7',comboColors:['#ffb200','#00ca00','#127cff','#f21839'],
                hitCirclePrefix:'default',hitCircleOverlap:0,comboPrefix:'score',scorePrefix:'score',
                sliderBorder:'#ffffff',allowSliderBallTint:true,maniaSections:[]};
            // The legacy 80px columns overflow the 1280px preview above 16K.
            if (mode === 3) config.maniaSections = [17, 18].map(keys => ({
                keys, columnWidth: Array(keys).fill(Math.floor(840 / keys)),
                colours: [], coloursLight: [], imageLookups: {},
            }));
            return {images,sounds:new Map(),spinnerImages:new Map([...images].filter(([name])=>name.startsWith('spinner-'))),config};
        }
        const images = new Map();
        async function texture(name, w, h, paint) {
            const canvas = new OffscreenCanvas(w, h);
            paint(canvas.getContext('2d'));
            images.set(name + '.png', canvas.transferToImageBitmap());
        }
        function ring(radius, lineWidth, fill, stroke, center = 64) {
            return ctx => {
                ctx.beginPath(); ctx.arc(center, center, radius, 0, 2 * Math.PI);
                if (fill) { ctx.fillStyle = fill; ctx.fill(); }
                if (stroke) { ctx.lineWidth = lineWidth; ctx.strokeStyle = stroke; ctx.stroke(); }
            };
        }
        await Promise.all([
            texture('hitcircle', 128, 128, ring(56, 0, '#ffffff45')),
            texture('hitcircleoverlay', 128, 128, ring(55, 8, null, '#ffffff')),
            texture('followpoint', 16, 8, ctx => { ctx.fillStyle = '#ffffffb8'; ctx.fillRect(0, 3, 16, 2); }),
            texture('approachcircle', 128, 128, ring(57, 4, null, '#e9f6ff')),
            texture('cursor', 30, 30, ring(10, 2, '#ffffff', '#243141', 15)),
            texture('cursortrail', 16, 16, ring(5.5, 0, '#ffffff90', null, 8)),
            texture('taikohitcircle', 128, 128, ring(60, 0, '#ffffff')),
            texture('taikobigcircle', 128, 128, ring(60, 0, '#ffffff')),
            texture('taikohitcircleoverlay', 128, 128, ring(57, 5, null, '#fff3e8')),
            texture('taikobigcircleoverlay', 128, 128, ring(54, 9, null, '#fff3e8')),
            texture('fruit-catcher-idle', 128, 85, ctx => {
                ctx.fillStyle = '#eef6ff';
                ctx.beginPath(); ctx.ellipse(64, 16, 58, 9, 0, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#5387a4';
                ctx.beginPath(); ctx.ellipse(64, 21, 51, 6, 0, 0, Math.PI); ctx.fill();
                ctx.fillStyle = '#293c64';
                ctx.beginPath(); ctx.arc(64, 53, 27, Math.PI, 0); ctx.lineTo(91, 78); ctx.lineTo(37, 78); ctx.closePath(); ctx.fill();
                ctx.fillStyle = '#ffe4d7';
                ctx.beginPath(); ctx.ellipse(64, 57, 20, 20, 0, 0, Math.PI * 2); ctx.fill();
                ctx.fillStyle = '#293c64'; ctx.fillRect(55, 55, 3, 5); ctx.fillRect(70, 55, 3, 5);
                ctx.fillStyle = '#87d6f5'; ctx.fillRect(43, 35, 42, 9);
            }),
            ...Object.entries({ ice: '#35c8ff', snow: '#f5fbff', gold: '#fed336', rose: '#cf2953' }).map(([key, color]) =>
                texture(key, 96, 26, ctx => { ctx.fillStyle = color; ctx.fillRect(0, 0, 96, 26); })),
            texture('hold-body', 96, 32, ctx => {
                const gradient = ctx.createLinearGradient(16, 0, 80, 0);
                gradient.addColorStop(0, '#717680');
                gradient.addColorStop(.45, '#bfc2c8');
                gradient.addColorStop(1, '#777c85');
                ctx.fillStyle = gradient;
                ctx.fillRect(16, 0, 64, 32);
            }),
            texture('hold-tail-clear', 96, 26, () => {}),
            ...Array.from({ length: 10 }, (_, digit) => texture('default-' + digit, 40, 54, ctx => {
                ctx.font = '700 44px Arial';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                ctx.lineWidth = 2.5;
                ctx.strokeStyle = '#15151c';
                ctx.fillStyle = '#ffffff';
                ctx.strokeText(String(digit), 20, 29);
                ctx.fillText(String(digit), 20, 29);
            })),
        ]);
        const patterns = ['S', '11', '121', '1221', '12S21', '121121', '121S121', 'R121S121', 'R212S212R', '12S2112S21'];
        const colors = { 1: 'snow', 2: 'ice', S: 'gold', R: 'rose' };
        const maniaSections = Array.from({ length: 18 }, (_, index) => {
            const keys = index + 1;
            const imageLookups = {};
            for (let lane = 0; lane < keys; lane++) {
                const stem = colors[patterns[index]?.[lane]] || (lane % 2 === 0 ? 'snow' : 'ice');
                imageLookups['noteimage' + lane] = stem;
                imageLookups['noteimage' + lane + 'l'] = 'hold-body';
                imageLookups['noteimage' + lane + 't'] = 'hold-tail-clear';
            }
            return { keys, hitPosition: 430, judgementLine: true, upsideDown: false, imageLookups,
                colours: Array(keys).fill('#1d171bec'), coloursLight: [], colourColumnLine: '#7460a665',
                judgementLineColour: '#e7f5ff', columnWidth: Array(keys).fill(Math.min(60, Math.floor(340 / keys))),
                widthForNoteHeightScale: Math.min(43, Math.floor(440 / keys)) };
        });
        return { images, sounds: new Map(), spinnerImages: new Map(), config: {
            name: "Karin's Discussion Skin", version: '2.7', comboColors: [],
            hitCirclePrefix: 'default', hitCircleOverlap: 0, comboPrefix: 'score', scorePrefix: 'score',
            sliderBorder: '#f0f7ff', sliderTrackOverride: '#171921', allowSliderBallTint: false, maniaSections,
        }};
    }

    function skinCaption(preset) {
        if(preset==='default')return 'Official osu! legacy gameplay textures · team osu! · CC BY-NC 4.0.';
        return "Karin's Discussion Skin · generated shapes and legacy spinner art.";
    }
    function customSkinCaption(skin,mode) {
        const hasGraphics=mode===3?skin.config.maniaSections.length>0||[...skin.images.keys()].some(n=>n.startsWith('mania-')):
            [...skin.images.keys()].some(n=>[/^(hitcircle|slider|cursor)/,/^(taiko|pippidon)/,/^fruit-/][mode].test(n));
        return (skin.config.name||'Custom skin')+' · local PNG/INI subset · '+(hasGraphics?'Mode graphics loaded; missing assets use Default.':'No graphics for this mode; using Default fallback.');
    }

    function mount(container, timeLabel, onSeek, onInspect) {
        const get = key => container.querySelector('[data-' + key + ']');
        let canvas = get('playfield');
        const play = get('play'), pauseButton = get('pause'), stop = get('stop'), seek = get('seek'), snap = get('snap');
        const rates = [...container.querySelectorAll('[data-rate]')];
        const preservePitch = get('preserve-pitch');
        const speeds = [...container.querySelectorAll('[data-speed]')];
        const rateModHint = get('rate-mod-hint');
        const position = get('play-time'), length = get('duration'), bpm = get('bpm'), overview = get('overview');
        const objectTimeline = get('object-timeline'), noteSpeed = get('scroll-speed');
        const skinSelect=get('skin'),skinFile=get('skin-file'),skinImport=get('skin-import'),skinStatus=get('skin-status');
        let selectedSkin='default',customSkin,skinRevision=0,volumeRevision=0,humanRevision=0;
        let accurateGameplay=false;
        let building=0, activeImport;
        let previewHitsounds;
        const ownedSkins=new Set();
        const closeSkin = skin => {if(skin) for(const image of new Set(skin.images.values())) image.close();};
        function discardUnusedSkins() {
            if(building)return;
            for(const skin of ownedSkins)if(skin!==customSkin && skin!==activeImport){closeSkin(skin);ownedSkins.delete(skin);}
        }
        const baseSkin = async (preset,mode) => {
            const key=preset==='default'?preset+mode:preset;
            if(!presetSkins.has(key))presetSkins.set(key,originalSkin(preset,mode).catch(error=>{presetSkins.delete(key);throw error;}));
            previewHitsounds ??= loadPreviewHitsounds(context);
            const [skin,sounds]=await Promise.all([presetSkins.get(key),previewHitsounds]);
            if(mode<=1 && preset==='lazer' && !skin.spinnerImages.size){
                // The generated presets have no spinner art. Use the bundled legacy family.
                const fallback=await baseSkin('default',0);
                for(const [name,image] of fallback.spinnerImages)skin.images.set(name,image);
                skin.spinnerImages=new Map(fallback.spinnerImages);
            }
            return {...skin,sounds};
        };
        const skinPreference=chrome.storage.local.get({previewSkinPreset:'default',previewMusicVolume:70,previewEffectsVolume:38,previewHumanAuto:false}).then(values=>{
            if(!skinRevision && ['lazer','classic'].includes(values.previewSkinPreset))selectedSkin=skinSelect.value='lazer';
            if(!humanRevision)accurateGameplay=values.previewHumanAuto===true;
            if(!disposed&&!volumeRevision){audio.value=volume(values.previewMusicVolume,70);effects.value=volume(values.previewEffectsVolume,38);applyVolumes();}
        }).catch(()=>{skinStatus.textContent='Could not read the saved preview preferences.';});
        const keyButtons = get('key-buttons'), kps = get('kps'), clock = get('clock');
        const autoLabel=get('auto-label'),keyOverlay=keyButtons.closest('.kmh-keystrokes');
        const breakBox = get('break'), breakLabel = get('break-label'), breakProgress = get('break-progress'), skipIntro = get('skip-intro');
        const audio = get('volume'), effects = get('effects'), background = get('background'), storyboard = get('storyboard'), video = get('video');
        const density = get('density'), densitySeek = get('density-rail'), densityHead = get('density-playhead');
        const combo = get('combo'), score = get('score'), pp = get('pp');
        const liveBpm = get('live-bpm');
        const view = Object.fromEntries([...container.querySelectorAll('[data-view-option]')]
            .map(control => ['previewView' + control.dataset.viewOption, control]));
        const viewDefaults = Object.fromEntries(Object.keys(view).map(key => [key, true]));
        const changedView = new Set();
        let ppValue;
        function setPP(value) {
            const numeric=typeof value==='number';
            const text=numeric?formatter.format(Math.round(value)):value;
            if(ppValue===text)return;
            ppValue=text;
            if(!numeric){pp.textContent=text;return;}
            let number=pp.querySelector('.kmh-pp-number');
            const hadNumber=!!number;
            if(!number){number=document.createElement('span');number.className='kmh-pp-number';pp.replaceChildren(number,document.createTextNode(' pp'));}
            const rolling=hadNumber&&session?.player.isPlaying&&!reducedMotion.matches;
            const now=performance.now();
            [...text].forEach((char,index)=>{
                const place=text.length-1-index;
                let digit=number.querySelector(`[data-pp-digit="${place}"]`);
                if(!digit){digit=document.createElement('span');digit.className='kmh-pp-digits';digit.dataset.ppDigit=String(place);number.insertBefore(digit,number.children[index]||null);}
                const previous=digit.dataset.char;
                if(previous===char)return;
                digit.dataset.char=char;
                let current=digit.querySelector('.kmh-pp-current');
                if(current&&rolling&&now-Number(digit.dataset.animationAt)<180){current.textContent=char;return;}
                current=document.createElement('span');current.className='kmh-pp-current';current.textContent=char;
                digit.replaceChildren(current);digit.classList.toggle('kmh-pp-roll',!!rolling);
                if(rolling){
                    digit.dataset.animationAt=String(now);
                    const old=document.createElement('span');old.className='kmh-pp-old';old.textContent=previous||' ';old.setAttribute('aria-hidden','true');digit.append(old);
                    old.addEventListener('animationend',()=>old.remove(),{once:true});
                }
            });
            for(const digit of number.querySelectorAll('[data-pp-digit]'))if(Number(digit.dataset.ppDigit)>=text.length)digit.remove();
        }
        const comboMax = get('max-combo');
        const hidden = get('mod-hd'), hardRock = get('mod-hr'), easy = get('mod-ez'), scoreV2=get('mod-sv2'), status = get('player-status');
        const pressed = control => control.getAttribute('aria-pressed') === 'true';
        const modControls = [hidden, hardRock, ...speeds, easy, scoreV2];
        let appliedMods = modControls.map(pressed);
        const snapDivisors = [0, 1, 2, 3, 4, 6, 8, 12, 16];
        const snapDivisor = () => snapDivisors[Number(snap.value)];
        let playbackRate = 1, zoom = 1;
        const formatter = new Intl.NumberFormat();
        const decimal = new Intl.NumberFormat(undefined, { maximumFractionDigits: 2 });
        let context, session, source, generation = 0, raf = 0, disposed = false;
        let selection, selectionAt, firstSelected;
        let beats = [], peakCombo = 0, maxCombo = 0, total = 0, ppTargets = null;
        let lastCombo = 0, lastPaint = -Infinity, comboAnimation;
        let rateRequest = 0, playRequest = 0, wantsPlaying = false;
        const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

        // Use the active AR window for the object timeline, including when clicking to seek.
        const objectTimelineSpan = () => Math.max(650, 3 * session.modDiff.preemptMs / zoom);
        const mapTime = () => session ? session.timeMapper.toMapTime(session.player.currentTimeMs) : 0;
        const setText = (node, text) => { if (node.textContent !== text) node.textContent = text; };

        function paint() {
            if (!session) return;
            const time = mapTime();
            const frameTime = time - session.renderer.oldOffsetMs;
            const renderTime = selectionAt === time && Number.isFinite(firstSelected)
                ? Math.min(frameTime, firstSelected - session.renderer.oldOffsetMs - 1) : frameTime;
            session.renderer.options.editorSnapDivisor=snapDivisor();
            session.renderer.renderFrameAt(renderTime);
            seek.value = Math.floor(time);
            const label = timeLabel(time);
            setText(position, label);
            const fraction = total ? Math.min(1, time / total) : 0;
            densityHead.style.top = ((1 - fraction) * 100) + '%';
            clock.style.setProperty('--progress', (fraction * 360) + 'deg');
            const span = objectTimelineSpan();
            transport.drawObjectTimeline(objectTimeline, source.map, time, span, source.skin, snapDivisor(), source.editorBeats,
                source.map.mode === 0 && view.previewViewWaveform.checked ? source.assets.songBuffer : undefined);
            if (document.activeElement === objectTimeline.parentElement) {
                objectTimeline.parentElement.setAttribute('aria-valuenow', String(Math.floor(time)));
                objectTimeline.parentElement.setAttribute('aria-valuetext', label);
            }
            if (densitySeek === document.activeElement) {
                densitySeek.setAttribute('aria-valuenow', String(Math.floor(time)));
                densitySeek.setAttribute('aria-valuetext', label);
            }
            if (seek.getAttribute('aria-valuetext') !== label) seek.setAttribute('aria-valuetext', label);
            const tempo = beats[transport.tempoAt(beats, time)];
            setText(bpm, tempo ? decimal.format(60000 / tempo.length * session.speed) + ' BPM' : '');
            setText(liveBpm,tempo?decimal.format(60000/tempo.length*session.speed*playbackRate)+' BPM':'');
            setText(length, '/ ' + timeLabel(total));
            const state = session.renderer.stateAt(frameTime);
            const streak = state.combo;
            const mania = source.map.mode === 3;
            const points = Math.min(mania ? 1000000 : Infinity, state.score);
            setText(comboMax, formatter.format(maxCombo) + '×');
            setText(combo, formatter.format(streak) + '×');
            setText(score, String(Math.floor(points)).padStart(8, '0'));
            combo.toggleAttribute('data-sustained', state.sustained);
            if (streak > lastCombo && time > lastPaint && time - lastPaint < 250 && session.player.isPlaying && !reducedMotion.matches) {
                comboAnimation?.cancel();
                comboAnimation = combo.animate([{ transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 150, easing: 'ease-out' });
            }
            lastCombo = streak;
            lastPaint = time;
            for (const key of keyButtons.children) key.toggleAttribute('data-held', Boolean(state.displayKeyMask & Number(key.dataset.mask)));
            keyOverlay.toggleAttribute('data-playing',session.player.isPlaying);
            setText(kps, decimal.format(state.kps) + ' KPS');
            const rest = source.map.breaks.find(rest => rest.start <= time && time < rest.end);
            breakBox.hidden = !rest || !view.previewViewProgress.checked;
            if (!breakBox.hidden) {
                setText(breakLabel, 'Break · ' + Math.ceil((rest.end - time) / 1000) + 's');
                breakProgress.style.transform = 'scaleX(' + Math.max(0,(rest.end-time)/(rest.end-rest.start)) + ')';
                breakProgress.parentElement.setAttribute('aria-valuenow',String(Math.ceil((rest.end-time)/1000)));
                breakProgress.parentElement.setAttribute('aria-valuemax',String(Math.ceil((rest.end-rest.start)/1000)));
            }
            const first = source.map.objects[0]?.time || 0;
            const skipTo = Math.max(0, first - session.modDiff.preemptMs - 2000);
            skipIntro.hidden = !(first > 5000 && time + 1000 < skipTo);
            skipIntro.dataset.target = String(skipTo);
            if (ppTargets && !pp.hidden) {
                // PP changes on judged objects/ticks, not on elapsed silence.
                const fraction = maxCombo ? Math.min(1, streak / maxCombo) : 0;
                const currentPP = transport.ppAt(ppTargets, fraction);
                setPP(currentPP);
            }
        }

        function pause() {
            wantsPlaying=false;
            playRequest++;
            cancelAnimationFrame(raf);
            if(status.textContent==='Starting playback…')status.textContent='Paused.';
            if (!session) return;
            session.player.pause();
            session.audioSync.pause();
            if (document.activeElement === pauseButton) field.focus({ preventScroll: true });
            play.disabled = false;
            pauseButton.disabled = true;
            paint();
        }

        function seekTo(time, notify = false, keepPlaying = false) {
            if (!session) return;
            const resume = keepPlaying && (wantsPlaying || session.player.isPlaying);
            pause();
            session.player.seek(time / session.speed);
            paint();
            const current = session;
            const target = mapTime();
            if (notify) onSeek(target);
            if (video.checked && current.video) {
                void current.renderer.prepareFrameAt(target - current.renderer.oldOffsetMs).then(() => {
                    if (session === current && !current.player.isPlaying && mapTime() === target) paint();
                }).catch(() => {});
            }
            if (resume) void start();
            return target;
        }

        function tick() {
            if (!session?.player.isPlaying) return;
            if (session.player.currentTimeMs >= session.player.durationMs) {
                pause();
                onSeek(mapTime());
                return;
            }
            paint();
            raf = requestAnimationFrame(tick);
        }

        async function start() {
            const request=++playRequest;
            const current = session;
            if (!current) return;
            wantsPlaying=true;
            selectionAt = null;
            const at = current.player.currentTimeMs >= current.player.durationMs ? 0 : current.player.currentTimeMs;
            if (document.activeElement === play) field.focus({ preventScroll: true });
            play.disabled = true;
            pauseButton.disabled = false;
            const previousStatus=status.textContent;
            status.textContent='Starting playback…';
            try {
                await current.audioSync.playFrom(at);
                if (session !== current || request!==playRequest) return;
                if(!current.audioSync.isPlaying)throw Error('Audio did not start.');
                current.player.seek(at);
                current.player.play();
                status.textContent=previousStatus;
                pauseButton.disabled = false;
                tick();
            } catch {
                if (session === current && request===playRequest) {wantsPlaying=false;pauseButton.disabled=true;status.textContent = 'Playback could not start. Try Play again.';}
            } finally {
                if (session === current && request===playRequest) play.disabled = current.player.isPlaying;
            }
        }

        function pausePlayback() {
            if (!wantsPlaying && !session?.player.isPlaying) return;
            pause();
            onSeek(mapTime());
        }
        function step(direction, keepPlaying = false) {
            const target = mapTime();
            seekTo(snapDivisor() && beats.length ?
                transport.snapTime(beats, target, snapDivisor(), direction) : target + 250 * direction, true, keepPlaying);
        }
        play.addEventListener('click', () => void start());
        pauseButton.addEventListener('click', pausePlayback);
        stop.addEventListener('click', () => seekTo(0, true));
        skipIntro.addEventListener('click', () => {
            const playing = session?.player.isPlaying;
            seekTo(Number(skipIntro.dataset.target), true);
            if (playing) void start();
        });
        objectTimeline.addEventListener('click', event => {
            if (!session) return;
            const bounds = objectTimeline.getBoundingClientRect();
            const span = objectTimelineSpan();
            const target = Math.max(0, mapTime() + (event.clientX - bounds.left) / bounds.width * span - span * .22);
            const nearest = source.map.objects.filter(note => Math.abs(note.time-target) <= span / bounds.width * 12)
                .sort((a,b) => {
                    const distance = note => Math.abs(note.time-target) / span * bounds.width + (source.map.mode === 3 ?
                        Math.abs(13 + (note.lane+.5)/source.map.keys*(bounds.height-30) - (event.clientY-bounds.top)) : 0);
                    return distance(a)-distance(b);
                })[0];
            if (nearest && onInspect) onInspect(nearest.index);
            else seekTo(target, true);
        });
        objectTimeline.parentElement.addEventListener('focus', paint);
        objectTimeline.parentElement.addEventListener('keydown', event => {
            if (!session) return;
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                event.preventDefault(); step(event.key === 'ArrowLeft' ? -1 : 1);
            } else if (event.key === 'Home' || event.key === 'End') {
                event.preventDefault(); seekTo(event.key === 'Home' ? 0 : total, true);
            }
        });
        seek.addEventListener('input', () => {
            const target = Number(seek.value);
            seekTo(target >= total ? total : transport.snapTime(beats, target, snapDivisor()), true);
        });
        seek.addEventListener('keydown', event => {
            const direction = event.key === 'ArrowLeft' || event.key === 'ArrowDown' ? -1 :
                event.key === 'ArrowRight' || event.key === 'ArrowUp' ? 1 : 0;
            if (!direction || !session) return;
            event.preventDefault();
            step(direction);
        });
        const field = container.querySelector('.kmh-editor-field');
        const stage = container.querySelector('.kmh-player-stage');
        const selectionBox=get('selection-box'),selectionTools=container.closest('.kmh-beatmap-toolkit').querySelector('[data-selection-tools]');
        let dragSelection;
        function selectionPoint(event) {
            const box=canvas.getBoundingClientRect(),scale=Math.min(box.width/1280,box.height/720);
            return {x:Math.max(0,Math.min(1280,(event.clientX-box.left-(box.width-1280*scale)/2)/scale)),
                y:Math.max(0,Math.min(720,(event.clientY-box.top-(box.height-720*scale)/2)/scale))};
        }
        function updateSelectionTools() {
            selectionTools.hidden=!selection?.size;
            selectionTools.querySelector('[data-selection-count]').textContent=(selection?.size||0)+' selected';
            selectionTools.querySelector('[data-selection-copy]').hidden=true;
        }
        function updateDragSelection() {
            const point=selectionPoint(dragSelection.pointer),start=dragSelection.start;
            const rectangle={left:Math.min(point.x,start.x),right:Math.max(point.x,start.x),top:Math.min(point.y,start.y),bottom:Math.max(point.y,start.y)};
            selection=new Set([...dragSelection.base,...session.renderer.selectEditorObjects(rectangle)]);
            selectionAt=mapTime();firstSelected=undefined;session.renderer.options.editorSelection=selection;
            const box=field.getBoundingClientRect(),bounds=canvas.getBoundingClientRect();
            const x=Math.max(bounds.left,Math.min(bounds.right,dragSelection.pointer.clientX)),y=Math.max(bounds.top,Math.min(bounds.bottom,dragSelection.pointer.clientY));
            selectionBox.hidden=Math.hypot(x-dragSelection.clientX,y-dragSelection.clientY)<3;
            Object.assign(selectionBox.style,{left:Math.min(x,dragSelection.clientX)-box.left+'px',top:Math.min(y,dragSelection.clientY)-box.top+'px',
                width:Math.abs(x-dragSelection.clientX)+'px',height:Math.abs(y-dragSelection.clientY)+'px'});
            updateSelectionTools();paint();
        }
        function scrubSelection(now,drag) {
            if(dragSelection!==drag||session!==drag.session)return;
            drag.frame=undefined;
            const box=canvas.getBoundingClientRect(),point=drag.pointer;
            const dx=point.clientX<box.left?point.clientX-box.left:Math.max(0,point.clientX-box.right);
            const dy=point.clientY<box.top?point.clientY-box.top:Math.max(0,point.clientY-box.bottom);
            const overflow=Math.abs(dx)>Math.abs(dy)?dx:dy;
            const elapsed=Math.min(50,Math.max(0,now-drag.lastFrame));drag.lastFrame=now;
            if(!overflow)return;
            const current = mapTime();
            if ((overflow < 0 && current <= 0) || (overflow > 0 && current >= total)) return;
            drag.frame=requestAnimationFrame(now=>scrubSelection(now,drag));
            const target=Math.max(0,Math.min(total,current+Math.max(-1,Math.min(1,overflow/80))*elapsed*2));
            if(target===current)return;
            // Keep earlier picks when the rectangle moves through another moment of the map.
            for(const index of selection||[])drag.base.add(index);
            seekTo(target,true);updateDragSelection();
        }
        field.addEventListener('pointerdown',event=>{
            if(!session||event.button!==0||event.pointerType==='touch'||event.target!==canvas)return;
            event.preventDefault();pause();field.focus({preventScroll:true});paint();
            dragSelection={id:event.pointerId,session,start:selectionPoint(event),clientX:event.clientX,clientY:event.clientY,pointer:event,
                base:event.shiftKey?new Set(selection):new Set(),lastFrame:performance.now()};
            field.setPointerCapture(event.pointerId);field.setAttribute('data-selecting','');
            updateDragSelection();
        });
        field.addEventListener('pointermove', event => {
            if (!session || event.pointerType === 'touch') return;
            if(dragSelection&&event.pointerId===dragSelection.id){
                dragSelection.pointer=event;updateDragSelection();
                if(dragSelection.frame===undefined){
                    const drag=dragSelection;drag.lastFrame=performance.now();drag.frame=requestAnimationFrame(now=>scrubSelection(now,drag));
                }
                return;
            }
            const box = canvas.getBoundingClientRect();
            const scale = Math.min(box.width / canvas.width, box.height / canvas.height);
            if (!scale) return;
            session.renderer.options.editorPointer = {
                x: (event.clientX - box.left - (box.width - canvas.width * scale) / 2) / scale,
                y: (event.clientY - box.top - (box.height - canvas.height * scale) / 2) / scale,
            };
            if (!session.player.isPlaying) paint();
        });
        field.addEventListener('pointerleave', () => {
            if (!session) return;
            session.renderer.options.editorPointer = undefined;
            if (!session.player.isPlaying) paint();
        });
        function endSelection(event) {
            if(!dragSelection||event.pointerId!==dragSelection.id)return;
            if(dragSelection.frame!==undefined)cancelAnimationFrame(dragSelection.frame);
            dragSelection=undefined;selectionBox.hidden=true;field.removeAttribute('data-selecting');
            if(field.hasPointerCapture(event.pointerId))field.releasePointerCapture(event.pointerId);
        }
        field.addEventListener('pointerup',endSelection);field.addEventListener('pointercancel',endSelection);field.addEventListener('lostpointercapture',endSelection);
        async function copySelection(timestampOnly=false) {
            const picked=source?.map.objects.filter(o=>selection?.has(o.sourceIndex)).sort((a,b)=>a.time-b.time)||[];
            if(!picked.length)return;
            const refs=source.map.mode===3?picked.map(o=>o.time+'|'+o.lane):picked.filter(o=>o.comboNumber>0).map(o=>o.comboNumber);
            const text=timeLabel(picked[0].time)+(!timestampOnly&&refs.length?' ('+refs.join(',')+')':'');
            try{await navigator.clipboard.writeText(text);status.textContent=timestampOnly?'Timestamp copied.':'Selection copied.';}
            catch {const input=selectionTools.querySelector('[data-selection-copy]');input.value=text;input.hidden=false;input.focus();input.select();status.textContent='Copy the selected reference with Ctrl+C.';}
        }
        selectionTools.querySelector('[data-copy-selection]').addEventListener('click',()=>void copySelection());
        selectionTools.querySelector('[data-copy-selection-time]').addEventListener('click',()=>void copySelection(true));
        selectionTools.querySelector('[data-clear-selection]').addEventListener('click',()=>{selection=undefined;selectionAt=null;if(session)session.renderer.options.editorSelection=undefined;updateSelectionTools();paint();});
        field.addEventListener('keydown',event=>{
            if((event.ctrlKey||event.metaKey)&&event.code==='KeyC'&&selection?.size&&!event.target.closest('input,textarea,[contenteditable]')&&document.getSelection()?.isCollapsed){
                event.preventDefault();void copySelection(event.shiftKey);
            }
        });
        const panel = container.closest('.kmh-beatmap-toolkit');
        let wheelTimer, wheelState;
        function cancelWheelResume() {
            if(wheelState&&session===wheelState.session&&!session.player.isPlaying)pauseButton.disabled=true;
            clearTimeout(wheelTimer);wheelTimer=undefined;wheelState=undefined;
        }
        panel.addEventListener('pointerdown',cancelWheelResume,true);
        const layoutObserver=new ResizeObserver(()=>{
            if(!session||!panel.hasAttribute('data-open')||panel.hasAttribute('data-minimized'))return;
            paint();
        });
        layoutObserver.observe(stage);
        panel.addEventListener('click', event => {
            const control = event.target.closest('button, summary, input[type="checkbox"]');
            if (session && event.detail > 0 && control === document.activeElement) field.focus({ preventScroll: true });
        });
        panel.addEventListener('keydown', event => {
            if (!container.contains(event.target)) return;
            cancelWheelResume();
            if (!session || event.code !== 'Space' || event.altKey || event.ctrlKey || event.metaKey ||
                event.target.closest('input:not([type="range"]):not([type="checkbox"]), select, textarea, [contenteditable], a') ||
                (!session.player.isPlaying && event.target.closest('button, summary'))) return;
            event.preventDefault();
            if (event.repeat) return;
            if (wantsPlaying || session.player.isPlaying) pausePlayback();
            else if (!play.disabled) void start();
        });
        densitySeek.addEventListener('focus', paint);
        densitySeek.addEventListener('click', event => {
            const bounds = densitySeek.getBoundingClientRect();
            if (session && bounds.height) seekTo(total * (1 - (event.clientY - bounds.top) / bounds.height), true);
        });
        densitySeek.addEventListener('keydown', event => {
            const target = { Home: 0, End: total, ArrowUp: mapTime() + total / 100, ArrowDown: mapTime() - total / 100 }[event.key];
            if (!session || target === undefined) return;
            event.preventDefault();
            seekTo(target, true);
        });
        let wheelAt = -Infinity;
        function updateSnap() {
            const divisor = snapDivisor();
            const label = divisor ? '1/' + divisor : 'Free';
            setText(get('snap-label'), label);
            snap.setAttribute('aria-valuetext', label);
            paint();
        }
        snap.addEventListener('input', updateSnap);
        stage.addEventListener('wheel', event => {
            if (!session || !event.target.closest('.kmh-editor-timeline, .kmh-object-timeline, .kmh-editor-field')) return;
            const direction = Math.sign(event.deltaY || event.deltaX);
            if (!direction) return;
            event.preventDefault();
            if(!event.altKey&&!event.ctrlKey&&!event.metaKey&&!event.shiftKey){
                if(!wheelState)wheelState={session,resume:wantsPlaying||session.player.isPlaying};
                clearTimeout(wheelTimer);
                wheelTimer=setTimeout(()=>{
                    const pending=wheelState;cancelWheelResume();
                    if(pending?.resume&&session===pending.session&&!document.hidden&&panel.hasAttribute('data-open'))void start();
                },180);
            }
            if (performance.now() - wheelAt < 45) return;
            wheelAt = performance.now();
            if (event.altKey) {
                const control = event.shiftKey ? effects : audio;
                control.value = Math.max(0,Math.min(100,Number(control.value)-direction*5));
                control.dispatchEvent(new Event('input',{bubbles:true}));
            } else if (event.ctrlKey || event.metaKey) {
                const maxZoom = Math.max(1, 3 * session.modDiff.preemptMs / 650);
                zoom = Math.min(maxZoom, Math.max(.5, zoom * (direction < 0 ? 1.5 : 1 / 1.5)));
                paint();
            } else if (event.shiftKey) {
                snap.value = Math.min(snapDivisors.length - 1, Math.max(0, Number(snap.value) + direction));
                updateSnap();
            } else {step(direction);if(wheelState?.resume)pauseButton.disabled=false;}
        }, { passive: false });
        function syncSpeedMods() {
            rateModHint.hidden=playbackRate===1;
            for(const mod of speeds){
                mod.disabled=playbackRate!==1;
                const message=mod.disabled?'Incompatible with playback rate that is not 100%':'';
                mod.parentElement.dataset.rateHint=message;
                mod.parentElement.tabIndex=mod.disabled?0:-1;
                mod.parentElement.setAttribute('aria-label',message?mod.dataset.speed+' · '+message:mod.dataset.speed);
            }
        }
        async function changeRate(rate) {
            const change = ++rateRequest;
            const oldRate=playbackRate;
            const oldMods=modControls.map(pressed);
            playbackRate = Number(rate.dataset.rate);
            for (const option of rates) option.setAttribute('aria-pressed', String(option === rate));
            globalThis.KmhMotion?.highlight(rate.parentElement, rate);
            syncSpeedMods();
            const removeSpeed=playbackRate!==1 && speeds.some(pressed);
            if(removeSpeed)for(const mod of speeds)mod.setAttribute('aria-pressed','false');
            if (!session && (!removeSpeed || !source)) return;
            const current = session;
            const rebuildId=removeSpeed?++generation:null;
            try {
                if(removeSpeed)await rebuild(current?mapTime():source.target,rebuildId);
                else await current.audioSync.setUserRate(playbackRate, preservePitch.checked);
            } catch {
                if(change===rateRequest && (!removeSpeed||rebuildId===generation)){
                    playbackRate=oldRate;
                    if(removeSpeed)modControls.forEach((mod,i)=>mod.setAttribute('aria-pressed',String(oldMods[i])));
                    status.textContent = 'Playback rate could not change. Try again.';
                }
            }
            if (change !== rateRequest || (removeSpeed&&rebuildId!==generation)) return;
            if(!removeSpeed&&current&&session===current)playbackRate=current.audioSync.userRate;
            if(session)session.renderer.options.userRate=playbackRate;
            syncSpeedMods();
            for (const option of rates) option.setAttribute('aria-pressed', String(Number(option.dataset.rate) === playbackRate));
            globalThis.KmhMotion?.highlight(rate.parentElement, rates.find(option => Number(option.dataset.rate) === playbackRate));
            paint();
        }
        for (const rate of rates) rate.addEventListener('click', () => changeRate(rate));
        preservePitch.addEventListener('change', () => changeRate(rates.find(pressed)));
        noteSpeed.addEventListener('input', () => {
            const value = Number(noteSpeed.value);
            setText(get('scroll-label'), String(value));
            if (!session || source.map.mode !== 3) return;
            session.renderer.options.maniaScrollSpeed = value;
            paint();
        });
        let volumeTimer, pendingVolumes={};
        const volume = (value, fallback) => typeof value === 'number' && Number.isFinite(value) ? Math.max(0,Math.min(100,value)) : fallback;
        function applyVolumes() {
            setText(get('music-level'),audio.value+'%');
            setText(get('effects-level'),effects.value+'%');
            session?.audioSync.setSongVolume(Number(audio.value)/100);
            session?.audioSync.setEffectsVolume(view.previewViewEffects.checked ? Number(effects.value)/100 : 0);
        }
        function applyViewOptions() {
            bpm.hidden = liveBpm.hidden = !view.previewViewBpm.checked;
            pp.hidden = !view.previewViewPp.checked;
            keyButtons.hidden = kps.hidden = autoLabel.hidden = !view.previewViewKeys.checked;
            score.closest('.kmh-editor-gauges').hidden = !view.previewViewScore.checked;
            clock.hidden = !view.previewViewProgress.checked;
            densitySeek.hidden = !view.previewViewDensity.checked;
            stage.toggleAttribute('data-hide-density', densitySeek.hidden);
            applyVolumes();
            if (!session) return;
            session.audioSync.setBeatmapHitsounds(view.previewViewBeatmapHitsounds.checked);
            session.renderer.options.editorWaveform = view.previewViewWaveform.checked && source.map.mode !== 0 && source.assets.songBuffer
                ? transport.songWaveform(source.assets.songBuffer) : undefined;
        }
        const viewPreference = chrome.storage.local.get(viewDefaults).then(values => {
            if (disposed) return;
            for (const [key, control] of Object.entries(view)) {
                if (!changedView.has(key)) control.checked = values[key] !== false;
            }
            applyViewOptions();
            paint();
        }).catch(() => {});
        for (const [key, control] of Object.entries(view)) control.addEventListener('change', () => {
            changedView.add(key);
            applyViewOptions();
            paint();
            chrome.storage.local.set({ [key]: control.checked }, () => {
                if (chrome.runtime.lastError) status.textContent = 'Could not save preview options for next time.';
            });
        });
        function savedVolumes() {
            audio.value=volume(window.modHelperSettings?.previewMusicVolume,70);
            effects.value=volume(window.modHelperSettings?.previewEffectsVolume,38);
            applyVolumes();
        }
        function saveVolumes(event) {
            volumeRevision++;
            pendingVolumes[event.target===audio?'previewMusicVolume':'previewEffectsVolume']=Number(event.target.value);
            applyVolumes();
            clearTimeout(volumeTimer);
            volumeTimer=setTimeout(persistVolumes,200);
        }
        function persistVolumes() {
            clearTimeout(volumeTimer);volumeTimer=null;
            const values=pendingVolumes;pendingVolumes={};
            if(!Object.keys(values).length)return;
            chrome.storage.local.set(values,()=>{
                if (chrome.runtime.lastError) status.textContent='Could not save volume. Your current tab still uses these levels.';
            });
        }
        savedVolumes();
        const changedVolumes=(changes,area)=>{
            if(area!=='local')return;
            if(changes.previewHumanAuto){
                humanRevision++;
                if(accurateGameplay!==(changes.previewHumanAuto.newValue===true)){
                    accurateGameplay=changes.previewHumanAuto.newValue===true;refreshHumanAuto();
                }
            }
            if(changes.previewMusicVolume||changes.previewEffectsVolume)volumeRevision++;
            if(changes.previewMusicVolume && pendingVolumes.previewMusicVolume===undefined)audio.value=volume(changes.previewMusicVolume.newValue,70);
            if(changes.previewEffectsVolume && pendingVolumes.previewEffectsVolume===undefined)effects.value=volume(changes.previewEffectsVolume.newValue,38);
            if(changes.previewMusicVolume||changes.previewEffectsVolume)applyVolumes();
            let updateView = false;
            for (const [key, control] of Object.entries(view)) {
                const change = changes[key];
                if (!change) continue;
                changedView.add(key);
                if (control.checked === (change.newValue !== false)) continue;
                control.checked = change.newValue !== false;
                updateView = true;
            }
            if (updateView) { applyViewOptions(); paint(); }
        };
        chrome.storage.onChanged.addListener(changedVolumes);
        audio.addEventListener('input',saveVolumes);
        effects.addEventListener('input',saveVolumes);
        audio.addEventListener('change',persistVolumes);
        effects.addEventListener('change',persistVolumes);
        background.addEventListener('change', () => {
            if (!session) return;
            session.renderer.options.showBackground = background.checked;
            paint();
        });
        storyboard.addEventListener('change', () => {
            if (!session) return;
            session.renderer.options.showStoryboard = storyboard.checked;
            session.audioSync.setStoryboardSamples(storyboard.checked);
            paint();
        });
        video.addEventListener('change', () => {
            if (!session) return;
            session.renderer.options.showVideo = video.checked;
            if (!session.player.isPlaying) seekTo(mapTime());
        });
        const fullscreen = get('fullscreen');
        fullscreen.hidden = !stage.requestFullscreen;
        fullscreen.addEventListener('click', () => {
            const result = document.fullscreenElement ? document.exitFullscreen() : stage.requestFullscreen();
            void result.catch(error => { status.textContent = 'Fullscreen unavailable. '+error.message; });
        });
        function escapeFullscreen(event) {
            if(event.key!=='Escape'||document.fullscreenElement!==stage)return;
            event.preventDefault();event.stopPropagation();
            void document.exitFullscreen().catch(()=>{status.textContent='Use the browser fullscreen control to exit.';});
        }
        document.addEventListener('keydown',escapeFullscreen,true);
        function visibility() { if (document.hidden) pause(); }
        document.addEventListener('visibilitychange', visibility);

        function releaseSession() {
            wantsPlaying=false;
            cancelAnimationFrame(raf);
            session?.audioSync.pause();
            session?.destroy();
            session = null;
            activeImport=null;
            seek.disabled = stop.disabled = play.disabled = pauseButton.disabled = true;
        }
        function closeMedia(assets) {
            assets?.background?.close();
            for (const image of assets?.storyboardImages.values() || []) image.bitmap.close();
        }
        function reset() {
            generation++;
            selection = null;
            selectionAt = null;
            cancelWheelResume();
            const pointer=dragSelection?.id;dragSelection=undefined;
            if(pointer!==undefined&&field.hasPointerCapture(pointer))field.releasePointerCapture(pointer);
            selectionBox.hidden=true;field.removeAttribute('data-selecting');updateSelectionTools();
            releaseSession();
            closeMedia(source?.assets);
            source = null;
            ppTargets = null;
            status.textContent = '';
        }

        async function estimate(mods, id) {
            ppTargets = null;
            setPP('…');
            try {
                const response = await chrome.runtime.sendMessage({
                    action: 'estimateBeatmapPerformance', text: source.text, mods: mods & ~(1 << 29),
                });
                if (id !== generation) return;
                const result = response?.data;
                if (!Number.isFinite(result?.pp) || !result.targets?.length) throw Error('No estimate');
                ppTargets = result.targets;
                pp.parentElement.title = '100% full-combo estimate at the playhead · full map ' + formatter.format(Math.round(result.pp)) + ' pp';
                maxCombo = Math.max(peakCombo, result.combo || 0);
                paint();
            } catch {
                if (id === generation) setPP('Unavailable');
            }
        }

        async function rebuild(target,id) {
            building++;
            try {return await prepareSession(target,id);}
            finally {building--;discardUnusedSkins();}
        }
        async function prepareSession(target, id) {
            const { assets, bytes, map, skin, imported } = source;
            const states = modControls.map(pressed);
            const mods = transport.modFlags(pressed(hidden), pressed(hardRock), playbackRate===1?speeds.find(pressed)?.dataset.speed:undefined, pressed(scoreV2), pressed(easy));
            const nextCanvas = document.createElement('canvas');
            nextCanvas.setAttribute('aria-hidden', 'true');
            nextCanvas.dataset.playfield = '';
            const humanized=map.mode===0&&accurateGameplay;
            const next = await engine.createPreview(nextCanvas, context, assets, bytes, skin, mods,{humanAutoplay:humanized});
            if (id !== generation) { next.destroy(); return; }
            try {
                let requested, keepPitch;
                do {
                    requested = playbackRate;
                    keepPitch = preservePitch.checked;
                    await next.audioSync.setUserRate(requested, keepPitch);
                } while (id === generation && (requested !== playbackRate || keepPitch !== preservePitch.checked));
            } catch (error) {
                next.destroy();
                throw error;
            }
            if (id !== generation) { next.destroy(); return; }
            const resume = (wantsPlaying || session?.player.isPlaying) && panel.hasAttribute('data-open') && !document.hidden;
            if (session) {
                target = mapTime();
                releaseSession();
            }
            canvas.replaceWith(nextCanvas);
            canvas = nextCanvas;
            session = next;
            autoLabel.textContent=humanized?'Auto v2':'Auto';
            autoLabel.toggleAttribute('data-auto-v2',humanized);
            keyOverlay.setAttribute('aria-label',humanized?'Auto v2 input (simulated)':'Auto input');
            activeImport=imported;
            session.renderer.options.editorSelection = selection;
            appliedMods = states;
            field.dataset.mode = String(session.renderer.mode);
            score.parentElement.title=pressed(scoreV2)?'ScoreV2 · 1M-base estimate using the preview engine’s standardised scoring; not exact stable SV2.':'Simulated ScoreV1';
            score.parentElement.querySelector('small').textContent=pressed(scoreV2)?'ScoreV2 ≈':'Score';
            syncSpeedMods();
            session.player.setClockFn(session.audioSync.clockFn);
            session.renderer.options.userRate = session.audioSync.userRate;
            noteSpeed.closest('label').hidden = map.mode !== 3;
            noteSpeed.disabled = map.mode !== 3;
            // Notes and snap lines share a projection. Keep its speed steady in playback time.
            session.renderer.options.scrollSpeed = 1 / session.speed;
            if (map.mode === 3) session.renderer.options.maniaScrollSpeed = Number(noteSpeed.value);
            session.renderer.options.showBackground = background.checked;
            session.renderer.options.showStoryboard = storyboard.checked;
            session.audioSync.setStoryboardSamples(storyboard.checked);
            session.renderer.options.showVideo = video.checked;
            total = Math.floor(session.timeMapper.toMapTime(session.player.durationMs));
            objectTimeline.parentElement.setAttribute('aria-valuemax', String(total));
            maxCombo = peakCombo = session.renderer.comboFrames.reduce((max, frame) => Math.max(max, frame.combo), 0);
            const keys = map.mode === 3 ? Array.from({ length: map.keys }, (_, i) => String(i + 1)) :
                map.mode === 2 ? ['←', '→', 'Dash'] : map.mode === 1 ? ['D1', 'K1', 'D2', 'K2'] : ['K1', 'K2'];
            keyButtons.replaceChildren(...keys.map((label, i) => {
                const key = document.createElement('span'); key.textContent = label; key.dataset.mask = String(1 << i); return key;
            }));
            lastCombo = 0;
            lastPaint = -Infinity;
            if (source.densityDuration !== total) {
                transport.drawDensity(density, map, total);
                source.densityDuration = total;
                const label = ['Density + aim', 'Hit density', 'Density + movement', 'Note density'][map.mode];
                setText(get('density-label'), label);
                densitySeek.title = label + ' · Relative intensity · Click to seek';
                densitySeek.setAttribute('aria-valuemax', String(total));
            }
            seek.max = total;
            transport.drawOverview(overview, map, total);
            for (const stat of ['od', 'ar', 'hp']) setText(get('map-' + stat), decimal.format(session.modDiff[stat]));
            const cs = get('map-cs');
            cs.parentElement.hidden = map.mode !== 0 && map.mode !== 2;
            if (!cs.parentElement.hidden) setText(cs, decimal.format(session.modDiff.cs));
            seek.disabled = stop.disabled = play.disabled = false;
            const layers = [
                assets.songBuffer ? 'Song audio' : 'Silent preview',
                assets.background && 'background',
                assets.storyboardImages.size && 'storyboard',
                session.videoStatus.kind === 'playable' && 'video',
            ].filter(Boolean);
            status.textContent = layers.join(' · ');
            if (!assets.songBuffer) status.textContent += '. Open the matching .osz for song audio.';
            else if (session.videoStatus.kind === 'unsupported') {
                status.textContent += '. ' + session.videoStatus.ext.slice(1).toUpperCase() + ' video needs a browser-compatible copy.';
            } else if (session.videoStatus.kind === 'not-loaded') {
                status.textContent += '. Map video is unavailable in this browser or archive.';
            }
            if (assets.songBuffer && (mods & 64)) {
                status.textContent += (mods & 512) ? ' · Nightcore pitch' :
                    session.audioSync.songPitchPreserved ? ' · Double Time pitch preserved' :
                    ' · Double Time without pitch correction';
            }
            applyViewOptions();
            const position = seekTo(target);
            void estimate(mods, id);
            if (resume) void start();
            return position;
        }

        for (const control of modControls) control.addEventListener('click', () => {
            if(control.disabled)return;
            const next = !pressed(control);
            if (speeds.includes(control)) for (const option of speeds) option.setAttribute('aria-pressed', 'false');
            if (next && control === easy) hardRock.setAttribute('aria-pressed', 'false');
            if (next && control === hardRock) easy.setAttribute('aria-pressed', 'false');
            control.setAttribute('aria-pressed', String(next));
            if (!source) return;
            const id = ++generation;
            status.textContent = 'Applying mods…';
            void rebuild(mapTime(), id).catch(() => {
                if (id !== generation) return;
                modControls.forEach((button, index) => button.setAttribute('aria-pressed', String(appliedMods[index])));
                status.textContent = 'Could not apply these mods.';
            });
        });

        async function changeSkin(choice, imported=customSkin, warnings=[]) {
            const revision=++skinRevision;
            const oldChoice=selectedSkin,oldCustom=customSkin;
            skinImport.hidden=choice!=='custom';
            if(choice==='custom'&&!imported){skinStatus.textContent='Choose a .osk. The current skin stays active until it loads.';return;}
            skinStatus.textContent='Applying skin…';
            let targetSource,previous,previousImport,appliedSource=false;
            try {
                let base;
                do {
                    targetSource=source;
                    base=await baseSkin(choice==='custom'?'default':choice,targetSource?.map.mode??0);
                } while(!disposed&&revision===skinRevision&&source!==targetSource);
                if(disposed||revision!==skinRevision)return;
                previous=source?.skin;previousImport=source?.imported;
                selectedSkin=choice;customSkin=imported;
                if(source) {
                    let next=engine.buildSkin(base,choice==='custom'?imported:undefined,{mode:source.map.mode});
                    const palette = source.palette;
                    if(palette.length)next={...next,config:{...next.config,comboColors:palette}};
                    source.skin=next;source.imported=choice==='custom'?imported:undefined;
                    appliedSource=true;
                    await rebuild(mapTime(),++generation);
                }
                if(disposed||revision!==skinRevision)return;
                skinSelect.value=choice;
                skinStatus.textContent=choice==='custom' ? customSkinCaption(imported,source?.map.mode??0)+' '+warnings.join(' ') :
                    skinCaption(choice);
                if(choice!=='custom')chrome.storage.local.set({previewSkinPreset:choice},()=>{
                    if(chrome.runtime.lastError)skinStatus.textContent+=' Could not save the preset preference.';
                });
            } catch(error) {
                if(revision!==skinRevision)return;
                selectedSkin=oldChoice;customSkin=oldCustom;skinSelect.value=oldChoice;
                if(appliedSource&&source===targetSource){source.skin=previous;source.imported=previousImport;}
                skinStatus.textContent='Could not apply skin. '+error.message;
            } finally {discardUnusedSkins();}
        }
        skinSelect.addEventListener('change',()=>void changeSkin(skinSelect.value));
        skinFile.addEventListener('change',async()=>{
            const file=skinFile.files[0];if(!file)return;
            const revision=++skinRevision;
            skinStatus.textContent='Reading skin locally…';
            try {
                if(file.size>engine.previewSkinLimit)throw Error('Choose a .osk up to 64 MB.');
                const result=await engine.loadPreviewSkin(await file.arrayBuffer());
                ownedSkins.add(result.skin);
                if(disposed||revision!==skinRevision){discardUnusedSkins();return;}
                await changeSkin('custom',result.skin,result.warnings);
            } catch(error) {if(!disposed&&revision===skinRevision)skinStatus.textContent=error.message;}
            finally {skinFile.value='';}
        });
        get('remove-skin').addEventListener('click',async()=>{
            await changeSkin('default');
            if(selectedSkin==='default'){customSkin=null;discardUnusedSkins();skinImport.hidden=true;}
        });

        function interruptedAudio() {
            if(context.state==='running'||context.state==='closed'||!session||(!wantsPlaying&&!session.player.isPlaying))return;
            pause();
            status.textContent='Audio was interrupted. Press Play to resume.';
        }
        get('gameplay-settings').addEventListener('click',()=>window.KmhOpenSettings?.(get('gameplay-settings'),'viewer'));
        function refreshHumanAuto() {
            if(source?.map.mode===0){
                const id=++generation;
                void rebuild(mapTime(),id).catch(()=>{if(id===generation)status.textContent='Could not change the gameplay setting. Try again.';});
            }
        }

        async function load(files, bytes, target, map) {
            reset();
            const id = generation;
            if(!context){context=new AudioContext();context.addEventListener('statechange',interruptedAudio);}
            await Promise.all([skinPreference, viewPreference]);
            if (disposed || id !== generation) return;
            const assets = await engine.loadPreviewMedia(files, bytes, context);
            if (id !== generation) { closeMedia(assets); return; }
            let base,choice,imported,revision;
            do {
                revision=skinRevision;choice=selectedSkin;imported=customSkin;
                base=await baseSkin(choice==='custom'?'default':choice,map.mode);
            } while(!disposed && id===generation && revision!==skinRevision);
            if (disposed || id !== generation) {closeMedia(assets);return;}
            skinStatus.textContent=choice==='custom'?customSkinCaption(imported,map.mode):skinCaption(choice);
            const text = decoder.decode(bytes);
            const palette = map.mode === 0 || map.mode === 2 ? transport.comboPalette(text) : [];
            if (map.mode === 2 && !palette.length) palette.push('#ff8d88', '#ffd28b', '#77d8ff', '#b4e783');
            const composed=engine.buildSkin(base,choice==='custom'?imported:undefined,{mode:map.mode});
            const skin = palette.length ? { ...composed, config: { ...composed.config, comboColors: palette } } : composed;
            zoom = 1;
            source = { assets, bytes, map, skin, text, target, palette, imported:choice==='custom'?imported:undefined };
            beats = map.timing.filter(point => point.red && Number.isFinite(point.length) && point.length > 0);
            source.editorBeats=beats.map(point=>({time:point.time,beatLength:point.length,meter:point.meter||4}));
            return rebuild(target, id);
        }

        function dispose() {
            disposed = true;
            cancelWheelResume();
            layoutObserver.disconnect();
            if(volumeTimer)persistVolumes();
            chrome.storage.onChanged.removeListener(changedVolumes);
            reset();
            customSkin=null;
            discardUnusedSkins();
            document.removeEventListener('visibilitychange', visibility);
            document.removeEventListener('keydown',escapeFullscreen,true);
            context?.removeEventListener('statechange',interruptedAudio);
            if (context) void context.close().catch(() => {});
        }
        function highlight(indices, time, firstTime) {
            selection = new Set(source.map.objects.filter(object => indices.has(object.index)).map(object => object.sourceIndex));
            selectionAt = time;
            firstSelected = firstTime;
            if (session) session.renderer.options.editorSelection = selection;
        }
        return { load, reset, seekTo, highlight, pause, resume: start, playing: () => wantsPlaying || Boolean(session?.player.isPlaying), time: mapTime, hasSong: () => Boolean(source?.assets.songBuffer), dispose };
    }

    window.KmhBeatmapPlayer = { mount, readArchive, completeAudio, chartEntries, metadata };
})();
