import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

interface IconButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode
}

export function IconButton({ children, className, ...props }: IconButtonProps) {
  return (
    <button
      className={cn(
        'flex items-center justify-center',
        'w-10 h-10 rounded-full',
        'bg-bg-elevated/60 text-fg-muted',
        'hover:text-fg-primary hover:bg-bg-elevated',
        'active:scale-95 transition-all duration-200',
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}
