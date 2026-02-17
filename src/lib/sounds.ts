import type { Sound, CategoryInfo } from '@/types/audio'

export const categories: CategoryInfo[] = [
  { id: 'nature', label: 'Nature', emoji: '\u{1F333}' },
  { id: 'water', label: 'Water', emoji: '\u{1F30A}' },
  { id: 'weather', label: 'Weather', emoji: '\u{26C8}\u{FE0F}' },
  { id: 'city', label: 'City', emoji: '\u{1F3D9}\u{FE0F}' },
  { id: 'white-noise', label: 'White Noise', emoji: '\u{1F4E1}' },
  { id: 'asmr', label: 'ASMR', emoji: '\u{1F90C}' },
  { id: 'instruments', label: 'Instruments', emoji: '\u{1F3B5}' },
  { id: 'animals', label: 'Animals', emoji: '\u{1F43E}' },
]

export const sounds: Sound[] = [
  // Nature
  { id: 'forest', name: 'Forest', emoji: '\u{1F332}', category: 'nature', audioSrc: '' },
  { id: 'wind', name: 'Wind', emoji: '\u{1F343}', category: 'nature', audioSrc: '' },
  { id: 'campfire', name: 'Campfire', emoji: '\u{1F525}', category: 'nature', audioSrc: '' },
  { id: 'night-ambient', name: 'Night', emoji: '\u{1F303}', category: 'nature', audioSrc: '' },

  // Water
  { id: 'rain', name: 'Rain', emoji: '\u{1F327}\u{FE0F}', category: 'water', audioSrc: '' },
  { id: 'ocean-waves', name: 'Ocean Waves', emoji: '\u{1F30A}', category: 'water', audioSrc: '' },
  { id: 'river', name: 'River', emoji: '\u{1F3DE}\u{FE0F}', category: 'water', audioSrc: '' },
  { id: 'dripping', name: 'Dripping', emoji: '\u{1F4A7}', category: 'water', audioSrc: '' },

  // Weather
  { id: 'thunderstorm', name: 'Thunder', emoji: '\u{26A1}', category: 'weather', audioSrc: '' },
  { id: 'heavy-rain', name: 'Heavy Rain', emoji: '\u{1F326}\u{FE0F}', category: 'weather', audioSrc: '' },
  { id: 'hail', name: 'Hail', emoji: '\u{1F328}\u{FE0F}', category: 'weather', audioSrc: '' },

  // City
  { id: 'cafe', name: 'Caf\u{00E9}', emoji: '\u{2615}', category: 'city', audioSrc: '' },
  { id: 'traffic', name: 'Traffic', emoji: '\u{1F697}', category: 'city', audioSrc: '' },
  { id: 'train', name: 'Train', emoji: '\u{1F682}', category: 'city', audioSrc: '' },

  // White noise
  { id: 'white-noise', name: 'White Noise', emoji: '\u{1F4FB}', category: 'white-noise', audioSrc: '' },
  { id: 'pink-noise', name: 'Pink Noise', emoji: '\u{1F338}', category: 'white-noise', audioSrc: '' },
  { id: 'brown-noise', name: 'Brown Noise', emoji: '\u{1F7E4}', category: 'white-noise', audioSrc: '' },
  { id: 'fan', name: 'Fan', emoji: '\u{1FA81}', category: 'white-noise', audioSrc: '' },

  // ASMR
  { id: 'keyboard', name: 'Keyboard', emoji: '\u{2328}\u{FE0F}', category: 'asmr', audioSrc: '' },
  { id: 'pages', name: 'Pages', emoji: '\u{1F4D6}', category: 'asmr', audioSrc: '' },
  { id: 'pencil', name: 'Pencil', emoji: '\u{270F}\u{FE0F}', category: 'asmr', audioSrc: '' },

  // Instruments
  { id: 'singing-bowl', name: 'Singing Bowl', emoji: '\u{1FA87}', category: 'instruments', audioSrc: '' },
  { id: 'piano', name: 'Piano', emoji: '\u{1F3B9}', category: 'instruments', audioSrc: '' },
  { id: 'guitar', name: 'Guitar', emoji: '\u{1F3B8}', category: 'instruments', audioSrc: '' },

  // Animals
  { id: 'birds', name: 'Birds', emoji: '\u{1F426}', category: 'animals', audioSrc: '' },
  { id: 'crickets', name: 'Crickets', emoji: '\u{1F997}', category: 'animals', audioSrc: '' },
]
