import { apiConfig } from '~/api/api'
import { textFromHtml } from '~/utils/productDetailPayload'

export type CatalogLevel = 'category' | 'subcategory' | 'subsubcategory'

const ENDPOINT: Record<CatalogLevel, string> = {
  category: apiConfig.categories,
  subcategory: apiConfig.sub_categories,
  subsubcategory: apiConfig.sub_subcategories,
}

const SCOPE_KEY: Record<CatalogLevel, string> = {
  category: 'category',
  subcategory: 'subcategory',
  subsubcategory: 'sub_subcategory',
}

function pickTerm(item: any) {
  if (!item) return null
  return {
    id: item.id,
    name: item.name || '',
    slug: item.slug || '',
    image: item.image || null,
  }
}

export function pickListingProduct(product: any) {
  if (!product) return null
  return {
    id: product.id,
    name: product.name || '',
    slug: product.slug || '',
    article: product.article || '',
    image: product.image || null,
    alt_image: product.alt_image || '',
    title_image: product.title_image || '',
    price: product.price ?? null,
    discount: product.discount ?? null,
    price_on_request: !!product.price_on_request,
    hit: !!product.hit,
    sale: !!product.sale,
    prices: Array.isArray(product.prices)
      ? product.prices.map((price: any) => ({
          id: price?.id,
          name: price?.name,
          price: price?.price,
        }))
      : [],
  }
}

export function pickCategory(raw: any) {
  if (!raw || typeof raw !== 'object') return null
  return {
    id: raw.id,
    name: raw.name || '',
    slug: raw.slug || '',
    description: raw.description || '',
    seo_title: raw.seo_title || '',
    seo_description: raw.seo_description || '',
    image: raw.image || null,
    tags_info: Array.isArray(raw.tags_info)
      ? raw.tags_info.map((tag: any) => ({ id: tag?.id, name: tag?.name, slug: tag?.slug }))
      : [],
    category_info: pickTerm(raw.category_info),
    subcategory_info: pickTerm(raw.subcategory_info),
    subcategories: Array.isArray(raw.subcategories) ? raw.subcategories.map(pickTerm) : [],
    sub_subcategories: Array.isArray(raw.sub_subcategories) ? raw.sub_subcategories.map(pickTerm) : [],
  }
}

export function categoryMetaDescription(category: { name?: string, description?: string, seo_description?: string } | null | undefined) {
  const seo = textFromHtml(category?.seo_description)
  if (seo) return seo.slice(0, 180)
  const description = textFromHtml(category?.description)
  if (description) return description.slice(0, 180)
  if (category?.name) return `${category.name} — купить оптом в ГК ПОЛЮС`
  return 'Каталог строительных материалов ГК ПОЛЮС'
}

export async function loadCatalogLevel(level: CatalogLevel, slug: string) {
  const categoryRaw = await $fetch(`${ENDPOINT[level]}${encodeURIComponent(slug)}/`)
  const category = pickCategory(categoryRaw)
  const productsRaw = await $fetch<any>(apiConfig.get_products, {
    method: 'POST',
    body: { [SCOPE_KEY[level]]: category?.slug || slug },
  })
  const results = Array.isArray(productsRaw) ? productsRaw : (productsRaw?.results || [])
  return {
    category,
    products: results.map(pickListingProduct).filter(Boolean),
    next: Array.isArray(productsRaw) ? null : (productsRaw?.next || null),
  }
}

export function readNuxtPayload(key: string, nuxtApp: any) {
  return nuxtApp.payload.data[key] ?? nuxtApp.static.data[key]
}
