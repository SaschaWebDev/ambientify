import type { ReactNode } from 'react'
import { BottomNav } from './BottomNav'
import { MiniPlayer } from './MiniPlayer'
import { MixPage } from '@/pages/MixPage'
import { useAudioEngine } from '@/hooks/useAudioEngine'
import { useAudioStore } from '@/stores/audioStore'

interface AppShellProps {
  children: ReactNode
}

const LEAF_PARTICLES = [
  { left: '8%', delay: '0s', duration: '14s', color: '#dc2626', size: 12 },
  { left: '25%', delay: '4s', duration: '18s', color: '#d97706', size: 10 },
  { left: '65%', delay: '7s', duration: '16s', color: '#c2410c', size: 14 },
  { left: '85%', delay: '2s', duration: '20s', color: '#f59e0b', size: 9 },
  { left: '45%', delay: '10s', duration: '15s', color: '#ea580c', size: 11 },
]

export function AppShell({ children }: AppShellProps) {
  useAudioEngine()
  const mixSheetOpen = useAudioStore(s => s.mixSheetOpen)

  return (
    <div className="min-h-screen flex flex-col bg-bg-base relative overflow-hidden">
      {/* Wheat/vine top border decoration */}
      <div className="w-full h-7 shrink-0 overflow-hidden opacity-20 pointer-events-none">
        <svg
          width="100%"
          height="28"
          viewBox="0 0 1200 28"
          preserveAspectRatio="none"
          fill="none"
        >
          {Array.from({ length: 30 }).map((_, i) => {
            const x = i * 40 + 20
            return (
              <g key={i}>
                <path d={`M${x} 28 L${x} 8`} stroke="#92400e" strokeWidth="1" opacity={0.5} />
                <path
                  d={`M${x} 12 Q${x - 5} 6, ${x - 8} 9 Q${x - 3} 8, ${x} 12Z`}
                  fill="#d97706" opacity={0.5}
                />
                <path
                  d={`M${x} 12 Q${x + 5} 6, ${x + 8} 9 Q${x + 3} 8, ${x} 12Z`}
                  fill="#f59e0b" opacity={0.4}
                />
                <ellipse cx={x} cy={6} rx={2} ry={3} fill="#d97706" opacity={0.4} />
              </g>
            )
          })}
        </svg>
      </div>

      {/* Falling leaves ambient animation */}
      {LEAF_PARTICLES.map((leaf, i) => (
        <div
          key={i}
          className="fixed pointer-events-none z-0"
          style={{
            left: leaf.left,
            top: '-20px',
            animation: `leaf-drift ${leaf.duration} ease-in-out ${leaf.delay} infinite`,
            opacity: 0,
          }}
        >
          <svg width={leaf.size} height={leaf.size} viewBox="0 0 24 24" fill="none">
            <path
              d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
              fill={leaf.color}
            />
          </svg>
        </div>
      ))}

      <main className="flex-1 overflow-y-auto pb-40 relative z-10">
        {children}
      </main>
      <MiniPlayer />
      <BottomNav />
      {mixSheetOpen && <MixPage />}
    </div>
  )
}
