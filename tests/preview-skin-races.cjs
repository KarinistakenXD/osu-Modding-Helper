const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../discussion_stuff/beatmap_player.js'),'utf8');
const pending=[],builds=[];
const first={map:{mode:0},text:'',palette:[],skin:{old:true}},second={map:{mode:2},text:'',palette:[],skin:{other:true}};
const ctx={skinRevision:0,selectedSkin:'lazer',customSkin:null,skinImport:{},skinStatus:{},skinSelect:{},disposed:false,source:first,
    generation:0,skinCaption:(choice,mode)=>choice+' '+mode,baseSkin:(choice,mode)=>new Promise((resolve,reject)=>pending.push({choice,mode,resolve,reject})),
    discardUnusedSkins(){},engine:{buildSkin:(base,overlay,{mode})=>{assert.equal(base.mode,mode);builds.push(mode);return base;}},
    transport:{comboPalette:()=>[]},rebuild:async()=>{},mapTime:()=>2300,chrome:{storage:{local:{set:(value,callback)=>callback()}},runtime:{}}};
const from=source.indexOf('        async function changeSkin('),end=source.indexOf("        skinSelect.addEventListener",from);
vm.runInNewContext(source.slice(from,end)+'\nglobalThis.changeSkin=changeSkin;',ctx);
(async()=>{
    const change=ctx.changeSkin('default');
    assert.equal(pending[0].mode,0);
    ctx.source=second;pending[0].resolve({mode:0});
    await new Promise(setImmediate);
    assert.equal(pending[1].mode,2,'Cross-mode source change must request matching default texture family');
    pending[1].resolve({mode:2});await change;
    assert.deepEqual(builds,[2]);assert.equal(first.skin.old,true);assert.equal(second.skin.mode,2);
    const previous=second.skin;
    const failure=ctx.changeSkin('lazer');pending[2].reject(Error('Texture fetch failed'));await failure;
    assert.equal(ctx.selectedSkin,'default');assert.equal(second.skin,previous);
    assert.match(ctx.skinStatus.textContent,/Could not apply skin.*Texture fetch failed/);

    // A late preference snapshot must not overwrite a newer storage event.
    const a=source.indexOf('.then(values=>{',source.indexOf('const skinPreference'))+'.then('.length;
    const b=source.indexOf(').catch(',a);
    const prefs={skinRevision:1,humanRevision:1,accurateGameplay:true,disposed:true};
    vm.runInNewContext('globalThis.hydrate='+source.slice(a,b)+';',prefs);
    prefs.hydrate({previewHumanAuto:false});
    assert.equal(prefs.accurateGameplay,true);
    prefs.humanRevision=0;
    prefs.hydrate({previewHumanAuto:false});
    assert.equal(prefs.accurateGameplay,false,'An unedited initial preference still hydrates');
    console.log('Cross-mode default loading, texture failure rollback and late experimental preference hydration passed.');
})().catch(error=>{console.error(error);process.exitCode=1;});
