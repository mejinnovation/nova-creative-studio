export type Project = {
  id: string
  title: string
  type: string
  tone: 'blush' | 'sand' | 'charcoal'
  wide?: boolean
}

export const projects: Project[] = [
  { id: '1', title: 'Sample Project One', type: 'Brand Identity', tone: 'blush', wide: true },
  { id: '2', title: 'Sample Project Two', type: 'Web Design', tone: 'charcoal' },
  { id: '3', title: 'Sample Project Three', type: 'Print & Packaging', tone: 'sand' },
  { id: '4', title: 'Sample Project Four', type: 'Social Content', tone: 'blush', wide: true },
]