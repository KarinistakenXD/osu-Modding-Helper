(() => {
    'use strict';

    let ready;
    async function estimate(text, mods) {
        if (typeof text !== 'string' || text.length > 4 * 1024 * 1024 || !/^\s*osu file format v\d+/.test(text)) {
            throw Error('Invalid beatmap data');
        }
        const allowed = 2 | 8 | 16 | 64 | 256 | 512; // EZ, HD, HR, DT, HT, NC
        if (!Number.isInteger(mods) || mods < 0 || mods > allowed || (mods & ~allowed) !== 0 ||
            ((mods & 2) && (mods & 16)) || ((mods & 512) && !(mods & 64)) || ((mods & 256) && (mods & 64))) {
            throw Error('Invalid preview mods');
        }
        const engine = self.KmhRosu;
        ready ??= engine.default({ module_or_path: chrome.runtime.getURL('vendor/rosu_pp_js_bg.wasm') })
            .catch(error => { ready = null; throw error; });
        await ready;
        const map = new engine.Beatmap(text);
        try {
            if (map.isSuspicious()) throw Error('PP estimate unavailable for this chart');
            const settings = { mods, lazer: false };
            const calculation = new engine.Performance({ ...settings, accuracy: 100, misses: 0 });
            try {
                const result = calculation.calculate(map);
                try {
                    const difficulty = result.difficulty;
                    try {
                        const combo = difficulty.maxCombo;
                        const targets = [[0, 0]];
                        const difficultyCalc = new engine.Difficulty(settings);
                        try {
                            const gradual = difficultyCalc.gradualDifficulty(map);
                            try {
                                const count = gradual.nRemaining;
                                const samples = Math.min(count, 768);
                                let previous = 0;
                                for (let i = 1; i < samples; i++) {
                                    const n = Math.floor(i * count / samples);
                                    const checkpoint = gradual.nth(n - previous - 1);
                                    previous = n;
                                    if (!checkpoint) break;
                                    try {
                                        const fraction = combo ? checkpoint.maxCombo / combo : n / count;
                                        if (!(fraction > targets.at(-1)[0] && fraction < 1)) continue;
                                        const partial = calculation.calculate(checkpoint);
                                        try {
                                            if (Number.isFinite(partial.pp)) targets.push([fraction, partial.pp]);
                                        } finally { partial.free(); }
                                    } finally { checkpoint.free(); }
                                }
                            } finally { gradual.free(); }
                        } finally { difficultyCalc.free(); }
                        targets.push([1, result.pp]);
                        return { pp: result.pp, combo, targets };
                    }
                    finally { difficulty.free(); }
                } finally { result.free(); }
            } finally { calculation.free(); }
        } finally { map.free(); }
    }

    self.KmhBeatmapPerformance = { estimate };
})();
