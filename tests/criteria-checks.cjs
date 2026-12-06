const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname,'..');
const ctx = {window:{}};
for (const file of ['editor_transport.js','beatmap_file.js','criteria_checks.js']) vm.runInNewContext(fs.readFileSync(path.join(root,'discussion_stuff',file),'utf8'),ctx);
const {parse} = ctx.window.KmhBeatmapFile;
const {review,namedTier} = ctx.window.KmhCriteriaChecks;
function map(mode, objects, points='0,333.333,4,1,0,100,1,0', version='Test') {
 return parse(`osu file format v14\n[General]\nMode:${mode}\n[Metadata]\nVersion:${version}\n[Difficulty]\nCircleSize:4\n[TimingPoints]\n${points}\n[HitObjects]\n${objects}`);
}
const clean = map(0,'64,64,1000,1,0\n400,300,1100,1,0');
assert.equal(review(clean,'expert').length,0,'fast intervals alone must not create RC findings');
assert.equal(review(clean,'').length,0,'unknown tier must not use a star-rating guess');
assert.equal(namedTier(map(2,'',undefined,"Souyaen's Platter")),'hard');
assert.equal(namedTier(map(0,'',undefined,'7 stars')),'');
const mania = map(3,'64,192,1000,128,0,1020:0:0:0:0:\n192,192,1100,1,0\n320,192,1200,1,0\n448,192,1300,1,0');
assert.equal(review(mania,'expert').length,1);
assert.match(review(mania,'expert')[0].label,/Short long note.*20 ms.*180 BPM reference: 28 ms/);
assert.match(review(mania,'expert')[0].url,/osu!mania#general$/);
const slower = map(3,'64,192,1000,128,0,1030:0:0:0:0:\n192,192,1100,1,0\n320,192,1200,1,0\n448,192,1300,1,0','0,666.666,4,1,0,100,1,0');
assert.equal(review(slower,'expert').length,0,'local BPM must not invent a stricter fixed-time minimum');
assert.equal(review(slower,'easy').length,1,'explicit tier applies its sourced hold-duration guideline');
assert.match(review(map(3,'64,192,1000,1,0\n64,192,1000,1,0'))[0].label,/Empty columns|Two notes/);
const variable = map(1,'64,192,1100,1,0\n192,192,1140,1,0','0,500,4,1,0,100,1,0\n1000,250,4,1,0,100,1,0');
assert.match(review(variable,'hard')[0].label,/240 BPM/);
assert.equal(review(variable,'expert').length,0);
assert.equal(review(map(0,'256,192,1000,8,0,1100\n64,64,1200,1,0'),'normal').length,2);
assert.equal(review(map(2,'64,192,1000,1,0\n256,192,1200,8,0,2200\n128,192,2400,1,0'),'easy').length,2);
const {guess}=ctx.window.KmhCriteriaChecks;
const spaced=map(0,Array.from({length:30},(_,i)=>`64,64,${1000+i*1000},1,0`).join('\n'));
const dense=map(0,Array.from({length:30},(_,i)=>`64,64,${1000+i*90},1,0`).join('\n'));
assert.equal(guess(spaced,1.2).tier,'easy');
assert.equal(guess(dense,6.4).tier,'expert');
assert.match(guess(dense,6.4).detail,/90 ms.*notes\/s.*BPM/);
const conflict={...dense,version:'Easy'};
assert.equal(guess(conflict,7).tier,'easy','An explicit name wins over conflicting numerical evidence');
assert.match(guess(conflict,7).detail,/Measurements look higher.*named level is kept/);
assert.equal(guess({...spaced,version:'Expert'},1.2).tier,'expert');
assert.match(guess({...spaced,version:'Expert'},1.2).detail,/Measurements look lower/);
for(const version of ["Karin's Light Insane",'Light-Insane','LightInsane']){
    const result=guess({...dense,version},7);
    assert.equal(result.tier,'insane');
    assert.match(result.detail,/lower end of Insane.*no separate RC level/);
}
for(const [version,tier,note] of [['Another','insane',/Insane reference/],['Black Another','expert',/Expert reference/],
    ['Extra','expert',/Expert reference/],['Beginner','easy',/below Easy/],['Extreme','expert',/above Expert/],
    ['Hyper','hard',/between Hard and insane/],['Advanced','normal',/between Normal and hard/],
    ['Heavy Insane','insane',/upper end of Insane/]]){
    const result=guess({...spaced,version},1.2);assert.equal(result.tier,tier,version);assert.match(result.detail,note,version);
}
assert.equal(namedTier(map(0,'',undefined,"Expert's Easy")),'easy','Possessive mapper names must not become difficulty votes');
assert.equal(namedTier(map(0,'',undefined,'Extraordinary')),'');
assert.equal(namedTier(map(0,'',undefined,'Insanely good')),'');
assert.equal(namedTier(map(0,'',undefined,'Normal / Hard')),'','Ambiguous explicit names need manual choice');
const mutable={...spaced,version:'Easy'};
assert.equal(guess(mutable,4).tier,'easy');mutable.version='Insane';assert.equal(guess(mutable,4).tier,'insane','Name changes invalidate cached guesses');
assert.equal(guess(map(0,''),NaN).tier,'');
assert.equal(guess(map(1,'',undefined,'Inner Oni')).tier,'expert');
assert.equal(guess(map(2,'',undefined,'Deluge')).tier,'expert');
assert.match(guess({...spaced,timing:[...spaced.timing,{time:1200,length:250,red:true}]},2).detail,/180–240 BPM/);
const chords=map(3,Array.from({length:16},(_,i)=>[64,192,320,448].map(x=>`${x},192,${1000+i*250},1,0`).join('\n')).join('\n'));
assert.match(guess(chords,5).detail,/250 ms.*16 notes\/s/,'Chords count toward density, not zero-ms onset gaps');
console.log('Criteria checks: no interval noise, explicit tiers, per-section BPM, 180 BPM thresholds, fixed catch limits and specific source links passed.');
