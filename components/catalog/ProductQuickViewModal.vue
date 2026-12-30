<template>
  <Teleport to="body">
    <div
      v-if="modelValue"
      class="qv-backdrop"
      @mousedown="onBackdropMouseDown"
      @click="onBackdropClick"
    >
      <div
        ref="dialogRef"
        class="qv-dialog"
        role="dialog"
        aria-modal="true"
        aria-label="Быстрый просмотр товара"
        @click.stop
      >
        <button type="button" class="qv-close" aria-label="Закрыть" @click="close">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="#272727"/>
          </svg>
        </button>

        <div v-if="loadingDetails" class="qv-loading" aria-live="polite" aria-busy="true" aria-label="Загрузка">
          <span class="qv-loading-spinner" aria-hidden="true"></span>
        </div>

        <div class="qv-layout" :class="{ 'is-loading': loadingDetails }">
          <div class="qv-media">
            <span v-if="product?.hit" class="qv-badge qv-badge--hit">Хит</span>
            <span v-else-if="Number(product?.discount) > 0" class="qv-badge qv-badge--sale">
              {{ `−${Math.round(Number(product.discount))}%` }}
            </span>

            <div class="qv-gallery">
              <img
                :src="activeImage"
                :alt="product?.name"
                :title="product?.name"
              >
              <div v-if="gallery.length > 1" class="qv-thumbs">
                <button
                  v-for="(src, index) in gallery"
                  :key="`${src}-${index}`"
                  type="button"
                  class="qv-thumb"
                  :class="{ active: index === activeIndex }"
                  @click="activeIndex = index"
                >
                  <img :src="src" :alt="`${product?.name} — фото ${index + 1}`">
                </button>
              </div>
            </div>
          </div>

          <div class="qv-info">
            <div class="qv-info-top">
              <div class="qv-brand-row" v-if="brandName">
                <span class="qv-brand">{{ brandName }}</span>
              </div>

              <h2 class="qv-title">{{ product?.name }}</h2>

              <div class="qv-meta">
                <button
                  v-if="product?.article"
                  type="button"
                  class="qv-article"
                  @click="copyArticle"
                >
                  Арт: {{ product.article }}
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fill="currentColor" d="M13 5.5c1.666 0 1.666 3.248 1.666 4.166 0 4.118-.882 5-5 5-.918 0-4.165 0-4.166-1.666 0-.416.417-.834.833-.834 4.584 0 5.833-1.25 5.833-5.833 0-.416.392-.797.834-.833M6.333 1.333c4.118 0 5 .883 5 5 0 4.118-.882 5-5 5-4.117 0-5-.882-5-5 0-4.117.883-5 5-5"/>
                  </svg>
                </button>
              </div>

              <div v-if="altPrices.length && !priceOnRequest" class="qv-price-buttons">
                <button
                  type="button"
                  class="qv-price-chip"
                  :class="{ active: selectedKey === 'base' }"
                  @click="selectedKey = 'base'"
                >
                  Цена за штуку
                </button>
                <button
                  v-for="p in altPrices"
                  :key="p.id"
                  type="button"
                  class="qv-price-chip"
                  :class="{ active: selectedKey === p.id }"
                  @click="selectedKey = p.id"
                >
                  {{ p.name }}
                </button>
              </div>

              <ul v-if="shortParams.length" class="qv-params">
                <li
                  v-for="param in shortParams"
                  :key="param.label"
                  :class="{
                    'qv-after-pack': isPackQtyLabel(param.label),
                    'qv-usage': isUsageLabel(param.label),
                  }"
                >
                  <span>{{ param.label }}</span>
                  <b>{{ param.value }}</b>
                </li>
              </ul>

              <CatalogProductGroupSwitch
                v-if="product?.groups?.[0]?.products?.length"
                class="qv-group-switch"
                :group="product.groups[0]"
                :current-slug="product.slug"
                :navigate="false"
                :max-visible="4"
                compact
                @change="onGroupProductChange"
              />
            </div>

            <div class="qv-info-bottom">
              <NuxtLink
                class="qv-more"
                :to="`/product/${product?.slug}/`"
                @click="close"
              >
                Больше информации о товаре
              </NuxtLink>

              <div class="qv-price-block">
                <span v-if="!priceOnRequest && hasDiscount" class="qv-old-price">
                  {{ formatPrice(product?.price) }} руб.
                </span>
                <div class="qv-price">{{ priceLabel }}</div>
              </div>

              <div class="qv-actions">
                <div class="qv-count">
                  <button type="button" aria-label="Уменьшить количество" @click="decrement">−</button>
                  <input type="number" :value="count" disabled>
                  <button type="button" aria-label="Увеличить количество" @click="increment">+</button>
                </div>

                <button
                  v-if="productExists && !load_add_to_cart"
                  type="button"
                  class="qv-btn qv-btn--primary"
                  @click="goCart"
                >
                  В корзине
                </button>
                <button
                  v-else-if="!productExists && !load_add_to_cart"
                  type="button"
                  class="qv-btn qv-btn--primary"
                  @click="addToCart"
                >
                  Добавить в корзину
                </button>
                <button
                  v-else
                  type="button"
                  class="qv-btn qv-btn--primary"
                  disabled
                >
                  <img src="~/assets/img/90-ring-with-bg.svg" alt="" class="qv-spinner">
                </button>

                <NuxtLink
                  class="qv-btn qv-btn--secondary"
                  :to="`/product/${product?.slug}/`"
                  @click="close"
                >
                  Перейти к товару
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>

        <div v-if="articleCopied" class="qv-toast">Артикул скопирован</div>
      </div>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
import { apiConfig, base_url } from '@/api/api'
import { formatPrice } from '@/utils/formatPrice'
import { formatProductPrice, isPriceOnRequest } from '@/utils/productPrice'
import { absoluteMediaUrl, pickProductDetail } from '@/utils/productDetailPayload'
import { useAuthStore } from '@/stores/auth'
import { authAxios } from '@/composables/authAxiosSettings'

const props = defineProps({
  modelValue: { type: Boolean, default: false },
  product_item: { type: Object, required: true },
  imagePrefix: { type: Boolean, default: false },
})

const emit = defineEmits(['update:modelValue'])

const store = useAuthStore()
const { local_cart, isAuthenticated, accessToken, load_add_to_cart } = storeToRefs(store)
const newAxios = authAxios()

const dialogRef = ref<HTMLElement | null>(null)
let clickStartedInside = false
const details = ref<Record<string, any> | null>(null)
const loadingDetails = ref(false)
const activeIndex = ref(0)
const selectedKey = ref<'base' | number | string>('base')
const articleCopied = ref(false)
let articleToastTimer: ReturnType<typeof setTimeout> | null = null

const product = computed(() => ({
  ...(props.product_item || {}),
  ...(details.value || {}),
  brand: props.product_item?.brand ?? details.value?.brand,
  hit: props.product_item?.hit,
  sale: props.product_item?.sale,
}))

const brandName = computed(() => {
  const brand = product.value?.brand
  if (!brand) return ''
  return typeof brand === 'string' ? brand : brand?.name || ''
})

function resolveMediaUrl(src: string | null | undefined) {
  if (!src) return ''
  if (/^https?:\/\//i.test(src) || src.startsWith('data:')) return src
  if (props.imagePrefix) return `${base_url}${src}`
  return absoluteMediaUrl(src) || src
}

const gallery = computed(() => {
  const urls: string[] = []
  const images = details.value?.images
  if (Array.isArray(images) && images.length) {
    for (const item of images) {
      const url = resolveMediaUrl(item?.image || item)
      if (url) urls.push(url)
    }
  }
  const main = resolveMediaUrl(props.product_item?.image || details.value?.image)
  if (main && !urls.includes(main)) urls.unshift(main)
  return urls.filter(Boolean)
})

const activeImage = computed(() => gallery.value[activeIndex.value] || gallery.value[0] || '')

const priceOnRequest = computed(() => isPriceOnRequest(product.value))
const hasDiscount = computed(() => Number(product.value?.discount) > 0)

const totalPrice = computed(() => {
  const price = Number(product.value?.price) || 0
  const discount = Number(product.value?.discount) || 0
  if (price && discount) return Math.round(price - (price * discount) / 100)
  return Math.round(price)
})

const altPrices = computed(() =>
  (product.value?.prices || []).filter((p: any) => Number(p?.price) > 0),
)

const displayedPrice = computed(() => {
  if (selectedKey.value === 'base') return totalPrice.value
  const p = altPrices.value.find((x: any) => x.id === selectedKey.value)
  return p?.price ?? totalPrice.value
})

const priceLabel = computed(() => formatProductPrice(displayedPrice.value, product.value))

function isPackQtyLabel(label: string) {
  return /количество в упаковке|^в упаковке$/i.test(String(label || '').trim())
}

function isUsageLabel(label: string) {
  return /област[ьи] применения/i.test(String(label || '').trim())
}

function characteristicUnit(item: any) {
  const unit = String(item?.info?.name || item?.unit || '').trim()
  if (!unit || /^(пусто|null|none|-)$/i.test(unit)) return ''
  return unit
}

const shortParams = computed(() => {
  const values = details.value?.dynamic_parameter_values || props.product_item?.dynamic_parameter_values || []
  if (!Array.isArray(values)) return []
  const rows = values.map((item: any) => {
    const label = String(item?.dynamic_parameter?.name || item?.dynamic_parameter || '').trim()
    const raw = String(item?.value ?? '').trim()
    const unit = characteristicUnit(item)
    const value = [raw, unit].filter(Boolean).join(' ')
    return { label, value }
  }).filter((item: { label: string, value: string }) => item.label && item.value && item.value.toLowerCase() !== 'пусто')

  if (rows.length <= 9) return rows
  const picked = rows.slice(0, 9)
  for (const row of rows.slice(9)) {
    if (!isPackQtyLabel(row.label) && !isUsageLabel(row.label)) continue
    if (picked.some(entry => entry.label === row.label)) continue
    picked.push(row)
  }
  return picked
})

const productId = computed(() => product.value?.id)
const productExists = computed(() =>
  local_cart.value.some((item: any) => item?.id === productId.value),
)

const productQuantity = computed(() => {
  const cartItem = local_cart.value.find((item: any) => item?.id === productId.value)
  return cartItem ? cartItem.quantity : 1
})

const count = ref(1)
watch(productQuantity, (value) => { count.value = value }, { immediate: true })

function close() {
  emit('update:modelValue', false)
}

function onBackdropMouseDown(e: MouseEvent) {
  clickStartedInside = dialogRef.value?.contains(e.target as Node) ?? false
}

function onBackdropClick() {
  if (!clickStartedInside) close()
  clickStartedInside = false
}

function goCart() {
  close()
  navigateTo('/cart')
}

async function addToCart() {
  if (!product.value?.id) return
  load_add_to_cart.value = true
  store.addToCart(product.value, count.value)
}

function increment() {
  count.value++
  if (!productExists.value || !productId.value) return
  store.incrementItemCount(productId.value)
  syncCartQuantity()
}

function decrement() {
  if (count.value < 2) return
  count.value--
  if (!productExists.value || !productId.value) return
  store.decrementItemCount(productId.value)
  syncCartQuantity()
}

async function syncCartQuantity() {
  if (!productId.value) return
  if (!accessToken.value && !isAuthenticated.value) {
    const cart = store.local_cart
    const productInCart = cart.find((item: any) => item.id === productId.value)
    if (productInCart) productInCart.quantity = Math.round(count.value)
    localStorage.setItem('cart', JSON.stringify(cart))
    return
  }
  try {
    await newAxios.post('carts/add/', {
      id: productId.value,
      quantity: count.value,
    })
  } catch {
    // keep local count
  }
}

async function copyArticle() {
  const article = product.value?.article
  if (article == null || article === '') return
  try {
    await navigator.clipboard.writeText(String(article))
    articleCopied.value = true
    if (articleToastTimer) clearTimeout(articleToastTimer)
    articleToastTimer = setTimeout(() => {
      articleCopied.value = false
    }, 1600)
  } catch {
    // ignore
  }
}

async function fetchDetails(slug = props.product_item?.slug) {
  if (!slug) {
    loadingDetails.value = false
    return
  }
  try {
    const raw = await $fetch(`${apiConfig.product_ditails}${encodeURIComponent(slug)}/`)
    details.value = pickProductDetail(raw) as Record<string, any>
  } catch {
    details.value = null
  } finally {
    loadingDetails.value = false
  }
}

async function onGroupProductChange(next: { slug?: string }) {
  if (!next?.slug || next.slug === product.value?.slug) return
  loadingDetails.value = true
  activeIndex.value = 0
  selectedKey.value = 'base'
  count.value = 1
  await fetchDetails(next.slug)
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}

watch(
  () => props.modelValue,
  async (open) => {
    if (import.meta.server) return
    const html = document.documentElement
    if (open) {
      const scrollbarWidth = window.innerWidth - html.clientWidth
      html.style.overflow = 'hidden'
      html.style.paddingRight = scrollbarWidth ? `${scrollbarWidth}px` : ''
      activeIndex.value = 0
      selectedKey.value = 'base'
      details.value = null
      loadingDetails.value = true
      window.addEventListener('keydown', onKeydown)
      await fetchDetails()
    } else {
      loadingDetails.value = false
      html.style.overflow = ''
      html.style.paddingRight = ''
      window.removeEventListener('keydown', onKeydown)
    }
  },
  { immediate: true },
)

onUnmounted(() => {
  if (import.meta.server) return
  document.documentElement.style.overflow = ''
  document.documentElement.style.paddingRight = ''
  window.removeEventListener('keydown', onKeydown)
  if (articleToastTimer) clearTimeout(articleToastTimer)
})
</script>

<style scoped>
.qv-backdrop {
  position: fixed;
  inset: 0;
  z-index: 1000000;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  background: rgba(0, 0, 0, 0.55);
}

.qv-dialog {
  position: relative;
  width: min(980px, 100%);
  max-height: min(92dvh, 820px);
  background: #fff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 20px 60px rgba(0, 0, 0, 0.25);
}

.qv-loading {
  position: absolute;
  inset: 0;
  z-index: 5;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(255, 255, 255, 0.94);
}

.qv-loading-spinner {
  width: 44px;
  height: 44px;
  border-radius: 50%;
  border: 3px solid rgba(206, 46, 65, 0.18);
  border-top-color: #ce2e41;
  animation: qv-spin 0.7s linear infinite;
}

@keyframes qv-spin {
  to { transform: rotate(360deg); }
}

.qv-layout.is-loading {
  visibility: hidden;
  pointer-events: none;
}

.qv-close {
  position: absolute;
  top: 14px;
  right: 14px;
  z-index: 3;
  width: 36px;
  height: 36px;
  border: 0;
  border-radius: 50%;
  background: #f3f3f3;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}

.qv-layout {
  display: grid;
  grid-template-columns: 1.05fr 0.95fr;
  min-height: 520px;
  max-height: min(92dvh, 820px);
  height: min(92dvh, 820px);
}

.qv-media {
  position: relative;
  background: #f7f7f7;
  min-height: 320px;
}

.qv-badge {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 2;
  padding: 6px 10px;
  border-radius: 999px;
  font-size: 12px;
  font-weight: 700;
  color: #fff;
}

.qv-badge--hit {
  background: #272727;
  color: #fef127;
}

.qv-badge--sale {
  background: #ce2e41;
}

.qv-gallery {
  height: 100%;
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 24px 20px 20px;
}

.qv-gallery > img {
  width: 100%;
  flex: 1;
  min-height: 280px;
  max-height: 520px;
  object-fit: contain;
}

.qv-thumbs {
  display: flex;
  gap: 8px;
  overflow-x: auto;
  padding-bottom: 2px;
}

.qv-thumb {
  flex: 0 0 auto;
  width: 56px;
  height: 56px;
  padding: 0;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
  cursor: pointer;
}

.qv-thumb.active {
  border-color: #ce2e41;
  box-shadow: 0 0 0 1px #ce2e41;
}

.qv-thumb img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.qv-info {
  display: flex;
  flex-direction: column;
  min-height: 0;
  height: 100%;
  overflow: hidden;
  padding: 28px 28px 24px;
}

.qv-info-top {
  flex: 1 1 auto;
  min-height: 0;
  overflow: auto;
  padding-right: 4px;
  scrollbar-width: none;
  -ms-overflow-style: none;
}

.qv-info-top::-webkit-scrollbar {
  width: 0;
  height: 0;
}

.qv-info-top:hover {
  scrollbar-width: thin;
  scrollbar-color: rgba(39, 39, 39, 0.35) transparent;
}

.qv-info-top:hover::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.qv-info-top:hover::-webkit-scrollbar-thumb {
  background: rgba(39, 39, 39, 0.35);
  border-radius: 999px;
}

.qv-info-top:hover::-webkit-scrollbar-track {
  background: transparent;
}

.qv-info-bottom {
  flex: 0 0 auto;
  margin-top: 12px;
  padding-top: 12px;
  border-top: 1px solid #ececec;
  background: #fff;
}

.qv-brand {
  font-size: 13px;
  font-weight: 600;
  color: #6b6b6b;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.qv-title {
  margin: 10px 0 12px;
  font-size: 22px;
  line-height: 1.25;
  font-weight: 700;
  color: #272727;
}

.qv-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 14px;
}

.qv-article {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 0;
  background: transparent;
  padding: 0;
  color: #6b6b6b;
  font-size: 13px;
  cursor: pointer;
}

.qv-price-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 14px;
}

.qv-price-chip {
  padding: 4px 8px;
  border: 0;
  border-radius: 4px;
  background: #f0f0f0;
  font-size: 13px;
  cursor: pointer;
}

.qv-price-chip.active {
  background: #272727;
  color: #fff;
}

.qv-params {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin: 0;
  padding: 0;
  list-style: none;
}

.qv-params li {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  font-size: 13px;
  line-height: 1.25;
  color: #6b6b6b;
}

.qv-params b {
  color: #272727;
  font-weight: 600;
  text-align: right;
}

.qv-params li.qv-after-pack {
  margin-bottom: 12px;
}

.qv-params li.qv-usage {
  display: grid;
  grid-template-columns: max-content minmax(0, 1fr);
  align-items: start;
  gap: 12px;
}

.qv-params li.qv-usage b {
  text-align: left;
  text-wrap: pretty;
  min-width: 0;
}

.qv-group-switch {
  margin-top: 8px;
  width: 100%;
}

.qv-more {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  min-height: 40px;
  margin-bottom: 12px;
  border-radius: 12px;
  background: #f3f3f3;
  color: #272727;
  font-size: 14px;
  font-weight: 500;
  text-decoration: none;
}

.qv-more:hover {
  background: #ebebeb;
}

.qv-price-block {
  margin-bottom: 14px;
}

.qv-old-price {
  display: block;
  font-size: 14px;
  color: #9a9a9a;
  text-decoration: line-through;
}

.qv-price {
  font-size: 28px;
  font-weight: 700;
  color: #ce2e41;
  line-height: 1.2;
}

.qv-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.qv-count {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 120px;
  margin-bottom: 2px;
}

.qv-count button {
  width: 32px;
  height: 32px;
  border: 0;
  border-radius: 8px;
  background: #f3f3f3;
  color: #ce2e41;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
}

.qv-count input {
  width: 40px;
  border: 0;
  text-align: center;
  font-size: 18px;
  font-weight: 600;
  background: transparent;
}

.qv-btn {
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 48px;
  border: 0;
  border-radius: 12px;
  font-size: 15px;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
}

.qv-btn--primary {
  background: #ce2e41;
  color: #fff;
}

.qv-btn--primary:disabled {
  opacity: 0.8;
  cursor: default;
}

.qv-btn--secondary {
  background: #f8e9eb;
  color: #ce2e41;
}

.qv-spinner {
  width: 20px;
  height: 20px;
}

.qv-toast {
  position: absolute;
  left: 50%;
  bottom: 18px;
  transform: translateX(-50%);
  padding: 10px 14px;
  border-radius: 10px;
  background: #272727;
  color: #fff;
  font-size: 13px;
  z-index: 4;
}

@media (max-width: 860px) {
  .qv-backdrop {
    padding: 0;
    align-items: stretch;
  }

  .qv-dialog {
    width: 100%;
    max-height: 100dvh;
    height: 100dvh;
    border-radius: 0;
  }

  .qv-layout {
    grid-template-columns: 1fr;
    max-height: 100dvh;
    overflow: auto;
  }

  .qv-media {
    min-height: auto;
  }

  .qv-gallery > img {
    min-height: 220px;
    max-height: 320px;
  }

  .qv-layout {
    height: auto;
  }

  .qv-info {
    padding: 20px 18px 28px;
    max-height: none;
    overflow: visible;
  }

  .qv-info-top {
    overflow: visible;
  }

  .qv-info-bottom {
    position: sticky;
    bottom: 0;
    z-index: 2;
    box-shadow: 0 -8px 16px rgba(255, 255, 255, 0.9);
  }

  .qv-title {
    font-size: 18px;
    padding-right: 36px;
  }

  .qv-price {
    font-size: 24px;
  }
}
</style>
