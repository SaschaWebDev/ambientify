import { Card } from '@/components/ui/Card'
import { Slider } from '@/components/ui/Slider'
import { useAudioStore } from '@/stores/audioStore'
import type { Sound } from '@/types/audio'

interface SoundCardProps {
  sound: Sound
}

export function SoundCard({ sound }: SoundCardProps) {
  const track = useAudioStore(s => s.tracks.get(sound.id))
  const toggleSound = useAudioStore(s => s.toggleSound)
  const setTrackVolume = useAudioStore(s => s.setTrackVolume)

  const isPlaying = track?.isPlaying ?? false
  const volume = track?.volume ?? 0.5

  return (
    <Card
      active={isPlaying}
      onClick={() => toggleSound(sound.id)}
      className="flex flex-col items-center gap-2 select-none animate-fade-in"
    >
      <span className="text-3xl">{sound.emoji}</span>
      <span className="text-sm font-medium text-fg-primary">{sound.name}</span>
      {isPlaying && (
        <div
          className="w-full animate-slide-up"
          onClick={e => e.stopPropagation()}
        >
          <Slider
            value={volume}
            onChange={v => setTrackVolume(sound.id, v)}
          />
        </div>
      )}
    </Card>
  )
}
