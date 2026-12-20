export type Product = {
  id: string
  name: string
  category: string
  price: number
  description: string
  tone: 'blush' | 'sand' | 'charcoal'
}

export const products: Product[] = [
  {
    id: '1',
    name: 'Brand Identity Kit',
    category: 'Templates',
    price: 249,
    description: 'A complete starter kit for building a consistent brand identity.',
    tone: 'blush',
  },
  {
    id: '2',
    name: 'Social Media Pack',
    category: 'Templates',
    price: 149,
    description: 'Editable post and story layouts for a cohesive social feed.',
    tone: 'sand',
  },
  {
    id: '3',
    name: 'Pitch Deck Bundle',
    category: 'Presentations',
    price: 199,
    description: 'Clean slide layouts to present your ideas with clarity.',
    tone: 'charcoal',
  },
  {
    id: '4',
    name: 'Editorial Font Guide',
    category: 'Guides',
    price: 89,
    description: 'A practical guide to pairing typefaces with confidence.',
    tone: 'blush',
  },
  {
    id: '5',
    name: 'Menu Template Set',
    category: 'Templates',
    price: 129,
    description: 'Elegant menu layouts ready to adapt for any venue.',
    tone: 'sand',
  },
  {
    id: '6',
    name: 'Proposal Deck',
    category: 'Presentations',
    price: 169,
    description: 'A structured deck for presenting proposals to clients.',
    tone: 'blush',
  },
  {
    id: '7',
    name: 'Color Palette Guide',
    category: 'Guides',
    price: 69,
    description: 'Learn to build and apply colour palettes that work.',
    tone: 'charcoal',
  },
  {
    id: '8',
    name: 'Logo Presentation Kit',
    category: 'Templates',
    price: 119,
    description: 'Present your logo work professionally to clients.',
    tone: 'sand',
  },
]