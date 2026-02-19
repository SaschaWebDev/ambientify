import { useAudioStore } from '@/stores/audioStore'
import { sounds } from '@/lib/sounds'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'

export function LibraryPage() {
  const savedMixes = useAudioStore(s => s.savedMixes)
  const loadMix = useAudioStore(s => s.loadMix)
  const deleteMix = useAudioStore(s => s.deleteMix)

  return (
    <div className="px-4 pt-6 space-y-5 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-fg-primary" style={{ fontFamily: "'Fraunces', serif", letterSpacing: '-0.02em' }}>Library</h1>
        <p className="text-sm text-fg-muted mt-1" style={{ fontStyle: 'italic' }}>Your saved mixes</p>
      </div>

      {savedMixes.length === 0 ? (
        <div className="text-center py-16">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mx-auto mb-3 opacity-30">
            <path
              d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
              fill="#d97706"
            />
          </svg>
          <p className="text-fg-muted">No saved mixes yet</p>
          <p className="text-fg-faint text-sm mt-1" style={{ fontStyle: 'italic' }}>
            Create a mix and save it from the mixer
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {savedMixes.map(mix => {
            const trackNames = mix.tracks
              .map(t => {
                const sound = sounds.find(s => s.id === t.soundId)
                return sound ? `${sound.emoji} ${sound.name}` : null
              })
              .filter(Boolean)
              .join(', ')

            return (
              <Card key={mix.id} className="animate-fade-in">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-fg-primary" style={{ fontFamily: "'Fraunces', serif" }}>{mix.name}</h3>
                    <p className="text-sm text-fg-muted mt-1 truncate">{trackNames}</p>
                    <p className="text-xs text-fg-faint mt-1">
                      {mix.tracks.length} sound{mix.tracks.length !== 1 ? 's' : ''}
                      {' \u{00B7} '}
                      {new Date(mix.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button onClick={() => loadMix(mix)}>
                      {'\u{25B6}\u{FE0F}'} Play
                    </Button>
                    <Button variant="ghost" onClick={() => deleteMix(mix.id)}>
                      {'\u{1F5D1}\u{FE0F}'}
                    </Button>
                  </div>
                </div>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}
