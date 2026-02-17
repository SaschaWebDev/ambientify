import { create } from 'zustand'
import type { MixerTrack, SavedMix, SleepTimer, SoundCategory } from '@/types/audio'
import { audioEngine } from '@/lib/audioEngine'
import { sounds } from '@/lib/sounds'

interface AudioState {
  tracks: Map<string, MixerTrack>
  masterVolume: number
  activeCategory: SoundCategory | 'all'
  sleepTimer: SleepTimer
  savedMixes: SavedMix[]

  toggleSound: (soundId: string) => void
  setTrackVolume: (soundId: string, volume: number) => void
  setMasterVolume: (volume: number) => void
  setActiveCategory: (category: SoundCategory | 'all') => void
  stopAll: () => void
  saveMix: (name: string) => void
  loadMix: (mix: SavedMix) => void
  deleteMix: (mixId: string) => void
  setSleepTimer: (durationMs: number) => void
  clearSleepTimer: () => void
}

const loadSavedMixes = (): SavedMix[] => {
  try {
    const stored = localStorage.getItem('ambientify-mixes')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const persistMixes = (mixes: SavedMix[]) => {
  localStorage.setItem('ambientify-mixes', JSON.stringify(mixes))
}

export const useAudioStore = create<AudioState>((set, get) => ({
  tracks: new Map(),
  masterVolume: 0.8,
  activeCategory: 'all',
  sleepTimer: { enabled: false, durationMs: 0, startedAt: null },
  savedMixes: loadSavedMixes(),

  toggleSound: (soundId: string) => {
    const { tracks } = get()
    const existing = tracks.get(soundId)

    if (existing?.isPlaying) {
      audioEngine.stop(soundId)
      const next = new Map(tracks)
      next.set(soundId, { ...existing, isPlaying: false })
      set({ tracks: next })
    } else {
      const sound = sounds.find(s => s.id === soundId)
      if (!sound) return

      const volume = existing?.volume ?? 0.5
      audioEngine.play(soundId, sound.audioSrc, volume)
      const next = new Map(tracks)
      next.set(soundId, { soundId, volume, isPlaying: true })
      set({ tracks: next })
    }
  },

  setTrackVolume: (soundId: string, volume: number) => {
    const { tracks } = get()
    const existing = tracks.get(soundId)
    if (!existing) return

    audioEngine.setVolume(soundId, volume)
    const next = new Map(tracks)
    next.set(soundId, { ...existing, volume })
    set({ tracks: next })
  },

  setMasterVolume: (volume: number) => {
    audioEngine.setMasterVolume(volume)
    set({ masterVolume: volume })
  },

  setActiveCategory: (category) => {
    set({ activeCategory: category })
  },

  stopAll: () => {
    audioEngine.stopAll()
    set({ tracks: new Map() })
  },

  saveMix: (name: string) => {
    const { tracks, savedMixes } = get()
    const activeTracks = Array.from(tracks.values()).filter(t => t.isPlaying)
    if (activeTracks.length === 0) return

    const mix: SavedMix = {
      id: crypto.randomUUID(),
      name,
      tracks: activeTracks,
      createdAt: Date.now(),
    }
    const next = [mix, ...savedMixes]
    persistMixes(next)
    set({ savedMixes: next })
  },

  loadMix: (mix: SavedMix) => {
    const { stopAll } = get()
    stopAll()

    const next = new Map<string, MixerTrack>()
    for (const track of mix.tracks) {
      const sound = sounds.find(s => s.id === track.soundId)
      if (sound) {
        audioEngine.play(track.soundId, sound.audioSrc, track.volume)
        next.set(track.soundId, { ...track, isPlaying: true })
      }
    }
    set({ tracks: next })
  },

  deleteMix: (mixId: string) => {
    const { savedMixes } = get()
    const next = savedMixes.filter(m => m.id !== mixId)
    persistMixes(next)
    set({ savedMixes: next })
  },

  setSleepTimer: (durationMs: number) => {
    set({
      sleepTimer: { enabled: true, durationMs, startedAt: Date.now() },
    })
  },

  clearSleepTimer: () => {
    set({
      sleepTimer: { enabled: false, durationMs: 0, startedAt: null },
    })
  },
}))
