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
  favorites: Set<string>
  mixSheetOpen: boolean

  openMixSheet: () => void
  closeMixSheet: () => void
  toggleSound: (soundId: string) => boolean
  removeTrack: (soundId: string) => void
  setTrackVolume: (soundId: string, volume: number) => void
  setMasterVolume: (volume: number) => void
  setActiveCategory: (category: SoundCategory | 'all') => void
  stopAll: () => void
  resumeAll: () => void
  saveMix: (name: string) => void
  loadMix: (mix: SavedMix) => void
  deleteMix: (mixId: string) => void
  setSleepTimer: (durationMs: number) => void
  clearSleepTimer: () => void
  toggleFavorite: (soundId: string) => void
}

const loadSavedMixes = (): SavedMix[] => {
  try {
    const stored = localStorage.getItem('ambientify-mixes')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const loadFavorites = (): Set<string> => {
  try {
    const stored = localStorage.getItem('ambientify-favorites')
    return stored ? new Set(JSON.parse(stored)) : new Set()
  } catch {
    return new Set()
  }
}

const persistFavorites = (favorites: Set<string>) => {
  localStorage.setItem('ambientify-favorites', JSON.stringify([...favorites]))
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
  favorites: loadFavorites(),
  mixSheetOpen: false,

  openMixSheet: () => set({ mixSheetOpen: true }),
  closeMixSheet: () => set({ mixSheetOpen: false }),

  toggleSound: (soundId: string) => {
    const { tracks } = get()
    const existing = tracks.get(soundId)

    if (existing?.isPlaying) {
      audioEngine.stop(soundId)
      const next = new Map(tracks)
      next.set(soundId, { ...existing, isPlaying: false })
      set({ tracks: next })
      return true
    } else {
      // Cap at 15 sounds
      if (!existing && tracks.size >= 15) return false

      const sound = sounds.find(s => s.id === soundId)
      if (!sound) return false

      const volume = existing?.volume ?? 0.5
      audioEngine.play(soundId, sound.audioSrc, volume)
      const next = new Map(tracks)
      next.set(soundId, { soundId, volume, isPlaying: true })
      set({ tracks: next })
      return true
    }
  },

  removeTrack: (soundId: string) => {
    audioEngine.stop(soundId)
    const next = new Map(get().tracks)
    next.delete(soundId)
    set({ tracks: next })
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

  resumeAll: () => {
    const { tracks } = get()
    const stopped = Array.from(tracks.values()).filter(t => !t.isPlaying)
    if (stopped.length === 0) return

    const next = new Map(tracks)
    for (const track of stopped) {
      const sound = sounds.find(s => s.id === track.soundId)
      if (sound) {
        audioEngine.play(track.soundId, sound.audioSrc, track.volume)
        next.set(track.soundId, { ...track, isPlaying: true })
      }
    }
    set({ tracks: next })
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

  toggleFavorite: (soundId: string) => {
    const { favorites } = get()
    const next = new Set(favorites)
    if (next.has(soundId)) {
      next.delete(soundId)
    } else {
      next.add(soundId)
    }
    persistFavorites(next)
    set({ favorites: next })
  },
}))
