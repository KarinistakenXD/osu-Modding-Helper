const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');

const root = path.join(__dirname, '..');
const settings = { kmhTranslateProvider: 'openrouter', kmhTranslateLanguage: 'Thai' };
const calls = [];
let alter = false;
const ctx = {
    self: {}, URL, AbortSignal,
    chrome: { storage: { local: { get: async defaults => ({ ...defaults, ...settings }) } } },
    async fetch(url, options) {
        const { parts } = JSON.parse(JSON.parse(options.body).messages[1].content);
        calls.push({ url, options, parts });
        const translated = parts.map(part => 'Translated ' + part);
        if (alter) translated[0] = 'Reference was dropped';
        return { ok: true, json: async () => ({ choices: [{ finish_reason: 'stop', message: { content: JSON.stringify(translated) } }] }) };
    },
};
for (const file of ['translation_config.js', 'translation_worker.js']) {
    vm.runInNewContext(fs.readFileSync(path.join(root, file), 'utf8'), ctx);
}

(async () => {
    const request = { kind: 'beatmap discussion', parts: ['Check AR at 00:32:544 (1, 2)', 'Align to 1/4'] };
    const sender = { url: 'https://osu.ppy.sh/beatmapsets/42/discussion', frameId: 0 };
    const translate = ctx.self.KmhTranslatePost;
    assert.equal((await translate(request, { ...sender, frameId: 2 })).error, 'Translation is unavailable on this page.');
    assert.equal((await translate(request, sender)).needsSetup, true);
    assert.equal(calls.length, 0);
    settings.kmhTranslateOpenRouterKey = 'fixture-router-key';
    const good = await translate(request, sender);
    assert.equal(good.language, 'Thai');
    assert.equal(good.translations.join('|'), 'Translated Check AR at 00:32:544 (1, 2)|Translated Align to 1/4');
    assert.ok(calls[0].parts[0].includes('⟦OSU_0⟧'));
    assert.equal(calls[0].options.redirect, 'error');
    assert.match(calls[0].url, /^https:\/\/openrouter\.ai\//);
    alter = true;
    assert.match((await translate(request, sender)).error, /protected reference/);
    alter = false;
    settings.kmhTranslateProvider = 'gemini';
    assert.equal((await translate(request, sender)).needsSetup, true);
    settings.kmhTranslateGeminiKey = 'fixture-gemini-key';
    assert.ok((await translate(request, sender)).translations);
    assert.match(calls.at(-1).url, /^https:\/\/generativelanguage\.googleapis\.com\//);
    assert.equal(calls.at(-1).options.headers.Authorization, 'Bearer fixture-gemini-key');
    settings.postTranslation = false;
    assert.match((await translate(request, sender)).error, /turned off/);
    assert.equal(calls.length, 3);
    console.log('Translation: route checks, provider key isolation, protected references and opt-out passed.');
})().catch(error => { console.error(error); process.exitCode = 1; });
