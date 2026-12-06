const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const source=fs.readFileSync(path.join(__dirname,'../discussion_stuff/beatmap_player.js'),'utf8');
const start=source.indexOf('        function pause()');
const end=source.indexOf("        play.addEventListener('click'",start);
const pending=[];
const player={isPlaying:true,currentTimeMs:1000,durationMs:10000,pause(){this.isPlaying=false;},seek(time){this.currentTimeMs=time;},play(){this.isPlaying=true;}};
const audioSync={isPlaying:true,pause(){this.isPlaying=false;},playFrom(time){return new Promise(resolve=>pending.push(()=>{this.isPlaying=true;resolve();}));}};
const context={session:{player,audioSync,speed:1},wantsPlaying:true,playRequest:0,raf:0,selectionAt:null,
    play:{disabled:true},pauseButton:{disabled:false},video:{checked:false},field:{focus(){}},document:{activeElement:null},status:{},
    paint(){},onSeek(){},mapTime:()=>player.currentTimeMs,cancelAnimationFrame(){},requestAnimationFrame:()=>1};
vm.runInNewContext(source.slice(start,end)+'\nglobalThis.seek=seekTo;globalThis.pauseIt=pause;globalThis.startIt=start;',context);
(async()=>{
    context.seek(2000,true,true);
    context.seek(2400,true,true);
    assert.equal(pending.length,2,'A second wheel seek must preserve pending playback intent');
    pending[1]();await new Promise(setImmediate);
    assert.equal(player.currentTimeMs,2400);assert.equal(player.isPlaying,true);
    pending[0]();await new Promise(setImmediate);
    assert.equal(player.currentTimeMs,2400,'Late earlier start must not rewind the playhead');
    context.seek(2800,true,true);context.pauseIt();pending[2]();await new Promise(setImmediate);
    assert.equal(player.isPlaying,false,'Explicit pause wins over an outstanding start');
    audioSync.playFrom=async()=>{throw Error('Audio resume denied');};
    await context.startIt();
    assert.equal(context.play.disabled,false,'Failed audio start leaves Play available for retry');
    assert.equal(context.pauseButton.disabled,true);
    assert.equal(context.wantsPlaying,false);
    audioSync.playFrom=async()=>{audioSync.isPlaying=false;};
    await context.startIt();
    assert.equal(context.wantsPlaying,false,'A cancelled/non-running audio start must not leave phantom play intent');
    audioSync.playFrom=async()=>{audioSync.isPlaying=true;};
    await context.startIt();
    assert.equal(player.isPlaying,true,'Retry starts the player after an audio failure');
    context.pauseIt();
    console.log('Repeated wheel seeks preserve pending playback; latest seek and explicit pause win.');
})().catch(error=>{console.error(error);process.exitCode=1;});
