import { useEffect, useRef } from 'react'
import { useAudioStore } from '@/stores/audioStore'
import { audioEngine } from '@/lib/audioEngine'

export function useAudioEngine() {
  const sleepTimer = useAudioStore(s => s.sleepTimer)
  const stopAll = useAudioStore(s => s.stopAll)
  const clearSleepTimer = useAudioStore(s => s.clearSleepTimer)
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }

    if (sleepTimer.enabled && sleepTimer.startedAt) {
      const elapsed = Date.now() - sleepTimer.startedAt
      const remaining = Math.max(0, sleepTimer.durationMs - elapsed)

      if (remaining <= 0) {
        audioEngine.fadeOutAll(3000)
        setTimeout(() => {
          stopAll()
          clearSleepTimer()
        }, 3000)
        return
      }

      const fadeStart = Math.max(0, remaining - 5000)

      timerRef.current = setTimeout(() => {
        audioEngine.fadeOutAll(5000)
        setTimeout(() => {
          stopAll()
          clearSleepTimer()
        }, 5000)
      }, fadeStart)
    }

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current)
      }
    }
  }, [sleepTimer, stopAll, clearSleepTimer])
}
