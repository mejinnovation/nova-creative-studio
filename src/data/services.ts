import { Globe, Megaphone, Palette, PenTool, type LucideIcon } from 'lucide-react'

export type Service = {
  id: string
  title: string
  description: string
  icon: LucideIcon
}

export const services: Service[] = [
  {
    id: 'branding',
    title: 'Brand Identity',
    description: 'Logos, color systems and brand guidelines built to last.',
    icon: Palette,
  },
  {
    id: 'web',
    title: 'Web Design',
    description: 'Fast, elegant websites designed around your customers.',
    icon: Globe,
  },
  {
    id: 'content',
    title: 'Social Content',
    description: 'Consistent, on-brand visuals for your social channels.',
    icon: Megaphone,
  },
  {
    id: 'print',
    title: 'Print & Packaging',
    description: 'Menus, brochures and packaging ready for production.',
    icon: PenTool,
  },
]