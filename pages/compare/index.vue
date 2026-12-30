<template>
  <Head>
    <Title>ГК ПОЛЮС | Сравнение товаров</Title>
    <Meta name="description" content="Сравнение характеристик товаров ГК ПОЛЮС" />
  </Head>
  <section class="compare-page">
    <div class="content">
      <nav class="compare-nav">
        <ol>
          <li><NuxtLink to="/">Главная</NuxtLink></li>
          <li><span>Сравнение товаров</span></li>
        </ol>
      </nav>

      <div class="compare-head">
        <h1>Сравнение товаров</h1>
        <div class="compare-head-actions" v-if="items.length">
          <button type="button" class="compare-action" @click="compareStore.clear()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M4.5 7h15M9 7V5.2A1.2 1.2 0 0 1 10.2 4h3.6A1.2 1.2 0 0 1 15 5.2V7M7 7l.8 12.2A1.5 1.5 0 0 0 9.3 20.5h5.4a1.5 1.5 0 0 0 1.5-1.3L17 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/>
            </svg>
            <span>Удалить все</span>
          </button>

          <div
            v-if="products.length"
            v-click-outside="() => exportOpen = false"
            class="compare-export"
          >
            <button
              type="button"
              class="compare-action"
              :disabled="exportPending"
              @click="exportOpen = !exportOpen"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 4v10M12 14l-3.5-3.5M12 14l3.5-3.5M5 18.5h14" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
              <span>{{ exportPending ? 'Экспорт…' : 'Экспорт' }}</span>
            </button>
            <div v-if="exportOpen" class="compare-export-menu">
              <button type="button" @click="exportAs('xlsx')">Скачать Excel (.xls)</button>
              <button type="button" @click="exportAs('pdf')">Сохранить PDF</button>
            </div>
          </div>

          <NuxtLink to="/catalog/" class="compare-action">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <path d="M12 5v14M5 12h14" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/>
            </svg>
            <span>Добавить товар</span>
          </NuxtLink>
        </div>
      </div>

      <p v-if="items.length && !isAuthenticated" class="compare-guest">
        Список хранится в этом браузере.
        <button type="button" @click="authStore.toggleAuthForm()">Войдите</button>,
        чтобы сравнение сохранилось в аккаунте.
      </p>

      <div v-if="!items.length" class="compare-empty">
        <p>Добавьте товары из каталога, чтобы сравнить характеристики.</p>
        <NuxtLink to="/catalog/" class="button">Перейти в каталог</NuxtLink>
      </div>

      <template v-else>
        <div class="compare-tabs">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            class="compare-tab"
            :class="{ active: tab.id === activeCategoryId }"
            @click="activeCategoryId = tab.id"
          >
            <span>{{ tab.name }} {{ tab.items.length }}</span>
            <span class="compare-tab-close" role="button" tabindex="0" aria-label="Убрать категорию" @click.stop="compareStore.clear(tab.id)" @keydown.enter.stop="compareStore.clear(tab.id)">×</span>
          </button>
        </div>

        <p v-if="matrixPending" class="compare-status">Загружаем характеристики…</p>
        <p v-else-if="matrixError" class="compare-status">Не удалось загрузить сравнение. Обновите страницу.</p>

        <template v-else-if="products.length">
          <div ref="stickySentinel" class="compare-sentinel"></div>
          <div class="compare-sticky" :class="{ 'is-compact': stuck }">
            <button
              v-show="canScrollLeft"
              type="button"
              class="compare-arrow compare-arrow-left"
              aria-label="Прокрутить влево"
              @click="scrollByDir(-1)"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M14.5 5.5 8 12l6.5 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <button
              v-show="canScrollRight"
              type="button"
              class="compare-arrow compare-arrow-right"
              aria-label="Прокрутить вправо"
              @click="scrollByDir(1)"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9.5 5.5 16 12l-6.5 6.5" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>
            </button>
            <div ref="headScroller" class="compare-x" @scroll="onHeadScroll">
              <div class="compare-track" :style="trackStyle">
                <article v-for="product in products" :key="product.id" class="compare-product">
                  <NuxtLink :to="`/product/${product.slug}/`" class="compare-photo">
                    <img :src="product.image || placeholder" :alt="product.name" />
                  </NuxtLink>
                  <NuxtLink class="compare-name" :to="`/product/${product.slug}/`">{{ product.name }}</NuxtLink>
                  <p v-if="product.product_count === 0" class="compare-stock">Нет в наличии</p>
                  <div class="compare-buy">
                    <p class="compare-price">{{ formatProductPrice(product.price, product) }}</p>
                    <button
                      v-if="inCart(product.id)"
                      type="button"
                      class="compare-icon is-in-cart"
                      aria-label="В корзине"
                      @click="navigateTo('/cart')"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 7h13l-1.4 8.2a1.5 1.5 0 0 1-1.5 1.3H9.1a1.5 1.5 0 0 1-1.5-1.2L6.2 7Z" stroke="currentColor" stroke-width="1.7"/><path d="M6.2 7 5.2 4H3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="9.5" cy="19.5" r="1.3" fill="currentColor"/><circle cx="16.5" cy="19.5" r="1.3" fill="currentColor"/></svg>
                    </button>
                    <button
                      v-else
                      type="button"
                      class="compare-icon"
                      aria-label="В корзину"
                      @click="authStore.addToCart(product, 1)"
                    >
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6.5 7h13l-1.4 8.2a1.5 1.5 0 0 1-1.5 1.3H9.1a1.5 1.5 0 0 1-1.5-1.2L6.2 7Z" stroke="currentColor" stroke-width="1.7"/><path d="M6.2 7 5.2 4H3" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/><circle cx="9.5" cy="19.5" r="1.3" fill="currentColor"/><circle cx="16.5" cy="19.5" r="1.3" fill="currentColor"/></svg>
                    </button>
                    <button type="button" class="compare-icon" aria-label="Убрать из сравнения" @click="compareStore.remove(product.id)">
                      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M4.5 7h15M9 7V5.2A1.2 1.2 0 0 1 10.2 4h3.6A1.2 1.2 0 0 1 15 5.2V7M7 7l.8 12.2A1.5 1.5 0 0 0 9.3 20.5h5.4a1.5 1.5 0 0 0 1.5-1.3L17 7" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"/></svg>
                    </button>
                  </div>
                </article>
              </div>
            </div>
          </div>

          <div class="compare-specs">
            <div class="compare-specs-head">
              <h2>Сравнение характеристик</h2>
              <label class="compare-switch">
                <span class="compare-switch-dot"></span>
                <span>Только различающиеся</span>
                <input v-model="onlyDiff" type="checkbox" />
              </label>
            </div>

            <div ref="bodyScroller" class="compare-x compare-x-body" @scroll="onBodyScroll">
              <div class="compare-row" :style="trackStyle">
                <div v-for="(product, index) in products" :key="`article-${product.id}`" class="compare-cell" :class="{ 'is-first': index === 0 }">
                  <div v-if="index === 0" class="compare-spec-name">Артикул</div>
                  <div class="compare-spec-value">{{ product.article || '—' }}</div>
                </div>
              </div>

              <template v-for="group in visibleGroups" :key="groupKey(group)">
                <div class="compare-group-bar">
                  <button type="button" class="compare-group" @click="toggleGroup(group)">
                    {{ group.name }}
                    <span>{{ isCollapsed(group) ? '▸' : '▾' }}</span>
                  </button>
                </div>
                <template v-if="!isCollapsed(group)">
                  <div v-for="row in group.rows" :key="row.id" class="compare-row" :style="trackStyle">
                    <div
                      v-for="(product, index) in products"
                      :key="`${row.id}-${product.id}`"
                      class="compare-cell"
                      :class="{ 'is-first': index === 0, 'is-best': cell(row, product.id).is_best }"
                    >
                      <div v-if="index === 0" class="compare-spec-name">
                        <span v-if="row.different" class="compare-dot"></span>
                        {{ row.name }}
                      </div>
                      <div class="compare-spec-value">
                        {{ cell(row, product.id).display }}
                        <small v-if="cell(row, product.id).is_best">лучше</small>
                      </div>
                    </div>
                  </div>
                </template>
              </template>
            </div>
          </div>
        </template>
      </template>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { apiConfig } from '~/api/api'
import { formatProductPrice } from '@/utils/productPrice'
import { exportComparePdf, exportCompareXlsx } from '@/utils/compareExport'
import placeholder from '~/assets/img/product_image.svg'

const compareStore = useCompareStore()
const authStore = useAuthStore()
const { items } = storeToRefs(compareStore)
const { isAuthenticated, local_cart } = storeToRefs(authStore)

const activeCategoryId = ref<number | null>(null)
const onlyDiff = ref(false)
const matrix = ref<any>(null)
const matrixPending = ref(false)
const matrixError = ref(false)
const collapsed = ref<Record<string, boolean>>({})
const headScroller = ref<HTMLElement | null>(null)
const bodyScroller = ref<HTMLElement | null>(null)
const stickySentinel = ref<HTMLElement | null>(null)
const stuck = ref(false)
const canScrollLeft = ref(false)
const canScrollRight = ref(false)
const exportOpen = ref(false)
const exportPending = ref(false)
let syncing = false
let stickyObserver: IntersectionObserver | null = null

if (import.meta.client) {
  compareStore.ensureLoaded()
}

const tabs = computed(() => {
  const map = new Map<number, { id: number, name: string, slug: string, items: any[] }>()
  for (const item of items.value) {
    if (!map.has(item.categoryId)) {
      map.set(item.categoryId, {
        id: item.categoryId,
        name: item.categoryName || 'Категория',
        slug: item.categorySlug,
        items: [],
      })
    }
    map.get(item.categoryId)!.items.push(item)
  }
  return [...map.values()]
})

watch(tabs, (list) => {
  if (!list.length) {
    activeCategoryId.value = null
    return
  }
  if (!list.some((tab) => tab.id === activeCategoryId.value)) {
    activeCategoryId.value = list[0].id
  }
}, { immediate: true })

const activeTab = computed(() => tabs.value.find((tab) => tab.id === activeCategoryId.value) || null)

const requestKey = computed(() => {
  const tab = activeTab.value
  if (!tab?.items?.length) return ''
  return `${tab.id}:${tab.items.map((item) => item.productId).join(',')}`
})

watch(requestKey, async (key) => {
  if (!key) {
    matrix.value = null
    matrixPending.value = false
    matrixError.value = false
    return
  }
  const [categoryId, ids] = key.split(':')
  matrixPending.value = true
  matrixError.value = false
  try {
    const data: any = await $fetch(`${apiConfig.compare_products}?ids=${ids}&category_id=${categoryId}`)
    if (requestKey.value !== key) return
    matrix.value = data
    if (data?.max_per_category) compareStore.maxPerCategory = data.max_per_category
  } catch {
    if (requestKey.value === key) matrixError.value = true
  } finally {
    if (requestKey.value === key) matrixPending.value = false
  }
}, { immediate: true })

const products = computed(() => matrix.value?.products || [])

const trackStyle = computed(() => ({
  '--cols': String(Math.max(products.value.length, 1)),
}))

const visibleGroups = computed(() => {
  const groups = matrix.value?.groups || []
  const several = products.value.length >= 2
  return groups
    .map((group: any) => {
      const rows = !onlyDiff.value || !several
        ? group.rows || []
        : (group.rows || []).filter((row: any) => row.different)
      return { ...group, rows }
    })
    .filter((group: any) => group.rows.length)
})

function groupKey(group: any) {
  return String(group?.id ?? group?.name ?? 'none')
}

function isCollapsed(group: any) {
  return !!collapsed.value[groupKey(group)]
}

function toggleGroup(group: any) {
  const key = groupKey(group)
  collapsed.value = { ...collapsed.value, [key]: !collapsed.value[key] }
}

function cell(row: any, productId: number) {
  return row?.values?.[String(productId)] || { display: '—', is_best: false, empty: true }
}

function inCart(productId: number) {
  return (local_cart.value || []).some((item: any) => item?.id === productId)
}

async function exportAs(format: 'xlsx' | 'pdf') {
  if (!products.value.length || exportPending.value) return
  exportOpen.value = false
  exportPending.value = true
  try {
    const payload = {
      products: products.value,
      groups: visibleGroups.value,
      categoryName: activeTab.value?.name || '',
    }
    if (format === 'xlsx') await exportCompareXlsx(payload)
    else await exportComparePdf(payload)
  } catch (error: any) {
    compareStore.showMessage(
      error?.message === 'popup-blocked'
        ? 'Разрешите всплывающие окна, чтобы сохранить PDF'
        : 'Не удалось экспортировать сравнение',
    )
  } finally {
    exportPending.value = false
  }
}

function updateScrollArrows() {
  const el = headScroller.value
  if (!el) {
    canScrollLeft.value = false
    canScrollRight.value = false
    return
  }
  const max = el.scrollWidth - el.clientWidth
  canScrollLeft.value = el.scrollLeft > 2
  canScrollRight.value = max > 2 && el.scrollLeft < max - 2
}

function syncScroll(from: 'head' | 'body') {
  if (syncing || !headScroller.value || !bodyScroller.value) return
  syncing = true
  if (from === 'head') bodyScroller.value.scrollLeft = headScroller.value.scrollLeft
  else headScroller.value.scrollLeft = bodyScroller.value.scrollLeft
  syncing = false
  updateScrollArrows()
}

function onHeadScroll() {
  syncScroll('head')
}

function onBodyScroll() {
  syncScroll('body')
}

function scrollByDir(dir: -1 | 1) {
  const el = headScroller.value
  if (!el) return
  const card = el.querySelector('.compare-product') as HTMLElement | null
  const step = Math.round(card?.getBoundingClientRect().width || 250)
  const max = Math.max(0, el.scrollWidth - el.clientWidth)
  const next = Math.max(0, Math.min(max, Math.round(el.scrollLeft) + dir * step))
  syncing = true
  el.scrollLeft = next
  if (bodyScroller.value) bodyScroller.value.scrollLeft = next
  syncing = false
  updateScrollArrows()
}

watch(products, async (list) => {
  stuck.value = false
  canScrollLeft.value = false
  canScrollRight.value = false
  stickyObserver?.disconnect()
  if (!list.length) return
  await nextTick()
  updateScrollArrows()
  if (!stickySentinel.value) return
  stickyObserver = new IntersectionObserver(([entry]) => {
    stuck.value = !entry.isIntersecting
  })
  stickyObserver.observe(stickySentinel.value)
})

onMounted(() => {
  window.addEventListener('resize', updateScrollArrows, { passive: true })
})

onBeforeUnmount(() => {
  stickyObserver?.disconnect()
  window.removeEventListener('resize', updateScrollArrows)
})
</script>

<style scoped>
.compare-page {
  padding: 24px 0 80px;
}

.compare-nav ol {
  display: flex;
  gap: 8px;
  list-style: none;
  padding: 0;
  margin: 0 0 20px;
  color: #979797;
  font-size: 14px;
}

.compare-nav a {
  color: #272727;
  text-decoration: none;
}

.compare-head {
  position: relative;
  z-index: 650;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.compare-head h1 {
  margin: 0;
  font-size: 32px;
}

.compare-head-actions {
  display: flex;
  gap: 20px;
  align-items: center;
  flex-wrap: wrap;
}

.compare-action,
.compare-guest button,
.compare-tab,
.compare-group,
.compare-icon,
.compare-arrow,
.compare-export-menu button {
  border: 0;
  background: transparent;
  cursor: pointer;
  font: inherit;
}

.compare-action {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 24px;
  margin: 0;
  padding: 0 !important;
  color: #272727;
  text-decoration: none;
  line-height: 24px;
  font-size: 15px;
  font-weight: 400;
  white-space: nowrap;
  z-index: 1 !important;
  border-radius: 0 !important;
  box-sizing: border-box;
  vertical-align: middle;
}

.compare-action span {
  display: inline-block;
  line-height: 24px;
}

.compare-action svg {
  width: 18px;
  height: 18px;
  color: #9a9a9a;
  flex: 0 0 auto;
  display: block;
}

.compare-action:hover,
.compare-action:hover svg {
  color: #ce2e41;
  opacity: 1;
}

.compare-action:disabled {
  opacity: 0.55;
  cursor: wait;
}

.compare-export {
  position: relative;
  z-index: 50;
  display: inline-flex;
  align-items: center;
  height: 24px;
}

.compare-export-menu {
  position: absolute;
  top: calc(100% + 8px);
  left: 0;
  min-width: 180px;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  box-shadow: 0 10px 28px rgba(39, 39, 39, 0.12);
  padding: 6px;
  z-index: 700;
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.compare-export-menu button {
  text-align: left;
  padding: 10px 12px;
  border-radius: 8px !important;
  color: #272727;
  z-index: 1 !important;
}

.compare-export-menu button:hover {
  background: #f7f7f7;
  color: #ce2e41;
  opacity: 1;
}

.compare-guest {
  color: #666;
  margin: 0 0 16px;
}

.compare-guest button {
  color: #ce2e41;
  padding: 0;
}

.compare-empty {
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 12px;
  padding: 40px 24px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;

  p{
    margin: 0 auto;
    text-align: center;
  }
  a{
    max-width: 240px;
    border-radius: 200px;
    margin: 0 auto;
  }
}

.compare-tabs {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
  margin-bottom: 16px;
}

.compare-tab {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid #eee !important;
  background: #fff !important;
  border-radius: 20px;
  padding: 8px 12px;
  color: #272727;
}

.compare-tab.active {
  border-color: #ce2e41 !important;
  color: #ce2e41;
}

.compare-tab-close {
  width: 18px;
  height: 18px;
  line-height: 16px;
  text-align: center;
}

.compare-status {
  color: #666;
}

.compare-sentinel {
  height: 1px;
  margin-top: -1px;
}

.compare-sticky {
  position: sticky;
  top: 0;
  z-index: 600;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(39, 39, 39, 0.05);
}

@media (min-width: 980px) {
  .compare-sticky {
    top: 81px;
  }
}

.compare-arrow {
  position: absolute;
  top: 78px;
  z-index: 5;
  width: 40px;
  height: 40px;
  border-radius: 50% !important;
  background: rgba(255, 255, 255, 0.92) !important;
  border: 1px solid #ececec !important;
  box-shadow: 0 4px 16px rgba(39, 39, 39, 0.12);
  color: #272727;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 !important;
}

.compare-arrow:hover {
  background: #fff !important;
  color: #ce2e41;
  opacity: 1;
}

.compare-arrow-left {
  left: 8px;
}

.compare-arrow-right {
  right: 8px;
}

.compare-sticky.is-compact .compare-arrow {
  top: 36px;
}

.compare-sticky.is-compact {
  box-shadow: 0 10px 28px rgba(39, 39, 39, 0.12);
}

.compare-x {
  overflow-x: auto;
}

.compare-sticky .compare-x {
  scrollbar-width: none;
}

.compare-sticky .compare-x::-webkit-scrollbar {
  display: none;
}

.compare-track,
.compare-row {
  display: grid;
  grid-template-columns: repeat(var(--cols), 250px);
  width: max-content;
}

.compare-product {
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 16px 16px 14px;
  min-width: 0;
}

.compare-photo {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  height: 148px;
}

.compare-photo img {
  width: 140px;
  height: 140px;
  object-fit: contain;
}

.compare-name {
  color: #272727;
  text-decoration: none;
  font-weight: 650;
  font-size: 15px;
  line-height: 1.3;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
  min-height: 3.9em;
}

.compare-stock {
  margin: 0;
  color: #ce2e41;
  font-size: 13px;
}

.compare-buy {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-top: auto;
}

.compare-price {
  margin: 0;
  font-weight: 700;
  font-size: 18px;
  margin-right: auto;
}

.compare-icon {
  width: 36px;
  height: 36px;
  min-width: 36px;
  border: 1px solid #ececec !important;
  border-radius: 10px !important;
  background: #fafafa !important;
  color: #272727;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 0 !important;
  z-index: 1 !important;
}

.compare-icon:hover,
.compare-icon.is-in-cart {
  background: #ce2e41 !important;
  border-color: #ce2e41 !important;
  color: #fff;
}

.compare-sticky.is-compact .compare-photo {
  height: 72px;
}

.compare-sticky.is-compact .compare-photo img {
  width: 72px;
  height: 72px;
}

.compare-sticky.is-compact .compare-name {
  font-size: 13px;
  min-height: 0;
  -webkit-line-clamp: 2;
}

.compare-sticky.is-compact .compare-product {
  padding-top: 10px;
  padding-bottom: 10px;
  gap: 6px;
}

.compare-sticky.is-compact .compare-price {
  font-size: 16px;
}

.compare-specs {
  margin-top: 16px;
  background: #fff;
  border: 1px solid #f0f0f0;
  border-radius: 16px;
  padding: 8px 0 18px;
}

.compare-specs-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 16px;
  padding: 12px 16px 8px;
}

.compare-specs-head h2 {
  margin: 0;
  font-size: 22px;
}

.compare-switch {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #272727;
  font-size: 14px;
  white-space: nowrap;
}

.compare-switch-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ce2e41;
}

.compare-switch input {
  appearance: none;
  width: 40px;
  height: 22px;
  border-radius: 20px;
  background: #e6e6e6;
  position: relative;
  cursor: pointer;
  margin: 0;
}

.compare-switch input::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 18px;
  height: 18px;
  border-radius: 50%;
  background: #fff;
  transition: left 0.15s ease;
}

.compare-switch input:checked {
  background: #ce2e41;
}

.compare-switch input:checked::after {
  left: 20px;
}

.compare-x-body {
  padding-bottom: 4px;
}

.compare-row {
  align-items: stretch;
}

.compare-cell {
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 6px;
  padding: 10px 16px 14px;
  min-width: 0;
}

.compare-cell.is-first {
  justify-content: flex-start;
}

.compare-spec-name {
  display: flex;
  align-items: center;
  gap: 6px;
  color: #979797;
  font-size: 13px;
  line-height: 1.3;
  min-height: 18px;
}

.compare-spec-value {
  color: #272727;
  font-size: 15px;
  line-height: 1.35;
}

.compare-cell.is-best .compare-spec-value {
  color: #ce2e41;
  font-weight: 650;
}

.compare-spec-value small {
  display: block;
  margin-top: 2px;
  color: #ce2e41;
  font-size: 12px;
  font-weight: 600;
}

.compare-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #ce2e41;
  flex: 0 0 auto;
}

.compare-group-bar {
  position: sticky;
  left: 0;
  width: max-content;
  max-width: 100%;
  padding: 16px 16px 4px;
}

.compare-group {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 0;
  border-radius: 0 !important;
  font-size: 16px;
  font-weight: 700;
  color: #272727;
  z-index: 1 !important;
}

@media (max-width: 720px) {
  .compare-head h1,
  .compare-specs-head h2 {
    font-size: 22px;
  }

  .compare-specs-head {
    align-items: flex-start;
    flex-direction: column;
  }

  .compare-track,
  .compare-row {
    grid-template-columns: repeat(var(--cols), 210px);
  }
}
</style>
