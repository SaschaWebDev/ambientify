import { useState } from 'react'
import { CategoryTabs } from '@/components/mixer/CategoryTabs'
import { LeafGrid } from '@/components/mixer/LeafGrid'
import { SoundsMusicToggle } from '@/components/mixer/SoundsMusicToggle'
import { useAudioStore } from '@/stores/audioStore'
import { sounds } from '@/lib/sounds'

export function SoundsPage() {
  const [tab, setTab] = useState<'sounds' | 'music'>('sounds')
  const activeCategory = useAudioStore(s => s.activeCategory)

  const filtered = activeCategory === 'all'
    ? sounds
    : sounds.filter(s => s.category === activeCategory)

  return (
    <div className="px-4 pt-6 space-y-5 max-w-3xl mx-auto">
      <SoundsMusicToggle activeTab={tab} onTabChange={setTab} />

      {tab === 'sounds' ? (
        <>
          <CategoryTabs />
          <LeafGrid sounds={filtered} />
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-fg-faint gap-3">
          <span className="text-4xl">🎵</span>
          <p className="text-sm" style={{ fontStyle: 'italic' }}>Coming soon</p>
        </div>
      )}
    </div>
  )
}
