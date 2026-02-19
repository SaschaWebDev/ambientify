import { useCallback, useRef } from 'react'

interface UseLongPressOptions {
  onTap: () => void
  onLongPress: () => void
  threshold?: number
}

export function useLongPress({ onTap, onLongPress, threshold = 500 }: UseLongPressOptions) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isLongPressRef = useRef(false)
  const didMoveRef = useRef(false)

  const clear = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const start = useCallback(() => {
    isLongPressRef.current = false
    didMoveRef.current = false

    timerRef.current = setTimeout(() => {
      isLongPressRef.current = true
      onLongPress()
      if (navigator.vibrate) {
        navigator.vibrate(50)
      }
    }, threshold)
  }, [onLongPress, threshold])

  const end = useCallback(() => {
    clear()
    if (!isLongPressRef.current && !didMoveRef.current) {
      onTap()
    }
  }, [clear, onTap])

  const move = useCallback(() => {
    didMoveRef.current = true
    clear()
  }, [clear])

  return {
    onPointerDown: start,
    onPointerUp: end,
    onPointerCancel: () => { clear(); didMoveRef.current = true },
    onPointerLeave: () => { clear(); didMoveRef.current = true },
    onPointerMove: move,
    onContextMenu: (e: React.PointerEvent | React.MouseEvent) => e.preventDefault(),
  }
}
