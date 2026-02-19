import type { ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface CardProps {
  children: ReactNode
  className?: string
  onClick?: () => void
  active?: boolean
}

export function Card({ children, className, onClick, active }: CardProps) {
  return (
    <div
      onClick={onClick}
      className={cn(
        'rounded-2xl border p-4 transition-all duration-200',
        'bg-bg-surface/80',
        active
          ? 'border-active shadow-[0_0_20px_var(--color-active-glow)]'
          : 'border-border hover:border-border-hover hover:bg-bg-surface',
        onClick && 'cursor-pointer',
        className,
      )}
    >
      {children}
    </div>
  )
}
