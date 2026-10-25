import { readFileSync, statSync } from 'node:fs'
import { join } from 'node:path'

const assets = ['power-house-shell.glb','mv-switchgear.glb','dry-transformer.glb','control-desk.glb','battery-rack.glb','cable-tray.glb','safety-station.glb','personnel-door.glb','substation-reference.glb']
for (const asset of assets) {
  const path = join('public','models',asset)
  const header = readFileSync(path).subarray(0, 12)
  if (header.toString('ascii', 0, 4) !== 'glTF' || header.readUInt32LE(4) !== 2) throw new Error(`${asset}: invalid GLB header`)
  if (header.readUInt32LE(8) !== statSync(path).size) throw new Error(`${asset}: length mismatch`)
  const file = readFileSync(path)
  const jsonLength = file.readUInt32LE(12)
  const jsonType = file.toString('ascii', 16, 20)
  if (jsonType !== 'JSON') throw new Error(`${asset}: first chunk is not JSON`)
  const gltf = JSON.parse(file.toString('utf8', 20, 20 + jsonLength).trim())
  if (!gltf.scenes?.length || !gltf.nodes?.length || !gltf.meshes?.length) throw new Error(`${asset}: missing scene data`)
  console.log(`${asset.padEnd(28)} ${(statSync(path).size / 1024).toFixed(1).padStart(8)} KiB  ${String(gltf.nodes.length).padStart(3)} nodes  ${String(gltf.meshes.length).padStart(3)} meshes  OK`)
}
