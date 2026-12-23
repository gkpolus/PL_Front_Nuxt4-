import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import { authAxios } from '@/composables/authAxiosSettings'
import { apiConfig } from '~/api/api'
import { useAuthStore } from '~/stores/auth'

const STORAGE_KEY = 'compare'

export type CompareCategory = {
  id?: number | null
  name?: string
  slug?: string
}

export type CompareListItem = {
  productId: number
  categoryId: number
  categoryName: string
  categorySlug: string
}

type ServerItem = {
  product_id: number
  category_id: number
  category_name?: string
  category_slug?: string
  position?: number
}

function toListItem(raw: any): CompareListItem | null {
  const productId = Number(raw?.productId ?? raw?.product_id)
  const categoryId = Number(raw?.categoryId ?? raw?.category_id)
  if (!productId || !categoryId) return null
  return {
    productId,
    categoryId,
    categoryName: String(raw?.categoryName ?? raw?.category_name ?? ''),
    categorySlug: String(raw?.categorySlug ?? raw?.category_slug ?? ''),
  }
}

export const useCompareStore = defineStore('compare', () => {
  const items = ref<CompareListItem[]>([])
  const maxPerCategory = ref(10)
  const ready = ref(false)
  const message = ref('')
  let messageTimer: ReturnType<typeof setTimeout> | null = null
  let loadPromise: Promise<void> | null = null
  let generation = 0

  const count = computed(() => items.value.length)

  function showMessage(text: string) {
    message.value = text
    if (messageTimer) clearTimeout(messageTimer)
    messageTimer = setTimeout(() => {
      message.value = ''
      messageTimer = null
    }, 3500)
  }

  function isInCompare(productId: number | string | null | undefined) {
    const id = Number(productId)
    if (!id) return false
    return items.value.some((item) => item.productId === id)
  }

  function countInCategory(categoryId: number) {
    return items.value.filter((item) => item.categoryId === categoryId).length
  }

  function readLocal(): CompareListItem[] {
    if (!import.meta.client) return []
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      const parsed = raw ? JSON.parse(raw) : []
      if (!Array.isArray(parsed)) return []
      return parsed.map(toListItem).filter((item): item is CompareListItem => !!item)
    } catch {
      return []
    }
  }

  function persistLocal() {
    if (!import.meta.client) return
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.value))
  }

  if (import.meta.client) {
    items.value = readLocal()
  }

  function applyServer(data: { max_per_category?: number, items?: ServerItem[], skipped?: number }) {
    if (data?.max_per_category) maxPerCategory.value = data.max_per_category
    items.value = (data?.items || []).map(toListItem).filter((item): item is CompareListItem => !!item)
    persistLocal()
    if (data?.skipped) {
      showMessage(`Часть товаров не добавлена: в категории уже ${maxPerCategory.value}`)
    }
  }

  function isAuth() {
    const auth = useAuthStore()
    return !!(auth.isAuthenticated && auth.accessToken)
  }

  async function load() {
    if (!import.meta.client) return
    const stamp = ++generation
    if (isAuth()) {
      try {
        const response = await authAxios().get('compare/')
        if (stamp !== generation) return
        applyServer(response.data)
      } catch {
        if (stamp !== generation) return
        items.value = readLocal()
      }
    } else if (stamp === generation) {
      items.value = readLocal()
    }
    if (stamp === generation) ready.value = true
  }

  function ensureLoaded() {
    if (!import.meta.client) return Promise.resolve()
    if (ready.value) return Promise.resolve()
    if (!loadPromise) {
      loadPromise = load().finally(() => {
        loadPromise = null
      })
    }
    return loadPromise
  }

  async function syncAfterLogin() {
    if (!import.meta.client) return
    generation += 1
    const stamp = generation
    const local = readLocal()
    try {
      const response = await authAxios().post('compare/sync/', {
        items: local.map((item) => ({
          product_id: item.productId,
          category_id: item.categoryId,
          category_slug: item.categorySlug,
        })),
      })
      if (stamp !== generation) return
      applyServer(response.data)
      ready.value = true
    } catch {
      await load()
    }
  }

  function resetLocal() {
    items.value = []
    ready.value = false
    if (import.meta.client) localStorage.removeItem(STORAGE_KEY)
  }

  async function resolveCategory(productId: number, category?: CompareCategory | null) {
    if (category?.id) {
      return {
        id: Number(category.id),
        name: category.name || '',
        slug: category.slug || '',
      }
    }
    const params = new URLSearchParams({ ids: String(productId) })
    if (category?.slug) params.set('category_slug', category.slug)
    const data: any = await $fetch(`${apiConfig.compare_products}?${params.toString()}`)
    if (data?.max_per_category) maxPerCategory.value = data.max_per_category
    const resolved = data?.products?.[0]?.category
    if (!resolved?.id) return null
    return {
      id: Number(resolved.id),
      name: resolved.name || '',
      slug: resolved.slug || '',
    }
  }

  async function add(productId: number, category?: CompareCategory | null) {
    if (isInCompare(productId)) return { ok: true }
    generation += 1
    let resolved: { id: number, name: string, slug: string } | null = null
    try {
      resolved = await resolveCategory(productId, category)
    } catch {
      showMessage('Не удалось добавить товар в сравнение')
      return { ok: false }
    }
    if (!resolved) {
      showMessage('У товара нет категории')
      return { ok: false }
    }
    if (countInCategory(resolved.id) >= maxPerCategory.value) {
      showMessage(`В этой категории уже ${maxPerCategory.value} товаров`)
      return { ok: false }
    }
    if (isAuth()) {
      try {
        const response = await authAxios().post('compare/add/', {
          product_id: productId,
          category_id: resolved.id,
          category_slug: resolved.slug,
        })
        const item = toListItem(response.data?.item)
        if (item && !isInCompare(item.productId)) items.value.push(item)
        if (response.data?.max_per_category) maxPerCategory.value = response.data.max_per_category
        persistLocal()
        return { ok: true }
      } catch (error: any) {
        const text = error?.response?.data?.error || 'Не удалось добавить товар в сравнение'
        showMessage(text)
        return { ok: false }
      }
    }
    items.value.push({
      productId,
      categoryId: resolved.id,
      categoryName: resolved.name,
      categorySlug: resolved.slug,
    })
    persistLocal()
    return { ok: true }
  }

  async function remove(productId: number) {
    const id = Number(productId)
    if (!id) return
    generation += 1
    if (isAuth()) {
      try {
        const response = await authAxios().post('compare/remove/', { product_id: id })
        applyServer(response.data)
        return
      } catch {
        showMessage('Не удалось убрать товар из сравнения')
        return
      }
    }
    items.value = items.value.filter((item) => item.productId !== id)
    persistLocal()
  }

  async function clear(categoryId?: number | null) {
    generation += 1
    if (isAuth()) {
      try {
        const body = categoryId ? { category_id: categoryId } : {}
        const response = await authAxios().post('compare/clear/', body)
        applyServer(response.data)
        return
      } catch {
        showMessage('Не удалось очистить сравнение')
        return
      }
    }
    if (categoryId) {
      items.value = items.value.filter((item) => item.categoryId !== categoryId)
    } else {
      items.value = []
    }
    persistLocal()
  }

  async function toggle(productId: number | string, category?: CompareCategory | null) {
    const id = Number(productId)
    if (!id) return { ok: false }
    if (isInCompare(id)) {
      await remove(id)
      return { ok: true }
    }
    return add(id, category)
  }

  return {
    items,
    count,
    maxPerCategory,
    ready,
    message,
    showMessage,
    isInCompare,
    ensureLoaded,
    syncAfterLogin,
    resetLocal,
    add,
    remove,
    clear,
    toggle,
  }
})
