const files = import.meta.glob<string>('../assets/images/*.webp', {
  eager: true,
  import: 'default',
})

export function image(name: string): string {
  return files[`../assets/images/${name}.webp`] ?? ''
}