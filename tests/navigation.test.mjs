import test from 'node:test'
import assert from 'node:assert/strict'
import { moveOnGround, blocked, zoneAt, groundHeight, DESTINATIONS, NAVIGATION_COLLIDERS, WORLD_BOUNDS } from '../src/lib/navigation.js'
function path(points) {
  let p = { x: points[0][0], z: points[0][1] }
  for (const [x,z] of points.slice(1)) {
    p = moveOnGround(p, x-p.x, z-p.z)
    assert.ok(Math.hypot(p.x-x,p.z-z) < .01, `Route blocked before ${x},${z}: got ${p.x},${p.z}`)
  }
  return p
}
test('front door can be entered and exited', () => {
  path([[0,17],[0,5],[0,17]])
})
test('walk around the east wall without being snapped indoors', () => {
  const p = path([[0,17],[12,17],[12,-17],[24,-17],[24,-45]])
  assert.ok(Math.abs(p.x-24) < 1e-8)
})
test('walk around the west wall without being snapped indoors', () => {
  path([[0,17],[-24,17],[-24,-46]])
})
test('can approach the yard from the exterior', () => {
  path([[0,17],[12,17],[12,-18],[1,-18],[1,-26]])
})
test('can circle the complete west tower base', () => {
  path([[-24,-39.2],[-24,-44],[-14,-44],[-14,-36],[-24,-36],[-24,-39.2]])
})
test('can circle the complete east tower base', () => {
  path([[24,-39.82],[24,-45],[15,-45],[15,-35],[24,-35],[24,-39.82]])
})
test('meter panel destination is reachable from the entrance', () => {
  path([[0,17],[0,-4.4],[-2.55,-4.4]])
})
test('cannot walk through front solid wall', () => {
  const p=moveOnGround({x:5,z:15},0,-10)
  assert.ok(p.z>10.1 && p.z<10.5)
})
test('cannot tunnel through side wall at a large timestep', () => {
  const p=moveOnGround({x:12,z:0},-8,0)
  assert.ok(p.x>8.1)
})
test('cannot tunnel through the back wall', () => {
  const p=moveOnGround({x:0,z:-8},0,-12)
  assert.ok(p.z>-9.9)
})
test('slides along wall rather than freezing both axes', () => {
  const p=moveOnGround({x:8.5,z:1},-1,-3)
  assert.ok(p.x>8.1); assert.ok(p.z < -1.9)
})
test('all shortcuts land outside collision geometry', () => {
  for (const [key,d] of Object.entries(DESTINATIONS)) {
    assert.equal(blocked(d.position[0],d.position[2]),false,key)
  }
})
test('full outer bounds contain both complete tower views', () => {
  assert.ok(WORLD_BOUNDS.minX < -25 && WORLD_BOUNDS.maxX > 25)
  assert.ok(WORLD_BOUNDS.minZ < -50)
})
test('outer world limits prevent leaving the floor', () => {
  const p=moveOnGround({x:30,z:-56},20,-20)
  assert.equal(p.x,WORLD_BOUNDS.maxX); assert.equal(p.z,WORLD_BOUNDS.minZ)
})
test('outside beside the building is not labeled an indoor room', () => {
  assert.equal(zoneAt(12,0),'EXTERIOR')
  assert.equal(zoneAt(-12,0),'EXTERIOR')
  assert.equal(zoneAt(1,-27),'OUTDOOR SUBSTATION')
  assert.equal(zoneAt(-24,-39),'WEST TOWER / SHELTER')
})
test('inside retains room zone labeling', () => {
  assert.equal(zoneAt(0,4),'CONTROL AISLE')
  assert.equal(zoneAt(-2,-4),'SWITCHGEAR HALL')
  assert.equal(zoneAt(4,-7),'BATTERY ROOM')
})
test('ground height follows the yard slab, not an equipment roof', () => {
  assert.equal(groundHeight(0,0),0)
  assert.equal(groundHeight(24,-39.82),-.2)
  assert.ok(Math.abs(groundHeight(1,-26)-.51) < 1e-8)
})
test('collision records have valid extents and unique names', () => {
  assert.equal(new Set(NAVIGATION_COLLIDERS.map(r=>r.id)).size,NAVIGATION_COLLIDERS.length)
  for(const r of NAVIGATION_COLLIDERS) assert.ok(r.minX<r.maxX && r.minZ<r.maxZ)
})
