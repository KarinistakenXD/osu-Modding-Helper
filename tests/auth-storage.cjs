const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const source = fs.readFileSync(path.join(process.argv[2], 'osu_auth_manager.js'), 'utf8');

function fixture(fail = '') {
    let token = {accessToken: 'old', refreshToken: 'refresh', expiresAt: 0};
    let requests = 0;
    const chrome = {runtime: {}, storage: {local: {}}};
    const finish = (operation, callback, value) => {
        if (operation === fail) chrome.runtime.lastError = {message: operation + ' failed'};
        callback(value);
        delete chrome.runtime.lastError;
    };
    chrome.storage.local.get = (keys, callback) => finish('get', callback, fail === 'get' ? undefined : {osuAuthToken: token});
    chrome.storage.local.set = (record, callback) => {
        if (fail !== 'set') token = record.osuAuthToken;
        finish('set', callback);
    };
    chrome.storage.local.remove = (key, callback) => {
        if (fail !== 'remove') token = null;
        finish('remove', callback);
    };
    chrome.identity = {
        getRedirectURL: () => 'https://example.chromiumapp.org/',
        launchWebAuthFlow: ({url}, callback) => {
            const state = new URL(url).searchParams.get('state');
            callback('https://example.chromiumapp.org/?code=code&state=' + state);
        }
    };
    const context = {self: {}, chrome, URL, crypto: require('node:crypto').webcrypto, AbortSignal, Date,
        fetch: async () => {
            requests++;
            await new Promise(resolve => setTimeout(resolve, 5));
            return {ok: true, json: async () => ({access_token:'new', refresh_token:'rotated', expires_in:3600})};
        }};
    vm.runInNewContext(source, context);
    return {auth: context.self.OsuAuthManager, token: () => token, requests: () => requests};
}

(async () => {
    const read = fixture('get');
    await assert.rejects(read.auth.getValidAccessToken(), /get failed/);
    await assert.rejects(read.auth.getAuthStatus(), /get failed/);
    await assert.rejects(read.auth.refreshAccessToken(), /get failed/);
    assert.equal(read.requests(), 0, 'storage read failure must not contact the proxy');

    const write = fixture('set');
    await assert.rejects(write.auth.refreshAccessToken(), /set failed/);
    await assert.rejects(write.auth.refreshAccessToken(), /set failed/);
    assert.equal(write.requests(), 2, 'failed refresh must release its in-flight state');
    assert.equal(write.token().accessToken, 'old');
    await assert.rejects(write.auth.startAuthFlow(), /set failed/);

    const remove = fixture('remove');
    await assert.rejects(remove.auth.disconnect(), /remove failed/);
    assert.ok(remove.token(), 'failed disconnect must not claim token removal');

    const good = fixture();
    const [first, second] = await Promise.all([good.auth.refreshAccessToken(), good.auth.refreshAccessToken()]);
    assert.equal(good.requests(), 1);
    assert.equal(first.accessToken, second.accessToken);
    assert.equal(await good.auth.getValidAccessToken(), 'new');
    assert.equal((await good.auth.getAuthStatus()).connected, true);
    await good.auth.disconnect();
    assert.equal((await good.auth.getAuthStatus()).connected, false);
    console.log('OAuth storage failures propagate for reads, login, refresh and disconnect; single-flight refresh and normal status still work. Mock only, no OAuth requests sent.');
})().catch(error => {console.error(error); process.exitCode = 1;});
