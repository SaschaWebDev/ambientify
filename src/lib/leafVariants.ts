const leafVariants = [
  { src: '/assets/maple-leaf-centered-simplified.svg', color: '#c2410c' },
  { src: '/assets/autumn-leaf-ginko.svg', color: '#d4a017' },
  { src: '/assets/autumn-leaf-oak.svg', color: '#b45309' },
  { src: '/assets/autumn-leaf-japanese-acorn.svg', color: '#dc2626' },
  { src: '/assets/autumn-leaf-tilted-right.svg', color: '#ea580c' },
  { src: '/assets/autumn-leaf-bent-right.svg', color: '#d97706' },
]

export interface LeafVariant {
  src: string
  color: string
}

export function getLeafVariant(index: number): LeafVariant {
  return leafVariants[index % leafVariants.length]
}
