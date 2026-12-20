export type Product = {
  id: string
  category: 'templates' | 'presentations' | 'guides'
  price: number
  tone: 'blush' | 'sand' | 'charcoal'
}

export const products: Product[] = [
  { id: '1', category: 'templates', price: 249, tone: 'blush' },
  { id: '2', category: 'templates', price: 149, tone: 'sand' },
  { id: '3', category: 'presentations', price: 199, tone: 'charcoal' },
  { id: '4', category: 'guides', price: 89, tone: 'blush' },
  { id: '5', category: 'templates', price: 129, tone: 'sand' },
  { id: '6', category: 'presentations', price: 169, tone: 'blush' },
  { id: '7', category: 'guides', price: 69, tone: 'charcoal' },
  { id: '8', category: 'templates', price: 119, tone: 'sand' },
]