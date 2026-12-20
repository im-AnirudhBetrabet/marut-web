import {
  normaliseCategory,
  type CatalogueCategory,
  type CatalogueImage,
  type CataloguePackSize,
  type CatalogueProduct,
} from '../types/catalogue'

type ApiPackSize = {
  id: string
  weight_grams: number
  unit: 'g'
}

type ApiImage = {
  id: string
  url: string
  alt_text: string | null
  is_primary: boolean
}

type ApiProduct = {
  id: string
  sku: string
  name: string
  description: string | null
  growing_duration_days: number | null
  pack_sizes: ApiPackSize[]
  images: ApiImage[]
  primary_image: string | null
  availability: 'enquiry'
}

type ApiCatalogueCategory = {
  id: string
  name: string
  description: string | null
  vertical: {
    id: string
    name: string
    code: string
  }
  products: ApiProduct[]
}

type CatalogueResponse = {
  success: true
  data: { categories: ApiCatalogueCategory[] }
}

type ProductResponse = {
  success: true
  data: {
    product: ApiProduct & {
      category: { id: string; name: string; description: string | null }
      vertical: { id: string; name: string; code: string }
    }
  }
}

type ApiErrorResponse = {
  error?: { message?: string }
}

const apiBaseUrl = (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/$/, '')

function getApiUrl(path: string): string {
  if (!apiBaseUrl) {
    throw new Error('The API is not configured. Add VITE_API_BASE_URL to your .env.local file.')
  }
  return `${apiBaseUrl}/api/v1/public${path}`
}

async function getJson<T>(url: string): Promise<T> {
  let response: Response
  try {
    response = await fetch(url, {
      method: 'GET',
      headers: { Accept: 'application/json' },
    })
  } catch {
    throw new Error('Unable to reach the MARUT catalogue service. Please try again shortly.')
  }

  if (!response.ok) {
    const body = await response.json().catch(() => null) as ApiErrorResponse | null
    throw new Error(body?.error?.message || `The catalogue request failed (${response.status}).`)
  }

  return response.json() as Promise<T>
}

function mapProduct(
  product: ApiProduct,
  category: CatalogueCategory,
  categoryLabel: string,
): CatalogueProduct {
  const packSizes: CataloguePackSize[] = (product.pack_sizes ?? []).map(pack => ({
    id: pack.id,
    weightGrams: pack.weight_grams,
    label: `${pack.weight_grams} ${pack.unit}`,
  }))

  const images: CatalogueImage[] = (product.images ?? []).map(image => ({
    id: image.id,
    url: image.url,
    altText: image.alt_text || product.name,
    isPrimary: image.is_primary,
  }))

  const primaryImage = product.primary_image || images.find(image => image.isPrimary)?.url || images[0]?.url || ''

  return {
    id: product.id,
    sku: product.sku,
    name: product.name,
    category,
    categoryLabel,
    description: product.description ?? '',
    growingDurationDays: product.growing_duration_days,
    packSizes,
    images,
    cardImageUrl: primaryImage,
    imageUrl: primaryImage,
    availability: product.availability,
  }
}

export async function fetchCatalogueProducts(): Promise<CatalogueProduct[]> {
  const response = await getJson<CatalogueResponse>(getApiUrl('/catalogue'))
  const products: CatalogueProduct[] = []

  for (const categoryGroup of response.data.categories ?? []) {
    // The API groups products by the database product category. The website's
    // five navigation groups are the parent business verticals.
    const websiteCategory = normaliseCategory(categoryGroup.vertical?.name || categoryGroup.vertical?.code)
    if (!websiteCategory) continue

    for (const product of categoryGroup.products ?? []) {
      products.push(mapProduct(product, websiteCategory, categoryGroup.name))
    }
  }

  return products
}

export async function fetchCatalogueProduct(productId: string): Promise<CatalogueProduct> {
  const response = await getJson<ProductResponse>(getApiUrl(`/catalogue/${encodeURIComponent(productId)}`))
  const product = response.data.product
  const category = normaliseCategory(product.vertical?.name || product.vertical?.code)

  if (!category) {
    throw new Error('This product is not assigned to a supported MARUT collection.')
  }

  return mapProduct(product, category, product.category.name)
}
