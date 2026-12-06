const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const source = fs.readFileSync(path.join(process.argv[2], 'runtime_read.js'), 'utf8');
function run(responses) {
    let sends = 0;
    const runtime = {
        sendMessage(_message, reply) {
            const { value, error } = responses[sends++];
            this.lastError = error && { message: error };
            reply(value);
        }
    };
    const timers = [];
    const context = vm.createContext({ chrome: { runtime }, setTimeout: callback => timers.push(callback) });
    vm.runInContext(source, context);
    let result;
    context.kmhReadRuntime({ action: 'getAuthStatus' }, (reply, error) => { result = { reply, error }; });
    while (timers.length) timers.shift()();
    return { result, sends };
}
const cold = { error: 'The message port closed before a response was received.' };
const ready = { value: { data: { connected: false } } };
assert.deepEqual(run([cold, ready]), { sends: 2, result: { reply: ready.value, error: undefined } });
assert.equal(run([cold, cold]).sends, 2);
assert.equal(run([{ error: 'Extension context invalidated.' }]).sends, 1);
assert.equal(run([{ value: { error: 'rate_limited' } }]).sends, 1);
console.log('Runtime reads retry transient transport failures once and preserve definitive errors.');
