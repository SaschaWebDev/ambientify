import { cn } from '@/lib/cn'

interface SliderProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  className?: string
}

export function Slider({ value, onChange, min = 0, max = 1, step = 0.01, className }: SliderProps) {
  const percent = ((value - min) / (max - min)) * 100

  return (
    <input
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      onChange={e => onChange(parseFloat(e.target.value))}
      className={cn(
        'w-full h-1.5 rounded-full appearance-none cursor-pointer',
        'bg-bg-overlay outline-none',
        '[&::-webkit-slider-thumb]:appearance-none',
        '[&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4',
        '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent',
        '[&::-webkit-slider-thumb]:hover:bg-accent-hover',
        '[&::-webkit-slider-thumb]:transition-colors',
        '[&::-webkit-slider-thumb]:shadow-[0_0_8px_rgba(194,65,12,0.3)]',
        className,
      )}
      style={{
        background: `linear-gradient(to right, #d97706 0%, #c2410c ${percent}%, var(--color-bg-overlay) ${percent}%)`,
      }}
    />
  )
}
