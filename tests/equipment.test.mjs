import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, existsSync, statSync } from 'node:fs'
import { EQUIPMENT, EQUIPMENT_BY_ID, YARD_EQUIPMENT, normalizeName } from '../src/data/equipment.js'
function gltf(path) {
 const b=readFileSync(path)
 return JSON.parse(b.subarray(20,20+b.readUInt32LE(12)).toString())
}
test('all 39 identities and voice scripts are present',()=>{
 assert.equal(EQUIPMENT.length,39)
 assert.equal(Object.keys(EQUIPMENT_BY_ID).length,39)
 for(const e of EQUIPMENT) {
  assert.ok(e.narration.length>80,e.id)
  assert.ok(existsSync(`public/${e.audio}`),e.id)
  assert.ok(statSync(`public/${e.audio}`).size>10000,e.id)
 }
})
test('every named group in the supplied GLB has a specific introduction',()=>{
 const g=gltf('public/models/substation-reference.glb')
 const groups=g.nodes.filter(n=>n.mesh!==undefined)
 assert.equal(groups.length,27)
 for(const n of groups) assert.ok(YARD_EQUIPMENT[normalizeName(n.name)],n.name)
})
test('meters and individual safety items can be distinguished from their parent assembly',()=>{
 const g=gltf('public/models/mv-switchgear.glb')
 assert.ok(g.nodes.some(n=>normalizeName(n.name).includes('relaydisplay')))
 const s=gltf('public/models/safety-station.glb')
 for(const word of ['eyewash','extinguisher']) assert.ok(s.nodes.some(n=>normalizeName(n.name).includes(word)))
})
test('voice regeneration manifest matches the runtime catalog exactly',()=>{
 const manifest=JSON.parse(readFileSync('scripts/narration-scripts.json','utf8'))
 assert.deepEqual(manifest,EQUIPMENT)
})
test('no source model is referenced from an external URL',()=>{
 const s=readFileSync('src/components/PowerHouseScene.jsx','utf8')
 assert.ok(!s.includes('https://'))
 assert.ok(s.includes('assetUrl(`models/${file}`)'))
})
