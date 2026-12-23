<template>
  <Head>
    <Title>ГК ПОЛЮС | Избранное</Title>
    <Meta name="description" content="" />
  </Head>
  <section>
    <div class="content" style="margin: 0 auto 90px auto;">
      <nav class="content favorites_nav">
        <svg
          class="back_btn"
          fill="#000000"
          width="64px"
          height="64px"
          viewBox="0 0 24 24"
          xmlns="http://www.w3.org/2000/svg"
          @click="goBack"
        >
          <g data-name="Layer 2">
            <g data-name="arrow-ios-back">
              <rect width="24" height="24" transform="rotate(90 12 12)" opacity="0" />
              <path d="M13.83 19a1 1 0 0 1-.78-.37l-4.83-6a1 1 0 0 1 0-1.27l5-6a1 1 0 0 1 1.54 1.28L10.29 12l4.32 5.36a1 1 0 0 1-.78 1.64z" />
            </g>
          </g>
        </svg>
        <ol class="breadcrumb">
          <li><NuxtLink to="/">Главная</NuxtLink></li>
          <li><span>Избранное</span></li>
        </ol>
      </nav>

      <h1 v-if="!loading && isAuthenticated && favorites.length > 0">
        Избранное
        <span v-if="activeListTitle" class="favorites_subtitle">/ {{ activeListTitle }}</span>
      </h1>

      <div class="favorites_layout">
        <img
          v-if="loading"
          src="~/assets/img/spiner_site.gif"
          alt=""
          class="spinner"
        >

        <template v-else>
          <template v-if="!isAuthenticated">
            <section class="content page_empty_section">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.45067 13.9082L11.4033 20.4395C11.6428 20.6644 11.7625 20.7769 11.9037 20.8046C11.9673 20.8171 12.0327 20.8171 12.0963 20.8046C12.2375 20.7769 12.3572 20.6644 12.5967 20.4395L19.5493 13.9082C21.5055 12.0706 21.743 9.0466 20.0978 6.92607L19.7885 6.52734C17.8203 3.99058 13.8696 4.41601 12.4867 7.31365C12.2913 7.72296 11.7087 7.72296 11.5133 7.31365C10.1304 4.41601 6.17972 3.99058 4.21154 6.52735L3.90219 6.92607C2.25695 9.0466 2.4945 12.0706 4.45067 13.9082Z" stroke="#CE2E41" stroke-width="2"/>
              </svg>
              <h1>Войдите, чтобы видеть избранное</h1>
              <p>Добавляйте товары в избранное с карточки товара или каталога</p>
              <button type="button" class="button" @click="auth_store.toggleAuthForm()">
                Войти
                <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M0 11.09L4.58 6.5L0 1.91L1.41 0.5L7.41 6.5L1.41 12.5L0 11.09Z" fill="white"/>
                </svg>
              </button>
            </section>
          </template>

          <template v-else-if="favorites.length <= 0">
            <section class="content page_empty_section">
              <svg width="100" height="100" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M4.45067 13.9082L11.4033 20.4395C11.6428 20.6644 11.7625 20.7769 11.9037 20.8046C11.9673 20.8171 12.0327 20.8171 12.0963 20.8046C12.2375 20.7769 12.3572 20.6644 12.5967 20.4395L19.5493 13.9082C21.5055 12.0706 21.743 9.0466 20.0978 6.92607L19.7885 6.52734C17.8203 3.99058 13.8696 4.41601 12.4867 7.31365C12.2913 7.72296 11.7087 7.72296 11.5133 7.31365C10.1304 4.41601 6.17972 3.99058 4.21154 6.52735L3.90219 6.92607C2.25695 9.0466 2.4945 12.0706 4.45067 13.9082Z" stroke="#CE2E41" stroke-width="2"/>
              </svg>
              <h1>Список избранного пуст</h1>
              <p>Найдите то, что вам нужно в каталоге или при помощи поиска</p>
              <NuxtLink to="/catalog/">
                <button type="button" class="button">
                  Смотреть каталог
                  <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M0 11.09L4.58 6.5L0 1.91L1.41 0.5L7.41 6.5L1.41 12.5L0 11.09Z" fill="white"/>
                  </svg>
                </button>
              </NuxtLink>
            </section>
          </template>

          <template v-else>
            <div class="favorites_layout_list">
              <aside class="favorites_lists_panel">
                <p class="favorites_lists_title">Списки покупок</p>
                <button
                  type="button"
                  class="favorites_list_btn"
                  :class="{ active: activeFilter === 'all' }"
                  @click="activeFilter = 'all'"
                >
                  <span>Все товары</span>
                  <span class="favorites_list_count">{{ favorites.length }}</span>
                </button>
                <button
                  type="button"
                  class="favorites_list_btn"
                  :class="{ active: activeFilter === 'unlisted' }"
                  @click="activeFilter = 'unlisted'"
                >
                  <span>Без списка</span>
                  <span class="favorites_list_count">{{ unlistedCount }}</span>
                </button>
                <button
                  v-for="list in favoriteLists"
                  :key="list.id"
                  type="button"
                  class="favorites_list_btn"
                  :class="{ active: activeFilter === list.id }"
                  @click="activeFilter = list.id"
                >
                  <span class="favorites_list_name">{{ list.name }}</span>
                  <span class="favorites_list_actions" @click.stop>
                    <button
                      type="button"
                      class="favorites_list_icon_btn"
                      aria-label="Переименовать список"
                      @click="renameList(list)"
                    >
                      ✎
                    </button>
                    <button
                      type="button"
                      class="favorites_list_icon_btn danger"
                      aria-label="Удалить список"
                      @click="deleteList(list)"
                    >
                      ×
                    </button>
                  </span>
                  <span class="favorites_list_count">{{ listItemsCount(list.id) }}</span>
                </button>

                <form v-if="showNewListForm" class="favorites_new_list_form" @submit.prevent="createList">
                  <input
                    v-model="newListName"
                    type="text"
                    maxlength="120"
                    placeholder="Название списка"
                    required
                  >
                  <div class="favorites_new_list_actions">
                    <button type="submit" class="button favorites_new_list_save" :disabled="listSaving">
                      Создать
                    </button>
                    <button type="button" class="favorites_new_list_cancel" @click="cancelNewList">
                      Отмена
                    </button>
                  </div>
                </form>
                <button
                  v-else
                  type="button"
                  class="favorites_add_list_btn"
                  @click="showNewListForm = true"
                >
                  + Новый список
                </button>
              </aside>

              <div class="favorites_items">
                <p v-if="displayedFavorites.length === 0" class="favorites_empty_filter">
                  В этой группе пока нет товаров. Перенесите товары через поле «Список» у карточки.
                </p>
                <FavoriteItem
                  v-for="item in displayedFavorites"
                  :key="item.id ?? getFavoriteProduct(item)?.id"
                  :favorite="item"
                  :lists="favoriteLists"
                  @removed="onFavoriteRemoved"
                  @moved="onFavoriteMoved"
                />
              </div>

              <div class="favorites_sidebar">
                <div class="favorites_info">
                  <ul>
                    <li>
                      <span>Товаров в группе</span>
                      <span class="favorites_count">{{ displayedFavorites.length }} шт.</span>
                    </li>
                    <li>
                      <span>Сумма по ценам</span>
                      <span class="favorites_total">{{ formatPrice(displayedTotalAmount) }} руб.</span>
                    </li>
                    <li>
                      <span>Всего в избранном</span>
                      <span>{{ favorites.length }} шт.</span>
                    </li>
                  </ul>
                </div>
                <hr>
                <NuxtLink to="/cart/">
                  <button type="button" class="button favorites_cart_link">
                    Перейти в корзину
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 10.59L7.58 6L3 1.41L4.41 0L10.41 6L4.41 12L3 10.59Z" fill="white"/>
                    </svg>
                  </button>
                </NuxtLink>
                <NuxtLink to="/catalog/">
                  <button type="button" class="button favorites_catalog_link">
                    Продолжить покупки
                  </button>
                </NuxtLink>
              </div>
            </div>
          </template>
        </template>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { storeToRefs } from 'pinia'
import { authAxios } from '@/composables/authAxiosSettings'
import { useAuthStore } from '@/stores/auth'
import { formatPrice } from '@/utils/formatPrice'
import FavoriteItem from '@/components/favorites/FavoriteItem.vue'

definePageMeta({
  layout: 'page',
})

type FavoriteListEntry = {
  id: number
  name: string
  sort_order?: number
  items_count?: number
}

type FavoriteEntry = {
  id: number
  product: Record<string, unknown>
  list_id?: number | null
  list_name?: string | null
  created_at?: string
}

type ActiveFilter = 'all' | 'unlisted' | number

const auth_store = useAuthStore()
const { isAuthenticated } = storeToRefs(auth_store)
const newAxios = authAxios()
const router = useRouter()

const loading = ref(true)
const favorites = ref<FavoriteEntry[]>([])
const favoriteLists = ref<FavoriteListEntry[]>([])
const activeFilter = ref<ActiveFilter>('all')
const showNewListForm = ref(false)
const newListName = ref('')
const listSaving = ref(false)

function getFavoriteProduct(item: FavoriteEntry) {
  if (item?.product && typeof item.product === 'object') {
    return item.product
  }
  return item as unknown as Record<string, unknown>
}

function normalizeFavorite(item: Record<string, unknown>): FavoriteEntry {
  const listIdRaw = item.list_id
  const listId = listIdRaw == null || listIdRaw === '' ? null : Number(listIdRaw)

  if (item?.product && typeof item.product === 'object') {
    return {
      ...(item as FavoriteEntry),
      list_id: Number.isNaN(listId as number) ? null : listId,
    }
  }
  const product = { ...item }
  const favoriteId = Number(item.favorite_id ?? item.id)
  delete product.favorite_id
  delete product.list_id
  delete product.list_name
  return {
    id: favoriteId,
    product,
    list_id: Number.isNaN(listId as number) ? null : listId,
    list_name: item.list_name as string | null | undefined,
    created_at: item.created_at as string | undefined,
  }
}

function calcItemsTotal(items: FavoriteEntry[]) {
  return items.reduce((sum, item) => {
    const p = getFavoriteProduct(item)
    const price = Math.round(Number(p?.price) || 0)
    const discount = Math.round(Number(p?.discount) || 0)
    const discountAmount = discount > 0 ? Math.round((price * discount) / 100) : 0
    return sum + (price - discountAmount)
  }, 0)
}

function listItemsCount(listId: number) {
  return favorites.value.filter((item) => item.list_id === listId).length
}

const unlistedCount = computed(() => favorites.value.filter((item) => !item.list_id).length)

const activeListTitle = computed(() => {
  if (activeFilter.value === 'all') return ''
  if (activeFilter.value === 'unlisted') return 'Без списка'
  const list = favoriteLists.value.find((item) => item.id === activeFilter.value)
  return list?.name ?? ''
})

const displayedFavorites = computed(() => {
  if (activeFilter.value === 'all') {
    return favorites.value
  }
  if (activeFilter.value === 'unlisted') {
    return favorites.value.filter((item) => !item.list_id)
  }
  return favorites.value.filter((item) => item.list_id === activeFilter.value)
})

const displayedTotalAmount = computed(() => calcItemsTotal(displayedFavorites.value))

async function loadFavoriteLists() {
  try {
    const { data } = await newAxios.get('favorite-lists/')
    const list = Array.isArray(data) ? data : (data?.results ?? [])
    favoriteLists.value = list as FavoriteListEntry[]
  } catch {
    favoriteLists.value = []
  }
}

async function loadFavorites() {
  if (!isAuthenticated.value) {
    favorites.value = []
    favoriteLists.value = []
    loading.value = false
    return
  }
  loading.value = true
  try {
    const [{ data: favoritesData }] = await Promise.all([
      newAxios.get('favorites/'),
      loadFavoriteLists(),
    ])
    const list = Array.isArray(favoritesData) ? favoritesData : (favoritesData?.results ?? [])
    favorites.value = list.map((item: Record<string, unknown>) => normalizeFavorite(item))
    await auth_store.refreshFavoritesCount()
  } catch {
    favorites.value = []
    favoriteLists.value = []
  } finally {
    loading.value = false
  }
}

function onFavoriteRemoved(productId: number) {
  favorites.value = favorites.value.filter(
    (item) => getFavoriteProduct(item)?.id !== productId,
  )
}

function onFavoriteMoved(favoriteId: number, listId: number | null) {
  const item = favorites.value.find((entry) => entry.id === favoriteId)
  if (!item) return
  item.list_id = listId
  item.list_name = favoriteLists.value.find((list) => list.id === listId)?.name ?? null
}

function cancelNewList() {
  showNewListForm.value = false
  newListName.value = ''
}

async function createList() {
  const name = newListName.value.trim()
  if (!name || listSaving.value) return
  listSaving.value = true
  try {
    const { data } = await newAxios.post('favorite-lists/', { name })
    favoriteLists.value.push(data as FavoriteListEntry)
    activeFilter.value = (data as FavoriteListEntry).id
    cancelNewList()
  } catch {
    // ignore
  } finally {
    listSaving.value = false
  }
}

async function renameList(list: FavoriteListEntry) {
  const nextName = window.prompt('Новое название списка', list.name)?.trim()
  if (!nextName || nextName === list.name) return
  try {
    const { data } = await newAxios.patch(`favorite-lists/${list.id}/`, { name: nextName })
    const index = favoriteLists.value.findIndex((item) => item.id === list.id)
    if (index >= 0) {
      favoriteLists.value[index] = data as FavoriteListEntry
    }
    favorites.value.forEach((item) => {
      if (item.list_id === list.id) {
        item.list_name = nextName
      }
    })
  } catch {
    // ignore
  }
}

async function deleteList(list: FavoriteListEntry) {
  const confirmed = window.confirm(`Удалить список «${list.name}»? Товары останутся в избранном без списка.`)
  if (!confirmed) return
  try {
    await newAxios.delete(`favorite-lists/${list.id}/`)
    favoriteLists.value = favoriteLists.value.filter((item) => item.id !== list.id)
    favorites.value.forEach((item) => {
      if (item.list_id === list.id) {
        item.list_id = null
        item.list_name = null
      }
    })
    if (activeFilter.value === list.id) {
      activeFilter.value = 'all'
    }
  } catch {
    // ignore
  }
}

const goBack = () => {
  router.go(-1)
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100)
}

onMounted(async () => {
  if (isAuthenticated.value) {
    await auth_store.fetch_Cart()
  }
  await loadFavorites()
})

watch(isAuthenticated, async (loggedIn) => {
  if (loggedIn) {
    await auth_store.fetch_Cart()
  }
  await loadFavorites()
})
</script>

<style scoped>
h1 {
  font-size: 35px;
  font-weight: 700;
  margin: 25px 0;
}

.favorites_subtitle {
  font-size: 22px;
  font-weight: 500;
  color: #777777;
}

.favorites_nav {
  padding: 0;
  width: 100%;
  display: flex;
  align-items: center;
  margin: 25px auto auto auto;
}

.back_btn {
  height: max-content;
  width: 30px;
  min-width: 30px;
  max-width: 30px;
  border: 2px solid #000000;
  border-radius: 50px;
  padding: 4px;
  margin: 0 20px 0 0;
  cursor: pointer;
}

.breadcrumb {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
}

.breadcrumb li {
  margin-right: 10px;
}

.breadcrumb li::after {
  content: '>';
  margin-left: 10px;
}

.breadcrumb li:last-child::after {
  content: '';
}

.breadcrumb li:last-child {
  color: #959595;
}

.favorites_layout {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  min-height: 200px;
  width: 100%;
}

.favorites_layout_list {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 20px;
  width: 100%;
}

.favorites_lists_panel {
  width: 100%;
  max-width: 260px;
  flex-shrink: 0;
  background: #ffffff;
  border-radius: 8px;
  padding: 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.favorites_lists_title {
  margin: 0 0 4px;
  font-size: 14px;
  font-weight: 700;
  color: #272727;
}

.favorites_list_btn {
  width: 100%;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  background: #f8f8f8;
  padding: 10px 12px;
  display: grid;
  grid-template-columns: 1fr auto;
  gap: 8px;
  align-items: center;
  cursor: pointer;
  text-align: left;
  font-size: 14px;
  display: flex;
  flex-direction: row;
}

.favorites_list_btn.active {
  border-color: #ce2e41;
  background: #ce2e4114;
}

.favorites_list_name {
  grid-column: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.favorites_list_actions {
  grid-column: 2;
  grid-row: 1;
  display: flex;
  gap: 4px;
}

.favorites_list_count {
  grid-column: 1 / -1;
  justify-self: end;
  font-size: 12px;
  font-weight: 700;
  color: #ce2e41;
}

.favorites_list_icon_btn {
  width: 22px;
  height: 22px;
  border: none;
  border-radius: 4px;
  background: transparent;
  cursor: pointer;
  color: #777777;
  font-size: 14px;
  line-height: 1;
}

.favorites_list_icon_btn.danger {
  color: #ce2e41;
}

.favorites_add_list_btn,
.favorites_new_list_cancel {
  border: none;
  background: transparent;
  color: #ce2e41;
  font-size: 14px;
  font-weight: 700;
  cursor: pointer;
  text-align: left;
  padding: 8px 0 0;
}

.favorites_new_list_form {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 4px;
}

.favorites_new_list_form input {
  width: 100%;
  padding: 10px 12px;
  border: 1px solid #e0e0e0;
  border-radius: 8px;
  font-size: 14px;
}

.favorites_new_list_actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.favorites_new_list_save {
  padding: 10px 14px;
  font-size: 13px;
}

.favorites_empty_filter {
  margin: 0;
  padding: 24px;
  background: #ffffff;
  border-radius: 8px;
  color: #777777;
  font-size: 15px;
}

.favorites_items {
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 0 0 50px;
  max-width: 100%;
  flex: 1;
  min-width: 0;
}

.favorites_sidebar {
  background-color: #ffffff;
  border-radius: 5px;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 20px;
  width: 100%;
  max-width: 320px;
  height: max-content;
}

.favorites_info ul {
  gap: 10px;
  display: flex;
  flex-direction: column;
}

.favorites_info li {
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.favorites_count,
.favorites_total {
  font-weight: 700;
  color: #CE2E41;
  text-align: right;
}

.favorites_cart_link,
.favorites_catalog_link {
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
}

.favorites_catalog_link {
  background-color: #CE2E411A;
  color: #272727;
}

.spinner {
  display: flex;
  margin: 250px auto;
  width: 150px;
  height: 150px;
  object-fit: contain;
}

.page_empty_section {
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  min-height: 40dvh;
  text-align: center;
  width: 100%;
}

.page_empty_section h1 {
  font-size: 40px;
  font-weight: 700;
}

.page_empty_section p {
  font-size: 20px;
}

.page_empty_section .button {
  width: max-content;
  padding: 25px;
  margin: 20px 0 0;
  gap: 10px;
}

@media (max-width: 979px) {
  .page_empty_section h1 {
    font-size: 25px;
  }
  .page_empty_section p {
    font-size: 15px;
  }
  .favorites_subtitle {
    display: block;
    font-size: 16px;
    margin-top: 6px;
  }
  .favorites_layout_list {
    flex-direction: column;
  }
  .favorites_lists_panel {
    max-width: 100%;
  }
  .favorites_items {
    width: 100%;
    margin: 0;
  }
  .favorites_sidebar {
    max-width: 100%;
  }
}
</style>
