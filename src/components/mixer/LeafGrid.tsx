import { LeafTile } from './LeafTile'
import type { Sound } from '@/types/audio'

interface LeafGridProps {
  sounds: Sound[]
}

export function LeafGrid({ sounds }: LeafGridProps) {
  if (sounds.length === 0) {
    return (
      <div className="text-center py-12 text-fg-faint" style={{ fontStyle: 'italic' }}>
        No sounds in this category
      </div>
    )
  }

  return (
    <div className="grid grid-cols-3 gap-3">
      {sounds.map((sound, i) => (
        <LeafTile key={sound.id} sound={sound} index={i} entranceDelay={i * 40} />
      ))}
    </div>
  )
}
