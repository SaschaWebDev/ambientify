import type { ReactNode } from 'react'
import { Navbar } from './Navbar'
import { NowPlayingBar } from './NowPlayingBar'
import { useAudioEngine } from '@/hooks/useAudioEngine'

interface AppShellProps {
  children: ReactNode
}

export function AppShell({ children }: AppShellProps) {
  useAudioEngine()

  return (
    <div className="min-h-screen flex flex-col bg-bg-base">
      <main className="flex-1 overflow-y-auto pb-36">
        {children}
      </main>
      <NowPlayingBar />
      <Navbar />
    </div>
  )
}
