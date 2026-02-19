import { cn } from '@/lib/cn'
import { categories } from '@/lib/sounds'
import { useAudioStore } from '@/stores/audioStore'
import type { SoundCategory } from '@/types/audio'

export function CategoryTabs() {
  const activeCategory = useAudioStore(s => s.activeCategory)
  const setActiveCategory = useAudioStore(s => s.setActiveCategory)

  const allTabs: { id: SoundCategory | 'all'; label: string; emoji: string }[] = [
    { id: 'all', label: 'All', emoji: '\u{2728}' },
    ...categories,
  ]

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
      {allTabs.map(tab => (
        <button
          key={tab.id}
          onClick={() => setActiveCategory(tab.id)}
          className={cn(
            'flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium whitespace-nowrap',
            'transition-all duration-200 shrink-0',
            activeCategory === tab.id
              ? 'text-white shadow-[0_0_12px_var(--color-accent-glow)]'
              : 'bg-bg-surface text-fg-muted hover:text-fg-primary hover:bg-bg-elevated',
          )}
          style={activeCategory === tab.id ? {
            background: 'linear-gradient(135deg, #c2410c, #d97706)',
          } : undefined}
        >
          <span>{tab.emoji}</span>
          <span>{tab.label}</span>
        </button>
      ))}
    </div>
  )
}
