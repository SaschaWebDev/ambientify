export type SoundCategory =
  | 'nature'
  | 'water'
  | 'weather'
  | 'city'
  | 'white-noise'
  | 'asmr'
  | 'instruments'
  | 'animals'

export interface CategoryInfo {
  id: SoundCategory
  label: string
  emoji: string
}

export interface Sound {
  id: string
  name: string
  emoji: string
  category: SoundCategory
  audioSrc: string
}

export interface MixerTrack {
  soundId: string
  volume: number
  isPlaying: boolean
}

export interface SavedMix {
  id: string
  name: string
  tracks: MixerTrack[]
  createdAt: number
}

export interface SleepTimer {
  enabled: boolean
  durationMs: number
  startedAt: number | null
}
