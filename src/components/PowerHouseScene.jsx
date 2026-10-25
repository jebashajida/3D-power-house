import { useEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import { Html, OrbitControls, useGLTF } from '@react-three/drei'
import * as THREE from 'three'
import NavigationController from './NavigationController.jsx'
import InteractionController from './InteractionController.jsx'
import { EQUIPMENT_BY_ID, YARD_EQUIPMENT, normalizeName, assetUrl } from '../data/equipment.js'
import { YARD_OFFSET } from '../lib/navigation.js'

const ASSETS = [
  ...Array.from({ length: 9 }, (_, i) => ({ file: 'mv-switchgear.glb', position: [-6.75 + i * 1.05, 0, -6.4], equipmentId: 'switchgear' })),
  { file: 'dry-transformer.glb', position: [-5.7, 0, 1.8], rotation: [0, Math.PI / 2, 0], equipmentId: 'indoor-transformer' },
  { file: 'control-desk.glb', position: [3.6, 0, 4.7], rotation: [0, Math.PI, 0], equipmentId: 'control-desk' },
  { file: 'battery-rack.glb', position: [4.7, 0, -8.5], equipmentId: 'battery' },
  { file: 'battery-rack.glb', position: [6.25, 0, -7.1], rotation: [0, Math.PI / 2, 0], equipmentId: 'battery' },
  { file: 'cable-tray.glb', position: [-3.3, 3.72, -2.6], equipmentId: 'cable-tray' },
  { file: 'cable-tray.glb', position: [3.15, 3.72, 1.0], equipmentId: 'cable-tray' },
  { file: 'safety-station.glb', position: [7.55, 0, 7.35], rotation: [0, -Math.PI / 2, 0], equipmentId: 'safety-station' },
]
const HOTSPOTS = [
  { equipmentId: 'switchgear', position: [-2.5, 1.25, -5.5] },
  { equipmentId: 'indoor-transformer', position: [-5.0, 1.3, 1.8] },
  { equipmentId: 'control-desk', position: [3.6, 1.15, 3.9] },
  { equipmentId: 'battery', position: [4.6, 1.2, -6.4] },
  { equipmentId: 'cable-tray', position: [-2.7, 3.45, -0.5] },
  { equipmentId: 'tower-west', position: [-17.18, 2.0, -37.2] },
  { equipmentId: 'tower-east', position: [17.57, 2.0, -37.8] },
]

function ImportedAsset({ file, equipmentId, ...props }) {
  const { scene } = useGLTF(assetUrl(`models/${file}`))
  const clone = useMemo(() => {
    const copy = scene.clone(true)
    if (equipmentId) copy.userData.equipmentId = equipmentId
    copy.traverse((child) => {
      const name = normalizeName(child.name)
      if (file === 'substation-reference.glb' && YARD_EQUIPMENT[name]) child.userData.equipmentId = YARD_EQUIPMENT[name]
      if (file === 'mv-switchgear.glb' && name.includes('relaydisplay')) child.userData.equipmentId = 'meter'
      if (file === 'safety-station.glb' && name.includes('extinguisher')) child.userData.equipmentId = 'extinguisher'
      if (file === 'safety-station.glb' && name.includes('eyewash')) child.userData.equipmentId = 'eyewash'
      if (file === 'power-house-shell.glb' && name.includes('trench')) child.userData.equipmentId = 'trench'
      if (!child.isMesh) return
      child.castShadow = file !== 'substation-reference.glb'
      child.receiveShadow = true
      if (child.material?.name?.toLowerCase().includes('glass')) {
        child.material = child.material.clone(); child.material.transparent = true; child.material.opacity = 0.42
      }
    })
    return copy
  }, [scene, file, equipmentId])
  return <primitive object={clone} {...props} />
}

function Door({ open }) {
  const pivot = useRef()
  useFrame((_, delta) => {
    if (pivot.current) pivot.current.rotation.y = THREE.MathUtils.damp(pivot.current.rotation.y, open ? Math.PI * 0.46 : 0, 4.5, delta)
  })
  return <group ref={pivot} position={[-1.15, 0, 9.82]}><ImportedAsset file="personnel-door.glb" equipmentId="door" position={[1.15, 0, 0]} /></group>
}

function EquipmentMarker({ position, equipmentId }) {
  const ring = useRef()
  const root = useRef()
  const worldPosition = useMemo(() => new THREE.Vector3(...position), [position])
  useFrame(({ clock, camera }) => {
    if (root.current) root.current.visible = camera.position.distanceTo(worldPosition) < 14
    if (ring.current) ring.current.scale.setScalar(1 + Math.sin(clock.elapsedTime * 2.4) * 0.12)
  })
  return (
    <group ref={root} position={position} userData={{ equipmentId }}>
      <mesh ref={ring} rotation={[Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.12, 0.17, 24]} />
        <meshBasicMaterial color="#e9b949" transparent opacity={0.9} side={THREE.DoubleSide} />
      </mesh>
      <Html center distanceFactor={10} position={[0, .35, 0]} className="world-label" occlude>
        <span>{EQUIPMENT_BY_ID[equipmentId].name}</span>
      </Html>
    </group>
  )
}

function AmbientHum({ muted, ducked }) {
  const audio = useRef(null)
  const gain = useRef(null)
  useEffect(() => {
    if (muted) return
    const AudioContext = window.AudioContext || window.webkitAudioContext
    if (!AudioContext) return
    const context = new AudioContext()
    const oscillator = context.createOscillator()
    const volume = context.createGain()
    const filter = context.createBiquadFilter()
    oscillator.type = 'sine'; oscillator.frequency.value = 60
    filter.type = 'lowpass'; filter.frequency.value = 170; volume.gain.value = 0.018
    oscillator.connect(filter).connect(volume).connect(context.destination)
    oscillator.start(); audio.current = context; gain.current = volume
    const resume = () => { if (context.state === 'suspended') context.resume().catch(() => {}) }
    resume(); window.addEventListener('pointerdown', resume)
    return () => {
      window.removeEventListener('pointerdown', resume)
      try { oscillator.stop() } catch { /* Already stopped. */ }
      if (context.state !== 'closed') context.close().catch(() => {})
      audio.current = null; gain.current = null
    }
  }, [muted])
  useEffect(() => {
    if (gain.current && audio.current?.state !== 'closed') gain.current.gain.setTargetAtTime(ducked ? 0.0035 : 0.018, audio.current.currentTime, 0.2)
  }, [ducked, muted])
  return null
}

export default function PowerHouseScene({ entered, muted, narrationPlaying, mode, paused, travelRequest, onInspect, onZone, onLockChange, onAim, onCaptureError }) {
  return (
    <>
      <color attach="background" args={['#abb8b4']} />
      <fog attach="fog" args={['#aab5b1', 65, 155]} />
      <hemisphereLight args={['#dbe7e4', '#27302d', 1.55]} />
      <directionalLight castShadow position={[16, 24, 12]} intensity={2.1} color="#fff3dd" shadow-mapSize={[2048, 2048]} shadow-camera-left={-35} shadow-camera-right={35} shadow-camera-top={35} shadow-camera-bottom={-35} />
      <pointLight position={[0, 3.65, 5]} intensity={30} distance={13} color="#eef8ed" />
      <pointLight position={[-4, 3.6, -4]} intensity={34} distance={12} color="#e9f5ed" />
      <pointLight position={[4.8, 3.5, -7.4]} intensity={24} distance={8} color="#f2f0d5" />
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -.21, -12]} receiveShadow>
        <planeGeometry args={[120, 120]} /><meshStandardMaterial color="#53605a" roughness={1} />
      </mesh>
      <gridHelper args={[120, 120, '#718079', '#5c6862']} position={[0, -.19, -12]} />
      <ImportedAsset file="power-house-shell.glb" equipmentId="building" />
      {ASSETS.map((asset, index) => <ImportedAsset key={`${asset.file}-${index}`} {...asset} />)}
      <Door open={entered} />
      <group position={YARD_OFFSET}><ImportedAsset file="substation-reference.glb" /></group>
      {entered && HOTSPOTS.map((hotspot) => <EquipmentMarker key={hotspot.equipmentId} {...hotspot} />)}
      <mesh position={[0, 2.3, 10.18]} userData={{ equipmentId: 'building' }}>
        <boxGeometry args={[4.4, .55, .12]} /><meshStandardMaterial color="#111817" />
      </mesh>
      <Html position={[0, 2.3, 10.26]} center transform distanceFactor={8} style={{ pointerEvents: 'none' }}>
        <div className="building-sign">11 kV CONTROL &amp; POWER HOUSE</div>
      </Html>
      <NavigationController enabled={entered} mode={mode} paused={paused} travelRequest={travelRequest} onZone={onZone} onLockChange={onLockChange} />
      {entered && mode === 'overview' && <OrbitControls makeDefault target={[0, 1.8, -17]} minDistance={5} maxDistance={110} maxPolarAngle={Math.PI / 2 - 0.02} enableDamping dampingFactor={0.08} />}
      <InteractionController enabled={entered} mode={mode} paused={paused} onInspect={onInspect} onAim={onAim} onCaptureError={onCaptureError} />
      <AmbientHum muted={muted} ducked={narrationPlaying} />
    </>
  )
}

for (const file of ['power-house-shell.glb','mv-switchgear.glb','dry-transformer.glb','control-desk.glb','battery-rack.glb','cable-tray.glb','safety-station.glb','personnel-door.glb','substation-reference.glb']) useGLTF.preload(assetUrl(`models/${file}`))
