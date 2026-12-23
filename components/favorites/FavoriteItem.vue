<template>
  <div class="favorite_item">
    <img
      :src="productImage"
      :alt="product?.name"
      :title="product?.name"
    >
    <div class="favorite_item_info">
      <div class="favorite_item_title">
        <h2>
          <NuxtLink :to="`/product/${product?.slug}/`">
            {{ product?.name }}
          </NuxtLink>
          <br>
          <span>Артикул товара: {{ product?.article }}</span>
        </h2>
        <button type="button" aria-label="Удалить из избранного" :disabled="removing" @click="removeFromFavorites">
          <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M4.25863 15.1999L3.71531 4.3335H18.2795L17.7362 15.1999C17.6297 17.3288 15.8726 19.0002 13.7412 19.0002H8.25364C6.12215 19.0002 4.36507 17.3288 4.25863 15.1999Z" stroke="#CE2E41" stroke-width="2"/>
            <path d="M7.83594 4H14.1693V3C14.1693 1.89543 13.2738 1 12.1693 1H9.83594C8.73137 1 7.83594 1.89543 7.83594 3V4Z" stroke="#CE2E41" stroke-width="2"/>
            <path d="M1.83594 4.1665H20.1693" stroke="#CE2E41" stroke-width="2" stroke-linecap="round"/>
            <path d="M13.5 9.1665V13.3332" stroke="#CE2E41" stroke-width="2" stroke-linecap="round"/>
            <path d="M8.5 9.1665V13.3332" stroke="#CE2E41" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
      <div class="favorite_item_actions">
        <div class="favorite_item_price">
          <div class="favorite_item_final_price">
            <h3>{{ priceLabel }}</h3>
            <span v-if="!priceOnRequest && discount > 0">{{ formatPrice(price) }} руб. шт.</span>
          </div>
          <p v-if="!priceOnRequest && discountAmount > 0">Скидка {{ formatPrice(discountAmount) }} руб.</p>
        </div>
        <button
          v-if="productExists && !isCartLoading"
          type="button"
          class="button add_to_cart_btn add_to_cart_btn_in_cart"
          @click="navigateTo('/cart')"
        >
          <svg fill="#FFFFFF" height="15px" width="15px" viewBox="0 0 128.411 128.411" xmlns="http://www.w3.org/2000/svg">
            <polygon points="127.526,15.294 45.665,78.216 0.863,42.861 0,59.255 44.479,113.117 128.411,31.666" />
          </svg>
          В корзине
        </button>
        <button
          v-else-if="!productExists && !isCartLoading"
          type="button"
          class="button add_to_cart_btn"
          @click="addToCart"
        >
          <svg width="20" height="20" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M14.5461 11.5C15.2961 11.5 15.9561 11.09 16.2961 10.47L19.8761 3.98C20.2461 3.32 19.7661 2.5 19.0061 2.5H4.20609L3.26609 0.5H-0.00390625V2.5H1.99609L5.59609 10.09L4.24609 12.53C3.51609 13.87 4.47609 15.5 5.99609 15.5H17.9961V13.5H5.99609L7.09609 11.5H14.5461ZM5.15609 4.5H17.3061L14.5461 9.5H7.52609L5.15609 4.5ZM5.99609 16.5C4.89609 16.5 4.00609 17.4 4.00609 18.5C4.00609 19.6 4.89609 20.5 5.99609 20.5C7.09609 20.5 7.99609 19.6 7.99609 18.5C7.99609 17.4 7.09609 16.5 5.99609 16.5ZM15.9961 16.5C14.8961 16.5 14.0061 17.4 14.0061 18.5C14.0061 19.6 14.8961 20.5 15.9961 20.5C17.0961 20.5 17.9961 19.6 17.9961 18.5C17.9961 17.4 17.0961 16.5 15.9961 16.5Z" fill="white"/>
          </svg>
          В корзину
        </button>
        <button
          v-else
          type="button"
          class="button add_to_cart_btn add_to_cart_btn_loading"
          disabled
          aria-busy="true"
          aria-label="Добавление в корзину"
        >
          <span class="cart_btn_spinner" />
        </button>
        <label v-if="lists.length" class="favorite_list_label">
          <span>Список</span>
          <select
            class="favorite_list_select"
            :value="currentListId"
            :disabled="moving"
            @change="moveToList"
          >
            <option value="">Без списка</option>
            <option v-for="list in lists" :key="list.id" :value="list.id">
              {{ list.name }}
            </option>
          </select>
        </label>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { base_url } from '@/api/api'
import { authAxios } from '@/composables/authAxiosSettings'
import { useAuthStore } from '@/stores/auth'
import { formatPrice } from '@/utils/formatPrice'
import { formatProductPrice, isPriceOnRequest } from '@/utils/productPrice'

type FavoriteListOption = {
  id: number
  name: string
}

const props = defineProps<{
  favorite: {
    id: number
    product: Record<string, unknown>
    list_id?: number | null
  }
  lists?: FavoriteListOption[]
}>()

const emit = defineEmits<{
  removed: [productId: number]
  moved: [favoriteId: number, listId: number | null]
}>()

const newAxios = authAxios()
const store = useAuthStore()
const { local_cart } = storeToRefs(store)

const product = computed(() => {
  const fav = props.favorite
  if (fav?.product && typeof fav.product === 'object') {
    return fav.product
  }
  return fav as unknown as Record<string, unknown>
})
const removing = ref(false)
const moving = ref(false)
const addingToCart = ref(false)
const lists = computed(() => props.lists ?? [])

const currentListId = computed(() => {
  const listId = props.favorite?.list_id
  return listId == null ? '' : String(listId)
})

const productId = computed(() => Number(product.value?.id) || null)

const productExists = computed(() => {
  const pid = productId.value
  if (!pid) return false
  return local_cart.value.some((item) => Number(item?.id) === pid)
})

const isCartLoading = computed(() => addingToCart.value)

const priceOnRequest = computed(() => isPriceOnRequest(product.value))

const price = computed(() => Math.round(Number(product.value?.price) || 0))
const discount = computed(() => priceOnRequest.value ? 0 : Math.round(Number(product.value?.discount) || 0))

const discountAmount = computed(() => {
  if (priceOnRequest.value || !price.value || !discount.value) return 0
  return Math.round((price.value * discount.value) / 100)
})

const totalPrice = computed(() => {
  if (priceOnRequest.value) return 0
  if (discountAmount.value > 0) {
    return Math.round(price.value - discountAmount.value)
  }
  return price.value
})

const priceLabel = computed(() =>
  formatProductPrice(totalPrice.value, product.value),
)

const productImage = computed(() => {
  const img = product.value?.image as string | undefined
  if (!img) return ''
  if (img.startsWith('http')) return img
  return `${base_url}${img}`
})

async function moveToList(event: Event) {
  const target = event.target as HTMLSelectElement
  const favoriteId = props.favorite?.id
  if (!favoriteId || moving.value) return

  const raw = target.value
  const listId = raw === '' ? null : Number(raw)
  if (raw !== '' && Number.isNaN(listId)) return

  moving.value = true
  try {
    await newAxios.patch(`favorites/${favoriteId}/`, { list_id: listId })
    emit('moved', favoriteId, listId)
  } catch {
    target.value = currentListId.value
  } finally {
    moving.value = false
  }
}

async function removeFromFavorites() {
  const pid = product.value?.id as number | undefined
  if (!pid || removing.value) return
  removing.value = true
  try {
    await newAxios.delete('favorites/remove/', { data: { product_id: pid } })
    await store.refreshFavoritesCount()
    emit('removed', pid)
  } catch {
    // ignore
  } finally {
    removing.value = false
  }
}

async function addToCart() {
  if (!product.value || addingToCart.value) return
  addingToCart.value = true
  try {
    await store.addToCart(product.value, 1, true)
  } finally {
    addingToCart.value = false
  }
}
</script>

<style scoped>
.favorite_item {
  width: 100%;
  max-width: 879px;
  padding: 20px;
  border-radius: 5px;
  background-color: white;
  display: flex;
  gap: 20px;
}

.favorite_item img {
  max-width: 100px;
  max-height: 100px;
  height: 100px;
  width: 100px;
  border: 1px solid #00000020;
  padding: 10px;
  border-radius: 5px;
  object-fit: contain;
}

.favorite_item_info {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.favorite_item_title {
  display: flex;
  justify-content: space-between;
  width: 100%;
  gap: 12px;
}

.favorite_list_label {
  display: flex;
  flex-direction: column;
  gap: 4px;
  width: 100%;
  max-width: max-content;
  font-size: 12px;
  color: #777777;
}

.favorite_list_select {
  min-width: 180px;
  padding: 10px 12px;
  border-radius: 25px;
  border: 1px solid #e0e0e0;
  font-size: 14px;
  background: #fff;
  cursor: pointer;
}

.favorite_list_select:disabled {
  opacity: 0.6;
  cursor: wait;
}

.favorite_item_title h2 {
  font-size: 20px;
  font-weight: 700;
}

.favorite_item_title h2 span {
  font-size: 14px;
  font-weight: 400;
  color: #777777;
}

.favorite_item_final_price {
  display: flex;
  gap: 10px;
  align-items: center;
}

.favorite_item_final_price span {
  font-size: 13px;
  text-decoration: line-through;
}

.favorite_item_final_price h3 {
  font-size: 24px;
  font-weight: 700;
  color: #CE2E41;
}

.favorite_item_price p {
  font-size: 15px;
}

.favorite_item_actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 12px;
}

.add_to_cart_btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: auto;
  max-width: max-content;
  padding: 14px 24px;
  white-space: nowrap;
}

.add_to_cart_btn_in_cart {
  background-color: #272727;
  color: #ffffff;
}

.add_to_cart_btn_in_cart:hover {
  background-color: #3d3d3d;
}

.add_to_cart_btn_loading {
  min-width: 130px;
  height: 50px;
  overflow: hidden;
  cursor: wait;
  border: none;
  outline: none;
  box-shadow: none;
}

.add_to_cart_btn_loading:disabled {
  opacity: 1;
}

.add_to_cart_btn_loading :deep(svg) {
  margin: 0;
}

.cart_btn_spinner {
  display: block;
  width: 20px;
  height: 20px;
  box-sizing: border-box;
  border: 2px solid rgba(255, 255, 255, 0.35);
  border-top-color: #ffffff;
  border-radius: 50%;
  animation: favorite-cart-spin 0.7s linear infinite;
  flex-shrink: 0;
}

@keyframes favorite-cart-spin {
  to {
    transform: rotate(360deg);
  }
}

@media (max-width: 979px) {
  .favorite_item_title h2 {
    font-size: 16px;
  }
}
</style>
