import type { ReactNode, ButtonHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
  variant?: 'primary' | 'ghost'
}

export function Button({ children, variant = 'primary', className, ...props }: ButtonProps) {
  return (
    <button
      className={cn(
        'rounded-xl px-4 py-2 text-sm font-medium transition-all duration-200',
        variant === 'primary' &&
          'bg-accent text-white hover:bg-accent-hover active:scale-95',
        variant === 'ghost' &&
          'bg-transparent text-fg-muted hover:text-fg-primary hover:bg-bg-overlay',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
