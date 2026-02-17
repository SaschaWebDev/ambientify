import { CategoryTabs } from '@/components/mixer/CategoryTabs'
import { SoundGrid } from '@/components/mixer/SoundGrid'
import { MixerControls } from '@/components/mixer/MixerControls'
import { useAudioStore } from '@/stores/audioStore'
import { sounds } from '@/lib/sounds'

export function HomePage() {
  const activeCategory = useAudioStore(s => s.activeCategory)

  const filtered = activeCategory === 'all'
    ? sounds
    : sounds.filter(s => s.category === activeCategory)

  return (
    <div className="px-4 pt-6 space-y-5 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-fg-primary">Ambientify</h1>
        <p className="text-sm text-fg-muted mt-1">Mix sounds for sleep & focus</p>
      </div>

      <CategoryTabs />
      <SoundGrid sounds={filtered} />
      <MixerControls />
    </div>
  )
}
