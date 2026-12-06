const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.join(__dirname, '..');
const toolkit = fs.readFileSync(path.join(root, 'discussion_stuff/beatmap_toolkit.js'), 'utf8');
const start = toolkit.indexOf('    function selectedDifficulty()');
const end = toolkit.indexOf('    function make(', start);
let header = {dataset:{id:'222'}}, legacy = {dataset:{id:'333'}};
const context = {location:{pathname:'/beatmapsets/100/discussion/111/general'},
    document:{querySelector:selector => selector.includes('header-top') ? header : legacy}};
vm.runInNewContext(toolkit.slice(start,end) + '\nglobalThis.selectedDifficulty = selectedDifficulty;',context);
assert.equal(context.selectedDifficulty(),222);
header = null;
assert.equal(context.selectedDifficulty(),333);
legacy = null;
assert.equal(context.selectedDifficulty(),111);
context.location.pathname='/beatmapsets/100';
context.location.hash='#fruits/444';
let picker={getAttribute:()=> '#mania/555'};
context.document.querySelector=selector=>selector.includes('beatmapset-beatmap-picker')?picker:header;
assert.equal(context.selectedDifficulty(),555,'Info picker takes priority over a stale hash');
picker=null;
assert.equal(context.selectedDifficulty(),444,'Info hash provides a fallback during picker rerender');

let removed = 0;
const nav = {getBoundingClientRect:()=>({left:10}),scrollLeft:0,
    style:{setProperty(){}},setAttribute(){},removeAttribute(){removed++;}};
const active = {getBoundingClientRect:()=>({left:40,width:60}),closest:()=>nav};
const motion = {window:{addEventListener(){}},document:{querySelector:()=>active}};
vm.runInNewContext(fs.readFileSync(path.join(root,'discussion_stuff/ui_motion.js'),'utf8'),motion);
motion.window.KmhMotion.reconcile(true);
motion.window.KmhMotion.reconcile(false);
assert.equal(removed,1,'Leaving a discussion must release the native stripe without throwing');
console.log('Native header selection wins over legacy/URL state; tab motion cleans up when leaving discussions.');
