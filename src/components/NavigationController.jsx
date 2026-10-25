import { useEffect, useMemo, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { DESTINATIONS, EYE_HEIGHT, groundHeight, moveOnGround, zoneAt } from '../lib/navigation.js'

export default function NavigationController({ enabled, mode, paused, travelRequest, onZone, onLockChange }) {
  const { camera, gl } = useThree()
  const keys = useRef({})
  const yaw = useRef(0), pitch = useRef(0), dragging = useRef(false)
  const velocity = useRef(new THREE.Vector3())
  const direction = useMemo(() => new THREE.Vector3(), [])
  const zone = useRef('')
  const savedWalk = useRef({ position: new THREE.Vector3(0, 1.52, 17), yaw: 0, pitch: 0 })
  const priorMode = useRef('walk')
  const appliedTravel = useRef(null)

  useEffect(() => {
    if (mode === priorMode.current) return
    keys.current = {}; velocity.current.set(0, 0, 0)
    if (mode === 'overview') {
      savedWalk.current = { position: camera.position.clone(), yaw: yaw.current, pitch: pitch.current }
      if (document.pointerLockElement) document.exitPointerLock?.()
      camera.position.set(46, 39, 39)
      camera.lookAt(0, 1.8, -17)
      onZone('SITE OVERVIEW')
    } else {
      camera.position.copy(savedWalk.current.position)
      yaw.current = savedWalk.current.yaw; pitch.current = savedWalk.current.pitch
      camera.rotation.set(pitch.current, yaw.current, 0, 'YXZ')
      zone.current = ''
    }
    priorMode.current = mode
  }, [mode, camera, onZone])

  useEffect(() => {
    if (!travelRequest || mode !== 'walk' || appliedTravel.current === travelRequest.serial) return
    const destination = DESTINATIONS[travelRequest.id]
    if (!destination) return
    appliedTravel.current = travelRequest.serial
    camera.position.fromArray(destination.position)
    camera.position.y = groundHeight(camera.position.x, camera.position.z) + EYE_HEIGHT
    camera.rotation.order = 'YXZ'
    camera.lookAt(...destination.target)
    yaw.current = camera.rotation.y; pitch.current = camera.rotation.x
    keys.current = {}; velocity.current.set(0, 0, 0); zone.current = ''
  }, [travelRequest, mode, camera])

  useEffect(() => {
    const canvas = gl.domElement
    const reset = () => { keys.current = {}; velocity.current.set(0, 0, 0); dragging.current = false }
    const pointerLockChanged = () => { reset(); onLockChange(document.pointerLockElement === canvas) }
    const down = (e) => {
      if (!enabled || mode !== 'walk' || paused || e.ctrlKey || e.metaKey || e.altKey) return
      if (e.target instanceof HTMLElement && e.target.closest('input, textarea, select, [contenteditable="true"]')) return
      if (['KeyW','KeyA','KeyS','KeyD','ArrowUp','ArrowDown','ArrowLeft','ArrowRight','ShiftLeft','ShiftRight'].includes(e.code)) {
        keys.current[e.code] = true
        if (e.code.startsWith('Arrow')) e.preventDefault()
      }
    }
    const up = (e) => { keys.current[e.code] = false }
    const move = (e) => {
      if (!enabled || mode !== 'walk' || paused) return
      if (document.pointerLockElement !== canvas && !dragging.current) return
      yaw.current -= e.movementX * 0.0022
      pitch.current = THREE.MathUtils.clamp(pitch.current - e.movementY * 0.002, -1.48, 1.48)
    }
    const startDrag = (e) => { if (e.button === 2 && enabled && mode === 'walk' && !paused) { dragging.current = true; e.preventDefault() } }
    const endDrag = () => { dragging.current = false }
    const context = (e) => { if (mode === 'walk') e.preventDefault() }
    document.addEventListener('pointerlockchange', pointerLockChanged)
    window.addEventListener('keydown', down); window.addEventListener('keyup', up)
    window.addEventListener('mousemove', move); window.addEventListener('mouseup', endDrag)
    window.addEventListener('blur', reset); document.addEventListener('visibilitychange', reset)
    canvas.addEventListener('mousedown', startDrag); canvas.addEventListener('contextmenu', context)
    return () => {
      reset()
      document.removeEventListener('pointerlockchange', pointerLockChanged)
      window.removeEventListener('keydown', down); window.removeEventListener('keyup', up)
      window.removeEventListener('mousemove', move); window.removeEventListener('mouseup', endDrag)
      window.removeEventListener('blur', reset); document.removeEventListener('visibilitychange', reset)
      canvas.removeEventListener('mousedown', startDrag); canvas.removeEventListener('contextmenu', context)
    }
  }, [camera, gl, enabled, mode, paused, onLockChange])

  useFrame((_, rawDelta) => {
    if (!enabled || mode !== 'walk') return
    camera.rotation.set(pitch.current, yaw.current, 0, 'YXZ')
    if (paused) { velocity.current.set(0, 0, 0); keys.current = {}; return }
    const delta = Math.min(rawDelta, 0.05)
    const k = keys.current
    const forward = Number(Boolean(k.KeyW || k.ArrowUp)) - Number(Boolean(k.KeyS || k.ArrowDown))
    const strafe = Number(Boolean(k.KeyD || k.ArrowRight)) - Number(Boolean(k.KeyA || k.ArrowLeft))
    direction.set(-Math.sin(yaw.current) * forward + Math.cos(yaw.current) * strafe, 0,
      -Math.cos(yaw.current) * forward - Math.sin(yaw.current) * strafe)
    direction.normalize().multiplyScalar(k.ShiftLeft || k.ShiftRight ? 7.0 : 3.4)
    velocity.current.lerp(direction, 1 - Math.exp(-12 * delta))
    const next = moveOnGround(camera.position, velocity.current.x * delta, velocity.current.z * delta)
    camera.position.x = next.x; camera.position.z = next.z
    camera.position.y = THREE.MathUtils.damp(camera.position.y, groundHeight(next.x, next.z) + EYE_HEIGHT, 16, delta)
    const currentZone = zoneAt(next.x, next.z)
    if (currentZone !== zone.current) { zone.current = currentZone; onZone(currentZone) }
    if (import.meta.env.DEV) {
      gl.domElement.dataset.cameraX = next.x.toFixed(2)
      gl.domElement.dataset.cameraZ = next.z.toFixed(2)
    }
  })
  return null
}
