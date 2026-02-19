import { useState, useRef, useCallback } from 'react'
import { Link } from 'react-router'
import { useAudioStore } from '@/stores/audioStore'
import { sounds } from '@/lib/sounds'
import { Slider } from '@/components/ui/Slider'
import { Button } from '@/components/ui/Button'

const DISMISS_THRESHOLD = window.innerHeight * 0.5

export function MixPage() {
  const closeMixSheet = useAudioStore(s => s.closeMixSheet)
  const tracks = useAudioStore(s => s.tracks)
  const toggleSound = useAudioStore(s => s.toggleSound)
  const setTrackVolume = useAudioStore(s => s.setTrackVolume)
  const masterVolume = useAudioStore(s => s.masterVolume)
  const setMasterVolume = useAudioStore(s => s.setMasterVolume)
  const stopAll = useAudioStore(s => s.stopAll)
  const saveMix = useAudioStore(s => s.saveMix)

  const [saving, setSaving] = useState(false)
  const [mixName, setMixName] = useState('')
  const [dragY, setDragY] = useState(0)
  const [isDragging, setIsDragging] = useState(false)
  const [dismissing, setDismissing] = useState(false)
  const dragStartY = useRef(0)
  const lastY = useRef(0)
  const lastTime = useRef(0)
  const velocity = useRef(0)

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

  const handleClose = () => {
    setDismissing(true)
    setDragY(window.innerHeight)
    setTimeout(() => closeMixSheet(), 300)
  }

  const onDragStart = useCallback((e: React.PointerEvent) => {
    dragStartY.current = e.clientY
    lastY.current = e.clientY
    lastTime.current = Date.now()
    velocity.current = 0
    setIsDragging(true)
    ;(e.target as HTMLElement).setPointerCapture(e.pointerId)
  }, [])

  const onDragMove = useCallback((e: React.PointerEvent) => {
    if (!isDragging) return
    const now = Date.now()
    const dt = now - lastTime.current
    if (dt > 0) {
      velocity.current = (e.clientY - lastY.current) / dt * 1000
    }
    lastY.current = e.clientY
    lastTime.current = now
    const dy = Math.max(0, e.clientY - dragStartY.current)
    setDragY(dy)
  }, [isDragging])

  const onDragEnd = useCallback(() => {
    if (!isDragging) return
    setIsDragging(false)
    const fast = velocity.current > 600
    const far = dragY > DISMISS_THRESHOLD
    if (fast || far) {
      setDismissing(true)
      setDragY(window.innerHeight)
      setTimeout(() => closeMixSheet(), 300)
    } else {
      setDragY(0)
    }
  }, [isDragging, dragY, closeMixSheet])

  return (
    <div className="fixed inset-0 z-[60] flex flex-col justify-end overscroll-none touch-none">
      {/* Backdrop — tap to close, fades with drag */}
      <div
        className="absolute inset-0 bg-black/25"
        style={{
          opacity: Math.max(0, 1 - dragY / (window.innerHeight * 0.5)),
          transition: isDragging ? 'none' : 'opacity 300ms ease-out',
        }}
        onClick={handleClose}
      />

      {/* Sheet */}
      <div
        className="relative z-10 h-[95vh] flex flex-col animate-sheet-up"
        style={{
          borderRadius: '24px 24px 0 0',
          background: 'rgba(250,245,239,0.55)',
          backdropFilter: 'blur(20px)',
          WebkitBackdropFilter: 'blur(20px)',
          boxShadow: '0 -8px 40px rgba(120,53,15,0.12)',
          transform: `translateY(${dragY}px)`,
          transition: isDragging ? 'none' : 'transform 300ms ease-out',
        }}
      >
        {/* Handle bar + close chevron — drag target */}
        <div
          className="flex items-center px-4 pt-3 pb-2 shrink-0 cursor-grab active:cursor-grabbing touch-none"
          onPointerDown={onDragStart}
          onPointerMove={onDragMove}
          onPointerUp={onDragEnd}
          onPointerCancel={onDragEnd}
        >
          <button
            onClick={handleClose}
            className="text-fg-faint hover:text-fg-muted transition-colors p-1 -ml-1"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="18 15 12 9 6 15" style={{ transform: 'rotate(180deg)', transformOrigin: 'center' }} />
            </svg>
          </button>
          <div className="flex-1 text-center">
            <div className="w-8 h-1 rounded-full bg-border mx-auto" />
          </div>
          <div className="w-[30px]" />
        </div>

        {/* Header */}
        <div className="px-5 pb-3 shrink-0">
          <h1 className="text-xl font-bold text-fg-primary" style={{ fontFamily: "'Fraunces', serif", letterSpacing: '-0.02em' }}>
            Your Mix
          </h1>
          <p className="text-xs text-fg-faint mt-0.5">
            {activeTracks.length} sound{activeTracks.length !== 1 ? 's' : ''} playing
          </p>
        </div>

        {/* Scrollable content */}
        <div className="flex-1 overflow-y-auto px-5 pb-8 space-y-4 touch-auto">
          {activeTracks.length === 0 ? (
            <div className="text-center py-12">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" className="mx-auto mb-3 opacity-25">
                <path
                  d="M12 2C12 2 9.5 6 8 7.5C6.5 9 4 9 4 9L7 12C7 12 5 13 3 14L6 16C6 16 5 18 4 20L8 18C8 18 9 20 9.5 22L12 18L14.5 22C15 20 16 18 16 18L20 20C19 18 18 16 18 16L21 14C19 13 17 12 17 12L20 9C20 9 17.5 9 16 7.5C14.5 6 12 2 12 2Z"
                  fill="#d97706"
                />
              </svg>
              <p className="text-fg-muted text-sm">No sounds playing</p>
              <p className="text-fg-faint text-xs mt-1" style={{ fontStyle: 'italic' }}>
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
              <div className="space-y-2.5">
                {activeTracks.map(track => {
                  const sound = sounds.find(s => s.id === track.soundId)
                  if (!sound) return null
                  return (
                    <div
                      key={track.soundId}
                      className="flex items-center gap-3 rounded-xl p-3 animate-fade-in"
                      style={{ background: 'rgba(235,224,206,0.6)' }}
                    >
                      <span className="text-xl w-7 text-center shrink-0">{sound.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-fg-primary truncate" style={{ fontFamily: "'Fraunces', serif" }}>
                          {sound.name}
                        </p>
                        <Slider
                          value={track.volume}
                          onChange={(v) => setTrackVolume(track.soundId, v)}
                          className="mt-1"
                        />
                      </div>
                      <span className="text-[10px] text-fg-faint w-6 text-right shrink-0">
                        {Math.round(track.volume * 100)}
                      </span>
                      <button
                        onClick={() => toggleSound(track.soundId)}
                        className="text-fg-faint hover:text-accent transition-colors shrink-0 p-0.5"
                      >
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <line x1="18" y1="6" x2="6" y2="18" />
                          <line x1="6" y1="6" x2="18" y2="18" />
                        </svg>
                      </button>
                    </div>
                  )
                })}
              </div>

              {/* Master volume */}
              <div
                className="flex flex-col gap-3 rounded-2xl p-4"
                style={{ background: 'rgba(235,224,206,0.5)' }}
              >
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
                        className="flex-1 bg-bg-base/80 rounded-full px-3 py-2 text-sm text-fg-primary placeholder:text-fg-faint outline-none border border-border focus:border-active"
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
      </div>
    </div>
  )
}
