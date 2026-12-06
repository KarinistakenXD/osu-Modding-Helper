// Narrow RC checks and a tentative tier guess. A mapper still decides musical fit and classification.
(() => {
    'use strict';
    const referenceBeat = 60000 / 180;
    const pages = ['osu!', 'osu!taiko', 'osu!catch', 'osu!mania'];
    const tierNames = ['easy', 'normal', 'hard', 'insane', 'expert'];
    const modeTiers = [tierNames, ['kantan', 'futsuu', 'muzukashii', 'oni', 'inner oni'],
        ['cup', 'salad', 'platter', 'rain', 'overdose'], tierNames];
    const guesses = new WeakMap();

    function nameHint(map) {
        const name=String(map.version||'').replace(/^.*['’]s\s+/i,'').replace(/([a-z])([A-Z])/g,'$1 $2').toLowerCase().replace(/[–—_-]/g,' ').replace(/[^a-z0-9 /]+/g,' ').replace(/\s+/g,' ').trim();
        const options=modeTiers[map.mode]||tierNames;
        const alternatives=map.mode===1 ? [['shokyuu',0,'below'],['ura oni',4,'alias'],['hell oni',4,'above']] :
            map.mode===2 ? [['beginner',0,'below'],['deluge',4,'above']] :
                [['beginner',0,'below'],['advanced',1,'between'],['hyper',2,'between'],['another',3,'alias'],
                    ['black another',4,'alias'],['extra',4,'alias'],['extreme',4,'above'],['leggendaria',4,'above']];
        const rules=[...options.map((word,level)=>[word,level,'']),...alternatives].sort((a,b)=>b[0].length-a[0].length);
        const found=[];
        let remaining=' '+name+' ';
        for(const [word,level,relation] of rules){
            const pattern=new RegExp('\\b'+word+'\\b','g');
            if(!pattern.test(remaining))continue;
            found.push({word,level,relation});
            remaining=remaining.replace(pattern,' '); // Inner Oni / Black Another must not match their shorter names again.
        }
        if(!found.length)return {tier:'',note:''};
        if(new Set(found.map(match=>match.level)).size>1)return {tier:'',note:'The name mentions several levels; choose the intended RC reference manually.'};
        const match=found[0],base=options[match.level],label=base[0].toUpperCase()+base.slice(1);
        let note='';
        if(match.relation==='below')note='The name suggests below '+label+'; '+label+' is the lowest available RC reference.';
        else if(match.relation==='above')note='The name suggests above '+label+'; use '+label+' as the highest available RC reference.';
        else if(match.relation==='between')note='The name sits between '+label+' and '+options[match.level+1]+'. Using the '+label+' reference.';
        else if(match.word!==base)note='“'+match.word+'” uses the '+label+' reference in the naming guide.';
        const modifier=name.match(new RegExp('\\b(light|lower|soft|upper|heavy|ultra) +'+match.word+'\\b'))?.[1];
        if(modifier&&!['above','below','between'].includes(match.relation)){
            const end=['light','lower','soft'].includes(modifier)?'lower':'upper';
            note='The name suggests the '+end+' end of '+label+'. This modifier has no separate RC level; using '+label+' as a reference.';
        }
        return {tier:tierNames[match.level],note};
    }
    const namedTier=map=>nameHint(map).tier;

    function guess(map, rating) {
        const cached=guesses.get(map);
        if(cached&&Object.is(cached.rating,rating)&&cached.version===map.version)return cached.result;
        const votes = [], evidence = [];
        const hint = nameHint(map),named=hint.tier;
        const vote = (level, weight) => votes.push({level, weight});
        if(named)evidence.push('name: '+map.version);
        if (typeof rating === 'number' && Number.isFinite(rating) && rating > 0) {
            vote([2, 2.7, 4, 5.3].filter(limit => rating >= limit).length, 2);
            evidence.push(rating.toFixed(2) + '★');
        }
        const notes = (map.objects || []).filter(note => note.kind !== 'spinner').sort((a,b)=>a.time-b.time);
        const onsets = [...new Set(notes.map(note => note.time))].sort((a,b) => a-b);
        const gaps = onsets.slice(1).map((time,i) => time-onsets[i]).filter(gap => gap > 0 && gap <= 2000).sort((a,b) => a-b);
        if (gaps.length >= 8) {
            // Ignore chords for spacing, but count their notes in density. Sparse lead-ins don't dilute either.
            const gap = gaps[Math.floor((gaps.length-1)*.25)];
            const gapLimits = [[600,300,180,110],[600,300,150,90],[650,350,200,120],[600,300,160,90]][map.mode];
            vote(gapLimits.filter(limit => gap < limit).length, 1);
            const counts = [];
            let left = 0;
            for (let right=0; right<notes.length; right++) {
                while (notes[right].time-notes[left].time >= 1000) left++;
                counts.push(right-left+1);
            }
            counts.sort((a,b) => a-b);
            const density = counts[Math.floor((counts.length-1)*.9)];
            const laneScale = map.mode===3 ? Math.sqrt(Math.max(1,map.keys)/4) : 1;
            vote([2,4,7,11].filter(limit => density/laneScale >= limit).length, 1);
            evidence.push('faster notes: '+Math.round(gap)+' ms apart', 'busy sections: '+density+' notes/s');
            const red = (map.timing || []).filter(point => point.red && point.length > 0);
            if (red.length) {
                const bpms = red.map(point => 60000/point.length).filter(Number.isFinite);
                const low=bpms.reduce((a,b)=>Math.min(a,b),Infinity),high=bpms.reduce((a,b)=>Math.max(a,b),0);
                evidence.push(Math.round(low)+(high-low>1?'–'+Math.round(high):'')+' BPM timing');
            }
        }
        if(!votes.length&&!named)return {tier:'',label:'Unclassified',detail:hint.note||'Not enough evidence to suggest an RC level.'};
        const measured=votes.length?Math.max(0,Math.min(4,Math.round(votes.reduce((sum,v)=>sum+v.level*v.weight,0)/votes.reduce((sum,v)=>sum+v.weight,0)))):null;
        const level=named?tierNames.indexOf(named):measured;
        let caution=hint.note;
        if(named&&measured!==null&&measured!==level)caution+=' Measurements look '+(measured>level?'higher':'lower')+'; the named level is kept. Check the patterns.';
        const name=modeTiers[map.mode][level];
        const label=name[0].toUpperCase()+name.slice(1);
        const result = {tier:tierNames[level], label,
            detail:(named?'RC reference from name: ':'Possible RC level: ')+label+' · '+evidence.join(' · ')+'. '+(caution?caution.trim()+' ':'')+'Reference only; check the patterns against RC.'};
        // The guide reconciles on DOM changes; don't sort the same immutable chart every time.
        guesses.set(map,{rating,version:map.version,result});
        return result;
    }

    const analysed = new Map();
    function remember(id, map) {
        if (!Number.isSafeInteger(id) || id < 1) return;
        analysed.delete(id); analysed.set(id, Promise.resolve(map));
        while (analysed.size > 16) analysed.delete(analysed.keys().next().value);
    }
    function analyse(id) {
        if (analysed.has(id)) return analysed.get(id);
        const controller = new AbortController();
        const pending = window.KmhBeatmapFile.read(id,controller.signal).then(window.KmhBeatmapFile.parse).catch(error => {
            if (analysed.get(id)===pending) analysed.delete(id);
            throw error;
        });
        analysed.set(id,pending);
        while (analysed.size > 16) analysed.delete(analysed.keys().next().value);
        return pending;
    }

    function review(map, tier = '') {
        const rows = [];
        const red = map.timing.filter(point => point.red && point.length > 0 && Number.isFinite(point.length));
        const url = 'https://osu.ppy.sh/wiki/en/Ranking_criteria/' + pages[map.mode];
        const add = (time, label, section = 'general') => rows.push({time, label: 'May break RC · ' + label, url: url + '#' + section});
        function duration(time, gap, min, label, section = tier) {
            const minimum = referenceBeat * min;
            if (gap + 1 >= minimum) return;
            const point = red[window.KmhEditorTransport.tempoAt(red, time)];
            const bpm = point ? Math.round(60000 / point.length * 100) / 100 : null;
            add(time, label + ' · ' + Math.round(gap) + ' ms' + (bpm ? ' at ' + bpm + ' BPM' : '') +
                ' · 180 BPM reference: ' + Math.round(minimum) + ' ms. Check the musical context.', section);
        }

        if (map.mode === 3) {
            if (![4,5,6,7,8,9,10,12,14,16,18].includes(map.keys)) add(0, map.keys + 'K is outside the ranked key-count list.');
            const used = new Set(), positions = new Set();
            for (const note of map.objects) {
                const position = note.lane + ':' + note.time;
                if (positions.has(position)) add(note.time, 'Two notes share column ' + (note.lane + 1) + ' and timestamp.');
                positions.add(position); used.add(note.lane);
                if (note.kind === 'hold') {
                    const minimum = {easy:1, normal:.5, hard:.25}[tier] ?? 1/12;
                    duration(note.time, note.end - note.time, minimum, 'Short long note in column ' + (note.lane + 1),
                        ['easy', 'normal', 'hard'].includes(tier) ? tier : 'general');
                }
            }
            const empty = Array.from({length:map.keys}, (_, lane) => lane).filter(lane => !used.has(lane));
            if (map.objects.length && empty.length) add(0, 'Empty columns: ' + empty.map(lane => lane + 1).join(', ') + '.');
        }

        if (map.mode === 1 && ['easy', 'normal', 'hard'].includes(tier)) {
            // Kantan uses the looser swing limit here, avoiding a false flag on swing songs.
            const minimum = tier === 'hard' ? 1/6 : 1/3;
            const notes = map.objects.filter(note => note.kind === 'circle');
            for (let i = 1; i < notes.length; i++) duration(notes[i].time, notes[i].time - notes[i-1].time,
                minimum, 'Closely spaced taiko notes', modeTiers[1][tierNames.indexOf(tier)]);
        }

        if (map.mode === 0 && ['easy', 'normal', 'hard'].includes(tier)) {
            for (let i = 0; i < map.objects.length; i++) {
                const note = map.objects[i];
                if (note.kind !== 'spinner') continue;
                if (tier !== 'hard') duration(note.time, note.end - note.time, tier === 'easy' ? 4 : 3, 'Short spinner');
                const next = map.objects[i+1];
                if (next) duration(next.time, next.time - note.end, {easy:4, normal:2, hard:1}[tier], 'Little recovery after spinner');
            }
        }

        if (map.mode === 2 && ['easy', 'normal', 'hard'].includes(tier)) {
            const section = modeTiers[2][tierNames.indexOf(tier)];
            for (let i = 0; i < map.objects.length; i++) {
                const note = map.objects[i];
                if (note.kind !== 'spinner') continue;
                const before = map.objects[i-1], after = map.objects[i+1];
                // Catch's stated millisecond limits are fixed, not BPM-scaled.
                const minimumBefore = tier === 'hard' ? 125 : 250;
                if (before && note.time - before.end < minimumBefore) add(note.time,
                    'Only ' + Math.round(note.time - before.end) + ' ms before the banana shower; reference ' + minimumBefore + ' ms.', section);
                if (after && after.time - note.end < 250) add(after.time,
                    'Only ' + Math.round(after.time - note.end) + ' ms after the banana shower; reference 250 ms.', section);
            }
        }
        return rows.sort((a,b) => a.time - b.time);
    }

    window.KmhCriteriaChecks = { review, namedTier, guess, remember, analyse, modeTiers, tierNames };
})();
