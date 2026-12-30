import { apiConfig } from '~/api/api'

function firstItem(payload: any) {
  if (Array.isArray(payload)) return payload[0] || null
  if (Array.isArray(payload?.results)) return payload.results[0] || null
  if (payload && typeof payload === 'object') return payload
  return null
}

function asList(payload: any) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.results)) return payload.results
  return []
}

async function fetchOrNull(url: string, query?: Record<string, string>) {
  try {
    return await $fetch<any>(url, query ? { query } : undefined)
  } catch {
    return null
  }
}

export function cleanOfficeAddress(value: unknown) {
  return String(value || '')
    .replace(/\s*укеукеуке/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
}

function looksLikeOfficeDirections(value: unknown) {
  const text = String(value || '').toLowerCase()
  return (
    text.includes('берлин')
    || text.includes('юшуньск')
    || text.includes('севастопольск')
    || text.includes('55.653')
  )
}

export function pickContacts(raw: any) {
  const item = firstItem(raw)
  if (!item) return null
  return {
    phone: item.phone || '',
    email: item.email || '',
    telegram: item.telegram || '',
    whatsapp: item.whatsapp || '',
    max: item.max || '',
    delivery_address: item.delivery_address || '',
    address_office: cleanOfficeAddress(item.address_office),
  }
}

export function pickWhyGo(raw: any) {
  const item = firstItem(raw)
  if (!item) return null
  const auto = item.auto || ''
  const bus = item.bus || ''
  const autoOffice = item.auto_office || ''
  const busOffice = item.bus_office || ''
  const warehouseAutoIsOffice = looksLikeOfficeDirections(auto)
  const warehouseBusIsOffice = looksLikeOfficeDirections(bus)
  return {
    auto: warehouseAutoIsOffice ? '' : auto,
    bus: warehouseBusIsOffice ? '' : bus,
    auto_office: autoOffice || (warehouseAutoIsOffice ? auto : ''),
    bus_office: busOffice || (warehouseBusIsOffice ? bus : ''),
  }
}

function pickPaymentBlock(block: any) {
  if (!block) return null
  return {
    id: block.id,
    title: block.title || '',
    description: block.description || '',
    image: block.image || null,
    audience: block.audience || '',
    position: block.position ?? null,
  }
}

export function editorHasText(content: any) {
  const blocks = content?.blocks
  if (!Array.isArray(blocks) || !blocks.length) return false
  const text = blocks.map((block: any) => {
    const data = block?.data || {}
    if (typeof data.text === 'string') return data.text
    if (Array.isArray(data.items)) {
      return data.items.map((item: any) => (typeof item === 'string' ? item : item?.content || '')).join(' ')
    }
    if (Array.isArray(data.content)) return data.content.flat().join(' ')
    if (data.file?.url || data.embed || data.code) return '1'
    return ''
  }).join(' ')
  const plain = text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  return plain.length > 0 && plain !== 'Начните писать ваш текст здесь...' && plain !== 'Загрузка текста...'
}

export async function loadEditorPage(url: string) {
  const raw = await fetchOrNull(url)
  const page = firstItem(raw)
  return {
    content: page?.content ?? null,
  }
}

export async function loadDeliveryPage() {
  const raw = await fetchOrNull(apiConfig.delivery)
  const page = firstItem(raw)
  const delivery = page?.delivery_table ?? { columns: [], rows: [] }
  return {
    content: page?.content ?? null,
    table: {
      columns: Array.isArray(delivery.columns) ? delivery.columns : [],
      rows: Array.isArray(delivery.rows)
        ? delivery.rows.map((row: any) => ({
            label: row?.label,
            values: Array.isArray(row?.values) ? [...row.values] : [],
          }))
        : [],
    },
  }
}

export async function loadPaymentPage() {
  const [pageRaw, privateRaw, legalRaw] = await Promise.all([
    fetchOrNull(apiConfig.payment_page),
    fetchOrNull(apiConfig.payment_blocks, { audience: 'private' }),
    fetchOrNull(apiConfig.payment_blocks, { audience: 'legal' }),
  ])
  const page = firstItem(pageRaw)
  return {
    privateContent: page?.private_content ?? null,
    legalContent: page?.legal_content ?? null,
    privateBlocks: asList(privateRaw).map(pickPaymentBlock).filter(Boolean),
    legalBlocks: asList(legalRaw).map(pickPaymentBlock).filter(Boolean),
  }
}

export async function loadContactsPage() {
  const [contactsRaw, whyRaw] = await Promise.all([
    fetchOrNull(apiConfig.contacts),
    fetchOrNull(apiConfig.why_go),
  ])
  return {
    contacts: pickContacts(contactsRaw),
    whyGo: pickWhyGo(whyRaw),
  }
}
