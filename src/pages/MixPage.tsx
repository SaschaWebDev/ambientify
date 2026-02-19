import { useState, useRef, useCallback, useEffect } from 'react'
import { Link } from 'react-router'
import { useAudioStore } from '@/stores/audioStore'
import { audioEngine } from '@/lib/audioEngine'
import { sounds } from '@/lib/sounds'
import { Slider } from '@/components/ui/Slider'
import { Button } from '@/components/ui/Button'

const RANDOMIZER_COLORS = ['#d97706', '#dc2626', '#059669', '#7c3aed', '#2563eb', '#db2777']

const DISMISS_THRESHOLD = window.innerHeight * 0.5

export function MixPage() {
  const closeMixSheet = useAudioStore(s => s.closeMixSheet)
  const tracks = useAudioStore(s => s.tracks)
  const removeTrack = useAudioStore(s => s.removeTrack)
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
  const [randomizers, setRandomizers] = useState<Map<string, string>>(new Map()) // soundId -> color
  const [randomValues, setRandomValues] = useState<Map<string, number>>(new Map()) // soundId -> current randomized vol

  // Lock body scroll while sheet is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = '' }
  }, [])

  const toggleRandomizer = useCallback((soundId: string) => {
    setRandomizers(prev => {
      const next = new Map(prev)
      if (next.has(soundId)) {
        next.delete(soundId)
        // Restore original volume when disabling
        const track = useAudioStore.getState().tracks.get(soundId)
        if (track) audioEngine.setVolume(soundId, track.volume)
        setRandomValues(rv => { const n = new Map(rv); n.delete(soundId); return n })
      } else {
        const color = RANDOMIZER_COLORS[Math.floor(Math.random() * RANDOMIZER_COLORS.length)]
        next.set(soundId, color)
      }
      return next
    })
  }, [])

  const toggleAllRandomizers = useCallback(() => {
    const currentTracks = useAudioStore.getState().tracks
    const all = Array.from(currentTracks.values())
    setRandomizers(prev => {
      const allActive = all.length > 1 && all.every(t => prev.has(t.soundId))
      if (allActive) {
        for (const t of all) audioEngine.setVolume(t.soundId, t.volume)
        setRandomValues(new Map())
        return new Map()
      }
      const next = new Map(prev)
      for (const t of all) {
        if (!next.has(t.soundId)) {
          next.set(t.soundId, RANDOMIZER_COLORS[Math.floor(Math.random() * RANDOMIZER_COLORS.length)])
        }
      }
      return next
    })
  }, [])

  // Smooth randomizer — uses per-sound targets and lerps toward them
  const randomTargets = useRef<Map<string, number>>(new Map())

  useEffect(() => {
    if (randomizers.size === 0) return
    const interval = setInterval(() => {
      const currentTracks = useAudioStore.getState().tracks
      setRandomValues(prev => {
        const next = new Map(prev)
        for (const soundId of randomizers.keys()) {
          const track = currentTracks.get(soundId)
          if (!track) continue
          const maxVol = track.volume
          const current = prev.get(soundId) ?? maxVol
          let target = randomTargets.current.get(soundId)

          // Pick a new target if none exists or we're close enough
          if (target === undefined || Math.abs(current - target) < 0.01) {
            // Random pause: 40% chance to stay idle for a while
            if (Math.random() < 0.4) {
              randomTargets.current.set(soundId, current)
              next.set(soundId, current)
              continue
            }
            target = 0.05 + Math.random() * (maxVol - 0.05)
            randomTargets.current.set(soundId, target)
          }

          // Lerp very slowly toward target
          const step = 0.002
          const direction = target > current ? 1 : -1
          const newVal = Math.max(0.03, Math.min(maxVol, current + direction * step))
          next.set(soundId, newVal)
          audioEngine.setVolume(soundId, newVal)
        }
        return next
      })
    }, 150)
    return () => clearInterval(interval)
  }, [randomizers])
  const dragStartY = useRef(0)
  const lastY = useRef(0)
  const lastTime = useRef(0)
  const velocity = useRef(0)

  const activeTracks = Array.from(tracks.values())
  const allRandomized = activeTracks.length > 1 && activeTracks.every(t => randomizers.has(t.soundId))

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
              {/* Randomize all button */}
              {activeTracks.length > 1 && (
                <div className="flex justify-end">
                  <button
                    onClick={toggleAllRandomizers}
                    className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-300"
                    style={{
                      background: allRandomized ? 'var(--color-accent)' : 'rgba(235,224,206,0.6)',
                      color: allRandomized ? 'white' : 'var(--color-fg-muted)',
                    }}
                  >
                    <img
                      src={allRandomized ? '/assets/hurricane-animated.svg' : '/assets/hurricane-static.svg'}
                      alt=""
                      width="14"
                      height="14"
                      draggable={false}
                      style={{ filter: allRandomized ? 'brightness(0) invert(1)' : 'grayscale(1) opacity(0.6)' }}
                    />
                    ALL
                  </button>
                </div>
              )}

              {/* Per-track controls */}
              <div className="space-y-2.5 pt-2">
                {activeTracks.map((track, trackIndex) => {
                  const sound = sounds.find(s => s.id === track.soundId)
                  if (!sound) return null
                  return (
                    <div
                      key={track.soundId}
                      data-track-wrapper
                      style={{ overflow: 'hidden', transition: 'max-height 0.35s ease-out, margin 0.35s ease-out, opacity 0.35s ease-out' }}
                    >
                    <div
                      data-track-card
                      className="relative flex items-center gap-3 rounded-xl p-3 animate-fade-in transition-colors duration-500"
                      style={{
                        background: randomizers.has(track.soundId)
                          ? `${randomizers.get(track.soundId)}18`
                          : 'rgba(235,224,206,0.6)',
                        borderLeft: randomizers.has(track.soundId)
                          ? `3px solid ${randomizers.get(track.soundId)}`
                          : '3px solid transparent',
                      }}
                    >
                      <button
                        onClick={(e) => {
                          const wrapper = e.currentTarget.closest('[data-track-wrapper]') as HTMLElement
                          const card = wrapper?.querySelector('[data-track-card]') as HTMLElement
                          if (!card || !wrapper) return

                          // Random direction with mid-point for natural curve
                          const angle = Math.random() * Math.PI * 2
                          const dist = 80 + Math.random() * 40
                          const x = Math.cos(angle) * dist
                          const y = Math.sin(angle) * dist
                          const rot = (Math.random() - 0.5) * 36
                          card.style.setProperty('--blow-x', `${x.toFixed(0)}px`)
                          card.style.setProperty('--blow-y', `${y.toFixed(0)}px`)
                          card.style.setProperty('--blow-rot', `${rot.toFixed(0)}deg`)
                          card.style.setProperty('--blow-mid-x', `${(x * 0.15).toFixed(0)}px`)
                          card.style.setProperty('--blow-mid-y', `${(y * 0.1).toFixed(0)}px`)
                          card.style.setProperty('--blow-mid-rot', `${(rot * 0.2).toFixed(0)}deg`)
                          card.style.animation = 'leaf-blow-away 0.65s ease-in forwards'

                          // After blow-away, collapse the wrapper height smoothly
                          const h = wrapper.offsetHeight
                          wrapper.style.maxHeight = `${h}px`
                          setTimeout(() => {
                            wrapper.style.maxHeight = '0px'
                            wrapper.style.marginTop = '0px'
                            wrapper.style.marginBottom = '0px'
                          }, 500)
                          setTimeout(() => removeTrack(track.soundId), 850)
                        }}
                        className="absolute top-1.5 left-2 text-[10px] text-fg-faint/30 hover:text-fg-faint/60 transition-opacity duration-300 cursor-pointer"
                        style={{ lineHeight: 1 }}
                      >
                        ✕
                      </button>

                      <span className="text-xl w-7 text-center shrink-0">{sound.emoji}</span>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-fg-primary truncate" style={{ fontFamily: "'Fraunces', serif" }}>
                          {sound.name}
                        </p>
                        <Slider
                          value={track.volume}
                          onChange={(v) => setTrackVolume(track.soundId, v)}
                          className="mt-1"
                          acornThumb
                          acornVariant={trackIndex}
                          secondaryValue={randomizers.has(track.soundId) ? randomValues.get(track.soundId) : undefined}
                          secondaryColor={randomizers.get(track.soundId)}
                        />
                      </div>
                      <span className="text-[10px] text-fg-faint w-6 text-right shrink-0">
                        {Math.round((randomizers.has(track.soundId) ? (randomValues.get(track.soundId) ?? track.volume) : track.volume) * 100)}
                      </span>

                      {/* Randomizer button */}
                      <button
                        onClick={() => toggleRandomizer(track.soundId)}
                        className="shrink-0 w-7 h-7 rounded-lg flex items-center justify-center transition-all duration-300"
                        style={{
                          background: randomizers.has(track.soundId)
                            ? randomizers.get(track.soundId)
                            : 'var(--color-bg-overlay)',
                        }}
                      >
                        <img
                          src={randomizers.has(track.soundId) ? '/assets/hurricane-animated.svg' : '/assets/hurricane-static.svg'}
                          alt="Randomize"
                          width="18"
                          height="18"
                          draggable={false}
                          style={{
                            filter: randomizers.has(track.soundId) ? 'brightness(0) invert(1)' : 'grayscale(1) opacity(0.5)',
                          }}
                        />
                      </button>
                    </div>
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
