import { Slider } from '@/components/ui/Slider'
import { Button } from '@/components/ui/Button'
import { useAudioStore } from '@/stores/audioStore'
import { useState } from 'react'

export function MixerControls() {
  const masterVolume = useAudioStore(s => s.masterVolume)
  const setMasterVolume = useAudioStore(s => s.setMasterVolume)
  const stopAll = useAudioStore(s => s.stopAll)
  const saveMix = useAudioStore(s => s.saveMix)
  const tracks = useAudioStore(s => s.tracks)
  const [saving, setSaving] = useState(false)
  const [mixName, setMixName] = useState('')

  const hasActiveTracks = Array.from(tracks.values()).some(t => t.isPlaying)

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
    <div className="flex flex-col gap-4 bg-bg-surface/60 backdrop-blur-sm rounded-2xl border border-border p-4">
      <div className="flex items-center gap-3">
        <span className="text-sm text-fg-muted whitespace-nowrap">{'\u{1F50A}'} Master</span>
        <Slider value={masterVolume} onChange={setMasterVolume} />
        <span className="text-xs text-fg-faint w-8 text-right">
          {Math.round(masterVolume * 100)}
        </span>
      </div>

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
              className="flex-1 bg-bg-overlay rounded-xl px-3 py-2 text-sm text-fg-primary placeholder:text-fg-faint outline-none border border-border focus:border-accent"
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
            <Button
              onClick={handleSave}
              disabled={!hasActiveTracks}
              className="flex-1"
            >
              {'\u{1F4BE}'} Save Mix
            </Button>
            <Button
              variant="ghost"
              onClick={stopAll}
              disabled={!hasActiveTracks}
            >
              {'\u{23F9}\u{FE0F}'} Stop All
            </Button>
          </>
        )}
      </div>
    </div>
  )
}
