// Unit tests of the actual narration hook using minimal React-hook and Audio
// doubles. These validate playback control logic, not a full React render.
import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import vm from 'node:vm'

function harness() {
  const states=[], cleanups=[], events={}, audios=[]
  let fail=null
  class FakeAudio {
    constructor(src){this.src=src;this.paused=true;this.removed=false;audios.push(this)}
    play(){if(fail)return Promise.reject(fail);this.paused=false;this.onplaying?.();return Promise.resolve()}
    pause(){this.paused=true}
    removeAttribute(name){if(name==='src'){this.src='';this.removed=true}}
    load(){}
  }
  const document={hidden:false,addEventListener:(key,fn)=>events[key]=fn,removeEventListener:(key)=>delete events[key]}
  const context=vm.createContext({
    Audio:FakeAudio,document,
    assetUrl:(path)=>`/${path}`,
    useRef:(value)=>({current:value}),
    useCallback:(fn)=>fn,
    useState:(value)=>{const state={value};states.push(state);return[value,next=>{state.value=typeof next==='function'?next(state.value):next}]},
    useEffect:(fn)=>{const cleanup=fn();if(cleanup)cleanups.push(cleanup)},
  })
  let source=readFileSync('src/hooks/useNarration.js','utf8')
  source=source.replace(/^import .*$/gm,'').replace('export default function useNarration','function useNarration')
  vm.runInContext(`${source}\nthis.hook=useNarration()`,context)
  return {api:context.hook,audios,document,events,cleanups,state:()=>states[0].value,setFailure:error=>fail=error}
}
const west={id:'tower-west',audio:'audio/tower-west.mp3'},east={id:'tower-east',audio:'audio/tower-east.mp3'}
test('click selection starts the correct bundled introduction',async()=>{
 const h=harness();h.api.play(west);await Promise.resolve()
 assert.equal(h.audios[0].src,'/audio/tower-west.mp3');assert.equal(h.state().status,'playing');assert.equal(h.state().id,west.id)
})
test('clicking another component stops and unloads the previous recording',()=>{
 const h=harness();h.api.play(west);const oldEnded=h.audios[0].onended;h.api.play(east)
 assert.equal(h.audios[0].paused,true);assert.equal(h.audios[0].removed,true)
 assert.equal(h.audios[1].paused,false);assert.equal(h.state().id,east.id)
 oldEnded();assert.equal(h.state().id,east.id)
})
test('Stop cancels playback and resets the status',()=>{
 const h=harness();h.api.play(west);h.api.stop()
 assert.equal(h.audios[0].paused,true);assert.equal(h.state().status,'idle')
})
test('blocked autoplay displays an actionable message',async()=>{
 const h=harness();h.setFailure({name:'NotAllowedError'});h.api.play(west);await Promise.resolve()
 assert.equal(h.state().status,'error');assert.match(h.state().error,/Click Play introduction/)
})
test('audio volume is clamped and retained across new selections',()=>{
 const h=harness();h.api.setVolume(.35);h.api.play(west)
 assert.equal(h.audios[0].volume,.35);h.api.setVolume(8);assert.equal(h.audios[0].volume,1)
 h.api.play(east);assert.equal(h.audios[1].volume,1);h.api.setVolume(-3);assert.equal(h.audios[1].volume,0)
})
test('hidden tabs stop the current introduction',()=>{
 const h=harness();h.api.play(west);h.document.hidden=true;h.events.visibilitychange()
 assert.equal(h.state().status,'idle');assert.equal(h.audios[0].paused,true)
})
test('unmount releases audio and ignores late promises',async()=>{
 const h=harness();h.api.play(west);for(const cleanup of h.cleanups)cleanup();await Promise.resolve()
 assert.equal(h.audios[0].paused,true);assert.equal(h.audios[0].removed,true)
})
test('end-of-recording is reflected in the player state',()=>{
 const h=harness();h.api.play(west);h.audios[0].onended();assert.equal(h.state().status,'ended')
})
