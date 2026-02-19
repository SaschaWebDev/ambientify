import { useState, useCallback } from 'react'
import { NavLink } from 'react-router'
import { cn } from '@/lib/cn'
import { useAudioStore } from '@/stores/audioStore'

const LEAF_COLORS = ['#dc2626', '#d97706', '#c2410c', '#f59e0b', '#ea580c', '#e55920']

interface FallingLeaf {
  id: number
  x: number
  rot: number
  delay: number
  color: string
}

let leafIdCounter = 0

export function BottomNav() {
  const resumeAll = useAudioStore(s => s.resumeAll)
  const openMixSheet = useAudioStore(s => s.openMixSheet)
  const mixSheetOpen = useAudioStore(s => s.mixSheetOpen)
  const [shaking, setShaking] = useState(false)
  const [fallingLeaves, setFallingLeaves] = useState<FallingLeaf[]>([])

  const handleTreeClick = useCallback(() => {
    if (shaking) return

    resumeAll()

    setShaking(true)
    setTimeout(() => setShaking(false), 600)
    setTimeout(() => openMixSheet(), 900)

    const newLeaves: FallingLeaf[] = Array.from({ length: 6 }, () => ({
      id: ++leafIdCounter,
      x: (Math.random() - 0.5) * 80,
      rot: (Math.random() - 0.5) * 360,
      delay: Math.random() * 200,
      color: LEAF_COLORS[Math.floor(Math.random() * LEAF_COLORS.length)],
    }))
    setFallingLeaves(prev => [...prev, ...newLeaves])

    setTimeout(() => {
      setFallingLeaves(prev => prev.filter(l => !newLeaves.includes(l)))
    }, 1500)
  }, [shaking, resumeAll, openMixSheet])

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 border-t border-border"
      style={{
        background: 'rgba(245,237,224,0.88)',
        backdropFilter: 'blur(16px)',
        WebkitBackdropFilter: 'blur(16px)',
      }}
    >
      <div className="flex items-end justify-around h-[4.5rem] max-w-lg mx-auto px-2 pb-2">
        {/* Home */}
        <NavLink
          to="/app"
          end
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-[3rem]',
              isActive ? 'text-accent' : 'text-fg-faint hover:text-fg-muted',
            )
          }
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M3 12L5 10M5 10L12 3L19 10M5 10V20C5 20.55 5.45 21 6 21H9M19 10L21 12M19 10V20C19 20.55 18.55 21 18 21H15M9 21C9.55 21 10 20.55 10 20V16C10 15.45 10.45 15 11 15H13C13.55 15 14 15.45 14 16V20C14 20.55 14.45 21 15 21M9 21H15" />
          </svg>
          <span className="text-[10px] font-medium" style={{ fontFamily: "'Lora', serif" }}>Home</span>
        </NavLink>

        {/* Sounds */}
        <NavLink
          to="/app/sounds"
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-[3rem]',
              isActive ? 'text-accent' : 'text-fg-faint hover:text-fg-muted',
            )
          }
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M9 18V5L21 3V16" />
            <circle cx="6" cy="18" r="3" />
            <circle cx="18" cy="16" r="3" />
          </svg>
          <span className="text-[10px] font-medium" style={{ fontFamily: "'Lora', serif" }}>Sounds</span>
        </NavLink>

        {/* Center — Ambientify tree */}
        <button
          className="flex flex-col items-center -mt-8 mb-1.5 transition-all duration-200 relative"
          onClick={handleTreeClick}
        >
          <div className="relative">
            <img
              src="/assets/autumn-tree.svg"
              alt="Ambientify"
              draggable={false}
              className={cn(
                'w-[4.5rem] h-[4.5rem] rounded-full shadow-lg transition-shadow duration-200 origin-bottom ring-4 ring-bg-surface',
                mixSheetOpen && 'shadow-[0_0_20px_rgba(194,65,12,0.4)]',
                shaking && 'animate-tree-shake',
              )}
            />

            {/* Falling leaves */}
            {fallingLeaves.map(leaf => (
              <svg
                key={leaf.id}
                width="10"
                height="10"
                viewBox="0 0 24 24"
                fill="none"
                className="absolute top-3 left-1/2 -ml-[5px] pointer-events-none animate-tree-leaf-fall"
                style={{
                  '--leaf-x': `${leaf.x}px`,
                  '--leaf-rot': `${leaf.rot}deg`,
                  animationDelay: `${leaf.delay}ms`,
                } as React.CSSProperties}
              >
                <path
                  d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
                  fill={leaf.color}
                />
              </svg>
            ))}
          </div>
          <span
            className={cn(
              'text-[11px] font-medium mt-0.5 transition-colors duration-200',
              mixSheetOpen ? 'text-accent' : 'text-fg-faint',
            )}
            style={{ fontFamily: "'Lora', serif" }}
          >
            Ambientify
          </span>
        </button>

        {/* Settings */}
        <NavLink
          to="/app/settings"
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-[3rem]',
              isActive ? 'text-accent' : 'text-fg-faint hover:text-fg-muted',
            )
          }
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="3" />
            <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 012.83-2.83l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
          </svg>
          <span className="text-[10px] font-medium" style={{ fontFamily: "'Lora', serif" }}>Settings</span>
        </NavLink>

        {/* Library */}
        <NavLink
          to="/app/library"
          className={({ isActive }) =>
            cn(
              'flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-all duration-200 min-w-[3rem]',
              isActive ? 'text-accent' : 'text-fg-faint hover:text-fg-muted',
            )
          }
        >
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 016.5 17H20" />
            <path d="M6.5 2H20V22H6.5A2.5 2.5 0 014 19.5V4.5A2.5 2.5 0 016.5 2z" />
          </svg>
          <span className="text-[10px] font-medium" style={{ fontFamily: "'Lora', serif" }}>Library</span>
        </NavLink>
      </div>
    </nav>
  )
}
