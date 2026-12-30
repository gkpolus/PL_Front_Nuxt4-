import { apiConfig } from '~/api/api'
import { textFromEditor, textFromHtml } from '~/utils/productDetailPayload'

function asList(payload: any) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.results)) return payload.results
  return []
}

export function pickArticleCard(article: any) {
  if (!article) return null
  return {
    id: article.id,
    title: article.title || '',
    slug: article.slug || '',
    image: article.image || null,
    article_category_info: article.article_category_info
      ? {
          id: article.article_category_info.id,
          name: article.article_category_info.name || '',
          slug: article.article_category_info.slug || '',
        }
      : null,
  }
}

export function pickBlogTerm(item: any) {
  if (!item) return null
  return {
    id: item.id,
    name: item.name || '',
    slug: item.slug || '',
  }
}

export function pickArticle(article: any) {
  if (!article || typeof article !== 'object') return null
  return {
    id: article.id,
    title: article.title || '',
    slug: article.slug || '',
    image: article.image || null,
    description: article.description || '',
    seo_title: article.seo_title || '',
    seo_description: article.seo_description || '',
    content: article.content ?? null,
    article_category_info: article.article_category_info
      ? {
          id: article.article_category_info.id,
          name: article.article_category_info.name || '',
          slug: article.article_category_info.slug || '',
        }
      : null,
  }
}

export function articleMetaDescription(article: ReturnType<typeof pickArticle>) {
  if (!article) return 'Блог о строительстве — ГК ПОЛЮС'
  const seo = textFromHtml(article.seo_description)
  if (seo) return seo.slice(0, 180)
  const description = textFromHtml(article.description)
  if (description) return description.slice(0, 180)
  const content = textFromEditor(article.content)
  if (content) return content.slice(0, 180)
  return article.title || 'Блог о строительстве — ГК ПОЛЮС'
}

export function blogPayloadWhileHydrating(key: string, nuxtApp: any) {
  if (import.meta.client && nuxtApp.isHydrating) {
    return nuxtApp.payload?.data?.[key] ?? nuxtApp.static?.data?.[key]
  }
}

export async function loadBlogList(query?: Record<string, string>) {
  const [articlesRaw, categoriesRaw, tagsRaw] = await Promise.all([
    $fetch<any>(apiConfig.articles, { query: { page_size: 100, ...query } }),
    $fetch<any>(apiConfig.articles_categories),
    $fetch<any>(apiConfig.articles_tags),
  ])
  return {
    articles: asList(articlesRaw).map(pickArticleCard).filter(Boolean),
    categories: asList(categoriesRaw).map(pickBlogTerm).filter(Boolean),
    tags: asList(tagsRaw).map(pickBlogTerm).filter(Boolean),
  }
}

export async function loadArticlePage(slug: string) {
  const [articleRaw, categoriesRaw] = await Promise.all([
    $fetch<any>(`${apiConfig.articles_slug}${encodeURIComponent(slug)}/`),
    $fetch<any>(apiConfig.articles_categories),
  ])
  return {
    article: pickArticle(articleRaw),
    categories: asList(categoriesRaw).map(pickBlogTerm).filter(Boolean),
  }
}
