const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const source = fs.readFileSync(path.join(__dirname,'../discussion_stuff/beatmap_player.js'),'utf8');
// Exercise the actual replacement boundary without a browser or real audio allocation.
const start = source.indexOf('        async function rebuild(');
const end = source.indexOf('        for (const control of modControls)',start);
assert.ok(start >= 0 && end > start);
let discarded = 0, released = 0, replaced = 0;
const old = {player:{isPlaying:true}};
const next = {audioSync:{setUserRate:async()=>{throw Error('tempo memory limit');}},destroy:()=>discarded++};
const ctx = {building:0,preservePitch:{checked:false,addEventListener(){}},discardUnusedSkins(){},source:{assets:{},bytes:new Uint8Array(),map:{},skin:{}},modControls:[],pressed:()=>false,
    transport:{modFlags:()=>0},hidden:{},hardRock:{},easy:{},scoreV2:{},humanAuto:{checked:false},speeds:[],context:{},generation:1,session:old,playbackRate:.25,
    document:{createElement:()=>({setAttribute(){},dataset:{}})},engine:{createPreview:async()=>next},
    releaseSession:()=>released++,canvas:{replaceWith:()=>replaced++}};
vm.runInNewContext(source.slice(start,end)+'\nglobalThis.rebuild = rebuild;',ctx);
(async()=>{
    await assert.rejects(ctx.rebuild(3000,1),/tempo memory limit/);
    assert.equal(ctx.session,old);
    assert.equal(ctx.session.player.isPlaying,true);
    assert.equal(released,0);
    assert.equal(replaced,0);
    assert.equal(discarded,1);
    console.log('Rejected rate/mod preparation retains the working player and discards only the failed replacement.');
})().catch(error=>{console.error(error);process.exitCode=1;});
