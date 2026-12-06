const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = path.join(process.argv[2], 'discussion_stuff', 'beatmap_file.js');
const context = { window: {} };
vm.runInNewContext(fs.readFileSync(source, 'utf8'), context);
const { parse, inspect, nearby, selectPattern } = context.window.KmhBeatmapFile;

function chart(mode, objects) {
    return '\uFEFFosu file format v14\r\n[General]\r\nMode: ' + mode +
        '\r\n[Metadata]\r\nVersion: Test\r\n[Difficulty]\r\nCircleSize:4\r\n' +
        '[TimingPoints]\r\n-50,500,4,1,0,100,1,0\r\n1000,-50,4,1,0,70,0,0\r\n' +
        '2000,250,3,1,0,70,1,0\r\n3000,250,3,1,0,100,1,0\r\n[HitObjects]\r\n' +
        objects.join('\r\n');
}

const fixtures = [
    [['64,64,2200,5,0,0:0:0:82:', '64,64,2250,1,0', '192,128,2500,2,0,L|300:128,1,108'],
        'Slider start'],
    [['0,0,2000,1,0', '0,0,2060,1,4', '0,0,2120,1,0', '0,0,2180,1,0',
        '0,0,2500,1,10', '0,0,2600,8,0,2800'], 'Denden'],
    [['32,192,2200,1,0', '448,192,2300,1,0', '200,192,2500,2,0,L|300:192,1,100',
        '256,192,2800,8,0,3200'], 'Banana shower'],
    [['511,192,1000,128,0,2200:0:0:0:80:', '511,192,2000,1,0', '511,192,2050,1,0',
        '0,192,2500,1,0'], 'Lane 4 hold'],
];

for (const [mode, [lines, label]] of fixtures.entries()) {
    const map = parse(chart(mode, lines));
    const result = inspect(map);
    assert.equal(map.mode, mode);
    assert.equal(map.version, 'Test');
    assert.ok(result.timing.some(row => row.time === -50 && row.label.includes('120 BPM')));
    assert.ok(result.timing.some(row => row.time === 1000 && row.label.includes('70%')));
    assert.ok(result.timing.some(row => row.time === 2000 && row.label.includes('240 BPM') && row.label.includes('3 beats')));
    assert.ok(result.timing.some(row => row.time === 3000 && row.label.includes('100%')));
    assert.ok(map.objects.some(object => object.label.includes(label)));
}

const standard = parse(chart(0, fixtures[0][0]));
assert.ok(inspect(standard).timing.some(row => row.time === 2200 && row.label.includes('82%')));
const taiko = parse(chart(1, fixtures[1][0]));
assert.ok(taiko.objects.some(object => object.label === 'Big don'));
assert.ok(taiko.objects.some(object => object.label === 'Kat'));
const mania = parse(chart(3, fixtures[3][0]));
assert.equal(mania.objects[0].lane, 3);
assert.equal(mania.objects[0].end, 2200);
assert.equal(selectPattern(mania, 1000, '00:01:000 (1000|3)')[0].kind, 'hold');
assert.equal(selectPattern(mania, 1000, '00:01:000 (1000|2)').length, 0);
assert.equal(selectPattern(mania, 2000, '00:02:000')[0].time, 2000);
assert.equal(selectPattern(mania, 1234).length, 0);
const comboSelection = parse(chart(0, ['64,64,1000,5,0', '80,80,1100,1,0', '96,96,1200,1,0', '100,100,1300,5,0']));
assert.equal(JSON.stringify(selectPattern(comboSelection, 1100, '00:01:100 (2,3)').map(note => note.time)), '[1100,1200]');
assert.equal(new Set(mania.objects.map(note => note.sourceIndex)).size, mania.objects.length);
assert.ok(nearby(mania, 2100, 150).some(object => object.time === 1000));
assert.ok(inspect(mania).timing.some(row => row.time === 1000 && row.label.includes('80%')));
assert.equal(parse(chart(0, ['64,64,1500,1,0']).replace('format v14', 'format v4')).objects[0].time, 1524);
assert.equal(parse(chart(0, []).replace('Mode: 0', '')).mode, 0);
assert.throws(() => parse(chart(8, [])), /mode/i);
assert.throws(() => parse('<html>sign in</html>'), /\.osu/);
console.log('Four rulesets, timing changes, volume overrides, holds, and invalid file handling passed.');
