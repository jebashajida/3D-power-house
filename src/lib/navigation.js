// Collision is in world metres, never a clamp into the building's interior.
// These are visual-tour navigation bounds, not real electrical clearances.
export const EYE_HEIGHT = 1.72
export const PLAYER_RADIUS = 0.23
export const WORLD_BOUNDS = { minX: -32, maxX: 32, minZ: -58, maxZ: 26 }
export const YARD_OFFSET = [0.62, 0, -32.72]
export const NAVIGATION_COLLIDERS = [
  { id: 'west-wall', minX: -8.125, maxX: -7.875, minZ: -10.125, maxZ: 10.125 },
  { id: 'east-wall', minX: 7.875, maxX: 8.125, minZ: -10.125, maxZ: 10.125 },
  { id: 'back-wall', minX: -8.125, maxX: 8.125, minZ: -10.125, maxZ: -9.875 },
  { id: 'front-west', minX: -8.125, maxX: -2.5, minZ: 9.875, maxZ: 10.125 },
  { id: 'front-east', minX: 2.5, maxX: 8.125, minZ: 9.875, maxZ: 10.125 },
  { id: 'switchgear', minX: -7.25, maxX: 2.15, minZ: -6.83, maxZ: -5.97 },
  { id: 'indoor-transformer', minX: -6.65, maxX: -4.75, minZ: 0.45, maxZ: 3.15 },
  { id: 'desk', minX: 2.2, maxX: 5.0, minZ: 4.25, maxZ: 5.15 },
  { id: 'battery-1', minX: 3.3, maxX: 6.1, minZ: -8.85, maxZ: -8.15 },
  { id: 'battery-2', minX: 5.9, maxX: 6.6, minZ: -8.5, maxZ: -5.7 },
  { id: 'yard-building', minX: -12.5, maxX: -6.0, minZ: -41.8, maxZ: -30.8 },
  { id: 'yard-transformer-1', minX: -5.0, maxX: -1.55, minZ: -35.97, maxZ: -32.27 },
  { id: 'yard-transformer-2', minX: -5.0, maxX: -1.55, minZ: -40.57, maxZ: -36.87 },
  { id: 'yard-basin', minX: -11.37, maxX: -3.99, minZ: -29.81, maxZ: -24.65 },
  { id: 'west-tower-base', minX: -18.83, maxX: -15.53, minZ: -40.87, maxZ: -37.57 },
  { id: 'east-tower-base', minX: 16.08, maxX: 19.06, minZ: -41.31, maxZ: -38.33 },
]
export const DESTINATIONS = {
  entrance: { name: 'Main entrance', position: [0, 1.52, 17], target: [0, 1.72, 5] },
  yard: { name: 'Outdoor yard', position: [1.0, 2.23, -26], target: [5.0, 3.3, -34] },
  'tower-west': { name: 'West tower', position: [-24.0, 1.52, -39.2], target: [-17.18, 5.2, -39.2] },
  'tower-east': { name: 'East tower', position: [24.0, 1.52, -39.82], target: [17.57, 5.0, -39.82] },
  meters: { name: 'Meter panels', position: [-2.55, 1.72, -4.4], target: [-2.55, 1.84, -5.97] },
}
const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v))
export function blocked(x, z, colliders = NAVIGATION_COLLIDERS, radius = PLAYER_RADIUS) {
  return colliders.some((r) => {
    const dx = x - clamp(x, r.minX, r.maxX)
    const dz = z - clamp(z, r.minZ, r.maxZ)
    return dx * dx + dz * dz < radius * radius
  })
}
export function moveOnGround(position, dx, dz, colliders = NAVIGATION_COLLIDERS) {
  let x = position.x, z = position.z
  // Substeps prevent high-speed motion from tunnelling through thin walls.
  const steps = Math.max(1, Math.ceil(Math.hypot(dx, dz) / 0.08))
  for (let i = 0; i < steps; i++) {
    const nx = clamp(x + dx / steps, WORLD_BOUNDS.minX, WORLD_BOUNDS.maxX)
    if (!blocked(nx, z, colliders)) x = nx
    const nz = clamp(z + dz / steps, WORLD_BOUNDS.minZ, WORLD_BOUNDS.maxZ)
    if (!blocked(x, nz, colliders)) z = nz
  }
  return { x, z }
}
export function groundHeight(x, z) {
  // Yard slab is raised in the supplied GLB. Blend at its edges for a smooth
  // virtual step; do not mistake roofs, conductors or equipment for the floor.
  const yardEdge = Math.min(x + 13.61, 16.0 - x, z + 42.12, -23.9 - z)
  const yardBlend = clamp(yardEdge / 0.6, 0, 1)
  if (yardBlend > 0) return -0.2 + 0.71 * yardBlend
  const houseEdge = Math.min(x + 8, 8 - x, z + 10, 10 - z)
  return -0.2 + 0.2 * clamp((houseEdge + 0.25) / 0.45, 0, 1)
}
export function zoneAt(x, z) {
  if (x > -7.875 && x < 7.875 && z > -9.875 && z < 9.875) {
    if (z < -5.1 && x > 1.7) return 'BATTERY ROOM'
    if (x < -3.8) return 'EQUIPMENT BAY'
    if (z < -3.2) return 'SWITCHGEAR HALL'
    return 'CONTROL AISLE'
  }
  if (z < -20) {
    if (x < -14) return 'WEST TOWER / SHELTER'
    if (x > 15) return 'EAST TOWER'
    return 'OUTDOOR SUBSTATION'
  }
  return 'EXTERIOR'
}
