import { SoundGrid } from '@/components/mixer/SoundGrid'
import { categories } from '@/lib/sounds'
import { sounds } from '@/lib/sounds'

export function LibraryPage() {
  return (
    <div className="px-4 pt-6 space-y-8 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-fg-primary">Library</h1>
        <p className="text-sm text-fg-muted mt-1">Browse all sounds by category</p>
      </div>

      {categories.map(cat => {
        const catSounds = sounds.filter(s => s.category === cat.id)
        return (
          <section key={cat.id}>
            <h2 className="text-lg font-semibold text-fg-primary mb-3">
              {cat.emoji} {cat.label}
            </h2>
            <SoundGrid sounds={catSounds} />
          </section>
        )
      })}
    </div>
  )
}
