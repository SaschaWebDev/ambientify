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
      <div className="w-10 h-10 rounded-full flex items-center justify-center bg-bg-elevated/60">
        <span className="text-2xl">{sound.emoji}</span>
      </div>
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
