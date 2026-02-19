import { useState } from 'react'
import { useAudioStore } from '@/stores/audioStore'
import { useLongPress } from '@/hooks/useLongPress'
import { getLeafVariant } from '@/lib/leafVariants'
import type { Sound } from '@/types/audio'

interface LeafTileProps {
  sound: Sound
  index: number
  entranceDelay?: number
}

function SoundIcon() {
  return (
    <svg
      width="22"
      height="22"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-fg-muted"
    >
      {/* Sound wave icon — speaker + radiating arcs */}
      <path d="M11 5L6 9H2v6h4l5 4V5z" />
      <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />
      <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />
    </svg>
  )
}

export function LeafTile({ sound, index, entranceDelay = 0 }: LeafTileProps) {
  const track = useAudioStore(s => s.tracks.get(sound.id))
  const favorites = useAudioStore(s => s.favorites)
  const toggleSound = useAudioStore(s => s.toggleSound)
  const toggleFavorite = useAudioStore(s => s.toggleFavorite)

  const isPlaying = track?.isPlaying ?? false
  const isFavorited = favorites.has(sound.id)

  const [isPressed, setIsPressed] = useState(false)
  const [showFlutter, setShowFlutter] = useState(false)
  const [showReject, setShowReject] = useState(false)

  const variant = getLeafVariant(index)

  const longPressHandlers = useLongPress({
    onTap: () => {
      const ok = toggleSound(sound.id)
      if (!ok) {
        setShowReject(true)
        setTimeout(() => setShowReject(false), 400)
      }
    },
    onLongPress: () => {
      toggleFavorite(sound.id)
      setShowFlutter(true)
      setTimeout(() => setShowFlutter(false), 600)
    },
  })

  const glowGradient = isPlaying
    ? 'radial-gradient(circle, rgba(217,119,6,0.3) 0%, rgba(217,119,6,0.08) 50%, transparent 70%)'
    : 'none'

  return (
    <div
      className={`flex flex-col items-center gap-1.5 select-none cursor-pointer animate-leaf-entrance${showReject ? ' animate-leaf-reject' : ''}`}
      style={{ animationDelay: `${entranceDelay}ms` }}
    >
      <div
        className="relative w-[88px] h-[100px]"
        style={{
          transform: isPressed ? 'scale(0.92)' : 'scale(1)',
          transition: isPressed
            ? 'transform 100ms ease-out'
            : 'transform 200ms ease-out',
        }}
        onPointerDown={(e) => { setIsPressed(true); longPressHandlers.onPointerDown(e) }}
        onPointerUp={() => { setIsPressed(false); longPressHandlers.onPointerUp() }}
        onPointerCancel={() => { setIsPressed(false); longPressHandlers.onPointerCancel() }}
        onPointerLeave={() => { setIsPressed(false); longPressHandlers.onPointerLeave() }}
        onPointerMove={(e) => longPressHandlers.onPointerMove(e)}
        onContextMenu={longPressHandlers.onContextMenu}
      >
        {/* Active glow behind leaf */}
        {isPlaying && (
          <div
            className="absolute inset-[-8px] rounded-full animate-leaf-breathe"
            style={{ background: glowGradient }}
          />
        )}

        {/* Leaf image — semi-transparent */}
        <img
          src={variant.src}
          alt=""
          draggable={false}
          className={[
            'w-full h-full object-contain relative z-10',
            showFlutter ? 'animate-leaf-flutter' : '',
          ].filter(Boolean).join(' ')}
          style={{ opacity: 0.55 }}
        />

        {/* Pastel square with line icon */}
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none pb-1">
          <div className="w-[38px] h-[38px] rounded-lg bg-bg-surface/80 backdrop-blur-sm flex items-center justify-center shadow-sm">
            <SoundIcon />
          </div>
        </div>
      </div>

      {/* Name label — red pill when favorited */}
      <span
        className={[
          'text-[11px] text-center truncate max-w-full px-2 py-0.5 rounded-md transition-colors duration-300',
          isFavorited ? 'bg-[#b94a48] text-white' : 'text-fg-muted',
        ].join(' ')}
        style={{ fontFamily: "'Lora', serif" }}
      >
        {sound.name}
      </span>
    </div>
  )
}
