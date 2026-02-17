import { useAudioStore } from '@/stores/audioStore'
import { sounds } from '@/lib/sounds'

export function NowPlayingBar() {
  const tracks = useAudioStore(s => s.tracks)
  const activeTracks = Array.from(tracks.values()).filter(t => t.isPlaying)

  if (activeTracks.length === 0) return null

  const activeNames = activeTracks
    .map(t => {
      const sound = sounds.find(s => s.id === t.soundId)
      return sound ? `${sound.emoji} ${sound.name}` : ''
    })
    .filter(Boolean)
    .join('  \u{00B7}  ')

  return (
    <div className="fixed bottom-16 inset-x-0 z-40 px-4 pb-2">
      <div className="max-w-lg mx-auto bg-bg-elevated/90 backdrop-blur-lg rounded-2xl border border-border px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex-1 min-w-0">
            <p className="text-xs text-fg-faint mb-0.5">Now Playing</p>
            <p className="text-sm text-fg-primary truncate">{activeNames}</p>
          </div>
          <div className="flex items-center gap-1 ml-3">
            <span className="inline-block w-2 h-2 rounded-full bg-active animate-glow-pulse" />
            <span className="text-xs text-active font-medium">
              {activeTracks.length} sound{activeTracks.length !== 1 ? 's' : ''}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
