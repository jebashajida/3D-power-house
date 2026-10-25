import { Suspense, useCallback, useEffect, useState } from 'react'
import { Canvas } from '@react-three/fiber'
import { Loader } from '@react-three/drei'
import { AlertTriangle, DoorOpen, Gauge, Info, Maximize2, MousePointer2, Volume2, VolumeX, X, Square, Play, Footprints, Orbit, Headphones } from 'lucide-react'
import PowerHouseScene from './components/PowerHouseScene.jsx'
import useNarration from './hooks/useNarration.js'
import { EQUIPMENT, EQUIPMENT_BY_ID } from './data/equipment.js'
import { DESTINATIONS } from './lib/navigation.js'

function App() {
  const [entered, setEntered] = useState(false)
  const [muted, setMuted] = useState(true)
  const [showGuide, setShowGuide] = useState(false)
  const [activeAsset, setActiveAsset] = useState(null)
  const [status, setStatus] = useState('EXTERIOR')
  const [mode, setMode] = useState('walk')
  const [locked, setLocked] = useState(false)
  const [aim, setAim] = useState(null)
  const [autoNarrate, setAutoNarrate] = useState(true)
  const [travelRequest, setTravelRequest] = useState(null)
  const [notice, setNotice] = useState('')
  const narration = useNarration()
  const { play, stop } = narration
  const asset = EQUIPMENT_BY_ID[activeAsset]
  const aimAsset = EQUIPMENT_BY_ID[aim]

  const inspect = useCallback((id) => {
    const equipment = EQUIPMENT_BY_ID[id]
    if (!equipment) return
    setActiveAsset(id); setShowGuide(false)
    if (autoNarrate) play(equipment)
    else stop()
  }, [autoNarrate, play, stop])

  const closeAsset = useCallback(() => { setActiveAsset(null); stop() }, [stop])
  useEffect(() => {
    const key = (event) => {
      if (event.code === 'Escape') setShowGuide(false)
      if (event.code === 'KeyM' && !event.repeat && !(event.target instanceof HTMLElement && event.target.closest('input,textarea,select'))) stop()
    }
    window.addEventListener('keydown', key)
    return () => window.removeEventListener('keydown', key)
  }, [stop])

  const captureMouse = () => {
    if (mode !== 'walk') return
    const canvas = document.querySelector('.app-shell canvas')
    if (!canvas?.requestPointerLock) { setNotice('Hold the right mouse button and drag to look around.'); return }
    try {
      const result = canvas.requestPointerLock()
      result?.catch(() => setNotice('Mouse capture unavailable. Hold the right mouse button and drag to look around.'))
    } catch { setNotice('Hold the right mouse button and drag to look around.') }
  }
  const changeMode = (nextMode) => {
    if (nextMode === mode) return
    if (document.pointerLockElement) document.exitPointerLock?.()
    setMode(nextMode); setShowGuide(false); setNotice(''); setAim(null)
  }
  const travel = (id) => {
    if (!DESTINATIONS[id]) return
    if (document.pointerLockElement) document.exitPointerLock?.()
    setMode('walk'); setShowGuide(false); setActiveAsset(null); stop(); setAim(null); setNotice('')
    setTravelRequest((previous) => ({ id, serial: (previous?.serial || 0) + 1 }))
  }
  const toggleFullscreen = () => {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {})
    else document.documentElement.requestFullscreen?.().catch(() => setNotice('Fullscreen is unavailable in this browser window.'))
  }
  const toggleVoice = () => { setAutoNarrate((value) => !value); stop() }
  const enterExperience = () => {
    setEntered(true)
    document.documentElement.requestFullscreen?.().catch(() => {})
  }

  return (
    <main className="app-shell">
      <Canvas shadows dpr={[1, 1.75]} camera={{ position: [0, 1.52, 17], fov: 58, near: 0.05, far: 200 }} gl={{ antialias: true, powerPreference: 'high-performance' }}>
        <Suspense fallback={null}>
          <PowerHouseScene entered={entered} muted={muted} narrationPlaying={narration.busy} mode={mode} paused={showGuide} travelRequest={travelRequest} onInspect={inspect} onZone={setStatus} onLockChange={setLocked} onAim={setAim} onCaptureError={setNotice} />
        </Suspense>
      </Canvas>

      <header className="topbar">
        <div className="identity"><span className="wordmark">GRIDLINE</span><span className="project">11 kV POWER HOUSE / WALKTHROUGH</span></div>
        <div className="system-state"><span /> VIRTUAL TOUR</div>
        <nav aria-label="Audio and view controls">
          <button className={`voice-toggle ${autoNarrate ? 'is-active' : ''}`} title="Automatically play an introduction when clicking equipment" aria-pressed={autoNarrate} onClick={toggleVoice}><Headphones size={16} /><span>Voice {autoNarrate ? 'on' : 'off'}</span></button>
          <button className="icon-button" title="Stop introduction (M)" aria-label="Stop introduction" disabled={!narration.busy} onClick={stop}><Square /></button>
          <button className="icon-button" title={muted ? 'Enable ambient hum (separate from voice)' : 'Mute ambient hum'} aria-label={muted ? 'Enable ambient sound' : 'Mute ambient sound'} aria-pressed={!muted} onClick={() => setMuted((value) => !value)}>{muted ? <VolumeX /> : <Volume2 />}</button>
          <button className="icon-button" title="Walkthrough guide" aria-label="Open walkthrough guide" onClick={() => { if (document.pointerLockElement) document.exitPointerLock?.(); setShowGuide(true) }}><Info /></button>
          <button className="icon-button" title="Toggle fullscreen" aria-label="Toggle fullscreen" onClick={toggleFullscreen}><Maximize2 /></button>
        </nav>
      </header>

      {!entered && (
        <section className="entry-overlay">
          <div className="entry-copy">
            <p className="eyebrow">INTERACTIVE POWER HOUSE</p>
            <h1>GRIDLINE<br />POWER HOUSE</h1>
            <p className="lede">Enter the control room, walk around the outdoor towers, and click equipment to hear what it does. Your original substation model is preserved.</p>
            <button className="enter-button" onClick={enterExperience}><DoorOpen /> Enter facility</button>
            <p className="controls"><kbd>WASD</kbd> MOVE <span /> <MousePointer2 /> LOOK <span /> CLICK TO LISTEN</p>
          </div>
          <div className="entry-index"><span>01</span><p>WALK. EXPLORE.<br />CLICK AND LISTEN.</p></div>
        </section>
      )}

      {entered && (
        <>
          <div className="tour-tools" aria-label="Walkthrough navigation">
            <div className="mode-switch">
              <button className={mode === 'walk' ? 'selected' : ''} aria-pressed={mode === 'walk'} onClick={() => changeMode('walk')}><Footprints size={15} /> Walk</button>
              <button className={mode === 'overview' ? 'selected' : ''} aria-pressed={mode === 'overview'} onClick={() => changeMode('overview')}><Orbit size={15} /> Overview</button>
            </div>
            <label className="travel-control"><span>GO TO</span><select aria-label="Go to location" value="" onChange={(e) => { travel(e.target.value); e.target.blur() }}><option value="" disabled>Choose a location</option>{Object.entries(DESTINATIONS).map(([id, item]) => <option value={id} key={id}>{item.name}</option>)}</select></label>
            {mode === 'walk' && !locked && <button className="look-button" onClick={captureMouse}><MousePointer2 size={15} /> Mouse look</button>}
          </div>
          <div className="walkthrough-hud">
            <div className="zone"><span>ZONE</span>{status}</div>
            {mode === 'walk' && locked && <div className={`reticle ${aimAsset ? 'has-target' : ''}`}><i /><i /></div>}
            <div className="interaction-hint">
              <strong>{aimAsset ? `${aimAsset.name} - click to ${autoNarrate ? 'listen' : 'inspect'}` : mode === 'overview' ? 'Drag to orbit. Scroll to zoom. Click equipment to listen.' : locked ? 'WASD to walk. Click equipment to listen. Esc releases the mouse.' : 'WASD to walk. Right-drag to look. Click equipment to listen.'}</strong>
              <span>{mode === 'walk' ? 'Shift = faster  |  E = inspect ahead  |  M = stop voice' : 'Return to Walk to continue from your previous position.'}</span>
            </div>
          </div>
          {notice && <div className="navigation-notice" role="status">{notice}<button aria-label="Dismiss navigation message" onClick={() => setNotice('')}><X size={14} /></button></div>}
        </>
      )}

      {showGuide && (
        <aside className="guide-panel" aria-label="Facility guide">
          <button className="close-button" title="Close guide" aria-label="Close guide" onClick={() => setShowGuide(false)}><X /></button>
          <p className="eyebrow">FACILITY GUIDE</p><h2>Explore and listen</h2>
          <p><b>Walk:</b> WASD or arrow keys. Hold Shift to move faster. Use Mouse look or hold the right mouse button and drag. Press Esc to release the cursor.</p>
          <p><b>Go to:</b> Jump to the yard, either tower, or the indoor meter panels. You can also walk around either side of the main building to reach the yard.</p>
          <p><b>Overview:</b> Left-drag to orbit, scroll to zoom, and right-drag to pan. Click an equipment part to hear its introduction.</p>
          <p><b>Voice:</b> Click any component, or aim at it and press E. A new selection replaces the current introduction. Press M or Stop to stop speaking. Ambient hum is a separate control.</p>
          <p className="guide-count">{EQUIPMENT.length} bundled English introductions. Select an item below to listen.</p>
          <div className="equipment-list">
            {EQUIPMENT.map((item, index) => <button type="button" key={item.id} onClick={() => inspect(item.id)}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item.name}</strong><small>{item.summary} / {item.zone}</small></button>)}
          </div>
          <div className="safety-note"><AlertTriangle /> Visual learning scene only. No live measurements or approved switching procedures.</div>
        </aside>
      )}

      {asset && (
        <aside className="asset-panel" aria-label="Equipment introduction">
          <button className="close-button" title="Close equipment details" aria-label="Close equipment details" onClick={closeAsset}><X /></button>
          <span className="asset-number">EQUIPMENT / {String(EQUIPMENT.indexOf(asset) + 1).padStart(2, '0')}</span>
          <Gauge /><h2>{asset.name}</h2><p>{asset.summary}</p>
          <div className="narration-transcript">{asset.narration}</div>
          <div className="narration-actions">
            <button className="play-intro" onClick={() => play(asset)}><Play size={15} /> {narration.id === asset.id && narration.busy ? 'Replay' : 'Play introduction'}</button>
            <button className="stop-intro" disabled={!narration.busy} onClick={stop}><Square size={14} /> Stop</button>
          </div>
          <label className="voice-volume"><span>Voice volume</span><input aria-label="Voice volume" type="range" min="0" max="1" step="0.05" value={narration.volume} onChange={(e) => narration.setVolume(e.target.value)} /></label>
          <p className={`audio-status ${narration.error ? 'audio-error' : ''}`} role="status">{narration.error || (narration.id === asset.id && narration.status === 'playing' ? 'Playing English introduction' : narration.id === asset.id && narration.status === 'loading' ? 'Loading introduction...' : 'Bundled English voice / no API key required')}</p>
          {locked && <p className="cursor-reminder">Press Esc to use the panel buttons.</p>}
          <dl><div><dt>LOCATION</dt><dd>{asset.zone}</dd></div><div><dt>DATA</dt><dd>ILLUSTRATIVE / NOT LIVE</dd></div></dl>
        </aside>
      )}
      <Loader containerStyles={{ background: '#101716' }} innerStyles={{ width: 180, background: '#29322f' }} barStyles={{ background: '#e9b949' }} dataStyles={{ color: '#eef2ec', fontFamily: 'Arial', fontSize: 12 }} />
    </main>
  )
}
export default App
