const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../discussion_stuff/beatmap_player.js'),'utf8');
const start=source.indexOf('        const baseSkin = async'),end=source.indexOf('        const skinPreference',start);
const calls=[],art={width:128,height:128};
let fail=false;
const sounds = new Map([['normal-hitnormal.wav', {}]]);
let sampleLoads = 0;
const ctx={previewHitsounds:undefined,context:{},loadPreviewHitsounds:async()=>{sampleLoads++;return sounds;},presetSkins:new Map(),originalSkin:async(preset,mode)=>{
    calls.push([preset,mode]);
    if(preset==='default'&&fail){fail=false;throw Error('Texture unavailable');}
    const images=new Map(preset==='default'?[['spinner-circle.png',art]]:[]);
    return {images,spinnerImages:new Map(images)};
}};
vm.runInNewContext(source.slice(start,end)+'\nglobalThis.baseSkin=baseSkin;',ctx);
(async()=>{
    const mania=await ctx.baseSkin('lazer',3);
    assert.equal(calls.length,1,'Other modes do not fetch standard fallback textures');
    assert.equal(mania.spinnerImages.size,0);
    const [std,concurrent]=await Promise.all([ctx.baseSkin('lazer',0),ctx.baseSkin('lazer',0)]);
    assert.equal(std.images,mania.images,'The previously cached generated skin gains its missing spinner family');
    assert.equal(std.images,concurrent.images);
    assert.equal(std.sounds,sounds);
    assert.equal(mania.sounds,sounds);
    assert.equal(sampleLoads,1,'The drawer decodes the samples only once');
    assert.equal(std.images.get('spinner-circle.png'),art);
    assert.equal(std.spinnerImages.get('spinner-circle.png'),art);
    assert.equal(calls.filter(([name])=>name==='default').length,1,'Concurrent loads share the legacy texture request');
    ctx.presetSkins.clear();fail=true;
    await assert.rejects(ctx.baseSkin('lazer',0),/Texture unavailable/);
    assert.equal(ctx.presetSkins.has('default0'),false,'A failed fallback request can retry');
    assert.equal((await ctx.baseSkin('lazer',0)).spinnerImages.size,1);
    console.log('Spinner fallback after another mode, concurrent cache reuse and fetch-failure retry passed.');
})().catch(error=>{console.error(error);process.exitCode=1;});
