export type CatalogueCategory =
  | 'Microgreens'
  | 'Sprouts'
  | 'Edible flowers'
  | 'Leafy greens'
  | 'English vegetables'

export type CataloguePackSize = {
  id: string
  weightGrams: number
  label: string
}

export type CatalogueImage = {
  id: string
  url: string
  altText: string
  isPrimary: boolean
}

export type CatalogueProduct = {
  id: string
  sku: string
  name: string
  category: CatalogueCategory
  categoryLabel: string
  description: string
  growingDurationDays: number | null
  packSizes: CataloguePackSize[]
  images: CatalogueImage[]
  cardImageUrl: string
  imageUrl: string
  availability: 'enquiry'
}

export const catalogueCategories: CatalogueCategory[] = [
  'Microgreens',
  'Edible flowers',
  'Leafy greens',
  'English vegetables',
  'Sprouts',
]

export function normaliseCategory(value: string): CatalogueCategory | null {
  const category = value.trim().toLowerCase().replace(/[_-]+/g, ' ')
  if (category.includes('micro')) return 'Microgreens'
  if (category.includes('sprout')) return 'Sprouts'
  if (category.includes('flower')) return 'Edible flowers'
  if (category.includes('leaf')) return 'Leafy greens'
  if (category.includes('english') || category.includes('vegetable')) return 'English vegetables'
  return null
}
