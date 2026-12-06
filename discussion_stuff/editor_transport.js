(() => {
    'use strict';

    function tempoAt(beats, time) {
        let low = 0, high = beats.length;
        while (low < high) {
            const middle = Math.floor((low + high) / 2);
            if (beats[middle].time <= time) low = middle + 1;
            else high = middle;
        }
        return Math.max(0, low - 1);
    }

    function snapTime(beats, time, divisor, direction = 0) {
        if (!divisor || !beats.length) return Math.max(0, time);
        const epsilon = 0.501;
        const index = tempoAt(beats, time + direction * epsilon);
        const anchor = beats[index];
        const step = anchor.length / divisor;
        const nextAnchor = beats[index + 1]?.time ?? Infinity;
        const lower = anchor.time + Math.floor((time - anchor.time - (direction < 0 ? epsilon : 0)) / step) * step;
        const upper = Math.min(nextAnchor,
            anchor.time + Math.ceil((time - anchor.time + (direction > 0 ? epsilon : 0)) / step) * step);
        const target = direction < 0 ? lower : direction > 0 ? upper :
            time - lower < upper - time ? lower : upper;
        return Math.max(0, Math.round(target));
    }

    function modFlags(hidden, hardRock, speed, scoreV2 = false, easy = false) {
        return (hidden ? 8 : 0) | (easy ? 2 : hardRock ? 16 : 0) | (speed === 'DT' ? 64 : speed === 'NC' ? 576 : speed === 'HT' ? 256 : 0) | (scoreV2 ? 1 << 29 : 0);
    }

    function drawOverview(canvas, map, duration) {
        const ctx = canvas.getContext('2d');
        const {width, height} = canvas;
        ctx.clearRect(0, 0, width, height);
        if (!(duration > 0)) return;
        const column = time => Math.min(width - 1, Math.max(0, Math.floor(time / duration * width)));
        const density = new Uint32Array(width);
        for (const object of map.objects) density[column(object.time)]++;
        ctx.fillStyle = '#83bb4d';
        for (let x = 0; x < width; x++) {
            if (density[x]) ctx.fillRect(x, 2, 1, Math.min(height - 9, 5 + density[x] * 4));
        }
        ctx.fillStyle = '#d29850';
        for (const gap of map.breaks) {
            const start = column(gap.start);
            ctx.fillRect(start, height - 6, Math.max(1, column(gap.end) - start), 5);
        }
        for (const point of map.timing) {
            if (point.time < 0 || point.time > duration) continue;
            ctx.fillStyle = point.red ? '#ffad72' : '#89caa4';
            ctx.fillRect(column(point.time), point.red ? 0 : height - 7, 1, point.red ? height : 7);
        }
    }

    const waveforms = new WeakMap();
    function songWaveform(song) {
        const cached = waveforms.get(song);
        if (cached) return cached;
        const block = Math.max(Math.ceil(song.sampleRate / 250), Math.ceil(song.length / 100000));
        const peaks = new Float32Array(Math.ceil(song.length / block));
        const left = song.getChannelData(0);
        const right = song.numberOfChannels > 1 ? song.getChannelData(1) : left;
        for (let i = 0; i < song.length; i += 4) {
            const bin = Math.floor(i / block);
            peaks[bin] = Math.max(peaks[bin], Math.abs(left[i]), Math.abs(right[i]));
        }
        const wave = {peaks, binsPerMs: song.sampleRate / block / 1000};
        waveforms.set(song, wave);
        return wave;
    }

    function drawWaveform(ctx, width, height, song, start, span) {
        ctx.save();
        ctx.globalAlpha = .3;
        const wave = songWaveform(song);
        const middle = height / 2;
        ctx.fillStyle = '#dcf1ff';
        for (let x = 0; x < width; x++) {
            const from = (start + x * span / width) * wave.binsPerMs;
            const until = from + span / width * wave.binsPerMs;
            let peak = 0;
            for (let i = Math.max(0, Math.floor(from)); i < Math.min(wave.peaks.length, Math.ceil(until)); i++) {
                peak = Math.max(peak, wave.peaks[i]);
            }
            if (peak) ctx.fillRect(x, middle * (1 - peak), 1, Math.max(1, height * peak));
        }
        ctx.restore();
    }

    function ppAt(targets, fraction) {
        const right = targets.findIndex(point => point[0] >= fraction);
        if (right <= 0) return targets[right === 0 ? 0 : targets.length - 1][1];
        const [start, from] = targets[right - 1];
        const [end, to] = targets[right];
        return from + (to - from) * (fraction - start) / (end - start);
    }

    function comboPalette(text) {
        const colors = text.match(/^\[Colours\][^\S\r\n]*\r?\n([^\[]*)/mi)?.[1] || '';
        return [...colors.matchAll(/^\s*Combo(\d+)\s*:\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)/gmi)]
            .sort((a, b) => Number(a[1]) - Number(b[1]))
            .map(match => '#' + match.slice(2).map(channel => Math.min(255, Number(channel)).toString(16).padStart(2, '0')).join(''));
    }

    function drawDensity(canvas, map, duration) {
        const { width, height } = canvas;
        const ctx = canvas.getContext('2d');
        ctx.clearRect(0, 0, width, height);
        if (!(duration > 0)) return;
        const buckets = new Float32Array(height);
        const row = time => height - 1 - Math.min(height - 1, Math.max(0, Math.floor(time / duration * height)));
        let previous;
        for (const object of map.objects) {
            if (object.kind === 'spinner') { previous = undefined; continue; }
            let weight = 1;
            if (previous && (map.mode === 0 || map.mode === 2)) {
                const gap = object.time - previous.time;
                const distance = map.mode === 0 ? Math.hypot(object.x - previous.x, object.y - previous.y)
                    : Math.abs(object.x - previous.x);
                if (gap > 0) weight += Math.min(3, distance / Math.max(80, gap));
            }
            buckets[row(object.time)] += weight;
            previous = object;
        }
        // Aggregate a short time window so compressed maps still show dense sections.
        const radius = Math.max(1, Math.min(height - 1, Math.ceil(400 * height / duration)));
        const values = new Float32Array(height);
        let sum = 0, peak = 1;
        for (let y = -radius; y < height; y++) {
            sum += buckets[y + radius] ?? 0;
            sum -= buckets[y - radius - 1] ?? 0;
            if (y >= 0) {
                values[y] = sum;
                peak = Math.max(peak, sum);
            }
        }
        ctx.fillStyle = '#eddc55';
        for (let y = 0; y < height; y += 4) {
            const value = Math.max(values[y], values[y + 1] ?? 0, values[y + 2] ?? 0, values[y + 3] ?? 0);
            if (value > 0) ctx.fillRect(2, y, (width - 4) * Math.sqrt(value / peak), 2);
        }
    }

    function drawObjectTimeline(canvas, map, time, span, skin, divisor=0, beats=[], song) {
        const ctx = canvas.getContext('2d');
        const width = Math.max(1, Math.round(canvas.clientWidth || 600));
        const height = Math.max(1, Math.round(canvas.clientHeight || 52));
        const dpr = window.devicePixelRatio || 1;
        if (canvas.width !== Math.round(width * dpr) || canvas.height !== Math.round(height * dpr)) {
            canvas.width = Math.round(width * dpr); canvas.height = Math.round(height * dpr);
        }
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const start = time - span * .22, end = start + span;
        const xAt = at => (at - start) / span * width;
        ctx.clearRect(0, 0, width, height);
        if (song) drawWaveform(ctx, width, height - 12, song, start, span);
        ctx.globalAlpha = 0.9;
        for (const tick of window.KmhPreviewEngine?.editorSnapLines?.(beats, start, end, divisor) || []) {
            const markWidth = tick.major ? 2 : 1;
            const x = Math.round((xAt(tick.time) - markWidth / 2) * dpr) / dpr;
            const markHeight = tick.major ? 16 : 10;
            ctx.fillStyle = tick.colour;
            ctx.fillRect(x, height - markHeight, markWidth, markHeight);
        }
        ctx.globalAlpha=1;
        ctx.strokeStyle = '#ffffff20';
        ctx.beginPath(); ctx.moveTo(0, height - 10); ctx.lineTo(width, height - 10); ctx.stroke();
        const defaultColours = ['#e879a0', '#68b3f0', '#f7e04a', '#90e070', '#f08040'];
        const palette = skin?.config.comboColors?.length ? skin.config.comboColors : defaultColours;
        const texture = name => skin?.images.get(name+'@2x.png') || skin?.images.get(name+'.png');
        for (const note of map.objects) {
            if (note.end < start || note.time > end) continue;
            const x = xAt(note.time), tail = xAt(note.end);
            const y = map.mode === 3 ? 13 + (note.lane + .5) / map.keys * (height - 30) : height / 2;
            if (map.mode === 1 && note.kind === 'slider') {
                const radius = height * .22 * (note.sound & 4 ? 1 / .65 : 1);
                ctx.fillStyle = '#ffd784';
                ctx.strokeStyle = '#1a2025'; ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(x - radius, y - radius, Math.max(0, tail - x) + 2 * radius, 2 * radius, radius);
                ctx.fill(); ctx.stroke();
                ctx.beginPath(); ctx.arc(x, y, radius * .7, 0, Math.PI * 2); ctx.stroke();
                continue;
            }
            if ((map.mode === 0 || map.mode === 1) && note.kind === 'spinner') {
                const radius = height * .22;
                ctx.strokeStyle = '#bb9cf4'; ctx.lineWidth = 3;
                if (tail > x + radius) {
                    ctx.beginPath(); ctx.moveTo(x + radius, y); ctx.lineTo(tail, y);
                    if (map.mode === 0) {
                        ctx.moveTo(tail, y - 4); ctx.lineTo(tail, y + 4);
                    }
                    ctx.stroke();
                }
                ctx.beginPath(); ctx.arc(x, y, radius, 0, Math.PI * 2); ctx.stroke();
                ctx.beginPath(); ctx.arc(x, y, radius * .5, -Math.PI / 2, Math.PI); ctx.stroke();
                continue;
            }
            const comboColour = palette[(note.comboIndex ?? 0) % palette.length];
            ctx.fillStyle = map.mode === 1 ? (note.lane === 1 ? '#84cce9' : '#ee7377') :
                map.mode === 3 ? (note.lane % 2 ? '#84cce9' : '#f2f4f6') : comboColour;
            const slider = map.mode === 0 && note.kind === 'slider';
            const radius = height * .32;
            if (slider && tail > x) {
                ctx.lineCap = 'round';
                ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(tail, y);
                ctx.strokeStyle = skin?.config.sliderBorder || '#f2f4f6';
                ctx.lineWidth = radius * 2;
                ctx.stroke();
                ctx.strokeStyle = skin?.config.sliderTrackOverride || comboColour;
                ctx.lineWidth = radius * 2 - 4;
                ctx.stroke();
                ctx.lineCap = 'butt';
            } else if (tail > x) { ctx.globalAlpha = .35; ctx.fillRect(x, y - 9, tail - x, 18); ctx.globalAlpha = 1; }
            if (map.mode === 3) { ctx.fillRect(x - 3, y - 3, 6, 6); continue; }
            const startCircle = slider && texture('sliderstartcircle');
            const circle = startCircle || (map.mode === 0 && texture('hitcircle'));
            const overlay = map.mode === 0 && texture(startCircle ? 'sliderstartcircleoverlay' : 'hitcircleoverlay');
            if (circle) {
                if (slider) {
                    ctx.fillStyle = '#1a2025';
                    ctx.beginPath(); ctx.arc(x, y, radius - 2, 0, Math.PI * 2); ctx.fill();
                }
                const tinted = window.KmhPreviewEngine?.tintBitmap?.(circle, comboColour) || circle;
                ctx.drawImage(tinted, x - radius, y - radius, radius * 2, radius * 2);
                if (overlay) ctx.drawImage(overlay, x - radius, y - radius, radius * 2, radius * 2);
            }
            else {ctx.beginPath(); ctx.arc(x, y, map.mode === 0 ? radius : height * .22, 0, Math.PI * 2); ctx.fill();
                ctx.strokeStyle = '#1a2025'; ctx.lineWidth = 2; ctx.stroke();}
            if (map.mode === 0 && note.kind !== 'spinner') {
                const digits=[...String(note.comboNumber)].map(digit=>texture((skin?.config.hitCirclePrefix||'default')+'-'+digit));
                if(digits.every(Boolean)){
                    const scale=height*.36/Math.max(...digits.map(image=>image.height));
                    const overlap=(skin?.config.hitCircleOverlap||0)*scale*(skin?.images.has((skin?.config.hitCirclePrefix||'default')+'-0@2x.png')?2:1);
                    const total=digits.reduce((sum,image)=>sum+image.width*scale,0)-overlap*(digits.length-1);
                    let left=x-total/2;
                    for(const image of digits){ctx.drawImage(image,left,y-image.height*scale/2,image.width*scale,image.height*scale);left+=image.width*scale-overlap;}
                } else {ctx.fillStyle = circle?'#ffffff':'#20272d'; ctx.font = '700 ' + Math.round(height * .36) + 'px sans-serif';
                    ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(String(note.comboNumber), x, y);}
            }
        }
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.moveTo(xAt(time), 0); ctx.lineTo(xAt(time), height); ctx.stroke();
    }

    window.KmhEditorTransport = { tempoAt, snapTime, modFlags, drawOverview, songWaveform, ppAt, comboPalette, drawDensity, drawObjectTimeline };
})();
