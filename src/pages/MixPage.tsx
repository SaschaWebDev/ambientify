import { useState } from 'react'
import { Link } from 'react-router'
import { useAudioStore } from '@/stores/audioStore'
import { sounds } from '@/lib/sounds'
import { Card } from '@/components/ui/Card'
import { Slider } from '@/components/ui/Slider'
import { Button } from '@/components/ui/Button'

export function MixPage() {
  const tracks = useAudioStore(s => s.tracks)
  const toggleSound = useAudioStore(s => s.toggleSound)
  const setTrackVolume = useAudioStore(s => s.setTrackVolume)
  const masterVolume = useAudioStore(s => s.masterVolume)
  const setMasterVolume = useAudioStore(s => s.setMasterVolume)
  const stopAll = useAudioStore(s => s.stopAll)
  const saveMix = useAudioStore(s => s.saveMix)

  const [saving, setSaving] = useState(false)
  const [mixName, setMixName] = useState('')

  const activeTracks = Array.from(tracks.values()).filter(t => t.isPlaying)

  const handleSave = () => {
    if (saving && mixName.trim()) {
      saveMix(mixName.trim())
      setMixName('')
      setSaving(false)
    } else {
      setSaving(true)
    }
  }

  return (
    <div className="px-4 pt-6 space-y-5 max-w-3xl mx-auto">
      <div>
        <h1 className="text-2xl font-bold text-fg-primary" style={{ fontFamily: "'Fraunces', serif", letterSpacing: '-0.02em' }}>
          <span style={{ fontStyle: 'italic', color: '#c2410c', fontSize: '1.15em' }}>A</span>mbientify
        </h1>
        <p className="text-sm text-fg-muted mt-1" style={{ fontStyle: 'italic' }}>Your active mix</p>
      </div>

      {activeTracks.length === 0 ? (
        <div className="text-center py-16">
          <svg width="48" height="48" viewBox="0 0 24 24" fill="none" className="mx-auto mb-3 opacity-30">
            <path
              d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
              fill="#d97706"
            />
          </svg>
          <p className="text-fg-muted">No sounds playing</p>
          <p className="text-fg-faint text-sm mt-1" style={{ fontStyle: 'italic' }}>
            Head to{' '}
            <Link to="/app/sounds" className="text-accent underline underline-offset-2">
              Sounds
            </Link>
            {' '}to start mixing
          </p>
        </div>
      ) : (
        <>
          {/* Per-track controls */}
          <div className="space-y-3">
            {activeTracks.map(track => {
              const sound = sounds.find(s => s.id === track.soundId)
              if (!sound) return null
              return (
                <Card key={track.soundId} className="animate-fade-in">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl w-9 text-center shrink-0">{sound.emoji}</span>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-fg-primary truncate" style={{ fontFamily: "'Fraunces', serif" }}>
                        {sound.name}
                      </p>
                      <Slider
                        value={track.volume}
                        onChange={(v) => setTrackVolume(track.soundId, v)}
                        className="mt-1.5"
                      />
                    </div>
                    <span className="text-xs text-fg-faint w-7 text-right shrink-0">
                      {Math.round(track.volume * 100)}
                    </span>
                    <button
                      onClick={() => toggleSound(track.soundId)}
                      className="text-fg-faint hover:text-accent transition-colors shrink-0 p-1"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="18" y1="6" x2="6" y2="18" />
                        <line x1="6" y1="6" x2="18" y2="18" />
                      </svg>
                    </button>
                  </div>
                </Card>
              )
            })}
          </div>

          {/* Master volume */}
          <div className="flex flex-col gap-4 bg-bg-surface/80 rounded-2xl border border-border p-4">
            <div className="flex items-center gap-3">
              <span className="text-sm text-fg-muted whitespace-nowrap">{'\u{1F50A}'} Master</span>
              <Slider value={masterVolume} onChange={setMasterVolume} />
              <span className="text-xs text-fg-faint w-8 text-right">
                {Math.round(masterVolume * 100)}
              </span>
            </div>

            {/* Save / Stop controls */}
            <div className="flex gap-2">
              {saving ? (
                <div className="flex gap-2 flex-1 animate-fade-in">
                  <input
                    type="text"
                    value={mixName}
                    onChange={e => setMixName(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && handleSave()}
                    placeholder="Mix name..."
                    autoFocus
                    className="flex-1 bg-bg-base rounded-full px-3 py-2 text-sm text-fg-primary placeholder:text-fg-faint outline-none border border-border focus:border-active"
                  />
                  <Button onClick={handleSave} disabled={!mixName.trim()}>
                    Save
                  </Button>
                  <Button variant="ghost" onClick={() => setSaving(false)}>
                    {'\u{2715}'}
                  </Button>
                </div>
              ) : (
                <>
                  <Button onClick={handleSave} className="flex-1">
                    {'\u{1F341}'} Save Mix
                  </Button>
                  <Button variant="ghost" onClick={stopAll}>
                    {'\u{23F9}\u{FE0F}'} Stop All
                  </Button>
                </>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  )
}
