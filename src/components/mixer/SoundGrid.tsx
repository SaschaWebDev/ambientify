import { SoundCard } from './SoundCard'
import type { Sound } from '@/types/audio'

interface SoundGridProps {
  sounds: Sound[]
}

export function SoundGrid({ sounds }: SoundGridProps) {
  if (sounds.length === 0) {
    return (
      <div className="text-center py-12 text-fg-faint" style={{ fontStyle: 'italic' }}>
        No sounds in this category
      </div>
    )
  }

  return (
    <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3">
      {sounds.map(sound => (
        <SoundCard key={sound.id} sound={sound} />
      ))}
    </div>
  )
}
