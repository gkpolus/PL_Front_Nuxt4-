import { apiConfig } from '~/api/api'
import { textFromEditor, textFromHtml } from '~/utils/productDetailPayload'

function asList(payload: any) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.results)) return payload.results
  return []
}

export function pickNewsCard(item: any) {
  if (!item) return null
  return {
    id: item.id,
    title: item.title || '',
    slug: item.slug || '',
    image: item.image || null,
    news_category_info: item.news_category_info
      ? {
          id: item.news_category_info.id,
          name: item.news_category_info.name || '',
          slug: item.news_category_info.slug || '',
        }
      : null,
  }
}

export function pickNewsTerm(item: any) {
  if (!item) return null
  return {
    id: item.id,
    name: item.name || '',
    slug: item.slug || '',
  }
}

export function pickNewsItem(item: any) {
  if (!item || typeof item !== 'object') return null
  return {
    id: item.id,
    title: item.title || '',
    slug: item.slug || '',
    image: item.image || null,
    description: item.description || '',
    seo_title: item.seo_title || '',
    seo_description: item.seo_description || '',
    content: item.content ?? null,
    news_category_info: item.news_category_info
      ? {
          id: item.news_category_info.id,
          name: item.news_category_info.name || '',
          slug: item.news_category_info.slug || '',
        }
      : null,
  }
}

export function newsMetaDescription(item: ReturnType<typeof pickNewsItem>) {
  if (!item) return 'Новости компании — ГК ПОЛЮС'
  const seo = textFromHtml(item.seo_description)
  if (seo) return seo.slice(0, 180)
  const description = textFromHtml(item.description)
  if (description) return description.slice(0, 180)
  const content = textFromEditor(item.content)
  if (content) return content.slice(0, 180)
  return item.title || 'Новости компании — ГК ПОЛЮС'
}

export async function loadNewsList(query?: Record<string, string>) {
  const [itemsRaw, categoriesRaw, tagsRaw] = await Promise.all([
    $fetch<any>(apiConfig.news_items, { query }),
    $fetch<any>(apiConfig.news_categories),
    $fetch<any>(apiConfig.news_tags),
  ])
  return {
    items: asList(itemsRaw).map(pickNewsCard).filter(Boolean),
    categories: asList(categoriesRaw).map(pickNewsTerm).filter(Boolean),
    tags: asList(tagsRaw).map(pickNewsTerm).filter(Boolean),
  }
}

export async function loadNewsItemPage(slug: string) {
  const [itemRaw, categoriesRaw] = await Promise.all([
    $fetch<any>(`${apiConfig.news_items_slug}${encodeURIComponent(slug)}/`),
    $fetch<any>(apiConfig.news_categories),
  ])
  return {
    item: pickNewsItem(itemRaw),
    categories: asList(categoriesRaw).map(pickNewsTerm).filter(Boolean),
  }
}
