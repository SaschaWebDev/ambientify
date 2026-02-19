const leafSvgs = [
  '/assets/maple-leaf-centered-simplified.svg',
  '/assets/autumn-leaf-ginko.svg',
  '/assets/autumn-leaf-oak.svg',
  '/assets/autumn-leaf-japanese-acorn.svg',
  '/assets/autumn-leaf-tilted-right.svg',
  '/assets/autumn-leaf-bent-right.svg',
]

export interface LeafVariant {
  src: string
}

export function getLeafVariant(index: number): LeafVariant {
  return { src: leafSvgs[index % leafSvgs.length] }
}
