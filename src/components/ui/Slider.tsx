import { cn } from '@/lib/cn'

interface SliderProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  step?: number
  className?: string
  secondaryValue?: number
  secondaryColor?: string
  acornThumb?: boolean
  acornVariant?: number
}

const acornSvgs = [
  // Classic round — warm brown cap, golden body
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='24' viewBox='0 0 20 24'%3E%3Cpath d='M10 8C5.5 8 2 9.5 2 11.5S5.5 14.5 10 14.5 18 13.5 18 11.5 14.5 8 10 8Z' fill='%238B6914'/%3E%3Cpath d='M5 13s0 9 5 10c5-1 5-10 5-10' fill='%23D4960E'/%3E%3Cpath d='M3.5 10.5S6 8 10 8s6.5 2.5 6.5 2.5' stroke='%236B4F12' stroke-width='.8' fill='none' stroke-linecap='round'/%3E%3Cline x1='10' y1='8' x2='10' y2='3' stroke='%236B4F12' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
  // Tall slender — elongated, darker tones
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='24' viewBox='0 0 20 24'%3E%3Cellipse cx='10' cy='10' rx='6' ry='3' fill='%237A5C12'/%3E%3Cpath d='M6 11.5s0 10 4 12c4-2 4-12 4-12' fill='%23B8780A'/%3E%3Cline x1='10' y1='7' x2='10' y2='2' stroke='%235A4210' stroke-width='1.5' stroke-linecap='round'/%3E%3Cpath d='M5 9.5S7 7.5 10 7.5s5 2 5 2' stroke='%235A4210' stroke-width='.7' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
  // Chubby — wide body, rosy blush
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='24' viewBox='0 0 20 24'%3E%3Cellipse cx='10' cy='10.5' rx='7.5' ry='3.5' fill='%23946B1A'/%3E%3Cpath d='M4 12.5s1 9 6 10c5-1 6-10 6-10' fill='%23CC8B0E'/%3E%3Ccircle cx='7.5' cy='17' r='1.5' fill='%23E8A07A' opacity='.4'/%3E%3Ccircle cx='12.5' cy='17' r='1.5' fill='%23E8A07A' opacity='.4'/%3E%3Cline x1='10' y1='7' x2='10' y2='2.5' stroke='%236B4F12' stroke-width='1.5' stroke-linecap='round'/%3E%3Cpath d='M3.5 10S6 7.5 10 7.5s6.5 2.5 6.5 2.5' stroke='%236B4F12' stroke-width='.7' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
  // Striped cap — hatched pattern, olive tones
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='24' viewBox='0 0 20 24'%3E%3Cpath d='M10 8C5.5 8 2 9.5 2 11.5S5.5 14.5 10 14.5 18 13.5 18 11.5 14.5 8 10 8Z' fill='%23706020'/%3E%3Cline x1='4' y1='10' x2='16' y2='10' stroke='%23908040' stroke-width='.6'/%3E%3Cline x1='3' y1='11.5' x2='17' y2='11.5' stroke='%23908040' stroke-width='.6'/%3E%3Cline x1='4' y1='13' x2='16' y2='13' stroke='%23908040' stroke-width='.6'/%3E%3Cpath d='M5 13s0 9 5 10c5-1 5-10 5-10' fill='%23BFA030'/%3E%3Cline x1='10' y1='8' x2='10' y2='3' stroke='%23504010' stroke-width='1.5' stroke-linecap='round'/%3E%3C/svg%3E")`,
  // Red oak — deep reddish-brown, wide cap, tiny leaf
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='24' viewBox='0 0 20 24'%3E%3Cpath d='M10 7C4.5 7 1 9 1 11.5S4.5 15 10 15s9-2 9-4S15.5 7 10 7Z' fill='%23723618'/%3E%3Cpath d='M5.5 13.5s0 8 4.5 9.5c4.5-1.5 4.5-9.5 4.5-9.5' fill='%23A0522D'/%3E%3Cpath d='M7 15v4M10 15v5M13 15v4' stroke='%23884422' stroke-width='.5' stroke-linecap='round'/%3E%3Cline x1='10' y1='7' x2='10' y2='2' stroke='%23502810' stroke-width='1.5' stroke-linecap='round'/%3E%3Cpath d='M11 3c1.5-.5 3 0 3.5 1' stroke='%23507030' stroke-width='1' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
  // Green young — fresh green, twin leaves
  `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='20' height='24' viewBox='0 0 20 24'%3E%3Cpath d='M10 8.5C6 8.5 3 10 3 11.5S6 14.5 10 14.5s7-1.5 7-3S14 8.5 10 8.5Z' fill='%23607830'/%3E%3Cpath d='M5.5 13s.5 8.5 4.5 10c4-1.5 4.5-10 4.5-10' fill='%2390A840'/%3E%3Cline x1='10' y1='8.5' x2='10' y2='3' stroke='%23405020' stroke-width='1.5' stroke-linecap='round'/%3E%3Cpath d='M10 4c-2-1.5-4-.5-4.5 1' stroke='%23608030' stroke-width='1' fill='none' stroke-linecap='round'/%3E%3Cpath d='M10 4c2-1.5 4-.5 4.5 1' stroke='%23608030' stroke-width='1' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")`,
]

export function Slider({ value, onChange, min = 0, max = 1, step = 0.01, className, secondaryValue, secondaryColor, acornThumb, acornVariant = 0 }: SliderProps) {
  const percent = ((value - min) / (max - min)) * 100
  const hasSecondary = secondaryValue !== undefined && secondaryColor

  let background: string
  if (hasSecondary) {
    const secPercent = ((secondaryValue - min) / (max - min)) * 100
    // 0→secPercent: bold secondary color, secPercent→percent: light tint showing max range, percent→100: track bg
    background = `linear-gradient(to right, ${secondaryColor} 0%, ${secondaryColor} ${secPercent}%, ${secondaryColor}30 ${secPercent}%, ${secondaryColor}30 ${percent}%, var(--color-bg-overlay) ${percent}%)`
  } else {
    background = `linear-gradient(to right, #d97706 0%, #c2410c ${percent}%, var(--color-bg-overlay) ${percent}%)`
  }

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
        acornThumb
          ? 'acorn-thumb'
          : [
            '[&::-webkit-slider-thumb]:appearance-none',
            '[&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4',
            '[&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-accent',
            '[&::-webkit-slider-thumb]:hover:bg-accent-hover',
            '[&::-webkit-slider-thumb]:transition-colors',
            '[&::-webkit-slider-thumb]:shadow-[0_0_8px_rgba(194,65,12,0.3)]',
          ],
        className,
      )}
      style={{
        background,
        ...(acornThumb ? { '--acorn-svg': acornSvgs[acornVariant % acornSvgs.length] } as React.CSSProperties : {}),
      }}
    />
  )
}
