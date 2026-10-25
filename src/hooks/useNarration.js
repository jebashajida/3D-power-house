import { useCallback, useEffect, useRef, useState } from 'react'
import { assetUrl } from '../data/equipment.js'

// Bundled audio, not an API call. Keep one audio element active at a time.
export default function useNarration() {
  const audioRef = useRef(null)
  const requestRef = useRef(0)
  const volumeRef = useRef(0.9)
  const [state, setState] = useState({ status: 'idle', id: null, error: '' })
  const [volume, setVolumeState] = useState(0.9)
  const dispose = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.onended = null; audio.onerror = null; audio.onplaying = null
    audio.pause()
    audio.removeAttribute('src')
    audio.load()
    audioRef.current = null
  }, [])
  const stop = useCallback(() => {
    requestRef.current += 1
    dispose()
    setState({ status: 'idle', id: null, error: '' })
  }, [dispose])
  const play = useCallback((equipment) => {
    if (!equipment) return
    const request = ++requestRef.current
    dispose()
    const audio = new Audio(assetUrl(equipment.audio))
    audioRef.current = audio
    audio.preload = 'auto'
    audio.volume = volumeRef.current
    setState({ status: 'loading', id: equipment.id, error: '' })
    const isCurrent = () => requestRef.current === request && audioRef.current === audio
    audio.onplaying = () => { if (isCurrent()) setState({ status: 'playing', id: equipment.id, error: '' }) }
    audio.onended = () => { if (isCurrent()) setState({ status: 'ended', id: equipment.id, error: '' }) }
    audio.onerror = () => {
      if (isCurrent()) setState({ status: 'error', id: equipment.id, error: 'Could not load the introduction. Check that public/audio is included.' })
    }
    audio.play().catch((error) => {
      if (!isCurrent() || error.name === 'AbortError') return
      setState({ status: 'error', id: equipment.id, error: error.name === 'NotAllowedError'
        ? 'Your browser blocked playback. Click Play introduction to enable it.'
        : 'Audio playback failed. Check your speaker settings and try Play introduction.' })
    })
  }, [dispose])
  const setVolume = useCallback((value) => {
    const v = Math.max(0, Math.min(1, Number(value) || 0))
    volumeRef.current = v; setVolumeState(v)
    if (audioRef.current) audioRef.current.volume = v
  }, [])
  useEffect(() => {
    const hidden = () => { if (document.hidden) stop() }
    document.addEventListener('visibilitychange', hidden)
    return () => { document.removeEventListener('visibilitychange', hidden); requestRef.current += 1; dispose() }
  }, [dispose, stop])
  return { ...state, play, stop, volume, setVolume, busy: state.status === 'playing' || state.status === 'loading' }
}
