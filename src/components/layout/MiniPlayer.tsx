import { useAudioStore } from '@/stores/audioStore'
import { sounds } from '@/lib/sounds'

export function MiniPlayer() {
  const tracks = useAudioStore(s => s.tracks)
  const stopAll = useAudioStore(s => s.stopAll)
  const resumeAll = useAudioStore(s => s.resumeAll)
  const openMixSheet = useAudioStore(s => s.openMixSheet)
  const mixSheetOpen = useAudioStore(s => s.mixSheetOpen)
  const allTracks = Array.from(tracks.values())
  const activeTracks = allTracks.filter(t => t.isPlaying)
  const isPlaying = activeTracks.length > 0
  const displayTracks = isPlaying ? activeTracks : allTracks

  if (allTracks.length === 0 || mixSheetOpen) return null

  const activeEmojis = displayTracks
    .map(t => {
      const sound = sounds.find(s => s.id === t.soundId)
      return sound?.emoji ?? null
    })
    .filter(Boolean)
    .slice(0, 4)

  const activeNames = displayTracks
    .map(t => sounds.find(s => s.id === t.soundId)?.name)
    .filter(Boolean)
    .join(', ')

  // True transparent semicircle cutout via radial-gradient mask.
  // R = circle radius, offset = how far below the element's bottom edge the circle center sits.
  // This creates a semicircular notch: depth = R - offset, width ≈ 2√(R²-offset²)
  // R=58, offset=38 → depth≈20px, width≈88px (slightly wider than 80px tree button)
  const R = 58
  const offset = 38
  const mask = `radial-gradient(circle ${R}px at 50% calc(100% + ${offset}px), transparent ${R - 0.5}px, #000 ${R}px)`

  return (
    <div
      className="fixed bottom-[5.25rem] inset-x-0 z-40 px-4"
      style={{ filter: 'drop-shadow(0 0 16px rgba(217,119,6,0.10))' }}
    >
      <div
        className="max-w-lg mx-auto cursor-pointer relative"
        onClick={openMixSheet}
        style={{
          background: 'rgba(245,237,224,0.92)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          border: 'solid 1px #a6aeb6e6',
          borderRadius: '16px',
          padding: '8px 16px',
          maskImage: mask,
          WebkitMaskImage: mask,
        }}
      >
        {/* Chevron at top center — absolutely positioned so it doesn't add height */}
        <div className="absolute top-1 left-1/2 -translate-x-1/2 pointer-events-none">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-fg-faint" style={{ opacity: 0.45 }}>
            <polyline points="18 15 12 9 6 15" />
          </svg>
        </div>

        <div className="flex items-center gap-3">
          {/* Emoji cloverleaf with chevron overlay */}
          <div className="relative shrink-0">
            <div className="grid grid-cols-2" style={{ gap: '3px' }}>
              {[0, 1, 2, 3].map(i => {
                const radii = [
                  '70% 20px 0px 20px',
                  '20px 70% 20px 0px',
                  '20px 0px 20px 70%',
                  '0px 20px 70% 20px',
                ]
                const emoji = activeEmojis[i]
                return (
                  <span
                    key={i}
                    className="w-[42px] h-[42px] flex items-center justify-center text-base"
                    style={{
                      borderRadius: radii[i],
                      background: emoji ? 'var(--color-bg-elevated)' : 'transparent',
                      border: emoji ? 'none' : '1.5px dashed var(--color-border)',
                    }}
                  >
                    {emoji ?? ''}
                  </span>
                )
              })}
            </div>
            {/* "+" badge when more than 4 sounds active */}
            {displayTracks.length > 4 && (
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <div className="w-6 h-6 rounded-full bg-bg-base/80 flex items-center justify-center">
                  <span className="text-xs font-bold text-fg-muted leading-none">+{displayTracks.length - 4}</span>
                </div>
              </div>
            )}
          </div>

          {/* Mix info */}
          <div className="flex-1 min-w-0 self-start mt-5">
            <p className="text-lg font-semibold text-fg-primary truncate leading-tight" style={{ fontFamily: "'Fraunces', serif", letterSpacing: '-0.01em' }}>
              {displayTracks.length === 1 ? 'Current Sound' : 'Current Mix'}{!isPlaying && ' \u2022 Paused'}
            </p>
            {displayTracks.length >= 3 ? (
              <div className="overflow-hidden mt-1" style={{ maskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)', WebkitMaskImage: 'linear-gradient(90deg, transparent, #000 8%, #000 92%, transparent)' }}>
                <p
                  className="text-[11px] text-fg-faint whitespace-nowrap animate-marquee leading-tight"
                  style={{ fontStyle: 'italic' }}
                >
                  {activeNames} &nbsp;&bull;&nbsp; {activeNames}
                </p>
              </div>
            ) : (
              <p className="text-[11px] text-fg-faint truncate mt-1 leading-tight">
                {activeNames}
              </p>
            )}
          </div>

          {/* Play/Pause button */}
          <button
            onClick={(e) => { e.stopPropagation(); isPlaying ? stopAll() : resumeAll() }}
            className="w-9 h-9 rounded-full flex items-center justify-center shadow-md transition-all duration-300 hover:shadow-lg active:shadow-[0_0_16px_rgba(217,119,6,0.5)] active:brightness-110"
            style={{
              background: 'linear-gradient(135deg, #c2410c, #d97706)',
            }}
          >
            {isPlaying ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <rect x="5" y="4" width="5" height="16" rx="1" />
                <rect x="14" y="4" width="5" height="16" rx="1" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
                <polygon points="6,4 20,12 6,20" />
              </svg>
            )}
          </button>
        </div>
      </div>
    </div>
  )
}
