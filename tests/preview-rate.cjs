const assert=require('node:assert/strict');
const fs=require('node:fs');
const vm=require('node:vm');
const path=require('node:path');
const source=fs.readFileSync(path.join(__dirname,'../discussion_stuff/beatmap_player.js'),'utf8');
function button(data,pressed=false){return {dataset:data,disabled:false,parentElement:{dataset:{},setAttribute(){}},setAttribute(key,value){this[key]=value;},'aria-pressed':String(pressed),addEventListener(type,fn){this.click=fn;}};}
const rates=[1,.75].map(value=>button({rate:String(value)},value===1));
const speeds=[button({speed:'DT'},true),button({speed:'NC'})];
const calls=[];
const hint={hidden:true};
const ctx={rateModHint:hint,rates,preservePitch:{checked:false,addEventListener(){}},speeds,modControls:speeds,pressed:button=>button['aria-pressed']==='true',rateRequest:0,playbackRate:1,
    source:{target:2300},session:null,generation:4,status:{},mapTime:()=>777,paint(){},
    rebuild:async(time,id)=>{calls.push({time,id,dt:speeds[0]['aria-pressed'],rate:ctx.playbackRate});}};
const from=source.indexOf('        function syncSpeedMods()');
const end=source.indexOf("        noteSpeed.addEventListener",from);
vm.runInNewContext(source.slice(from,end),ctx);
(async()=>{
    await rates[1].click();
    assert.deepEqual(calls,[{time:2300,id:5,dt:'false',rate:.75}], 'Pending initial DT session must be invalidated and rebuilt without DT');
    assert.ok(speeds.every(button=>button.disabled));
    assert.match(speeds[0].parentElement.dataset.rateHint,/not 100%/);
    assert.equal(hint.hidden,false,'Custom rate shows the speed-mod hint');
    await rates[0].click();
    assert.ok(speeds.every(button=>!button.disabled));
    assert.equal(ctx.playbackRate,1);
    assert.equal(hint.hidden,true,'100% hides the speed-mod hint');
    console.log('Custom rate cancels pending initial DT, keeps requested timestamp, disables speed mods and restores them at 100%.');

    // HT goes through the same speed-mod path as DT/NC.
    const transport={};
    vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../discussion_stuff/editor_transport.js'),'utf8'),{window:transport,document:{}});
    const {modFlags}=transport.KmhEditorTransport;
    assert.equal(modFlags(false,false,'HT'),256);
    assert.equal(modFlags(false,false,'DT'),64);
    assert.equal(modFlags(false,false,'NC'),576);

    // Speed mods are mutually exclusive, so HT never stacks with DT/NC.
    const htSpeeds=[button({speed:'DT'},true),button({speed:'NC'}),button({speed:'HT'})];
    const easy=button({}),hardRock=button({});
    const toggleFrom=source.indexOf('        for (const control of modControls) control.addEventListener');
    const toggleEnd=source.indexOf('\n        });',toggleFrom)+'\n        });'.length;
    vm.runInNewContext(source.slice(toggleFrom,toggleEnd),{modControls:htSpeeds,speeds:htSpeeds,easy,hardRock,
        pressed:button=>button['aria-pressed']==='true',source:null});
    htSpeeds[2].click();
    assert.deepEqual(htSpeeds.map(button=>button['aria-pressed']),['false','false','true'],'HT replaces DT');
    htSpeeds[0].click();
    assert.deepEqual(htSpeeds.map(button=>button['aria-pressed']),['true','false','false'],'DT replaces HT');

    // A custom rate clears a pressed HT and disables it, so the rate is never applied twice.
    htSpeeds[2].click();
    const htCalls=[],htRates=[1,.75].map(value=>button({rate:String(value)},value===1));
    const htCtx={rateModHint:{hidden:true},rates:htRates,preservePitch:{checked:false,addEventListener(){}},speeds:htSpeeds,modControls:htSpeeds,
        pressed:button=>button['aria-pressed']==='true',rateRequest:0,playbackRate:1,source:{target:1200},session:null,
        generation:0,status:{},mapTime:()=>0,paint(){},
        rebuild:async(time,id)=>{htCalls.push({id,ht:htSpeeds[2]['aria-pressed'],rate:htCtx.playbackRate});}};
    vm.runInNewContext(source.slice(from,end),htCtx);
    await htRates[1].click();
    assert.deepEqual(htCalls,[{id:1,ht:'false',rate:.75}],'Custom rate must rebuild without HT');
    assert.ok(htSpeeds.every(button=>button.disabled));
    await htRates[0].click();
    assert.ok(htSpeeds.every(button=>!button.disabled));
    console.log('HT maps to flag 256, is exclusive with DT/NC, and is cleared and disabled at custom rates.');
})().catch(error=>{console.error(error);process.exitCode=1;});
