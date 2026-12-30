<template>
  <section
    v-if="products.length"
    class="pp06 content"
    id="popular8"
    aria-label="Популярные товары"
  >
    <div class="pp-head">
      <h2>Популярные товары</h2>
      <div class="pp-tools">
        <NuxtLink class="pp-more" to="/catalog">
          Все товары
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">
            <path d="M3 12h17m-7-7 7 7-7 7" />
          </svg>
        </NuxtLink>
      </div>
    </div>

    <div class="pp-cards">
      <article
        v-for="item in products"
        :key="item.id"
        class="pp-card"
        :data-pid="item.id"
      >
        <div class="pp-title">
          <div class="pp-tagrow">
            <div class="pp-brand">{{ item.brand || item.manufacturer || 'Каталог' }}</div>
            <div class="pp-flags">
              <span v-if="item.hit" class="pp-flag pp-hit">Хит</span>
              <span v-if="item.sale || hasDiscount(item)" class="pp-flag pp-promo">Акция</span>
            </div>
          </div>
          <h3>
            <NuxtLink :to="`/product/${item.slug}/`">{{ item.name }}</NuxtLink>
          </h3>
          <div v-if="item.kind" class="pp-kind">{{ item.kind }}</div>
        </div>

        <button
          class="pp-photo"
          type="button"
          :aria-label="`Быстрый просмотр · ${item.name}`"
          aria-haspopup="dialog"
          @click="openQuick(item)"
        >
          <img
            v-if="item.image"
            class="pp-img"
            :src="item.image"
            :alt="item.name"
            decoding="async"
          >
        </button>

        <button
          class="pp-preview"
          type="button"
          aria-haspopup="dialog"
          :aria-label="`Быстрый просмотр · ${item.name}`"
          @click="openQuick(item)"
        >
          <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">
            <path d="M2 12S5.4 5 12 5s10 7 10 7-3.4 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          Быстрый просмотр
        </button>

        <dl v-if="item.specs.length" class="pp-params">
          <div v-for="spec in item.specs" :key="`${item.id}-${spec.label}`">
            <dt>{{ spec.label }}</dt>
            <dd>{{ spec.value }}</dd>
          </div>
        </dl>

        <div class="pp-picker">
          <div class="pp-count-label">Количество<span>{{ item.countLabel }}</span></div>
          <span class="pp-short">Количество, {{ item.unit }}</span>
          <div class="pp-step">
            <button
              type="button"
              :aria-label="`Уменьшить количество · ${item.name}`"
              @click="changeDraft(item, -1)"
            >
              <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">
                <path d="M5 12h14" />
              </svg>
            </button>
            <input
              type="text"
              inputmode="numeric"
              enterkeyhint="done"
              autocomplete="off"
              maxlength="6"
              pattern="[0-9]{1,5}"
              :value="draftValue(item)"
              :aria-label="`Количество, ${item.unit} · ${item.name}`"
              :aria-invalid="invalidQty[item.id] ? 'true' : undefined"
              @focus="($event.target as HTMLInputElement).select()"
              @input="onQtyInput(item, $event)"
              @blur="commitQty(item, $event)"
              @keydown.enter.prevent="($event.target as HTMLInputElement).blur()"
              @keydown.up.prevent="changeDraft(item, 1)"
              @keydown.down.prevent="changeDraft(item, -1)"
            >
            <button
              type="button"
              :aria-label="`Увеличить количество · ${item.name}`"
              @click="changeDraft(item, 1)"
            >
              <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">
                <path d="M5 12h14M12 5v14" />
              </svg>
            </button>
          </div>
        </div>

        <div class="pp-bar">
          <div class="pp-value" :class="{ 'pp-sale': hasDiscount(item) }">
            <template v-if="hasDiscount(item)">
              <div class="pp-old">
                <s>{{ formatPrice(basePrice(item)) }} ₽</s>
                <b>−{{ discountPercent(item) }}%</b>
              </div>
              <div class="pp-now">
                <strong>{{ formatPrice(listingPrice(item)) }} ₽</strong>
                <span>/ {{ item.unit }}</span>
              </div>
            </template>
            <template v-else-if="hasPrice(item)">
              <div class="pp-per">{{ item.perLabel }}</div>
              <strong>{{ formatPrice(listingPrice(item)) }} ₽</strong>
            </template>
            <template v-else>
              <div class="pp-per">{{ item.perLabel }}</div>
              <strong>По запросу</strong>
            </template>
          </div>
          <button
            type="button"
            class="pp-buy"
            :class="{ 'is-in': cartQty(item) > 0 }"
            :aria-label="`${cartQty(item) > 0 ? 'В корзине' : 'В корзину'} · ${item.name}`"
            :disabled="addingId === item.id"
            @click="onBuy(item)"
          >
            <span>{{ cartQty(item) > 0 ? 'В корзине' : 'В корзину' }}</span>
            <svg aria-hidden="true" focusable="false" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">
              <path d="M3 12h17m-7-7 7 7-7 7" />
            </svg>
          </button>
        </div>
      </article>
    </div>

    <p class="pp-sr" role="status" aria-live="polite" aria-atomic="true">{{ statusMessage }}</p>

    <dialog
      ref="dialogRef"
      class="pp-dialog"
      :data-mode="dialogMode"
      :aria-label="dialogTitle"
      @click="onDialogClick"
      @close="onDialogClose"
    >
      <div class="pp-top">
        <h2 class="pp-dialog-title">
          <span v-if="dialogMode === 'added' || dialogMode === 'cart'" class="pp-tick">
            <svg v-if="dialogMode === 'added'" aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
              <path d="M4 12l5 5L20 6" />
            </svg>
            <svg v-else aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">
              <path d="M2 4h3l3.5 12H19M6 7h16l-3 6H8" />
              <circle cx="9" cy="20" r="1" />
              <circle cx="18" cy="20" r="1" />
            </svg>
          </span>
          <svg v-else-if="dialogMode === 'quick'" aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">
            <path d="M2 12S5.4 5 12 5s10 7 10 7-3.4 7-10 7S2 12 2 12Z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          {{ dialogTitle }}
        </h2>
        <button type="button" class="pp-x" aria-label="Закрыть" @click="closeDialog">
          <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
            <path d="M5 5l14 14M19 5 5 19" />
          </svg>
        </button>
      </div>

      <div class="pp-content">
        <div v-if="dialogMode === 'quick' && dialogProduct" class="pp-detail" :data-pid="dialogProduct.id">
          <div class="pp-hero">
            <img v-if="dialogProduct.image" class="pp-img" :src="dialogProduct.image" :alt="dialogProduct.name">
          </div>
          <div>
            <div class="pp-tagrow">
              <div class="pp-brand">{{ dialogProduct.brand || dialogProduct.manufacturer || 'Каталог' }}</div>
              <div class="pp-flags">
                <span v-if="dialogProduct.hit" class="pp-flag pp-hit">Хит</span>
                <span v-if="dialogProduct.sale || hasDiscount(dialogProduct)" class="pp-flag pp-promo">Акция</span>
              </div>
            </div>
            <h3>
              <NuxtLink :to="`/product/${dialogProduct.slug}/`" @click="closeDialog">{{ dialogProduct.name }}</NuxtLink>
            </h3>
            <div v-if="dialogProduct.kind" class="pp-kind">{{ dialogProduct.kind }}</div>
            <dl class="pp-params">
              <div v-for="spec in dialogProduct.specs" :key="`quick-${spec.label}`">
                <dt>{{ spec.label }}</dt>
                <dd>{{ spec.value }}</dd>
              </div>
              <div>
                <dt>Цена</dt>
                <dd>
                  <span class="pp-price-label">
                    <template v-if="hasDiscount(dialogProduct)">
                      <s>{{ formatPrice(basePrice(dialogProduct)) }} ₽</s>
                      <span class="pp-discount">−{{ discountPercent(dialogProduct) }}%</span>
                    </template>
                    <strong v-if="hasPrice(dialogProduct)">{{ formatPrice(listingPrice(dialogProduct)) }} ₽ / {{ dialogProduct.unit }}</strong>
                    <template v-else>Цена по запросу</template>
                  </span>
                </dd>
              </div>
            </dl>
            <div class="pp-picker">
              <span class="pp-short">Количество, {{ dialogProduct.unit }}</span>
              <div class="pp-step">
                <button type="button" :aria-label="`Уменьшить количество · ${dialogProduct.name}`" @click="changeDraft(dialogProduct, -1)">
                  <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M5 12h14" /></svg>
                </button>
                <input
                  type="text"
                  inputmode="numeric"
                  :value="draftValue(dialogProduct)"
                  :aria-label="`Количество, ${dialogProduct.unit} · ${dialogProduct.name}`"
                  @focus="($event.target as HTMLInputElement).select()"
                  @input="onQtyInput(dialogProduct, $event)"
                  @blur="commitQty(dialogProduct, $event)"
                >
                <button type="button" :aria-label="`Увеличить количество · ${dialogProduct.name}`" @click="changeDraft(dialogProduct, 1)">
                  <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M5 12h14M12 5v14" /></svg>
                </button>
              </div>
            </div>
            <div class="pp-checkout">
              <div>
                <small>Итого</small>
                <strong>{{ lineTotalLabel(dialogProduct) }}</strong>
              </div>
              <button type="button" class="pp-action" :disabled="addingId === dialogProduct.id" @click="onBuy(dialogProduct)">
                <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none">
                  <path d="M2 4h3l3.5 12H19M6 7h16l-3 6H8" />
                  <circle cx="9" cy="20" r="1" />
                  <circle cx="18" cy="20" r="1" />
                </svg>
                {{ cartQty(dialogProduct) > 0 ? 'В корзине' : 'В корзину' }}
              </button>
            </div>
            <p v-if="!hasPrice(dialogProduct)" class="pp-message">Менеджер уточнит цену до подтверждения заказа.</p>
          </div>
        </div>

        <template v-else-if="dialogMode === 'added' && dialogProduct">
          <div class="pp-cartrow" :data-pid="dialogProduct.id">
            <div class="pp-line">
              <div class="pp-hero">
                <img v-if="dialogProduct.image" class="pp-img" :src="dialogProduct.image" :alt="dialogProduct.name">
              </div>
              <div class="pp-line-main">
                <div class="pp-product-name">
                  <h3>{{ dialogProduct.name }}</h3>
                </div>
                <p class="pp-message">{{ specLine(dialogProduct) }}</p>
                <span class="pp-price-label">
                  <strong v-if="hasPrice(dialogProduct)">{{ formatPrice(listingPrice(dialogProduct)) }} ₽ / {{ dialogProduct.unit }}</strong>
                  <template v-else>Цена по запросу</template>
                </span>
              </div>
            </div>
            <div class="pp-picker">
              <span class="pp-line-total">{{ lineTotalLabel(dialogProduct) }}</span>
              <div class="pp-step">
                <button type="button" :aria-label="`Уменьшить количество · ${dialogProduct.name}`" @click="changeCartLine(dialogProduct, -1)">
                  <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M5 12h14" /></svg>
                </button>
                <input type="text" inputmode="numeric" :value="draftValue(dialogProduct)" :aria-label="`Количество, ${dialogProduct.unit} · ${dialogProduct.name}`" @input="onQtyInput(dialogProduct, $event)" @blur="commitQty(dialogProduct, $event)">
                <button type="button" :aria-label="`Увеличить количество · ${dialogProduct.name}`" @click="changeCartLine(dialogProduct, 1)">
                  <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M5 12h14M12 5v14" /></svg>
                </button>
              </div>
            </div>
          </div>
          <p v-if="cartPositions > 1" class="pp-message">Позиций в корзине: {{ cartPositions }}</p>
          <div class="pp-total">
            <span>{{ cartTotalCaption }}</span>
            <strong>{{ cartTotalLabel }}</strong>
          </div>
          <div class="pp-actions">
            <button type="button" class="pp-action is-muted" @click="closeDialog">Продолжить покупки</button>
            <NuxtLink class="pp-action" to="/cart" @click="closeDialog">
              Перейти в корзину
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-7-7 7 7-7 7" /></svg>
            </NuxtLink>
          </div>
        </template>

        <template v-else-if="dialogMode === 'cart'">
          <p v-if="!cartLines.length" class="pp-empty">В корзине пока нет товаров.</p>
          <div v-for="line in cartLines" :key="line.id" class="pp-cartrow" :data-pid="line.id">
            <div class="pp-line">
              <div class="pp-hero">
                <img v-if="line.image" class="pp-img" :src="line.image" :alt="line.name">
              </div>
              <div class="pp-line-main">
                <div class="pp-product-name">
                  <h3>{{ line.name }}</h3>
                  <button type="button" class="pp-remove" :aria-label="`Убрать из корзины · ${line.name}`" @click="removeLine(line)">
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round">
                      <path d="M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7" />
                    </svg>
                  </button>
                </div>
                <p class="pp-message">{{ specLine(line) }}</p>
                <span class="pp-price-label">
                  <strong v-if="hasPrice(line)">{{ formatPrice(listingPrice(line)) }} ₽ / {{ line.unit }}</strong>
                  <template v-else>Цена по запросу</template>
                </span>
              </div>
            </div>
            <div class="pp-picker">
              <span class="pp-line-total">{{ lineTotalLabel(line) }}</span>
              <div class="pp-step">
                <button type="button" :aria-label="`Уменьшить количество · ${line.name}`" @click="changeCartLine(line, -1)">
                  <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M5 12h14" /></svg>
                </button>
                <input type="text" inputmode="numeric" :value="draftValue(line)" :aria-label="`Количество · ${line.name}`" @input="onQtyInput(line, $event)" @blur="commitQty(line, $event)">
                <button type="button" :aria-label="`Увеличить количество · ${line.name}`" @click="changeCartLine(line, 1)">
                  <svg aria-hidden="true" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M5 12h14M12 5v14" /></svg>
                </button>
              </div>
            </div>
          </div>
          <div v-if="cartLines.length" class="pp-total">
            <span>{{ cartTotalCaption }}</span>
            <strong>{{ cartTotalLabel }}</strong>
          </div>
          <p v-if="unpricedCartItems" class="pp-message">
            {{ pricedCartTotal ? 'Позиции без цены не входят в сумму. Их стоимость уточнит менеджер.' : 'Менеджер уточнит цену до подтверждения заказа.' }}
          </p>
          <div class="pp-actions">
            <button type="button" class="pp-action is-muted" @click="closeDialog">Продолжить покупки</button>
            <NuxtLink v-if="cartLines.length" class="pp-action" to="/cart" @click="closeDialog">
              Перейти в корзину
              <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="M3 12h17m-7-7 7 7-7 7" /></svg>
            </NuxtLink>
          </div>
        </template>
      </div>
    </dialog>

    <CatalogProductQuickViewModal
      v-if="quickViewProduct"
      v-model="quickViewOpen"
      :product_item="quickViewProduct"
    />
  </section>
</template>

<script lang="ts" setup>
import { apiConfig } from '~/api/api'
import { authAxios } from '@/composables/authAxiosSettings'
import { pickListingProduct, readNuxtPayload } from '~/utils/catalogPage'
import { formatPrice } from '~/utils/formatPrice'
import { isPriceOnRequest } from '~/utils/productPrice'
import { pickProductDetail } from '~/utils/productDetailPayload'
import { useAuthStore } from '@/stores/auth'

type Spec = { label: string, value: string }
type PopularProduct = {
  id: number
  name: string
  slug: string
  article: string
  image: string | null
  price: number | string | null
  discount: number | string | null
  price_on_request: boolean
  hit: boolean
  sale: boolean
  brand: string
  manufacturer: string
  kind: string
  specs: Spec[]
  attributes: Spec[]
  unit: string
  countLabel: string
  perLabel: string
}

const QTY_LIMIT = 99999
const store = useAuthStore()
const { local_cart, isAuthenticated, accessToken, load_add_to_cart } = storeToRefs(store)
const newAxios = authAxios()

const drafts = reactive<Record<number, number>>({})
const invalidQty = reactive<Record<number, boolean>>({})
const addingId = ref<number | null>(null)
const statusMessage = ref('')
const dialogRef = ref<HTMLDialogElement | null>(null)
const dialogMode = ref<'quick' | 'added' | 'cart' | ''>('')
const dialogProductId = ref<number | null>(null)
const quickViewOpen = ref(false)
const quickViewProduct = ref<Record<string, any> | null>(null)
let returnFocus: HTMLElement | null = null

function characteristicRows(detail: any): Spec[] {
  const values = Array.isArray(detail?.dynamic_parameter_values) ? detail.dynamic_parameter_values : []
  return values.map((item: any) => {
    const label = String(item?.dynamic_parameter?.name || item?.dynamic_parameter || '').trim()
    const unit = String(item?.info?.name || '').trim()
    const raw = String(item?.value ?? '').trim()
    const value = [raw, unit && unit.toLowerCase() !== 'пусто' ? unit : ''].filter(Boolean).join(' ')
    return { label, value }
  }).filter((item: Spec) => item.label && item.value && item.value.toLowerCase() !== 'пусто')
}

function inferUnit(name: string, specs: Spec[]) {
  const form = specs.find(item => /форма выпуска/i.test(item.label))?.value.toLowerCase() || ''
  const haystack = `${name} ${form}`.toLowerCase()
  if (/упак|шт\/уп|\/уп/.test(haystack)) {
    return { unit: 'уп.', countLabel: 'упаковок', perLabel: 'За упаковку' }
  }
  if (/рулон|рул\./.test(haystack)) {
    return { unit: 'рул.', countLabel: 'рулонов', perLabel: 'За рулон' }
  }
  if (/лист/.test(haystack)) {
    return { unit: 'лист.', countLabel: 'листов', perLabel: 'За лист' }
  }
  return { unit: 'шт.', countLabel: 'штук', perLabel: 'За штуку' }
}

function specNumber(value: string) {
  return String(value || '').replace(/[^\d,.]/g, '')
}

function specUnit(value: string) {
  const match = String(value || '').trim().match(/[^\d\s,.]+$/)
  return match ? match[0] : ''
}

function pickSpecs(detail: any, listing: { article?: string }): Spec[] {
  const rows = characteristicRows(detail)
  const byLabel = new Map(rows.map(row => [row.label.toLowerCase(), row]))
  const picked: Spec[] = []
  const size = byLabel.get('размер') || byLabel.get('габариты')
  const length = byLabel.get('длина')
  const width = byLabel.get('ширина')
  if (size) {
    picked.push({ label: 'Размер', value: size.value })
  } else if (length && width) {
    const unit = specUnit(length.value) || specUnit(width.value)
    picked.push({
      label: 'Размер',
      value: `${specNumber(length.value)} × ${specNumber(width.value)}${unit ? ` ${unit}` : ''}`.trim(),
    })
  }
  const thickness = byLabel.get('толщина')
  if (thickness) picked.push({ label: 'Толщина', value: thickness.value })
  const pack = byLabel.get('количество в упаковке') || byLabel.get('в упаковке')
  if (pack) picked.push({ label: 'В упаковке', value: pack.value })
  const skip = new Set([
    'форма выпуска', 'серия', 'страна производитель', 'форма', 'материал',
    'длина', 'ширина', 'размер', 'габариты', 'толщина', 'количество в упаковке', 'в упаковке',
  ])
  for (const row of rows) {
    if (picked.length >= 3) break
    if (skip.has(row.label.toLowerCase())) continue
    if (picked.some(item => item.label === row.label)) continue
    picked.push(row)
  }
  if (picked.length) return picked.slice(0, 3)
  if (listing.article) return [{ label: 'Артикул', value: listing.article }]
  return []
}

function mapProduct(listing: any, detail: any): PopularProduct | null {
  if (!listing?.id) return null
  const attributes = characteristicRows(detail)
  const specs = pickSpecs(detail, listing)
  const units = inferUnit(listing.name || '', attributes)
  const manufacturer = listing.manufacturer || ''
  return {
    id: listing.id,
    name: listing.name || '',
    slug: listing.slug || '',
    article: listing.article || '',
    image: listing.image || detail?.image || null,
    price: listing.price ?? detail?.price ?? null,
    discount: listing.discount ?? detail?.discount ?? null,
    price_on_request: !!(listing.price_on_request || detail?.price_on_request),
    hit: !!listing.hit,
    sale: !!listing.sale,
    brand: listing.brand || '',
    manufacturer,
    kind: manufacturer || listing.article || '',
    specs,
    attributes,
    ...units,
  }
}

const { data } = await useAsyncData(
  'home-popular-products-attrs',
  async () => {
    const payload = await $fetch<any>(apiConfig.get_products, {
      query: { page_size: 100 },
    })
    const results = Array.isArray(payload) ? payload : (payload?.results || [])
    const mapped = results.map((product: any) => {
      const listing = pickListingProduct(product)
      if (!listing) return null
      return {
        ...listing,
        brand: product?.brand?.name || '',
        manufacturer: product?.manufacturer?.name || '',
      }
    }).filter(Boolean)
    const hits = mapped.filter((item: any) => item.hit)
    const selected = (hits.length ? hits : mapped).slice(0, 5)
    return Promise.all(selected.map(async (listing: any) => {
      try {
        const raw = await $fetch(`${apiConfig.product_ditails}${encodeURIComponent(listing.slug)}/`)
        return mapProduct(listing, pickProductDetail(raw))
      } catch {
        return mapProduct(listing, null)
      }
    })).then(items => items.filter(Boolean))
  },
  { getCachedData: readNuxtPayload },
)

const products = computed<PopularProduct[]>(() => (data.value || []) as PopularProduct[])

const productById = computed(() => {
  const map = new Map<number, PopularProduct>()
  for (const item of products.value) map.set(item.id, item)
  return map
})

function cartItemById(id: number) {
  return local_cart.value.find((entry: any) => Number(entry?.id) === Number(id))
}

function asProduct(source: any): PopularProduct {
  const known = productById.value.get(Number(source?.id))
  if (known) return known
  const specs = source?.article ? [{ label: 'Артикул', value: source.article }] : []
  const units = inferUnit(source?.name || '', specs)
  return {
    id: Number(source?.id),
    name: source?.name || source?.info?.name || '',
    slug: source?.slug || source?.info?.slug || '',
    article: source?.article || '',
    image: source?.image || source?.info?.image || null,
    price: source?.price ?? source?.info?.price ?? null,
    discount: source?.discount ?? source?.info?.discount ?? null,
    price_on_request: !!(source?.price_on_request || source?.info?.price_on_request),
    hit: !!source?.hit,
    sale: !!source?.sale,
    brand: source?.brand?.name || source?.brand || '',
    manufacturer: source?.manufacturer?.name || '',
    kind: source?.article || '',
    specs,
    attributes: Array.isArray(source?.attributes) ? source.attributes : specs,
    ...units,
  }
}

const cartLines = computed(() => local_cart.value.map((entry: any) => asProduct(entry)))
const cartPositions = computed(() => local_cart.value.length)
const dialogProduct = computed(() => {
  if (!dialogProductId.value) return null
  return productById.value.get(dialogProductId.value) || cartLines.value.find(item => item.id === dialogProductId.value) || null
})
const dialogTitle = computed(() => {
  if (dialogMode.value === 'quick') return 'Быстрый просмотр'
  if (dialogMode.value === 'added') return 'Добавлено в корзину'
  if (dialogMode.value === 'cart') return 'Корзина'
  return 'Просмотр товара и корзина'
})

function basePrice(item: any) {
  return Math.round(Number(item?.price) || 0)
}

function listingPrice(item: any) {
  const price = basePrice(item)
  const discount = Number(item?.discount) || 0
  if (price > 0 && discount > 0) return Math.round(price - (price * discount) / 100)
  return price
}

function hasPrice(item: any) {
  return !isPriceOnRequest(item) && listingPrice(item) > 0
}

function hasDiscount(item: any) {
  return hasPrice(item) && Number(item?.discount) > 0 && listingPrice(item) < basePrice(item)
}

function discountPercent(item: any) {
  const discount = Number(item?.discount) || 0
  if (discount > 0) return Math.round(discount)
  const old = basePrice(item)
  const now = listingPrice(item)
  if (old > now && old > 0) return Math.round((old - now) * 100 / old)
  return 0
}

function cartQty(item: any) {
  return Number(cartItemById(item?.id)?.quantity) || 0
}

function draftValue(item: any) {
  const id = Number(item?.id)
  if (cartQty(item) > 0) return cartQty(item)
  return drafts[id] || 1
}

function validQty(n: number) {
  return Number.isInteger(n) && n >= 1 && n <= QTY_LIMIT
}

function readQty(value: string) {
  return /^\d{1,5}$/.test(value) ? Number(value) : NaN
}

function ensureDraft(item: any) {
  const id = Number(item?.id)
  if (!id) return
  if (cartQty(item) > 0) drafts[id] = cartQty(item)
  else if (!drafts[id]) drafts[id] = 1
}

async function persistQty(productId: number, quantity: number) {
  if (!accessToken.value && !isAuthenticated.value) {
    const cartItem = cartItemById(productId)
    if (cartItem) cartItem.quantity = quantity
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(local_cart.value))
    }
    return
  }
  try {
    await newAxios.post('carts/add/', { id: productId, quantity })
    const cartItem = cartItemById(productId)
    if (cartItem) cartItem.quantity = quantity
  } catch {
    const cartItem = cartItemById(productId)
    if (cartItem) cartItem.quantity = quantity
  }
}

async function setQuantity(item: any, quantity: number, syncCart = false) {
  const id = Number(item?.id)
  if (!id || !validQty(quantity)) return
  drafts[id] = quantity
  invalidQty[id] = false
  if (syncCart || cartQty(item) > 0) {
    await persistQty(id, quantity)
  }
}

async function changeDraft(item: any, delta: number) {
  const next = draftValue(item) + delta
  if (next < 1) {
    statusMessage.value = 'Минимум одна единица.'
    return
  }
  if (!validQty(next)) {
    statusMessage.value = 'Доступно до 99 999 единиц.'
    return
  }
  await setQuantity(item, next)
}

async function changeCartLine(item: any, delta: number) {
  const next = draftValue(item) + delta
  if (next < 1) {
    await removeLine(item)
    return
  }
  await setQuantity(item, next, true)
}

function onQtyInput(item: any, event: Event) {
  const field = event.target as HTMLInputElement
  const n = readQty(field.value)
  const id = Number(item?.id)
  if (validQty(n)) {
    invalidQty[id] = false
    drafts[id] = n
    if (cartQty(item) > 0) persistQty(id, n)
  } else {
    invalidQty[id] = true
  }
}

async function commitQty(item: any, event: Event) {
  const field = event.target as HTMLInputElement
  const n = readQty(field.value)
  if (validQty(n)) await setQuantity(item, n, cartQty(item) > 0)
  else {
    statusMessage.value = 'Введите целое количество от 1 до 99 999.'
    field.value = String(draftValue(item))
  }
  invalidQty[Number(item?.id)] = false
}

async function addProduct(item: any) {
  if (!item?.id || addingId.value) return
  addingId.value = item.id
  try {
    await store.addToCart({
      id: item.id,
      name: item.name,
      slug: item.slug,
      article: item.article,
      image: item.image,
      price: item.price,
      discount: item.discount,
      price_on_request: item.price_on_request,
      hit: item.hit,
      sale: item.sale,
    }, draftValue(item), true)
    load_add_to_cart.value = false
    dialogProductId.value = item.id
    await showDialog('added', item.id)
  } finally {
    addingId.value = null
  }
}

async function onBuy(item: any) {
  if (invalidQty[item.id]) {
    statusMessage.value = 'Введите целое количество от 1 до 99 999.'
    return
  }
  if (cartQty(item) > 0) {
    await showDialog('cart')
    return
  }
  await addProduct(item)
}

async function removeLine(item: any) {
  if (!item?.id) return
  await store.removeFromCart(item.id)
  drafts[item.id] = 1
  statusMessage.value = `Убрали из корзины: ${item.name}`
  if (dialogMode.value === 'added') await showDialog('cart')
}

function specLine(item: PopularProduct) {
  if (item.specs.length) return item.specs.map(spec => spec.value).join(' · ')
  return item.article || item.kind || ''
}

function lineTotalLabel(item: any) {
  if (!hasPrice(item)) return `Количество, ${item.unit || 'шт.'}`
  return `${formatPrice(listingPrice(item) * draftValue(item))} ₽`
}

const pricedCartTotal = computed(() =>
  cartLines.value.reduce((sum, item) => sum + (hasPrice(item) ? listingPrice(item) * cartQty(item) : 0), 0),
)
const unpricedCartItems = computed(() => cartLines.value.filter(item => !hasPrice(item)).length)
const cartTotalCaption = computed(() =>
  unpricedCartItems.value && pricedCartTotal.value ? 'Сумма без позиций по запросу' : 'Итого',
)
const cartTotalLabel = computed(() =>
  unpricedCartItems.value && !pricedCartTotal.value ? 'Цена уточняется' : `${formatPrice(pricedCartTotal.value)} ₽`,
)

async function showDialog(mode: 'quick' | 'added' | 'cart', id?: number) {
  if (typeof document === 'undefined') return
  if (!dialogRef.value?.open) returnFocus = document.activeElement as HTMLElement
  dialogMode.value = mode
  if (id) dialogProductId.value = id
  await nextTick()
  const dialog = dialogRef.value
  if (!dialog) return
  if (!dialog.open) dialog.showModal()
  document.documentElement.style.overflow = 'hidden'
  dialog.scrollTop = 0
}

async function openQuick(item: PopularProduct) {
  ensureDraft(item)
  quickViewProduct.value = {
    id: item.id,
    name: item.name,
    slug: item.slug,
    article: item.article,
    image: item.image,
    price: item.price,
    discount: item.discount,
    price_on_request: item.price_on_request,
    hit: item.hit,
    sale: item.sale,
    brand: item.brand,
  }
  await nextTick()
  quickViewOpen.value = true
}

function closeDialog() {
  dialogRef.value?.close()
}

function onDialogClose() {
  dialogMode.value = ''
  dialogProductId.value = null
  document.documentElement.style.overflow = ''
  if (returnFocus?.isConnected) returnFocus.focus({ preventScroll: true })
}

function onDialogClick(event: MouseEvent) {
  const dialog = dialogRef.value
  if (!dialog || event.target !== dialog) return
  const rect = dialog.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
    dialog.close()
  }
}

watch(products, (list) => {
  for (const item of list) ensureDraft(item)
}, { immediate: true })

watch(local_cart, () => {
  for (const item of products.value) {
    if (cartQty(item) > 0) drafts[item.id] = cartQty(item)
  }
  for (const line of cartLines.value) {
    if (cartQty(line) > 0) drafts[line.id] = cartQty(line)
  }
}, { deep: true })
</script>

<style scoped>
.pp06 {
  --pp-ink:#21252b; --pp-muted:#595e65; --pp-red:#cc1836;
  --pp-line:#e4e6e9; --pp-dark:#252d37; --pp-pink:#fce9ec; --pp-green:#117454;
  container: polus-products / inline-size;
  color: var(--pp-ink);
  text-align: left;
  color-scheme: light;
  font: 400 17px/1.38 "GT Eesti Pro Text", Arial, sans-serif;
  padding: 38px 0 42px;
  scroll-margin-top: 90px;
}
.pp06, .pp06 *, .pp06 *::before, .pp06 *::after { box-sizing: border-box; }
.pp06 :where(h2, h3, p, dl, dd, dt) { margin: 0; padding: 0; }
.pp06 [hidden] { display: none !important; }
.pp06 :is(button, input, a) { font: inherit; color: inherit; letter-spacing: inherit; touch-action: manipulation; }
.pp06 :is(button, a) { cursor: pointer; text-decoration: none; transition: background-color .15s, color .15s, border-color .15s; }
.pp06 button {
  appearance: none;
  background: none;
  padding: 0;
  border: 0;
  box-shadow: none;
  margin: 0;
  line-height: inherit;
  z-index: auto !important;
  opacity: 1;
}
.pp06 :focus-visible { outline: 3px solid #1473b9; outline-offset: 2px; }
.pp06 svg { width: 21px; height: 21px; flex: none; vertical-align: middle; }
.pp06 .pp-sr { position: absolute; width: 1px; height: 1px; clip-path: inset(50%); overflow: hidden; white-space: nowrap; }
.pp06 .pp-head, .pp06 .pp-tools, .pp06 .pp-more, .pp06 .pp-photo,
.pp06 .pp-preview, .pp06 .pp-params > div, .pp06 .pp-picker, .pp06 .pp-step, .pp06 .pp-step button,
.pp06 .pp-bar, .pp06 .pp-old, .pp06 .pp-now, .pp06 .pp-buy { display: flex; align-items: center; }
.pp06 .pp-head { justify-content: space-between; gap: 10px; flex-wrap: wrap; margin-bottom: 18px; }
.pp06 h2 { font-size: 32px; line-height: 1.08; letter-spacing: -.032em; font-weight: 700; color: #212227; }
.pp06 .pp-tools { gap: 22px; }
.pp06 .pp-more { color: var(--pp-red); font-weight: 500; gap: 7px; white-space: nowrap; min-height: 38px; }
.pp06 .pp-cards { display: grid; grid-template-columns: repeat(5, minmax(0, 1fr)); gap: 14px; }
.pp06 .pp-card { display: flex; flex-direction: column; min-width: 0; border-radius: 15px; overflow: hidden; background: white; color: #212227; border: 1px solid var(--pp-line); line-height: 1.15; }
.pp06 .pp-title { padding: 13px 15px 0; }
.pp06 .pp-brand { font-size: 11.6px; font-weight: 500; text-transform: uppercase; letter-spacing: .06em; color: #606770; margin-bottom: 3px; }
.pp06 .pp-card h3 { font-size: 21px; letter-spacing: -.023em; font-weight: 700; line-height: 1.13; overflow-wrap: anywhere; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; min-height: 3.39em; }
.pp06 .pp-card h3 a:hover { color: var(--pp-red); }
.pp06 .pp-kind { margin-top: 3px; font-size: 15px; color: var(--pp-muted); min-height: 1.15em; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.pp06 .pp-photo { position: relative; justify-content: center; width: 100%; height: 142px; overflow: hidden; flex: none; }
.pp06 .pp-photo:focus-visible { outline-offset: -4px; }
.pp06 .pp-img { display: block; object-fit: contain; }
.pp06 .pp-photo .pp-img { width: 100%; height: 100%; padding: 8px 12px; transition: transform .22s; }
.pp06 .pp-preview { justify-content: center; gap: 7px; border-radius: 35px; border: 1px solid #dfe3e6; background: white; padding: 8px 13px; font-size: 14px; line-height: 18px; font-weight: 500; margin: auto auto 7px; }
.pp06 .pp-preview svg { color: var(--pp-red); width: 18px; height: 18px; }
.pp06 .pp-params { margin: 0 16px; font-size: 15px; }
.pp06 .pp-params > div { padding: 6px 0; border-top: 1px solid #e9ebee; justify-content: space-between; gap: 4px; color: var(--pp-muted); }
.pp06 .pp-params dd { font-weight: 500; text-align: right; color: #212227; }
.pp06 .pp-picker { margin: 0 13px; padding: 7px 0 0; border-top: 1px solid #e9ebee; justify-content: space-between; gap: 4px; color: #303740; font-size: 14.5px; font-weight: 500; }
.pp06 .pp-count-label span { display: block; font-size: 14px; color: #606871; font-weight: 400; }
.pp06 .pp-short { display: none; }
.pp06 .pp-step { gap: 0; justify-content: space-between; flex: none; padding: 3px; border: 1px solid #dfe2e6; border-radius: 40px; background: white; }
.pp06 .pp-step button { width: 36px; height: 36px; justify-content: center; background: var(--pp-pink); color: #cc1836; border-radius: 50%; }
.pp06 .pp-step button svg { width: 19px; height: 19px; stroke-width: 2.15; }
.pp06 .pp-step input { width: 57px; height: 29px; min-width: 0; padding: 0; border: 0; border-radius: 5px; background: white; text-align: center; font-size: 17px; font-weight: 500; line-height: 1.1; color: #212227; appearance: none; font-variant-numeric: tabular-nums; }
.pp06 .pp-step input[aria-invalid=true] { box-shadow: inset 0 0 0 2px #cc1836; }
.pp06 .pp-bar { margin-top: 7px; min-height: 58px; padding: 8px 12px 8px 15px; color: white; background: var(--pp-dark); justify-content: space-between; gap: 5px; flex-wrap: wrap; }
.pp06 .pp-per, .pp06 .pp-old { height: 16px; margin-bottom: 3px; font-size: 13px; line-height: 16px; color: #c9d2dc; }
.pp06 .pp-value strong { display: block; font-weight: 700; font-size: 18.5px; line-height: 23px; letter-spacing: -.025em; white-space: nowrap; }
.pp06 .pp-old { gap: 6px; white-space: nowrap; }
.pp06 .pp-old s { font-size: 14px; color: #e1e4eb; text-decoration: line-through 1.4px; }
.pp06 .pp-old b, .pp06 .pp-discount { display: inline-flex; background: #d11537; color: white; font-size: 13px; font-weight: 700; line-height: 18px; letter-spacing: .01em; padding: 0 6px; border-radius: 5px; }
.pp06 .pp-now { align-items: baseline; gap: 4px; height: 23px; white-space: nowrap; }
.pp06 .pp-sale strong { font-size: 22px; }
.pp06 .pp-now span { font-size: 13px; color: #e1e4eb; }
.pp06 .pp-buy { font-size: 15px; line-height: 1.15; color: #202329; background: white; padding: 9px 11px; min-height: 37px; justify-content: center; gap: 4px; border-radius: 32px; white-space: nowrap; font-weight: 500; flex: none; margin-left: auto; }
.pp06 .pp-buy svg { color: #cc1836; width: 17px; height: 17px; }
.pp06 .pp-buy.is-in { background: #e3f4eb; color: #096046; }
.pp06 .pp-buy.is-in svg { color: inherit; }
.pp06 .pp-buy:disabled { opacity: .7; cursor: default; }
@container polus-products (min-width: 1216px) and (width < 1286px) {
  .pp06 .pp-picker { margin-inline: 10px; font-size: 14px; }
  .pp06 .pp-step input { width: 49px; font-size: 16px; }
  .pp06 .pp-bar { padding-inline: 9px; }
  .pp06 .pp-buy { padding-inline: 8px; font-size: 14px; }
  .pp06 .pp-params { margin-inline: 12px; font-size: 14px; }
  .pp06 .pp-params > div { min-height: 30.25px; }
  .pp06 .pp-card h3 { font-size: 20px; }
}
@container polus-products (width < 1216px) {
  .pp06 .pp-cards { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
@container polus-products (width < 768px) {
  .pp06 .pp-cards { grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 12px; }
  .pp06 h2 { font-size: 26px; }
  .pp06 .pp-tools { gap: 12px; }
}
@container polus-products (width < 508px) {
  .pp06 .pp-cards { grid-template-columns: 1fr; gap: 14px; }
  .pp06 h2 { font-size: 22px; }
  .pp06 .pp-tools { gap: 9px; }
  .pp06 .pp-head { gap: 6px; margin-bottom: 13px; }
  .pp06 .pp-more { font-size: 14px; gap: 3px; }
  .pp06 .pp-more svg { width: 15px; }
  .pp06 .pp-title { padding: 11px 16px 0; }
  .pp06 .pp-photo { height: 111px; }
  .pp06 .pp-preview { font-size: 15px; padding: 10px 20px; margin-bottom: 5px; }
  .pp06 .pp-params > div { padding: 4px 0; }
  .pp06 .pp-picker { margin: 0 16px; padding: 6px 0 0; font-size: 16px; }
  .pp06 .pp-count-label { display: none; }
  .pp06 .pp-short { display: inline; }
  .pp06 .pp-step input { width: 70px; height: 31px; }
  .pp06 .pp-step button { width: 42px; height: 42px; }
  .pp06 .pp-bar { margin-top: 6px; padding: 8px 16px; }
  .pp06 .pp-buy { font-size: 16px; padding: 9px 21px; min-height: 42px; }
  .pp06 .pp-value:not(.pp-sale) strong { font-size: 20px; }
  .pp06 .pp-old s { font-size: 15px; }
  .pp06 .pp-old b, .pp06 .pp-now span { font-size: 14px; }
}
@container polus-products (max-width: 349px) {
  .pp06 .pp-head { gap: 3px 12px; }
  .pp06 .pp-tools { width: 100%; justify-content: space-between; }
  .pp06 .pp-buy { padding: 9px 12px; }
  .pp06 .pp-picker, .pp06 .pp-params { margin-inline: 12px; }
  .pp06 .pp-step input { width: 52px; }
  .pp06 .pp-short { font-size: 14px; }
  .pp06 .pp-bar { padding-inline: 12px; }
}

.pp06 .pp-dialog {
  width: min(846px, calc(100% - 36px));
  max-width: none;
  max-height: calc(100dvh - 40px);
  padding: 0;
  margin: auto;
  border: 0;
  border-radius: 24px;
  background: white;
  color: #21252b;
  font: 400 17px/1.3 "GT Eesti Pro Text", Arial, sans-serif;
  box-shadow: 0 16px 50px #17293e33;
  overscroll-behavior: contain;
}
.pp06 .pp-dialog::backdrop { background: #101a28a3; backdrop-filter: blur(2px); }
.pp06 .pp-dialog:not([open]) { display: none; }
.pp06 .pp-dialog:not([data-mode=quick]) { width: min(670px, calc(100% - 36px)); }
.pp06 .pp-dialog :is(.pp-top, .pp-x, .pp-tick, .pp-dialog-title, .pp-hero, .pp-checkout, .pp-action, .pp-actions, .pp-line, .pp-total, .pp-price-label, .pp-product-name, .pp-remove) { display: flex; align-items: center; }
.pp06 .pp-top { position: sticky; top: 0; background: #fff; z-index: 2; justify-content: space-between; gap: 12px; padding: 25px 30px 15px; }
.pp06 .pp-dialog-title { font-size: 27px; line-height: 1.12; letter-spacing: -.025em; gap: 10px; color: #21252b; font-weight: 700; }
.pp06 .pp-dialog[data-mode=quick] .pp-dialog-title { font-size: 17px; letter-spacing: 0; font-weight: 500; color: #646b76; }
.pp06 .pp-x, .pp06 .pp-tick, .pp06 .pp-remove { height: 40px; width: 40px; flex: none; justify-content: center; border-radius: 50%; background: #f2f4f6; color: #34414b; }
.pp06 .pp-remove { width: 34px; height: 34px; background: transparent; color: #69737e; }
.pp06 .pp-tick { background: #e3f4eb; color: #08734e; }
.pp06 .pp-content { padding: 2px 30px 28px; }
.pp06 .pp-detail { display: grid; grid-template-columns: minmax(0, .85fr) minmax(0, 1fr); align-items: center; gap: 28px; }
.pp06 .pp-hero { height: 290px; justify-content: center; overflow: hidden; }
.pp06 .pp-hero .pp-img { width: 100%; height: 100%; object-fit: contain; }
.pp06 .pp-dialog h3 { font-size: 30px; line-height: 1.13; letter-spacing: -.025em; }
.pp06 .pp-dialog h3 a:hover { color: var(--pp-red); }
.pp06 .pp-dialog .pp-kind { font-size: 17px; line-height: 1.3; white-space: normal; }
.pp06 .pp-dialog .pp-params { font-size: 16px; margin: 19px 0 0; }
.pp06 .pp-dialog .pp-params > div { padding: 9px 0; }
.pp06 .pp-price-label { gap: 7px; font-weight: 500; flex-wrap: wrap; justify-content: flex-end; min-width: 0; }
.pp06 .pp-price-label s { color: #66717c; font-size: 14px; font-weight: 400; }
.pp06 .pp-price-label strong { font-size: 17px; color: #cc1836; }
.pp06 .pp-dialog .pp-picker { margin: 0; padding: 12px 0; gap: 8px; font-size: 16px; }
.pp06 .pp-dialog .pp-short { display: inline; }
.pp06 .pp-dialog .pp-count-label { display: none; }
.pp06 .pp-dialog .pp-step button { width: 42px; height: 42px; }
.pp06 .pp-dialog .pp-step input { width: 64px; height: 30px; }
.pp06 .pp-checkout, .pp06 .pp-total { border-top: 1px solid var(--pp-line); justify-content: space-between; gap: 12px; padding: 15px 0 0; }
.pp06 .pp-total { font-size: 18px; font-weight: 500; }
.pp06 .pp-checkout small { font-size: 15px; display: block; color: #545f67; }
.pp06 .pp-total strong, .pp06 .pp-checkout strong { font-size: 23px; line-height: 1.15; letter-spacing: -.02em; overflow-wrap: anywhere; }
.pp06 .pp-action { background: #cc1836; border: 1px solid #cc1836; color: white; justify-content: center; gap: 9px; border-radius: 40px; padding: 12px 19px; min-height: 48px; font-size: 17px; font-weight: 500; line-height: 1.15; text-align: center; }
.pp06 .pp-action.is-muted { background: white; border-color: #d4dae0; color: #21252b; }
.pp06 .pp-message { font-size: 15px; line-height: 1.3; color: #58616b; margin: 12px 0 0; }
.pp06 .pp-actions { gap: 12px; margin-top: 22px; }
.pp06 .pp-actions .pp-action { flex: 1; }
.pp06 .pp-line { gap: 18px; padding: 16px 0; border-top: 1px solid #e5e7ea; }
.pp06 .pp-line .pp-hero { width: 134px; height: 106px; flex: none; }
.pp06 .pp-line h3 { font-size: 21px; }
.pp06 .pp-line .pp-message { margin-top: 5px; font-size: 15px; }
.pp06 .pp-line .pp-price-label { margin-top: 7px; justify-content: flex-start; }
.pp06 .pp-product-name { justify-content: space-between; gap: 5px; }
.pp06 .pp-line-main { flex: 1; min-width: 0; }
.pp06 .pp-dialog .pp-cartrow .pp-picker { padding: 0 0 14px; border: 0; flex-wrap: wrap; }
.pp06 .pp-line-total { font-size: 17px; font-weight: 500; }
.pp06 .pp-empty { padding: 28px 0; text-align: center; color: #5b6168; border-top: 1px solid var(--pp-line); }
.pp06 .pp-dialog .pp-top .pp-x:focus:not(:focus-visible) { outline: none; }
@media (hover: hover) {
  .pp06 :is(.pp-preview, .pp-more, .pp-x, .pp-remove, .pp-action.is-muted):hover { color: #bd1532; border-color: #e8a1ae; }
  .pp06 .pp-step button:hover, .pp06 .pp-buy:hover { background: #fbd8df; color: #97112a; }
  .pp06 .pp-action:not(.is-muted):hover { background: #ab1330; }
  .pp06 .pp-photo:hover .pp-img { transform: scale(1.035); }
}
@media (max-width: 740px) {
  .pp06 .pp-dialog[open] { position: fixed; inset: auto 0 0; width: 100%; margin: 0; max-height: 94dvh; border-radius: 22px 22px 0 0; }
  .pp06 .pp-top { padding: 18px 17px 10px; gap: 6px; }
  .pp06 .pp-top::before { content: ""; position: absolute; width: 38px; height: 4px; top: 7px; left: calc(50% - 19px); background: #d8dfe6; border-radius: 6px; }
  .pp06 .pp-content { padding: 0 18px calc(19px + env(safe-area-inset-bottom)); }
  .pp06 .pp-dialog-title { font-size: 21px; gap: 8px; }
  .pp06 .pp-tick { width: 34px; height: 34px; }
  .pp06 .pp-detail { display: block; }
  .pp06 .pp-hero { height: clamp(100px, 17dvh, 150px); margin-bottom: 7px; }
  .pp06 .pp-dialog h3 { font-size: 24px; }
  .pp06 .pp-dialog .pp-kind { font-size: 16px; }
  .pp06 .pp-dialog .pp-params { margin-top: 12px; }
  .pp06 .pp-dialog .pp-params > div { padding: 7px 0; }
  .pp06 .pp-dialog .pp-picker { padding: 10px 0; }
  .pp06 .pp-dialog .pp-price-label { font-size: 14px; gap: 5px; }
  .pp06 .pp-dialog .pp-price-label strong { font-size: 15px; }
  .pp06 .pp-dialog .pp-discount { font-size: 13px; padding: 0 4px; }
  .pp06 .pp-line { gap: 10px; padding: 12px 0; }
  .pp06 .pp-line .pp-hero { width: 90px; height: 84px; margin: 0; }
  .pp06 .pp-line h3 { font-size: 18px; }
  .pp06 .pp-line .pp-message { font-size: 14px; }
  .pp06 .pp-actions { flex-direction: column-reverse; gap: 9px; margin-top: 17px; }
  .pp06 .pp-action { font-size: 16px; padding: 11px 15px; }
  .pp06 .pp-actions .pp-action { width: 100%; }
  .pp06 .pp-total, .pp06 .pp-checkout { font-size: 16px; padding-top: 12px; flex-wrap: wrap; }
  .pp06 .pp-checkout strong, .pp06 .pp-total strong { font-size: 20px; }
  .pp06 .pp-message { font-size: 14px; }
}
@media (max-width: 365px) {
  .pp06 .pp-dialog-title { font-size: 18px; }
  .pp06 .pp-content { padding-inline: 13px; }
  .pp06 .pp-dialog .pp-step input { width: 55px; }
  .pp06 .pp-dialog .pp-picker { font-size: 15px; }
  .pp06 .pp-line .pp-hero { width: 65px; }
  .pp06 .pp-dialog .pp-params { font-size: 14px; }
  .pp06 .pp-dialog .pp-picker { flex-wrap: wrap; }
  .pp06 .pp-checkout .pp-action { flex: auto; }
}
@media (prefers-reduced-motion: reduce) { .pp06 * { transition: none !important; } }
.pp06 .pp-tagrow { display: flex; align-items: center; gap: 4px; justify-content: space-between; min-width: 0; margin-bottom: 3px; }
.pp06 .pp-tagrow .pp-flags { flex: none; display: inline-flex; gap: 4px; align-items: center; height: 13px; transform: translateY(-2px); }
.pp06 .pp-tagrow .pp-flags:empty { display: none; }
.pp06 .pp-tagrow .pp-flag { display: inline-flex; align-items: center; justify-content: center; padding: 0 6px; height: 21px; border-radius: 5px; font: 800 13px/1 Arial, sans-serif; letter-spacing: -.4px; text-transform: none; white-space: nowrap; }
.pp06 .pp-tagrow .pp-hit { color: #161616; background: #ffcf11; }
.pp06 .pp-tagrow .pp-promo { background: #cc1836; color: white; }
.pp06 .pp-tagrow .pp-brand { margin: 0; min-width: 0; line-height: 1.15; }
.pp06 .pp-dialog .pp-tagrow { margin-bottom: 9px; }
.pp06 .pp-dialog .pp-flags { transform: none; }
@container polus-products (width < 1250px) {
  .pp06 .pp-tagrow .pp-flag { padding: 0 5px; }
}
</style>

<style>
html:has(.pp06 .pp-dialog[open]) { overflow: hidden; }
</style>
