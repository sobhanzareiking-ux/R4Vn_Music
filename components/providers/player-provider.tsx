'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react'
import { CATALOG, type Track } from '@/data/catalog'

interface PlayerState {
  current: Track
  playing: boolean
  progress: number
  volume: number
  shuffle: boolean
  repeat: boolean
  play: (track: Track) => void
  toggle: () => void
  next: () => void
  prev: () => void
  seek: (ratio: number) => void
  setVolume: (v: number) => void
  toggleShuffle: () => void
  toggleRepeat: () => void
}

const PlayerContext = createContext<PlayerState | null>(null)

export function PlayerProvider({ children }: { children: ReactNode }) {
  const audioRef = useRef<HTMLAudioElement | null>(null)
  const [current, setCurrent] = useState<Track>(CATALOG[0])
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [volume, setVolumeState] = useState(0.7)
  const [shuffle, setShuffle] = useState(false)
  const [repeat, setRepeat] = useState(false)

  const stateRef = useRef({ current, shuffle, repeat })
  stateRef.current = { current, shuffle, repeat }

  const load = useCallback((track: Track, autoplay: boolean) => {
    const audio = audioRef.current
    if (!audio) return
    setCurrent(track)
    setProgress(0)
    audio.src = track.url
    if (autoplay) {
      audio.play().then(
        () => setPlaying(true),
        () => setPlaying(false),
      )
    }
  }, [])

  const step = useCallback(
    (dir: 1 | -1) => {
      const { current: cur, shuffle: sh } = stateRef.current
      const idx = CATALOG.findIndex((t) => t.id === cur.id)
      const nextIdx = sh
        ? Math.floor(Math.random() * CATALOG.length)
        : (idx + dir + CATALOG.length) % CATALOG.length
      load(CATALOG[nextIdx], true)
    },
    [load],
  )

  useEffect(() => {
    const audio = new Audio()
    audio.preload = 'none'
    audio.volume = 0.7
    audio.src = CATALOG[0].url
    audioRef.current = audio

    const onTime = () => {
      if (audio.duration) setProgress(audio.currentTime / audio.duration)
    }
    const onEnded = () => {
      if (stateRef.current.repeat) {
        audio.currentTime = 0
        audio.play().catch(() => setPlaying(false))
      } else {
        step(1)
      }
    }
    const onPause = () => setPlaying(false)
    const onPlay = () => setPlaying(true)

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('play', onPlay)
    return () => {
      audio.pause()
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('play', onPlay)
      audio.src = ''
    }
  }, [step])

  const play = useCallback(
    (track: Track) => {
      const audio = audioRef.current
      if (!audio) return
      if (stateRef.current.current.id === track.id) {
        if (audio.paused) audio.play().catch(() => setPlaying(false))
        else audio.pause()
        return
      }
      load(track, true)
    },
    [load],
  )

  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio) return
    if (audio.paused) audio.play().catch(() => setPlaying(false))
    else audio.pause()
  }, [])

  const seek = useCallback((ratio: number) => {
    const audio = audioRef.current
    if (audio?.duration) audio.currentTime = ratio * audio.duration
  }, [])

  const setVolume = useCallback((v: number) => {
    setVolumeState(v)
    if (audioRef.current) audioRef.current.volume = v
  }, [])

  const value = useMemo<PlayerState>(
    () => ({
      current,
      playing,
      progress,
      volume,
      shuffle,
      repeat,
      play,
      toggle,
      next: () => step(1),
      prev: () => step(-1),
      seek,
      setVolume,
      toggleShuffle: () => setShuffle((s) => !s),
      toggleRepeat: () => setRepeat((r) => !r),
    }),
    [current, playing, progress, volume, shuffle, repeat, play, toggle, step, seek, setVolume],
  )

  return <PlayerContext.Provider value={value}>{children}</PlayerContext.Provider>
}

export function usePlayer(): PlayerState {
  const ctx = useContext(PlayerContext)
  if (!ctx) throw new Error('usePlayer must be used inside PlayerProvider')
  return ctx
}
