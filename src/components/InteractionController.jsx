import { useCallback, useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { EQUIPMENT_BY_ID } from '../data/equipment.js'

function equipmentFromObject(object) {
  for (let node = object; node; node = node.parent) {
    if (node.userData.ignoreInspection) return null
    if (node.userData.equipmentId) return EQUIPMENT_BY_ID[node.userData.equipmentId] || null
  }
  return null
}

export default function InteractionController({ enabled, mode, paused, onInspect, onAim, onCaptureError }) {
  const { camera, scene, gl } = useThree()
  const raycaster = useMemo(() => new THREE.Raycaster(), [])
  const pointer = useRef(new THREE.Vector2(0, 0))
  const pointerInside = useRef(false)
  const downAt = useRef(null)
  const lastAim = useRef(null)
  const elapsed = useRef(0)
  const intersections = useRef([])
  const pick = useCallback((center = false) => {
    if (!center && !pointerInside.current) return null
    camera.updateMatrixWorld()
    raycaster.setFromCamera(center ? { x: 0, y: 0 } : pointer.current, camera)
    raycaster.far = 120
    const hits = intersections.current
    hits.length = 0
    raycaster.intersectObjects(scene.children, true, hits)
    for (const hit of hits) {
      if (!hit.object.isMesh) continue
      let ignored = false
      for (let node = hit.object; node; node = node.parent) {
        if (!node.visible || node.userData.ignoreInspection) { ignored = true; break }
      }
      if (ignored) continue
      // The nearest visible surface blocks objects behind it. Do not click
      // through the building wall to a transformer or tower on the other side.
      return equipmentFromObject(hit.object)
    }
    return null
  }, [camera, raycaster, scene])

  useEffect(() => {
    if (!enabled) return
    const canvas = gl.domElement
    const updatePointer = (e) => {
      const rect = canvas.getBoundingClientRect()
      pointer.current.set((e.clientX - rect.left) / rect.width * 2 - 1, -(e.clientY - rect.top) / rect.height * 2 + 1)
      pointerInside.current = true
    }
    const leave = () => { pointerInside.current = false }
    const down = (e) => { updatePointer(e); downAt.current = { x: e.clientX, y: e.clientY, button: e.button } }
    const click = (e) => {
      if (paused || e.button !== 0) return
      const locked = document.pointerLockElement === canvas
      if (!locked && downAt.current && Math.hypot(e.clientX - downAt.current.x, e.clientY - downAt.current.y) > 5) return
      updatePointer(e)
      const equipment = pick(locked)
      if (equipment) { onInspect(equipment.id); return }
      if (mode === 'walk' && !locked) {
        try {
          const result = canvas.requestPointerLock?.()
          result?.catch(() => onCaptureError('Mouse capture unavailable. Hold the right mouse button to look around.'))
        } catch { onCaptureError('Hold the right mouse button to look around.') }
      }
    }
    const key = (e) => {
      if (paused || e.repeat || e.code !== 'KeyE') return
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, select, [contenteditable="true"]')) return
      const equipment = pick(true)
      if (equipment) onInspect(equipment.id)
    }
    canvas.addEventListener('pointermove', updatePointer); canvas.addEventListener('pointerleave', leave)
    canvas.addEventListener('pointerdown', down); canvas.addEventListener('click', click)
    window.addEventListener('keydown', key)
    return () => {
      canvas.removeEventListener('pointermove', updatePointer); canvas.removeEventListener('pointerleave', leave)
      canvas.removeEventListener('pointerdown', down); canvas.removeEventListener('click', click)
      window.removeEventListener('keydown', key)
      canvas.style.cursor = ''
    }
  }, [enabled, gl, mode, paused, pick, onInspect, onCaptureError])

  useFrame((_, delta) => {
    if (!enabled || paused) return
    elapsed.current += delta
    if (elapsed.current < 0.15) return
    elapsed.current = 0
    const locked = document.pointerLockElement === gl.domElement
    const equipment = pick(locked)
    const id = equipment?.id || null
    if (id !== lastAim.current) { lastAim.current = id; onAim(id) }
    gl.domElement.style.cursor = locked ? 'none' : equipment ? 'pointer' : mode === 'overview' ? 'grab' : 'crosshair'
  })
  return null
}
