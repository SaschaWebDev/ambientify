import { useCallback, useRef } from 'react'

interface UseLongPressOptions {
  onTap: () => void
  onLongPress: () => void
  threshold?: number
  moveThreshold?: number
}

export function useLongPress({ onTap, onLongPress, threshold = 500, moveThreshold = 10 }: UseLongPressOptions) {
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isLongPressRef = useRef(false)
  const didMoveRef = useRef(false)
  const startPos = useRef({ x: 0, y: 0 })

  const clear = useCallback(() => {
    if (timerRef.current) {
      clearTimeout(timerRef.current)
      timerRef.current = null
    }
  }, [])

  const start = useCallback((e?: React.PointerEvent) => {
    isLongPressRef.current = false
    didMoveRef.current = false
    if (e) {
      startPos.current = { x: e.clientX, y: e.clientY }
    }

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

  const move = useCallback((e?: React.PointerEvent) => {
    if (didMoveRef.current || !e) return
    const dx = e.clientX - startPos.current.x
    const dy = e.clientY - startPos.current.y
    if (dx * dx + dy * dy > moveThreshold * moveThreshold) {
      didMoveRef.current = true
      clear()
    }
  }, [clear, moveThreshold])

  return {
    onPointerDown: start,
    onPointerUp: end,
    onPointerCancel: () => { clear(); didMoveRef.current = true },
    onPointerLeave: () => { clear(); didMoveRef.current = true },
    onPointerMove: move,
    onContextMenu: (e: React.PointerEvent | React.MouseEvent) => e.preventDefault(),
  }
}
