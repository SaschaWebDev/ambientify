import { cn } from '@/lib/cn'

interface SoundsMusicToggleProps {
  activeTab: 'sounds' | 'music'
  onTabChange: (tab: 'sounds' | 'music') => void
}

export function SoundsMusicToggle({ activeTab, onTabChange }: SoundsMusicToggleProps) {
  return (
    <div className="flex gap-6">
      {(['sounds', 'music'] as const).map(tab => (
        <button
          key={tab}
          onClick={() => onTabChange(tab)}
          className={cn(
            'relative pb-1.5 text-lg font-bold transition-colors duration-200',
            activeTab === tab ? 'text-fg-primary' : 'text-fg-faint hover:text-fg-muted',
          )}
          style={{ fontFamily: "'Fraunces', serif" }}
        >
          {tab === 'sounds' ? 'Sounds' : 'Music'}
          {activeTab === tab && (
            <span
              className="absolute bottom-0 left-0 right-0 h-0.5 rounded-full"
              style={{ background: 'linear-gradient(90deg, #c2410c, #d97706)' }}
            />
          )}
        </button>
      ))}
    </div>
  )
}
