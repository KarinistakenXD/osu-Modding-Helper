(() => {
    'use strict';

    const modes = ['osu!', 'osu!taiko', 'osu!catch', 'osu!mania'];
    const maxSize = 4 * 1024 * 1024;
    const header = /^osu file format v(\d+)\s*$/;
    const number = value => value?.trim() ? Number(value) : NaN;
    const byTime = (a, b) => a.time - b.time;
    const readable = value => Number(value.toFixed(3));

    async function read(id, signal) {
        if (!Number.isSafeInteger(id) || id < 1) throw Error('Choose a difficulty first.');
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 12000);
        const abort = () => controller.abort(signal.reason);
        if (signal?.aborted) abort();
        else signal?.addEventListener('abort', abort, { once: true });
        try {
            const response = await fetch('https://osu.ppy.sh/osu/' + id, { signal: controller.signal });
            const unavailable = () => new DOMException('This difficulty is no longer available on osu!.', 'NotFoundError');
            if (response.status === 404 || response.status === 410) throw unavailable();
            if (!response.ok) throw Error('osu! could not provide this difficulty (HTTP ' + response.status + ').');
            if (Number(response.headers.get('content-length')) > maxSize) throw Error('This .osu file is too large.');
            const text = await response.text();
            if (!text.trim()) throw unavailable();
            if (text.length > maxSize || !header.test(text.split(/\r?\n/, 1)[0].trim())) {
                throw Error('osu! did not return a readable .osu file.');
            }
            const reportedId = Number(text.match(/^\s*BeatmapID:\s*(\d+)\s*$/m)?.[1]);
            if (reportedId > 0 && reportedId !== id) throw unavailable();
            return text;
        } finally {
            clearTimeout(timer);
            signal?.removeEventListener('abort', abort);
        }
    }

    function parse(text) {
        const lines = text.split(/\r?\n/);
        const format = Number(header.exec(lines[0].trim())?.[1]);
        if (!Number.isSafeInteger(format) || format < 1 || text.length > maxSize) throw Error('Choose a readable .osu file.');
        const offset = format < 5 ? 24 : 0;
        const timing = [];
        const objects = [];
        let section, mode = 0, keys, version = '', sliderMultiplier = 1.4, hasObjects = false;
        const breaks = [];
        for (const raw of lines.slice(1)) {
            const line = raw.trim();
            if (!line || line.startsWith('//')) continue;
            if (line.startsWith('[') && line.endsWith(']')) {
                section = line.slice(1, -1);
                if (section === 'HitObjects') hasObjects = true;
                continue;
            }
            if (section === 'General' && line.startsWith('Mode:')) mode = number(line.slice(5));
            if (section === 'Difficulty' && line.startsWith('CircleSize:')) keys = Math.round(number(line.slice(11)));
            if (section === 'Difficulty' && line.startsWith('SliderMultiplier:')) sliderMultiplier = number(line.slice(17)) || 1.4;
            if (section === 'Metadata' && line.startsWith('Version:')) version = line.slice(8).trim();
            if (section === 'Events') {
                const [kind, start, end] = line.split(',');
                if ((kind === '2' || kind === 'Break') && Number.isFinite(number(start)) && number(end) > number(start)) {
                    breaks.push({ start: number(start) + offset, end: number(end) + offset });
                }
            }
            if (section === 'TimingPoints') {
                const [time, length, meter, , , volume, uninherited] = line.split(',').map(number);
                if (Number.isFinite(time)) timing.push({
                    time: time + offset, length, meter: meter || 4,
                    volume: volume >= 0 && volume <= 100 ? volume : 100, red: uninherited !== 0,
                });
            }
            if (section === 'HitObjects') {
                const fields = line.split(',');
                const [x, y, time, flags, sound] = fields.slice(0, 5).map(number);
                if (![x, y, time, flags, sound].every(Number.isSafeInteger)) continue;
                const kind = flags & 128 ? 'hold' : flags & 8 ? 'spinner' : flags & 2 ? 'slider' : flags & 1 ? 'circle' : '';
                if (!kind) continue;
                const [tail, ...holdSample] = kind === 'hold' ? fields[5]?.split(':') || [] : [];
                const end = number(kind === 'hold' ? tail : kind === 'spinner' ? fields[5] : undefined);
                const sample = kind === 'hold' ? holdSample[3] :
                    fields[kind === 'slider' ? 10 : kind === 'spinner' ? 6 : 5]?.split(':')[3];
                objects.push({ x, y, time: time + offset, kind, sound, newCombo: Boolean(flags & 4), comboSkip: (flags >> 4) & 7, volume: number(sample),
                    repeats: kind === 'slider' ? Math.max(1, number(fields[6]) || 1) : 0,
                    pixelLength: kind === 'slider' ? Math.max(0, number(fields[7]) || 0) : 0,
                    end: (Number.isFinite(end) ? Math.max(time, end) : time) + offset });
            }
        }
        if (!modes[mode]) throw Error('This .osu file has an unsupported game mode.');
        if (!hasObjects) throw Error('The .osu file is missing its HitObjects section.');
        if (mode === 3 && !(keys >= 1 && keys <= 18)) throw Error('This mania difficulty needs a valid key count.');
        const sortedTiming = timing.sort(byTime);
        let timingIndex = 0, beatLength = 500, velocity = 1;
        for (const object of objects.slice().sort(byTime)) {
            while (sortedTiming[timingIndex]?.time <= object.time) {
                const point = sortedTiming[timingIndex++];
                if (point.red && point.length > 0) { beatLength = point.length; velocity = 1; }
                else if (!point.red && point.length < 0) velocity = Math.max(.1, Math.min(10, -100 / point.length));
            }
            if (object.kind === 'slider') object.end = object.time +
                beatLength * object.pixelLength * object.repeats / (sliderMultiplier * 100 * velocity);
        }
        for (const object of objects) {
            const { kind, sound } = object;
            if (mode === 3) {
                object.lane = Math.max(0, Math.min(keys - 1, Math.floor(object.x * keys / 512)));
                object.label = 'Lane ' + (object.lane + 1) + (kind === 'hold' ? ' hold' : ' note');
            } else if (mode === 1) {
                object.lane = kind === 'slider' ? 2 : kind === 'spinner' ? 3 : Number(Boolean(sound & (2 | 8)));
                object.label = ['Don', 'Kat', 'Drumroll start', 'Denden'][object.lane];
                if (object.lane < 2 && sound & 4) object.label = 'Big ' + object.label.toLowerCase();
            } else if (mode === 2) {
                object.label = kind === 'slider' ? 'Juice stream start' : kind === 'spinner' ? 'Banana shower' : 'Fruit';
            } else {
                object.label = kind === 'slider' ? 'Slider start' : kind === 'spinner' ? 'Spinner' : 'Circle';
            }
        }
        let sourceIndex = 0, comboNumber = 0, comboIndex = -1;
        for (const object of objects.filter(object => object.kind !== 'hold').sort(byTime)) {
            object.sourceIndex = sourceIndex++;
            if (object.kind !== 'spinner') {
                if (object.newCombo || sourceIndex === 1) comboIndex += 1 + object.comboSkip;
                comboNumber = object.newCombo ? 1 : comboNumber + 1;
            }
            object.comboIndex = Math.max(0, comboIndex);
            object.comboNumber = object.kind === 'spinner' ? 0 : comboNumber;
        }
        for (const object of objects.filter(object => object.kind === 'hold')) object.sourceIndex = sourceIndex++;
        objects.sort(byTime).forEach((object, index) => { object.index = index; });
        return { mode, keys, version, timing: sortedTiming, objects, breaks: breaks.sort((a, b) => a.start - b.start) };
    }

    function inspect(map) {
        const timing = [];
        for (const object of map.objects) {
            if (object.volume > 0 && object.volume <= 100) {
                timing.push({ time: object.time, label: 'Object hitsound volume · ' + object.volume + '%' });
            }
        }

        let bpm, meter, multiplier = 1, volume;
        for (let index = 0; index < map.timing.length;) {
            const time = map.timing[index].time;
            const before = { bpm, meter, multiplier, volume };
            do {
                const point = map.timing[index++];
                if (point.red && point.length > 0) {
                    bpm = readable(60000 / point.length);
                    meter = point.meter;
                    multiplier = 1;
                } else if (!point.red && point.length < 0) {
                    multiplier = readable(Math.max(0.1, Math.min(10, -100 / point.length)));
                }
                volume = point.volume;
            } while (map.timing[index]?.time === time);
            const changes = [];
            if (bpm !== before.bpm || meter !== before.meter) changes.push(bpm + ' BPM · ' + meter + ' beats per measure');
            if (multiplier !== before.multiplier) changes.push('Inherited multiplier · ' + multiplier + '×');
            if (volume !== before.volume) changes.push('Timing-point hitsound volume · ' + volume + '%');
            if (changes.length) timing.push({ time, label: changes.join(' · ') });
        }
        return { timing: timing.sort(byTime) };
    }

    function nearby(map, time, radius) {
        const end = time + radius;
        const start = time - radius;
        return map.objects.filter(object => object.time <= end && object.end >= start);
    }

    function selectPattern(map, time, text = '') {
        const tokens = /\(([^)]{1,350})\)/.exec(text)?.[1]?.split(',').map(value => value.trim()) || [];
        if (map.mode === 3 && tokens.length && tokens.every(token => /^\d+\|\d+$/.test(token))) {
            const selected = new Set(tokens);
            return map.objects.filter(object => selected.has(object.time + '|' + object.lane));
        }
        const atTime = map.objects.filter(object => Math.abs(object.time - time) <= 1);
        if (!atTime.length) return [];
        if (map.mode === 0 && tokens.length && tokens.every(token => /^\d+$/.test(token))) {
            const start = atTime[0].index;
            let end = start + 1;
            while (end < map.objects.length && !map.objects[end].newCombo) end++;
            const numbers = new Set(tokens.map(Number));
            return map.objects.slice(start, end).filter(object => numbers.has(object.comboNumber));
        }
        return atTime;
    }

    window.KmhBeatmapFile = { read, parse, inspect, nearby, selectPattern, modes, maxSize };
})();
