export type Project = {
  id: string
  service: 'branding' | 'web' | 'content' | 'print'
  tone: 'blush' | 'sand' | 'charcoal'
  wide?: boolean
}

export const projects: Project[] = [
  { id: '1', service: 'branding', tone: 'blush', wide: true },
  { id: '2', service: 'web', tone: 'charcoal' },
  { id: '3', service: 'print', tone: 'sand' },
  { id: '4', service: 'content', tone: 'blush', wide: true },
]