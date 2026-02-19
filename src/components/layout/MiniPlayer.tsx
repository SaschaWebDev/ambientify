import { useAudioStore } from '@/stores/audioStore'
import { sounds } from '@/lib/sounds'

export function MiniPlayer() {
  const tracks = useAudioStore(s => s.tracks)
  const stopAll = useAudioStore(s => s.stopAll)
  const openMixSheet = useAudioStore(s => s.openMixSheet)
  const mixSheetOpen = useAudioStore(s => s.mixSheetOpen)
  const activeTracks = Array.from(tracks.values()).filter(t => t.isPlaying)

  if (activeTracks.length === 0 || mixSheetOpen) return null

  const activeEmojis = activeTracks
    .map(t => {
      const sound = sounds.find(s => s.id === t.soundId)
      return sound?.emoji ?? null
    })
    .filter(Boolean)
    .slice(0, 4)

  return (
    <div className="fixed bottom-[7.5rem] inset-x-0 z-40 px-4 pb-2">
      <div
        className="max-w-lg mx-auto rounded-2xl border border-border px-4 py-3 cursor-pointer"
        onClick={openMixSheet}
        style={{
          background: 'rgba(245,237,224,0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          boxShadow: '0 0 24px rgba(217,119,6,0.12)',
        }}
      >
        <div className="flex items-center gap-3">
          {/* Expand to mix sheet */}
          <button className="text-fg-faint hover:text-fg-muted transition-colors" onClick={openMixSheet}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15" />
            </svg>
          </button>

          {/* Overlapping emoji circles */}
          <div className="flex -space-x-2">
            {activeEmojis.map((emoji, i) => (
              <span
                key={i}
                className="w-8 h-8 rounded-full bg-bg-elevated border-2 border-bg-surface flex items-center justify-center text-sm"
                style={{ zIndex: activeEmojis.length - i }}
              >
                {emoji}
              </span>
            ))}
          </div>

          {/* Mix name + count */}
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-fg-primary truncate" style={{ fontFamily: "'Fraunces', serif" }}>
              Your Mix
            </p>
            <p className="text-xs text-fg-faint">
              {activeTracks.length} sound{activeTracks.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Stop button */}
          <button
            onClick={(e) => { e.stopPropagation(); stopAll() }}
            className="w-9 h-9 rounded-full flex items-center justify-center shadow-md active:scale-95 transition-transform"
            style={{
              background: 'linear-gradient(135deg, #c2410c, #d97706)',
            }}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white">
              <rect x="4" y="4" width="16" height="16" rx="2" />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
