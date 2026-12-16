import { getCategory, type Product } from './data'

export function searchProducts(list: Product[], query: string) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return list
  const alias: Record<string, string> = { sneakers: 'runner', shoes: 'runner derby', bag: 'backpack handle', watch: 'watch smartwatch' }
  return list.filter((p) => {
    const hay = [p.name, p.tagline, p.description, getCategory(p.category)?.name, p.colors?.map((c) => c.name).join(' '), p.details.join(' ')]
      .join(' ')
      .toLowerCase()
    return terms.every((t) => hay.includes(t) || (alias[t] ?? '').split(' ').some((a) => a && hay.includes(a)))
  })
}
