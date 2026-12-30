type GroupAttribute = {
  dynamic_parameter?: { name?: string } | string
}

type GroupProductAttribute = {
  dynamic_parameter?: string
  value?: string | number | null
  unit?: string | null
  info?: { id?: number, name?: string | null } | null
}

type GroupProduct = {
  id?: number
  slug?: string
  name?: string
  article?: string
  price_on_request?: boolean
  attributes?: GroupProductAttribute[]
}

type ProductGroup = {
  id?: number
  name?: string
  article?: string
  group_attributes?: GroupAttribute[]
  products?: GroupProduct[]
}

export type ProductDetailPayload = {
  id: number | null
  name: string
  article: string
  slug: string
  price: number | string | null
  discount: number | string | null
  price_on_request: boolean
  description: string
  seo_title: string
  seo_description: string
  content: unknown
  image: string | null
  images: Array<{ id?: number, image?: string, name?: string }>
  prices: unknown[]
  documents: unknown[]
  faq: unknown[]
  dynamic_parameter_values: unknown[]
  groups: ProductGroup[]
  quantity: number | null
}

function isPlaceholderUnit(value: unknown) {
  const text = String(value || '').trim().toLowerCase()
  return !text || text === 'пусто' || text === 'null' || text === 'none' || text === '-'
}

function characteristicName(item: any) {
  if (typeof item?.dynamic_parameter === 'string') return item.dynamic_parameter
  return item?.dynamic_parameter?.name || ''
}

export function cleanCharacteristics(values: unknown[]) {
  const seen = new Map<string, any>()
  for (const raw of values) {
    const item = raw as Record<string, any>
    const name = characteristicName(item).trim()
    const value = String(item?.value ?? '').trim()
    if (!name || !value || value.toLowerCase() === 'пусто') continue
    const unit = isPlaceholderUnit(item?.info?.name) ? '' : String(item.info.name).trim()
    const key = normalizeName(name)
    const current = seen.get(key)
    if (!current) {
      seen.set(key, {
        ...item,
        value,
        info: unit ? { ...(item.info || {}), name: unit } : null,
      })
      continue
    }
    if (!current.info?.name && unit) {
      current.info = { ...(item.info || {}), name: unit }
    }
  }
  return [...seen.values()]
}

function normalizeName(value: unknown) {
  return String(value || '')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.,]$/g, '')
}

function attributeLabel(attribute: GroupAttribute) {
  if (typeof attribute?.dynamic_parameter === 'string') return attribute.dynamic_parameter
  return attribute?.dynamic_parameter?.name || ''
}

function slimGroup(group: ProductGroup): ProductGroup {
  const switchKeys = new Set(
    (group.group_attributes || [])
      .map(attribute => normalizeName(attributeLabel(attribute)))
      .filter(Boolean),
  )

  const products = switchKeys.size
    ? (group.products || []).map(product => ({
        id: product.id,
        slug: product.slug,
        name: product.name,
        article: product.article,
        price_on_request: product.price_on_request,
        attributes: (product.attributes || [])
          .filter(attribute => switchKeys.has(normalizeName(attribute.dynamic_parameter)))
          .map(attribute => ({
            dynamic_parameter: attribute.dynamic_parameter,
            value: attribute.value,
            unit: attribute.unit,
            info: attribute.info?.name
              ? { id: attribute.info.id, name: attribute.info.name }
              : null,
          })),
      }))
    : []

  return {
    id: group.id,
    name: group.name,
    article: group.article,
    group_attributes: group.group_attributes || [],
    products,
  }
}

/** Поля карточки для HTML и payload. Соседние товары группы режутся до осей переключателя. */
export function pickProductDetail(raw: unknown): ProductDetailPayload | null {
  if (!raw || typeof raw !== 'object') return null
  const product = raw as Record<string, any>

  return {
    id: product.id ?? null,
    name: product.name || '',
    article: product.article || '',
    slug: product.slug || '',
    price: product.price ?? null,
    discount: product.discount ?? null,
    price_on_request: !!product.price_on_request,
    description: product.description || '',
    seo_title: product.seo_title || '',
    seo_description: product.seo_description || '',
    content: product.content ?? null,
    image: product.image || null,
    images: Array.isArray(product.images)
      ? product.images.map((image: any) => ({
          id: image?.id,
          image: image?.image,
          name: image?.name,
        }))
      : [],
    prices: Array.isArray(product.prices) ? product.prices : [],
    documents: Array.isArray(product.documents) ? product.documents : [],
    faq: Array.isArray(product.faq) ? product.faq : [],
    dynamic_parameter_values: Array.isArray(product.dynamic_parameter_values)
      ? cleanCharacteristics(product.dynamic_parameter_values)
      : [],
    groups: Array.isArray(product.groups) ? product.groups.map(slimGroup) : [],
    quantity: product.quantity ?? null,
  }
}

export function textFromHtml(value: unknown) {
  return String(value || '')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

const EDITOR_PLACEHOLDER = 'начните писать ваш текст здесь'

function isEditorPlaceholder(text: string) {
  const normalized = normalizeName(text).replace(/\.+$/g, '')
  return !normalized || normalized === EDITOR_PLACEHOLDER || normalized.startsWith(EDITOR_PLACEHOLDER)
}

export function textFromEditor(content: unknown) {
  const blocks = (content as { blocks?: Array<{ data?: { text?: string, caption?: string } }> })?.blocks
  if (!Array.isArray(blocks)) return ''
  return blocks
    .map(block => textFromHtml(block?.data?.text || block?.data?.caption || ''))
    .filter(text => !isEditorPlaceholder(text))
    .join(' ')
}

export function productMetaDescription(product: ProductDetailPayload | null | undefined) {
  if (!product) return 'Стройматериалы по оптовым ценам — ГК ПОЛЮС'
  const fromSeo = textFromHtml(product.seo_description)
  if (fromSeo && !isEditorPlaceholder(fromSeo)) return fromSeo.slice(0, 180)
  const fromDescription = textFromHtml(product.description)
  if (fromDescription && !isEditorPlaceholder(fromDescription)) return fromDescription.slice(0, 180)
  const fromContent = textFromEditor(product.content)
  if (fromContent) return fromContent.slice(0, 180)
  const characteristics = (product.dynamic_parameter_values || [])
    .slice(0, 6)
    .map((item) => {
      const row = item as { dynamic_parameter?: { name?: string }, value?: string, info?: { name?: string } }
      const name = row?.dynamic_parameter?.name
      const value = [row?.value, row?.info?.name].filter(Boolean).join(' ')
      return name && value ? `${name}: ${value}` : ''
    })
    .filter(Boolean)
  if (product.name && characteristics.length) {
    return `${product.name}. ${characteristics.join(', ')}`.slice(0, 180)
  }
  return product.name || 'Стройматериалы по оптовым ценам — ГК ПОЛЮС'
}

export function absoluteMediaUrl(src: unknown) {
  const value = String(src || '')
  if (!value) return ''
  if (/^https?:\/\//i.test(value)) return value
  if (value.startsWith('/')) return `https://admin.gk-polus.ru${value}`
  return value
}
