(() => {
    'use strict';

    const fileApi = window.KmhBeatmapFile;
    const radius = 2000;
    const previewLimit = 120;
    const media = window.KmhBeatmapPlayer;
    const encode = new TextEncoder();
    const decode = new TextDecoder();
    const modes = ['osu', 'taiko', 'fruits', 'mania'];
    // osu!'s star difficulty palette: https://github.com/ppy/osu/blob/master/osu.Game/Graphics/OsuColour.cs
    const starBackgrounds = [
        [0.1, 0x4290fb], [1.25, 0x4fc0ff], [2, 0x4fffd5], [2.5, 0x7cff4f], [3.3, 0xf6f05c],
        [4.2, 0xff8068], [4.9, 0xff4e6f], [5.8, 0xc645b8], [6.7, 0x6563de], [7.7, 0x18158e], [9, 0x000000],
    ];
    const starForegrounds = [[9, 0xf6f05c], [9.9, 0xff8068], [10.6, 0xff4e6f], [11.5, 0xc645b8], [12.4, 0x6563de]];
    function starColor(rating, stops) {
        const end = stops.findIndex(([point]) => point >= rating);
        const hex = color => '#' + color.toString(16).padStart(6, '0');
        if (end < 1) return hex(stops[end === 0 ? 0 : stops.length - 1][1]);
        const [lo, start] = stops[end - 1], [hi, finish] = stops[end];
        const blend = (rating - lo) / (hi - lo);
        const rgb = [16, 8, 0].map(shift => {
            const a = (start >> shift) & 255, b = (finish >> shift) & 255;
            return Math.round(((1 - blend) * a ** 2.2 + blend * b ** 2.2) ** (1 / 2.2));
        });
        return 'rgb(' + rgb.join(', ') + ')';
    }
    const starRating = new Intl.NumberFormat(document.documentElement.lang || undefined, {
        minimumFractionDigits: 2, maximumFractionDigits: 2, roundingMode: 'floor',
    });
    const icon = name => '<i class="' + name + '" aria-hidden="true"></i>';
    let active;

    const beatmapSet = () => /^\/beatmapsets\/(\d+)(?:\/discussion(?:\/|$)|\/?$)/.exec(location.pathname)?.[1];
    function selectedDifficulty() {
        if(!/^\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(location.pathname)) {
            const selected=document.querySelector('.beatmapset-beatmap-picker__beatmap--active[href]');
            const fromPicker=selected?.getAttribute('href')?.match(/#(?:osu|taiko|fruits|mania)\/(\d+)/)?.[1];
            const fromHash=location.hash?.match(/^#(?:osu|taiko|fruits|mania)\/(\d+)/)?.[1];
            return Number(fromPicker||fromHash)||null;
        }
        const fromPath = /\/discussion\/(\d+)(?:\/|$)/.exec(location.pathname)?.[1];
        const selected = document.querySelector('.beatmap-discussions-header-top .select-options__bg-link--selected[data-id]') ||
            document.querySelector('.beatmap-list__item--current[data-id], .beatmap-list__item--selected[data-id]');
        return Number(selected?.dataset.id || fromPath) || null;
    }

    function make(tag, text, cls) {
        const node = document.createElement(tag);
        if (text != null) node.textContent = text;
        if (cls) node.className = cls;
        return node;
    }

    function timeLabel(ms) {
        return (ms < 0 ? '−' : '') + window.KmhWorkspace.formatTimestamp(Math.round(Math.abs(ms)));
    }

    function button(text, action, cls) {
        const node = make('button', text, cls);
        node.type = 'button';
        node.addEventListener('click', action);
        return node;
    }

    function difficulties() {
        try {
            const set = JSON.parse(document.getElementById('json-beatmapset')?.textContent);
            if (Number(set.id) !== Number(location.pathname.match(/^\/beatmapsets\/(\d+)/)?.[1])) return [];
            const maps = new Map();
            for (const map of set.beatmaps || []) {
                const id = Number(map.id);
                if (Number.isSafeInteger(id) && id > 0 && map.deleted_at == null && !map.convert &&
                    typeof map.version === 'string' && map.version.trim() && modes.includes(map.mode)) maps.set(id, { ...map, id });
            }
            return [...maps.values()].sort((a, b) => (b.difficulty_rating || 0) - (a.difficulty_rating || 0));
        } catch { return []; }
    }

    function create(anchor) {
        const route = beatmapSet();
        let nativeDifficulty = selectedDifficulty();
        let pendingInfoSelection;
        const onInfoPage = () => location.pathname.replace(/\/$/, '') === '/beatmapsets/' + route;
        const infoDifficultyLink = ({ mode, id }) =>
            document.querySelector('.beatmapset-beatmap-picker__beatmap[href="#' + mode + '/' + id + '"]');

        function selectInfoDifficulty(entry) {
            pendingInfoSelection = null;
            if (!onInfoPage()) return;
            if (selectedDifficulty() === entry.id) {
                nativeDifficulty = entry.id;
                return;
            }
            const link = infoDifficultyLink(entry);
            if (link) {
                nativeDifficulty = entry.id;
                link.click();
                return;
            }
            const modeTab = document.querySelector('.game-mode-link[data-mode="' + entry.mode + '"][href="#' + entry.mode + '"]');
            if (modeTab) {
                pendingInfoSelection = { entry, until: performance.now() + 1500 };
                modeTab.click();
                queueMicrotask(() => {
                    if (pendingInfoSelection?.entry === entry && infoDifficultyLink(entry)) selectInfoDifficulty(entry);
                });
            }
        }

        const panel = make('aside', null, 'kmh-beatmap-toolkit');
        panel.id = 'kmh-preview-drawer';
        panel.setAttribute('data-turbo-temporary', '');
        panel.setAttribute('aria-labelledby', 'kmh-preview-title');
        panel.inert = true;
        const launcher = button(null, () => setOpen(!isOpen(), launcher), 'kmh-toolkit-launch');
        launcher.setAttribute('data-turbo-temporary', '');
        launcher.setAttribute('aria-controls', panel.id);
        launcher.setAttribute('aria-expanded', 'false');
        launcher.innerHTML = `
            <span>Beatmap preview</span>
            <span class="kmh-toolkit-state" data-load-state></span>
            <i class="kmh-toolkit-chevron" aria-hidden="true"></i>`;
        const tab = button(null, () => setOpen(true, tab), 'kmh-toolkit-tab');
        tab.setAttribute('data-turbo-temporary', '');
        tab.setAttribute('aria-controls', panel.id);
        tab.setAttribute('aria-expanded', 'false');
        tab.setAttribute('aria-label', 'Open beatmap preview');
        tab.title = 'Open beatmap preview';
        tab.innerHTML = icon('fas fa-film') + '<i class="kmh-toolkit-chevron" aria-hidden="true"></i>';
        panel.innerHTML = `
            <div class="kmh-toolkit-header">
                <button type="button" data-move-preview aria-label="Move or resize preview" title="Drag to move. Arrow keys move; Shift+arrow keys resize.">${icon('fas fa-grip-vertical')}</button>
                <strong id="kmh-preview-title">Beatmap preview</strong>
                <button type="button" data-minimize-preview aria-label="Minimize preview" title="Minimize preview (pauses playback)">${icon('fas fa-window-minimize')}</button>
                <button type="button" data-maximize-preview aria-label="Maximize preview" title="Maximize within page">${icon('fas fa-window-maximize')}</button>
                <button type="button" data-reset-preview aria-label="Reset preview position" title="Reset size and position">${icon('fas fa-compress-arrows-alt')}</button>
                <button type="button" data-drawer-close aria-label="Close beatmap preview" title="Close preview">${icon('fas fa-times')}</button>
            </div>
            <button type="button" data-resize-preview aria-label="Resize preview" title="Drag to resize. Arrow keys resize.">${icon('fas fa-grip-lines')}</button>
            <div class="kmh-toolkit-body">
                <div class="kmh-toolkit-sources">
                    <div class="kmh-map-picker" data-picker hidden>
                        <div class="kmh-map-modes" role="group" aria-label="Filter difficulties by mode" data-modes></div>
                        <div class="kmh-map-diffs" role="group" aria-label="Difficulties" data-difficulties></div>
                    </div>
                    <details class="kmh-map-import" data-import>
                        <summary>${icon('fas fa-folder-open')} Open beatmap</summary>
                        <div>
                            <form data-beatmap-id>
                                <label>Beatmap ID<input name="beatmap" inputmode="numeric" pattern="[0-9]+" placeholder="e.g. 5936139" required></label>
                                <button type="submit" aria-label="Load" title="Load beatmap">${icon('fas fa-search')}</button>
                            </form>
                            <label>Local .osu or .osz <input type="file" accept=".osu,.osz" data-file aria-label="Open a local beatmap"></label>
                        </div>
                    </details>
                </div>
                <div data-results hidden>
                    <div class="kmh-player-heading">
                        <h3 data-song-title></h3>
                        <p data-map-title></p>
                        <p data-status role="status"></p>
                    </div>
                    <section class="kmh-player">
                        <div class="kmh-player-stage">
                            <div class="kmh-player-transport">
                                <div class="kmh-editor-time">
                                    <strong data-play-time>00:00:000</strong><small><span data-duration></span> <span data-bpm></span></small>
                                </div>
                                <div class="kmh-editor-buttons">
                                    <button type="button" data-play disabled aria-label="Play" title="Play (Space)"><i class="fas fa-play" aria-hidden="true"></i></button>
                                    <button type="button" data-pause disabled aria-label="Pause" title="Pause (Space)"><i class="fas fa-pause" aria-hidden="true"></i></button>
                                    <button type="button" data-stop disabled aria-label="Stop" title="Stop"><i class="fas fa-stop" aria-hidden="true"></i></button>
                                    <button type="button" aria-label="Gameplay fullscreen" title="Gameplay fullscreen (Esc exits fullscreen)" data-fullscreen><i class="fas fa-expand" aria-hidden="true"></i></button>
                                </div>
                                <div class="kmh-editor-rates" role="group" aria-label="Playback rate">
                                    <button type="button" data-rate="1" aria-label="100% playback rate" aria-pressed="true">100%</button>
                                    <button type="button" data-rate=".75" aria-label="75% playback rate" aria-pressed="false">75%</button>
                                    <button type="button" data-rate=".5" aria-label="50% playback rate" aria-pressed="false">50%</button>
                                    <button type="button" data-rate=".25" aria-label="25% playback rate" aria-pressed="false">25%</button>
                                    <label class="kmh-rate-pitch" title="Keep the song in its original key while slowing down"><input type="checkbox" data-preserve-pitch> Preserve pitch</label>
                                </div>
                                <label class="kmh-snap-control"><span>Snap <output data-snap-label>1/4</output></span>
                                    <input type="range" min="0" max="8" step="1" value="4" data-snap aria-label="Beat snap divisor" aria-valuetext="1/4">
                                </label>
                            </div>
                            <div class="kmh-editor-strip">
                                <div class="kmh-editor-mods" role="group" aria-label="Preview mods">
                                    <button type="button" data-mod-hd aria-label="HD" aria-pressed="false" title="Hidden"><span class="mod mod--type-DifficultyIncrease" aria-hidden="true"><span class="mod__icon mod__icon--HD" data-acronym="HD"></span></span><span class="kmh-mod-fallback" aria-hidden="true">HD</span></button>
                                    <button type="button" data-mod-hr aria-label="HR" aria-pressed="false" title="Hard Rock"><span class="mod mod--type-DifficultyIncrease" aria-hidden="true"><span class="mod__icon mod__icon--HR" data-acronym="HR"></span></span><span class="kmh-mod-fallback" aria-hidden="true">HR</span></button>
                                    <span class="kmh-speed-mod"><button type="button" data-speed="DT" aria-label="DT" aria-pressed="false" title="Double Time"><span class="mod mod--type-DifficultyIncrease" aria-hidden="true"><span class="mod__icon mod__icon--DT" data-acronym="DT"></span></span><span class="kmh-mod-fallback" aria-hidden="true">DT</span></button></span>
                                    <span class="kmh-speed-mod"><button type="button" data-speed="NC" aria-label="NC" aria-pressed="false" title="Nightcore"><span class="mod mod--type-DifficultyIncrease" aria-hidden="true"><span class="mod__icon mod__icon--NC" data-acronym="NC"></span></span><span class="kmh-mod-fallback" aria-hidden="true">NC</span></button></span>
                                    <span class="kmh-speed-mod"><button type="button" data-speed="HT" aria-label="HT" aria-pressed="false" title="Half Time"><span class="mod mod--type-DifficultyReduction" aria-hidden="true"><span class="mod__icon mod__icon--HT" data-acronym="HT"></span></span><span class="kmh-mod-fallback" aria-hidden="true">HT</span></button></span>
                                    <button type="button" data-mod-ez aria-label="EZ" aria-pressed="false" title="Easy"><span class="mod mod--type-DifficultyReduction" aria-hidden="true"><span class="mod__icon mod__icon--EZ" data-acronym="EZ"></span></span><span class="kmh-mod-fallback" aria-hidden="true">EZ</span></button>
                                    <button type="button" data-mod-sv2 aria-label="ScoreV2" aria-pressed="false" title="ScoreV2 · 1M-base preview estimate"><span class="mod mod--type-Fun" aria-hidden="true"><span class="mod__icon mod__icon--SV2" data-acronym="SV2"></span></span><span class="kmh-mod-fallback" aria-hidden="true">V2</span></button>
                                    <small class="kmh-rate-mod-hint" data-rate-mod-hint hidden>DT, NC and HT need 100% playback rate</small>
                                </div>
                                <label class="kmh-note-speed" hidden>Mania speed <input type="range" min="1" max="40" step="1" value="20" data-scroll-speed aria-label="Mania scroll speed"><output data-scroll-label>20</output></label>
                                <div class="kmh-map-stats">
                                    <span title="Overall difficulty">OD <b data-map-od>—</b></span>
                                    <span title="Approach rate">AR <b data-map-ar>—</b></span>
                                    <span title="Circle size" hidden>CS <b data-map-cs>—</b></span>
                                    <span title="HP drain">HP <b data-map-hp>—</b></span>
                                    <span class="kmh-max-combo" title="Maximum combo for this difficulty"><i class="fas fa-link" aria-hidden="true"></i> Max combo <b data-max-combo>—</b></span>
                                </div>
                                <details class="kmh-editor-options">
                                    <summary aria-label="Audio and display" title="Audio and display">${icon('fas fa-sliders-h')} <span>Options</span></summary>
                                    <div class="kmh-player-media">
                                        <label>Skin <select data-skin aria-label="Preview skin"><option value="default">Default (osu! legacy)</option><option value="lazer">Karin's Discussion Skin</option><option value="custom">Custom .osk</option></select></label>
                                        <div class="kmh-skin-import" data-skin-import hidden><label>Choose .osk (up to 64 MB)<input type="file" accept=".osk" data-skin-file aria-label="Import custom skin"></label><button type="button" data-remove-skin>Remove custom skin</button></div>
                                        <p data-skin-status role="status">Default uses official legacy gameplay textures. Custom skins stay in this preview session.</p>
                                        <label>${icon('fas fa-music')} Music <input type="range" min="0" max="100" value="70" data-volume aria-label="Music"><output data-music-level>70%</output></label>
                                        <label>${icon('fas fa-volume-up')} Effects <input type="range" min="0" max="100" value="38" data-effects aria-label="Effects"><output data-effects-level>38%</output></label>
                                        <fieldset class="kmh-view-options">
                                            <legend>Sound</legend>
                                            <label><input type="checkbox" data-view-option="Effects" checked> Play hitsounds and effects</label>
                                            <label><input type="checkbox" data-view-option="BeatmapHitsounds" checked> Use beatmap hitsounds</label>
                                        </fieldset>
                                        <fieldset class="kmh-view-options">
                                            <legend>Display</legend>
                                            <label><input type="checkbox" data-view-option="Bpm" checked> BPM</label>
                                            <label><input type="checkbox" data-view-option="Pp" checked> PP estimate</label>
                                            <label><input type="checkbox" data-view-option="Waveform" checked> Audio waveform</label>
                                            <label><input type="checkbox" data-view-option="Density" checked> Density graph</label>
                                            <label><input type="checkbox" data-view-option="Keys" checked> Key overlay</label>
                                            <label><input type="checkbox" data-view-option="Score" checked> Score and combo</label>
                                            <label><input type="checkbox" data-view-option="Progress" checked> Progress and breaks</label>
                                        </fieldset>
                                        <label>RC level <select data-rc-tier aria-label="RC difficulty level"></select></label>
                                        <p data-rc-guess role="status"></p>
                                        <button type="button" data-gameplay-settings><i class="fas fa-sliders-h" aria-hidden="true"></i> Gameplay settings</button>
                                        <label><input type="checkbox" data-background checked> Background</label>
                                        <label><input type="checkbox" data-storyboard checked> Storyboard</label>
                                        <label><input type="checkbox" data-video checked> Video</label>
                                    </div>
                                </details>
                            </div>
                            <form data-position>
                                <button type="button" data-step="-1" aria-label="Previous 2 seconds" title="Back 2 seconds">${icon('fas fa-step-backward')}</button>
                                <label>Timestamp <input name="time" placeholder="00:00:000" required></label>
                                <button type="submit" aria-label="Show" title="Jump to timestamp">${icon('fas fa-arrow-right')}</button>
                                <button type="button" data-step="1" aria-label="Next 2 seconds" title="Forward 2 seconds">${icon('fas fa-step-forward')}</button>
                                <a data-editor title="Open in osu! editor" aria-label="Open in osu! editor">${icon('fas fa-external-link-alt')} <span>osu! editor</span></a>
                            </form>
                                <div class="kmh-object-timeline" tabindex="0" role="slider" aria-label="Object timeline" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0"><canvas width="1280" height="90" data-object-timeline aria-hidden="true"></canvas></div>
                            <div class="kmh-editor-screen">
                                <div class="kmh-editor-overview" data-density-rail tabindex="0" role="slider" aria-orientation="vertical" aria-label="Map overview" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0">
                                    <canvas width="144" height="480" data-density aria-hidden="true"></canvas>
                                    <span aria-hidden="true" data-density-playhead></span>
                                    <small data-density-label aria-hidden="true"></small>
                                </div>
                                <div class="kmh-editor-field" tabindex="0" aria-label="Preview playfield">
                                    <canvas width="1280" height="720" data-playfield aria-hidden="true"></canvas>
                                    <div class="kmh-editor-gauges">
                                        <div class="kmh-editor-combo" title="Current combo"><b data-combo>0×</b></div>
                                        <div class="kmh-editor-score">
                                            <div title="Simulated ScoreV1"><small>Score</small><b data-score>00000000</b></div>

                                        </div>
                                    </div>
                                    <div class="kmh-preview-clock" data-clock aria-label="Map progress"></div>
                                    <div class="kmh-live-bpm" data-live-bpm aria-label="Current section BPM"></div>
                                    <div class="kmh-selection-box" data-selection-box hidden></div>
                                    <div class="kmh-preview-break" data-break hidden><strong data-break-label></strong><div class="kmh-break-track" role="progressbar" aria-label="Break remaining" aria-valuemin="0" aria-valuemax="0" aria-valuenow="0"><span data-break-progress></span></div></div>
                                    <button type="button" class="kmh-skip-intro" data-skip-intro hidden>Skip intro ${icon('fas fa-forward')}</button>
                                    <div class="kmh-keystrokes" aria-label="Auto input"><b data-pp title="Accumulated full-combo pp estimate">—</b><span data-auto-label>Auto</span><div data-key-buttons></div><small data-kps>0 KPS</small></div>
                                </div>
                            </div>
                            <div class="kmh-bottom-overview">
                                <div class="kmh-editor-timeline" title="Song overview · Orange: timing changes · Green: object density and inherited points · Amber bars: breaks">
                                    <canvas width="800" height="32" data-overview aria-hidden="true"></canvas>
                                    <input type="range" min="0" value="0" step="1" aria-label="Seek playback" data-seek disabled>
                                </div>
                            </div>
                        </div>
                        <div class="kmh-preview-media-status">
                            <div class="kmh-selection-tools" data-selection-tools hidden><strong data-selection-count></strong><button type="button" data-copy-selection title="Ctrl+C">Copy selection</button><button type="button" data-copy-selection-time title="Ctrl+Shift+C">Copy time</button><button type="button" data-clear-selection>Clear</button><textarea data-selection-copy hidden aria-label="Selected object reference" readonly></textarea></div>
                            <p data-player-status aria-live="polite"></p>
                            <button type="button" data-retry-media hidden>Retry audio</button>
                        </div>
                        <p class="kmh-preview-selection" data-selection role="status" hidden></p>
                        <details><summary data-nearby></summary><ul data-objects></ul></details>
                    </section>
                    <details class="kmh-toolkit-timing"><summary>Timing &amp; hitsounds <small data-timing-count></small></summary><ul data-timing></ul></details>
                    <details class="kmh-toolkit-timing" data-pattern-checks hidden>
                        <summary>Possible RC issues <small data-pattern-count></small></summary>
                        <p class="kmh-criteria-context">Check these against the linked rule and the music. Rhythm references use 180 BPM and the local timing section. This covers a few technical checks, not the whole RC.</p>
                        <ul data-patterns></ul>
                    </details>
                </div>
            </div>`;
        const state = launcher.querySelector('[data-load-state]');
        const closeButton = panel.querySelector('[data-drawer-close]');
        const windowControls = window.KmhPreviewWindow.bind(panel, () => {
            player.pause();
            if (transition) transition.playing = false;
        });
        const selectionStatus = panel.querySelector('[data-selection]');
        const picker = panel.querySelector('[data-picker]');
        const modeButtons = picker.querySelector('[data-modes]');
        const mapButtons = picker.querySelector('[data-difficulties]');
        const localFile = panel.querySelector('[data-file]');
        const status = panel.querySelector('[data-status]');
        const results = panel.querySelector('[data-results]');
        const mapSections = results.querySelectorAll(':scope > section, :scope > details');
        const mapStats = results.querySelectorAll('.kmh-map-stats b');
        const retryMedia = panel.querySelector('[data-retry-media]');
        const songTitle = panel.querySelector('[data-song-title]');
        const mapTitle = panel.querySelector('[data-map-title]');
        const form = panel.querySelector('[data-position]');
        const lookup = panel.querySelector('[data-beatmap-id]');
        const lookupId = lookup.elements.namedItem('beatmap');
        const input = form.elements.namedItem('time');
        const editor = form.querySelector('[data-editor]');
        let maps = difficulties();
        const player = media.mount(panel.querySelector('.kmh-player'), timeLabel, target => preview(target, false), inspectObject);
        let map, time, requestId = 0, request, localArchive = null, localCharts = [], archiveCache = null;
        let filterMode, selected, onlineId, pendingPattern, highlighted, returnFocus, transition,
            started = false, disposed = false;
        const criteriaTier = panel.querySelector('[data-rc-tier]');
        function renderChecks() {
            if (!map) return;
            const findings = window.KmhCriteriaChecks.review(map, criteriaTier.value);
            const checks = panel.querySelector('[data-pattern-checks]');
            checks.hidden = findings.length === 0;
            checks.querySelector('[data-pattern-count]').textContent = findings.length;
            renderRows('[data-patterns]', findings, '');
        }
        criteriaTier.addEventListener('change', () => {
            panel.querySelector('[data-rc-guess]').textContent='Manual RC level · '+criteriaTier.selectedOptions[0].textContent+'. Check the patterns against RC.';
            renderChecks();
        });

        function preview(target, movePlayer = true) {
            time = Math.max(0, target);
            if (movePlayer) time = player.seekTo(time) ?? time;
            input.value = timeLabel(time);
            editor.href = 'osu://edit/' + input.value;
            const objects = fileApi.nearby(map, time, radius);
            panel.querySelector('[data-nearby]').textContent = objects.length + ' nearby objects';
            const rows = objects.slice(0, previewLimit).map(object => {
                const position = map.mode === 0 ? ' · x ' + object.x + ', y ' + object.y :
                    map.mode === 2 && object.kind !== 'spinner' ? ' · x ' + object.x : '';
                const row = make('li');
                const inspect = button(timeLabel(object.time) + ' · ' + object.label + position +
                    (object.end > object.time ? ' until ' + timeLabel(object.end) : ''), () => inspectObject(object.index));
                inspect.dataset.inspectObject = object.index;
                row.append(inspect);
                if (highlighted?.has(object.index)) row.setAttribute('data-selected-object', '');
                return row;
            });
            if (objects.length > previewLimit) rows.push(make('li', 'Showing the first ' + previewLimit + ' objects.'));
            panel.querySelector('[data-objects]').replaceChildren(...rows);
        }

        function inspectObject(index) {
            const note = map?.objects.find(note => note.index === index);
            if (!note) return;
            const restoreFocus=document.activeElement?.matches('[data-inspect-object]');
            player.pause();
            highlighted = new Set([index]);
            player.highlight(highlighted, note.time, note.time);
            selectionStatus.hidden = false;
            const position = map.mode === 3 ? ' · Column ' + (note.lane + 1) : map.mode === 1 ?
                ' · ' + (note.lane ? 'Kat' : 'Don') : ' · x ' + note.x + (map.mode === 0 ? ', y ' + note.y : '');
            selectionStatus.textContent = timeLabel(note.time) + ' · ' + note.label + position +
                (note.end > note.time ? ' · ' + Math.round(note.end - note.time) + ' ms' : '') + ' · Selected locally';
            preview(note.time);
            if(restoreFocus)panel.querySelector('[data-inspect-object="'+index+'"]').focus({preventScroll:true});
        }

        function showPattern(timestamp, text) {
            const notes = fileApi.selectPattern(map, timestamp, text);
            highlighted = new Set(notes.map(note => note.index));
            selectionStatus.hidden = !notes.length;
            selectionStatus.textContent = notes.length ? notes.length + (notes.length === 1 ? ' note selected' : ' notes selected') : '';
            player.highlight(highlighted, timestamp, notes[0]?.time);
            preview(timestamp);
        }

        function renderRows(selector, rows, empty) {
            const list = panel.querySelector(selector);
            list.replaceChildren();
            if (!rows.length) {
                list.append(make('li', empty));
                return;
            }
            function appendPage(start) {
                const items = rows.slice(start, start + 80).map(({ time: rowTime, label, url }) => {
                    const li = make('li');
                    const show = button(timeLabel(rowTime), () => {
                        preview(rowTime);
                        input.focus();
                    }, 'kmh-toolkit-time');
                    show.disabled = rowTime < 0;
                    li.append(show, make('span', label));
                    if (url) {
                        const reference = make('a', 'RC');
                        reference.href = url; reference.target = '_blank'; reference.rel = 'noopener noreferrer';
                        reference.title = 'Read the relevant Ranking Criteria';
                        li.append(reference);
                    }
                    return li;
                });
                list.append(...items);
                const next = start + items.length;
                if (next < rows.length) {
                    const control = make('li');
                    control.append(button('Show more (' + (rows.length - next) + ')', () => {
                        control.remove();
                        appendPage(next);
                    }));
                    list.append(control);
                }
                if (start) items.find(item => !item.firstChild.disabled)?.firstChild.focus();
            }
            appendPage(0);
        }

        async function load(source, onMissing, continuing = false) {
            const intent = continuing ? transition || {time:player.time(), playing:player.playing()} : {time:0, playing:false};
            transition = intent;
            request?.abort();
            request = new AbortController();
            const signal = request.signal;
            const id = ++requestId;
            player.reset();
            map = null;
            highlighted = null;
            selectionStatus.hidden = true;
            results.hidden = false;
            results.setAttribute('data-pending', '');
            for (const section of mapSections) section.inert = true;
            for (const stat of mapStats) stat.textContent = '—';
            retryMedia.hidden = true;
            state.textContent = 'Loading…';
            launcher.classList.add('kmh-toolkit-loading');
            status.textContent = 'Reading difficulty…';
            try {
                const { bytes, files, seekTo } = await source(signal);
                if (disposed || id !== requestId) return;
                const text = decode.decode(bytes);
                const parsed = fileApi.parse(text);
                const target = seekTo ?? pendingPattern?.time ?? intent.time;
                status.textContent = 'Preparing preview…';
                const position = await player.load(files, bytes, target, parsed);
                if (disposed || id !== requestId) return;
                const { timing } = fileApi.inspect(parsed);
                map = parsed;
                const song = media.metadata(text);
                songTitle.title = songTitle.textContent = [song.Artist, song.Title].filter(Boolean).join(' – ');
                mapTitle.title = mapTitle.textContent =
                    [fileApi.modes[map.mode], map.version, map.mode === 3 ? map.keys + 'K' : ''].filter(Boolean).join(' · ');
                const timingPanel = panel.querySelector('.kmh-toolkit-timing');
                timingPanel.open = false;
                timingPanel.querySelector('[data-timing-count]').textContent = timing.length || '';
                const checks = panel.querySelector('[data-pattern-checks]');
                checks.open = false;
                const rating = maps.find(entry => entry.id === onlineId)?.difficulty_rating;
                const guess = window.KmhCriteriaChecks.guess(map, rating);
                window.KmhCriteriaChecks.remember(Number(song.BeatmapID),map);
                criteriaTier.replaceChildren(new Option('Not set', ''), ...window.KmhCriteriaChecks.modeTiers[map.mode].map((name, index) =>
                    new Option(name[0].toUpperCase() + name.slice(1), window.KmhCriteriaChecks.tierNames[index])));
                criteriaTier.value = guess.tier;
                panel.querySelector('[data-rc-guess]').textContent = guess.detail;
                renderRows('[data-timing]', timing, 'No timing or hitsound changes found.');
                renderChecks();
                if (pendingPattern) {
                    const pattern = pendingPattern;
                    pendingPattern = null;
                    showPattern(pattern.time, pattern.text);
                } else preview(position ?? target, false);
                retryMedia.hidden = !onlineId || player.hasSong();
                state.textContent = retryMedia.hidden ? '' : 'Audio unavailable';
                status.textContent = '';
                results.removeAttribute('data-pending');
                for (const section of mapSections) section.inert = false;
                if (intent.playing && isOpen()) await player.resume();
                if (disposed || id !== requestId) return;
                transition = null;
            } catch (error) {
                if (!disposed && id === requestId) {
                    if (error.name === 'NotFoundError' && onMissing?.()) return;
                    selected = null;
                    renderPicker();
                    status.textContent = (error.name === 'AbortError' ? 'The difficulty request timed out.' : error.message) +
                        ' Try another difficulty or open a local .osu or .osz.';
                    state.textContent = 'Preview unavailable';
                    transition = null;
                }
            } finally {
                if (!disposed && id === requestId) launcher.classList.remove('kmh-toolkit-loading');
            }
        }

        function renderPicker() {
            const entries = localArchive ? localCharts : maps;
            const activeElement = document.activeElement;
            const focusMode = activeElement?.dataset.modeFilter;
            const focusDifficulty = activeElement?.dataset.difficultyId;
            picker.hidden = !entries.length;
            modeButtons.replaceChildren();
            mapButtons.replaceChildren();
            const available = modes.filter(mode => entries.some(entry => entry.mode === mode));
            if (!available.includes(filterMode)) filterMode = available[0];
            for (const mode of available) {
                const label = fileApi.modes[modes.indexOf(mode)];
                const filter = button(null, () => { filterMode = mode; renderPicker(); });
                filter.dataset.modeFilter = mode;
                filter.setAttribute('aria-label', label);
                filter.title = label;
                filter.setAttribute('aria-pressed', String(filterMode === mode));
                filter.innerHTML = icon('fal fa-extra-mode-' + mode) + '<span>' + label + '</span>';
                modeButtons.append(filter);
                if (focusMode === mode) filter.focus({ preventScroll: true });
            }
            for (const entry of entries.filter(entry => entry.mode === filterMode)) {
                const { id, version } = entry;
                const rating = Number(entry.difficulty_rating);
                const pick = button(null, () => {
                    pendingPattern = null;
                    if (localArchive) loadLocal(entry);
                    else {
                        loadOnline(id, transition?.time ?? player.time());
                        selectInfoDifficulty(entry);
                    }
                });
                pick.dataset.difficultyId = String(id);
                pick.setAttribute('aria-pressed', String(id === selected));
                pick.title = version;
                const modeIcon = make('i', null, 'kmh-diff-mode fal fa-extra-mode-' + entry.mode);
                modeIcon.setAttribute('aria-hidden', 'true');
                pick.append(modeIcon);
                const stars = Number.isFinite(rating) && rating > 0 ? starRating.format(rating) : '';
                if (stars) {
                    const badge = make('span', stars, 'kmh-diff-star');
                    const star = make('span', '★');
                    star.setAttribute('aria-hidden', 'true');
                    badge.prepend(star);
                    badge.style.setProperty('--diff-color', rating < 0.1 ? '#aaa' : starColor(rating, starBackgrounds));
                    badge.style.color = rating < 6.5 ? '#000' : rating < 9 ? '#f6f05c' : starColor(rating, starForegrounds);
                    pick.append(badge);
                }
                pick.append(make('span', version, 'kmh-diff-name'));
                const modeLabel = fileApi.modes[modes.indexOf(entry.mode)];
                pick.setAttribute('aria-label', [version, modeLabel, stars && stars + ' stars'].filter(Boolean).join(', '));
                mapButtons.append(pick);
                if (focusDifficulty === String(id)) pick.focus({ preventScroll: true });
            }
            for (const group of [modeButtons, mapButtons]) {
                window.KmhMotion.highlight(group, group.querySelector('[aria-pressed="true"]'));
            }
        }

        function loadLocal(chart) {
            onlineId = null;
            selected = chart.id;
            filterMode = chart.mode;
            renderPicker();
            const files = localArchive;
            void load(() => ({ bytes: chart.bytes, files, seekTo: transition?.time ?? player.time() }), null, true);
        }

        function releaseArchive() {
            archiveCache?.controller.abort();
            archiveCache = null;
        }

        function getArchive(setId) {
            if (!Number.isSafeInteger(setId) || setId < 1) return null;
            if (archiveCache?.setId === setId) return archiveCache.pending;
            releaseArchive();
            const controller = new AbortController();
            const pending = media.readArchive(setId, controller.signal).catch(() => {
                if (archiveCache?.controller === controller) archiveCache = null;
                return null;
            });
            archiveCache = { setId, controller, pending };
            return pending;
        }

        function loadOnline(id, seekTo = null, fallBack = false) {
            localArchive = null;
            onlineId = id;
            lookupId.value = String(id);
            lookupId.setCustomValidity('');
            const entry = maps.find(difficulty => difficulty.id === id);
            selected = entry?.id;
            if (entry) filterMode = entry.mode;
            renderPicker();
            void load(async signal => {
                const nativeSet = entry ? Number(route) : 0;

                const sameSetMedia = getArchive(nativeSet);
                let text, readError;
                try { text = await fileApi.read(id, signal); }
                catch (error) {
                    if (signal.aborted) throw error;
                    if (error.name === 'NotFoundError') throw error;
                    readError = error;
                }
                if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
                status.textContent = 'Loading audio and map media…';
                const reportedSet = Number(text && media.metadata(text).BeatmapSetID);
                const setId = reportedSet > 0 ? reportedSet : nativeSet;
                const files = await (nativeSet && setId === nativeSet ? sameSetMedia : getArchive(setId));
                if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
                if (!text) {
                    const match = files && media.chartEntries(files).find(chart => chart.id === id);
                    if (!match) throw readError;
                    return { bytes: match.bytes, files, seekTo };
                }
                const bytes = encode.encode(text);
                const assets = await media.completeAudio(files, setId, text, signal);
                return { bytes, files: assets && { ...assets, '__kmh-canonical.osu': bytes }, seekTo };
            }, () => {
                maps = maps.filter(item => item.id !== id);
                const next = fallBack && (maps.find(item => item.mode === filterMode) || maps[0]);
                if (!next) return false;
                loadOnline(next.id, seekTo, true);
                return true;
            }, seekTo !== null);
        }
        lookup.addEventListener('submit', event => {
            event.preventDefault();
            pendingPattern = null;
            const id = Number(lookupId.value);
            if (Number.isSafeInteger(id) && id > 0) loadOnline(id, null);
            else {
                lookupId.setCustomValidity('Enter a positive beatmap ID.');
                lookupId.reportValidity();
            }
        });
        lookupId.addEventListener('input', () => lookupId.setCustomValidity(''));
        localFile.addEventListener('change', () => {
            const file = localFile.files[0];
            if (!file) return;
            // A pending page reconcile must not override a file picked after navigation.
            nativeDifficulty = selectedDifficulty();
            pendingPattern = null;
            localFile.value = '';
            lookupId.value = '';
            lookupId.setCustomValidity('');
            localArchive = null;
            onlineId = null;
            releaseArchive();
            selected = null;
            renderPicker();
            void load(async signal => {
                if (/\.osz$/i.test(file.name)) {
                    if (file.size > window.KmhPreviewEngine.archiveLimit) throw Error('This .osz file is too large.');
                    const buffer = await file.arrayBuffer();
                    if (signal.aborted) throw new DOMException('Cancelled', 'AbortError');
                    const files = window.KmhPreviewEngine.openArchive(buffer);
                    const charts = media.chartEntries(files);
                    const chart = charts.find(item => item.id === nativeDifficulty) || charts[0];
                    localArchive = files;
                    localCharts = charts.map((item, index) => ({ ...item, id: index }));
                    selected = charts.indexOf(chart);
                    filterMode = chart.mode;
                    renderPicker();
                    return { bytes: chart.bytes, files };
                }
                if (file.size > fileApi.maxSize) throw Error('This .osu file is too large.');
                return { bytes: new Uint8Array(await file.arrayBuffer()), files: null };
            });
        });
        form.addEventListener('submit', event => {
            event.preventDefault();
            const target = window.KmhWorkspace.parseTimestamp(input.value.trim());
            if (target === null) {
                input.setCustomValidity('Use minutes:seconds:milliseconds, for example 01:12:500.');
                input.reportValidity();
                return;
            }
            preview(target);
        });
        input.addEventListener('input', () => input.setCustomValidity(''));
        for (const step of form.querySelectorAll('[data-step]')) {
            step.onclick = () => { input.setCustomValidity(''); preview(time + Number(step.dataset.step) * radius); };
        }
        retryMedia.onclick = () => {
            releaseArchive();
            loadOnline(onlineId, player.time());
        };
        anchor.before(launcher);
        document.body.append(tab, panel);
        if (getComputedStyle(panel.querySelector('.mod__icon'), '::before').maskImage !== 'none') {
            panel.dataset.nativeMods = '';
        }
        function prepare(timestamp = null) {
            if (started || disposed || beatmapSet() !== route) return;
            started = true;
            preload.disconnect();
            const current = maps.find(difficulty => difficulty.id === selectedDifficulty());
            const top = maps.find(difficulty => difficulty.mode === current?.mode) || maps[0];
            const initial = current || top;
            if (initial) loadOnline(initial.id, timestamp, true);
            else panel.querySelector('[data-import]').open = true;
        }
        const preload = new IntersectionObserver(entries => {
            if (entries.some(entry => entry.isIntersecting)) prepare();
        }, { rootMargin: '180px' });
        if (!navigator.connection?.saveData) preload.observe(launcher);
        const isOpen = () => panel.hasAttribute('data-open');
        function setOpen(open, opener) {
            if (open === isOpen()) return;
            panel.toggleAttribute('data-open', open);
            panel.inert = !open;
            launcher.setAttribute('aria-expanded', String(open));
            tab.setAttribute('aria-expanded', String(open));
            tab.hidden = open;
            if (open) {
                windowControls.restore();
                windowControls.fit();
                returnFocus = opener || document.activeElement;
                prepare(pendingPattern?.time ?? null);
                if (opener) closeButton.focus({ preventScroll: true });
            } else {
                player.pause();
                if (transition) transition.playing = false;
                if (panel.contains(document.activeElement) || document.activeElement === document.body) {
                    (returnFocus?.isConnected ? returnFocus : launcher).focus({ preventScroll: true });
                }
            }
        }
        closeButton.onclick = () => setOpen(false);
        panel.addEventListener('keydown', event => {
            if (event.key !== 'Escape' || !isOpen() || document.fullscreenElement) return;
            event.preventDefault();
            setOpen(false);
        });
        return {
            launcher, route,
            attach(anchor) {
                for (const node of document.querySelectorAll('#kmh-preview-drawer, .kmh-toolkit-tab, .kmh-toolkit-launch')) {
                    if (node !== panel && node !== tab && node !== launcher) node.remove();
                }
                if (launcher.nextElementSibling !== anchor) anchor.before(launcher);
                if (!panel.isConnected) document.body.append(panel);
                if (!tab.isConnected) document.body.append(tab);
                if (isOpen()) windowControls.fit();
                const current = selectedDifficulty();
                if (pendingInfoSelection) {
                    const { entry, until } = pendingInfoSelection;
                    if (onInfoPage() && onlineId === entry.id && current !== entry.id && performance.now() < until) {
                        // Changing modes selects a default before the requested difficulty is available.
                        nativeDifficulty = current;
                        if (infoDifficultyLink(entry)) selectInfoDifficulty(entry);
                        return;
                    }
                    pendingInfoSelection = null;
                }
                if (current && current !== nativeDifficulty) {
                    nativeDifficulty = current;
                    if (started && current !== onlineId && maps.some(entry => entry.id === current)) loadOnline(current, transition?.time ?? player.time());
                }
            },
            detach() {
                // Turbo caches the page, not the live audio session.
                pendingInfoSelection = null;
                launcher.remove();
                tab.remove();
                panel.remove();
            },
            openAt(timestamp, text) {
                const wasStarted = started;
                pendingPattern = { time: timestamp, text };
                setOpen(true);
                const current = maps.find(difficulty => difficulty.id === selectedDifficulty());
                if (wasStarted && current && current.id !== onlineId) loadOnline(current.id, timestamp, true);
                else if (map) {
                    pendingPattern = null;
                    showPattern(timestamp, text);
                }
            },
            dispose() {
                disposed = true;
                windowControls.dispose();
                preload.disconnect();
                request?.abort();
                releaseArchive();
                player.dispose();
                launcher.remove();
                tab.remove();
                panel.remove();
            },
        };
    }

    const timestampSelector = '.beatmap-discussion-timestamp-decoration[href^="osu://edit/"]';
    function reconcile() {
        if(!beatmapSet()){close();return;}
        if (active && active.route !== beatmapSet()) close();
        const discussion=/^\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(location.pathname);
        const anchor = discussion ? document.querySelector('.custom-metadata-block') ||
            document.querySelector('.beatmapset-discussions-toolbar') ||
            document.querySelector('.beatmap-discussions__discussions') : document.querySelector('.beatmapset-info');
        if (anchor) {
            active ||= create(anchor);
            active.attach(anchor);
        }
        if(!discussion){document.querySelectorAll('.kmh-toolkit-timestamp').forEach(node=>node.remove());return;}
        for (const show of document.querySelectorAll('.kmh-toolkit-timestamp')) {
            if (!show.previousElementSibling?.matches(timestampSelector)) show.remove();
        }
        for (const link of document.querySelectorAll('.beatmap-discussions ' + timestampSelector)) {
            if (link.nextElementSibling?.matches('.kmh-toolkit-timestamp')) continue;
            const show = button(null, event => {
                openTimestamp(event.currentTarget.previousElementSibling.textContent.trim());
            }, 'kmh-toolkit-timestamp');
            const icon = make('i', null, 'fas fa-chart-line');
            icon.setAttribute('aria-hidden', 'true');
            show.append(icon);
            show.title = 'Preview pattern at ' + link.textContent.trim();
            show.setAttribute('aria-label', show.title);
            show.setAttribute('data-turbo-temporary', '');
            link.after(show);
        }
    }

    function close() {
        active?.dispose();
        active = null;
        document.querySelectorAll('.kmh-toolkit-timestamp').forEach(node => node.remove());
    }

    function openTimestamp(text) {
        const timestamp = window.KmhWorkspace.parseTimestamp(text);
        if (timestamp === null || !/^\/beatmapsets\/\d+\/discussion(?:\/|$)/.test(location.pathname)) return false;
        if (!active || active.route !== beatmapSet()) reconcile();
        if (!active) return false;
        active.openAt(timestamp, text);
        return true;
    }

    window.KmhBeatmapToolkit = { reconcile, close, openTimestamp, beforeCache: () => active?.detach() };
})();
