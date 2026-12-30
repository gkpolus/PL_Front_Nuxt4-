import { calculatorPages } from '../../shared/calculators'

export type SitemapEntry = {
  path: string
  priority?: string
  lastmod?: string
}

const STATIC_PAGES: SitemapEntry[] = [
  { path: '/', priority: '1.0' },
  { path: '/catalog', priority: '0.9' },
  { path: '/brands', priority: '0.8' },
  { path: '/sales', priority: '0.8' },
  { path: '/blog', priority: '0.8' },
  { path: '/news', priority: '0.8' },
  { path: '/vacancies', priority: '0.7' },
  { path: '/about', priority: '0.6' },
  { path: '/dobropolus', priority: '0.6' },
  { path: '/contacts', priority: '0.6' },
  { path: '/delivery', priority: '0.6' },
  { path: '/pay', priority: '0.6' },
  { path: '/otzivi', priority: '0.6' },
  { path: '/faq', priority: '0.5' },
  { path: '/garantiya', priority: '0.5' },
  { path: '/wholesale', priority: '0.5' },
  { path: '/whosaledevelopers', priority: '0.5' },
  { path: '/documents', priority: '0.5' },
  { path: '/features', priority: '0.5' },
  { path: '/pricelist', priority: '0.5' },
  { path: '/count', priority: '0.4' },
  { path: '/csco', priority: '0.4' },
  { path: '/why', priority: '0.4' },
]

function escapeXml(value: string) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

function absoluteUrl(siteUrl: string, path: string) {
  const origin = siteUrl.replace(/\/$/, '')
  const encoded = path
    .split('/')
    .map((part) => {
      if (!part) return ''
      try {
        return encodeURIComponent(decodeURIComponent(part))
      } catch {
        return encodeURIComponent(part)
      }
    })
    .join('/')
  return `${origin}${encoded.startsWith('/') ? encoded : `/${encoded}`}`
}

export function buildSitemapXml(siteUrl: string, urls: SitemapEntry[]) {
  const body = urls.map((entry) => {
    const lines = [
      '  <url>',
      `    <loc>${escapeXml(absoluteUrl(siteUrl, entry.path))}</loc>`,
    ]
    if (entry.lastmod) lines.push(`    <lastmod>${escapeXml(entry.lastmod)}</lastmod>`)
    if (entry.priority) lines.push(`    <priority>${escapeXml(entry.priority)}</priority>`)
    lines.push('  </url>')
    return lines.join('\n')
  }).join('\n')

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`
}

async function fetchJson(url: string) {
  const response = await fetch(url, { headers: { Accept: 'application/json' } })
  if (!response.ok) {
    throw new Error(`${response.status} ${url}`)
  }
  return response.json()
}

async function fetchCollection(url: string) {
  const items: any[] = []
  const seen = new Set<string>()
  let next: string | null = url

  while (next && !seen.has(next)) {
    seen.add(next)
    const data = await fetchJson(next)
    if (Array.isArray(data)) return data
    if (Array.isArray(data?.results)) items.push(...data.results)
    next = typeof data?.next === 'string' ? data.next : null
  }

  return items
}

function pushUnique(target: SitemapEntry[], seen: Set<string>, entry: SitemapEntry) {
  if (!entry.path || seen.has(entry.path)) return
  seen.add(entry.path)
  target.push(entry)
}

async function collectFromPublicApi(apiUrl: string) {
  const root = apiUrl.replace(/\/$/, '')
  const urls: SitemapEntry[] = []
  const seen = new Set<string>()

  for (const page of STATIC_PAGES) pushUnique(urls, seen, page)

  const tasks: Array<Promise<void>> = [
    fetchJson(`${root}/categories/`).then((categories) => {
      for (const category of categories || []) {
        if (!category?.slug) continue
        pushUnique(urls, seen, {
          path: `/catalog/${category.slug}/`,
          priority: '0.7',
          lastmod: typeof category.updated_at === 'string' ? category.updated_at.slice(0, 10) : undefined,
        })
        for (const sub of category.subcategories || []) {
          if (!sub?.slug) continue
          pushUnique(urls, seen, { path: `/catalog/${category.slug}/${sub.slug}/`, priority: '0.6' })
          for (const subsub of sub.sub_subcategories || []) {
            if (!subsub?.slug) continue
            pushUnique(urls, seen, {
              path: `/catalog/${category.slug}/${sub.slug}/${subsub.slug}/`,
              priority: '0.6',
            })
          }
        }
      }
    }).catch(() => undefined),

    fetchCollection(`${root}/products/?page_size=100`).then((products) => {
      for (const product of products) {
        if (!product?.slug) continue
        pushUnique(urls, seen, { path: `/product/${product.slug}/`, priority: '0.8' })
      }
    }).catch(() => undefined),

    fetchJson(`${root}/brands/`).then((brands) => {
      for (const brand of brands || []) {
        if (!brand?.slug) continue
        pushUnique(urls, seen, { path: `/brands/${brand.slug}`, priority: '0.5' })
      }
    }).catch(() => undefined),

    fetchJson(`${root}/sales/`).then((sales) => {
      for (const sale of sales || []) {
        if (!sale?.slug) continue
        pushUnique(urls, seen, { path: `/sales/${sale.slug}/`, priority: '0.7' })
      }
    }).catch(() => undefined),

    fetchJson(`${root}/blog/categories/`).then((categories) => {
      for (const category of categories || []) {
        if (!category?.slug) continue
        pushUnique(urls, seen, { path: `/blog/category/${category.slug}`, priority: '0.6' })
      }
    }).catch(() => undefined),

    fetchCollection(`${root}/blog/articles/?page_size=100`).then((articles) => {
      for (const article of articles) {
        if (!article?.slug) continue
        pushUnique(urls, seen, {
          path: `/blog/article/${article.slug}`,
          priority: '0.6',
          lastmod: typeof article.created_at === 'string' ? article.created_at.slice(0, 10) : undefined,
        })
      }
    }).catch(() => undefined),

    fetchJson(`${root}/blog/tags/`).then((tags) => {
      for (const tag of tags || []) {
        if (!tag?.name) continue
        pushUnique(urls, seen, { path: `/blog/tags/${tag.name}`, priority: '0.4' })
      }
    }).catch(() => undefined),

    fetchJson(`${root}/news/categories/`).then((categories) => {
      for (const category of categories || []) {
        if (!category?.slug) continue
        pushUnique(urls, seen, { path: `/news/category/${category.slug}`, priority: '0.6' })
      }
    }).catch(() => undefined),

    fetchCollection(`${root}/news/items/?page_size=100`).then((items) => {
      for (const item of items) {
        if (!item?.slug) continue
        pushUnique(urls, seen, {
          path: `/news/${item.slug}`,
          priority: '0.6',
          lastmod: typeof item.created_at === 'string' ? item.created_at.slice(0, 10) : undefined,
        })
      }
    }).catch(() => undefined),

    fetchJson(`${root}/news/tags/`).then((tags) => {
      for (const tag of tags || []) {
        if (!tag?.name) continue
        pushUnique(urls, seen, { path: `/news/tags/${tag.name}`, priority: '0.4' })
      }
    }).catch(() => undefined),

    fetchCollection(`${root}/vacancies/?page_size=100`).then((items) => {
      for (const item of items) {
        if (!item?.slug) continue
        pushUnique(urls, seen, {
          path: `/vacancies/${item.slug}`,
          priority: '0.6',
          lastmod: typeof item.created_at === 'string' ? item.created_at.slice(0, 10) : undefined,
        })
      }
    }).catch(() => undefined),
  ]

  await Promise.all(tasks)
  return urls
}

export async function collectSitemapUrls(apiUrl: string) {
  const urls = await collectSiteUrls(apiUrl)
  const seen = new Set(urls.map(entry => entry.path))
  for (const page of calculatorPages) {
    pushUnique(urls, seen, { path: page.path, priority: page.slug ? '0.5' : '0.6' })
  }
  return urls
}

async function collectSiteUrls(apiUrl: string) {
  const endpoint = `${apiUrl.replace(/\/$/, '')}/pages/sitemap/`
  try {
    const data = await fetchJson(endpoint)
    if (Array.isArray(data?.urls) && data.urls.length) {
      const urls: SitemapEntry[] = []
      const seen = new Set<string>()
      for (const item of data.urls) {
        if (!item?.path) continue
        pushUnique(urls, seen, {
          path: String(item.path),
          priority: item.priority ? String(item.priority) : undefined,
          lastmod: typeof item.lastmod === 'string' ? item.lastmod.slice(0, 10) : undefined,
        })
      }
      return urls
    }
  } catch {
    // Endpoint is not deployed yet: build the same list from the public catalog API.
  }

  return collectFromPublicApi(apiUrl)
}
