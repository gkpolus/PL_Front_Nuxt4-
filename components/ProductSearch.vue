<template>
  <Teleport to="body" :disabled="!mobileSearchOpen">
  <div class="navSearchLayout" :class="{'active': mobile_search}" style="z-index: 9999;">
    <div class="searchInput">
      <input type="text" :placeholder="searchPlaceholder" aria-label="Поиск по 2000+ товарам" autocomplete="off" enterkeyhint="search" v-model="searchQuery" @input="searchProducts"  @click="mobile_search = true"/>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg" v-if="!mobile_search">
        <path d="M9.16602 16.6665C13.3082 16.6665 16.666 13.3086 16.666 9.1665C16.666 5.02437 13.3082 1.6665 9.16602 1.6665C5.02388 1.6665 1.66602 5.02437 1.66602 9.1665C1.66602 13.3086 5.02388 16.6665 9.16602 16.6665Z" stroke="#272727" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M18.3333 18.3333L15 15" stroke="#272727" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <button
        v-else
        type="button"
        class="searchClose"
        aria-label="Закрыть поиск"
        @click.stop="authStore?.toogle_mobile('search')"
      >×</button>
    </div>

    <div class="search_results" :class="{'has-categories': categories.length}" v-if="active_search">
      <p v-if="search_loading" class="search_status">Поиск товаров...</p>

      <p v-else-if="!categories.length && !products.length" class="search_status">Ничего не найдено</p>

      <template v-else>
        <div class="search_categories" v-if="categories.length">
          <span>Категории</span>
          <ul>
            <li v-for="category in categories" :key="category?.id">
              <NuxtLink :to="`/catalog/${category?.slug}/`" @click.prevent="handleLinkClickCatalog(category?.slug)">{{ category?.name }}</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="item_search">
          <ul>
            <span>Товары</span>
            <li v-for="product in products" :key="product?.id">
              <NuxtLink :to="`/product/${product?.slug}/`" @click.prevent="handleLinkClick(product?.slug)">
                <img :src="productImage(product?.image)" :alt="product?.name || ''">
                <span class="search_product_name">{{ product?.name }}</span>
              </NuxtLink>
            </li>
            <li v-if="products.length === 0" class="search_empty_item">Ничего не найдено</li>
          </ul>
        </div>
      </template>
    </div>

  </div>
  </Teleport>
</template>

<script lang="ts" setup>

import { useAuthStore } from '@/stores/auth';
const auth_store = useAuthStore();

const {auth_user_type, ticket_tender, selection, wholesale_prices, opt_price, favorable_conditions, get_opt, price_list, cost_analysis, user_number, accessToken, refreshToken, isAuthenticated, login, cartItemCount, local_cart, auth_form, mobile_catalog, mobile_search} = storeToRefs(auth_store);
const authStore = useAuthStore();

import axios from 'axios';
import { apiConfig } from '~/api/api';
import {base_url} from '~/api/api';
const products = ref([]);
const searchQuery = ref('');
const compactHeader = ref(false)
let compactHeaderMedia: MediaQueryList | null = null
// Полноэкранный режим поиска нужен только на мобильных; на десктопе поле расширяется внутри шапки.
const mobileViewport = ref(false)
const searchPlaceholder = computed(() => compactHeader.value && !(mobile_search.value && !mobileViewport.value) ? 'Поиск' : 'Поиск по 2000+ товарам')
const mobileSearchOpen = computed(() => !!mobile_search.value && mobileViewport.value)
let mobileViewportMedia: MediaQueryList | null = null
function syncCompactHeader() {
  compactHeader.value = !!compactHeaderMedia?.matches
  mobileViewport.value = !!mobileViewportMedia?.matches
}
const active_search = computed(() => {
  return searchQuery.value !== '';
});
const search_loading = ref(false)
const categories = ref([]);
const subcategories = ref([]);
const subsubcategories = ref([]);
let searchSeq = 0

const active_search_layout = ref(false)

function productImage(image) {
  if (!image) return ''
  const value = String(image)
  if (value.startsWith('http://') || value.startsWith('https://') || value.startsWith('//')) {
    return value
  }
  return `${base_url}${value.startsWith('/') ? '' : '/'}${value}`
}

const searchProducts = async () => {
  const seq = ++searchSeq
  if (searchQuery.value.length < 1) {
    search_loading.value = false
    products.value = [];
    categories.value = [];
    subcategories.value = [];
    subsubcategories.value = [];
    return;
  }
  try {
    search_loading.value = true
    products.value = [];
    categories.value = [];
    subcategories.value = [];
    subsubcategories.value = [];
    
    const response = await axios.get(apiConfig.product_search, { params: { q: searchQuery.value } });
    if (seq !== searchSeq) return
    if (response.data){
          products.value = response.data.products || [];
    categories.value = response.data.categories || [];
    subcategories.value = response.data.subcategories || [];
    subsubcategories.value = response.data.subsubcategories || [];
      search_loading.value = false
    }

  } catch (error) {
    if (seq !== searchSeq) return
    search_loading.value = false
    alert(`Ошибка при поиске продуктов: ${error}`)
  }
};


function active_search_layout_function(){

  if(mobile_search.value && active_search_layout.value){
      active_search_layout.value = false;
      mobile_search.value = false;
      const body = document.querySelector('body').style.overflow = 'hidden'
      alert('закрыть')
  } else{
      active_search_layout.value = true;
      mobile_search.value = true;
      const body = document.querySelector('body').style.overflow = 'hidden'
  }

}

defineExpose({
  active_search_layout_function,
});

// Функция для закрытия поиска
function closeSearch() {
  active_search_layout.value = false;
  const body = document.querySelector('body').style.overflow = 'visible'
}


function handleClickOutside(event) {
  const navSearchLayout = document.querySelector('.navSearchLayout');
  const SearchButton = document.querySelector('.SearchButton');

  if (
    navSearchLayout &&
    !navSearchLayout.contains(event.target) &&
    SearchButton &&
    !SearchButton.contains(event.target)
  ) {
    active_search_layout.value = false;
    searchQuery.value = '';

    // вызываем закрытие через store
    mobile_search.value = false;

    // возвращаем скролл на body
    document.body.style.overflow = 'visible';
  }
}

const router = useRouter();
// Обработчик клика по ссылке
function handleLinkClick(slug) {
  closeSearch();
  active_search_layout.value = false;
  searchQuery.value = '';
  mobile_search.value = false;
  router.push(`/product/${slug}/`);
}

function handleLinkClickCatalog(slug) {
  closeSearch();
  active_search_layout.value = false;
  searchQuery.value = '';
  mobile_search.value = false;
  router.push(`/catalog/${slug}/`);
}

function syncMobileSearchChrome(open) {
  if (!import.meta.client) return
  document.body.classList.toggle('mobile-search-open', !!open)
  document.body.style.overflow = open ? 'hidden' : 'visible'
}

function onSearchEscape(event) {
  if (event.key === 'Escape' && mobile_search.value) {
    mobile_search.value = false
  }
}

watch(mobileSearchOpen, (open) => {
  syncMobileSearchChrome(open)
})

watch(mobile_search, (open) => {
  if (open) {
    nextTick(() => {
      const input = document.querySelector<HTMLInputElement>('.navSearchLayout.active input')
      input?.focus({ preventScroll: !mobileViewport.value })
    })
  }
})

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  document.addEventListener('keydown', onSearchEscape);
  compactHeaderMedia = window.matchMedia('(max-width: 1200px)')
  mobileViewportMedia = window.matchMedia('(max-width: 979px)')
  syncCompactHeader()
  syncMobileSearchChrome(mobileSearchOpen.value)
  compactHeaderMedia.addEventListener('change', syncCompactHeader)
  mobileViewportMedia.addEventListener('change', syncCompactHeader)
  window.addEventListener('resize', syncCompactHeader)
});
onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
  document.removeEventListener('keydown', onSearchEscape);
  syncMobileSearchChrome(false)
  compactHeaderMedia?.removeEventListener('change', syncCompactHeader)
  mobileViewportMedia?.removeEventListener('change', syncCompactHeader)
  window.removeEventListener('resize', syncCompactHeader)
});






</script>

<style scoped>
.item_search{
  width: 100%;
  min-width: 0;
  display: flex;
}
.search_results.has-categories .item_search{
  width: calc(100% - 240px);
}
.search_results{
  display: flex;
  flex-wrap: wrap;
    position: absolute;
    top: 50px;
    left: 0;
    right: 0;
    margin: 0 auto;
    width: 95%;
    width: 100%;
    max-width: 100%;
    padding: 40px 40px 40px 40px;
    border-radius: 5px;
    background-color: #FFFFFF;
    z-index: 9999;
    box-shadow: 0px 49px 79px 0px #00000040;
    max-height: 70dvh;
    overflow: hidden;
    overflow-y: auto;
}
.search_results > .search_status,
.search_categories > span,
.item_search > ul > span{
  font-weight: 700;
  font-size: 18px;
  margin-bottom: 20px;
  width: 100%;
}
.search_status{
  margin: 0;
}
.search_categories{
  min-width: 200px;
  max-width: 200px;
  border-right: 2px solid #00000020;
  padding-right: 20px;
  margin-right: 20px;
  
  span{
    margin-bottom: 20px;
  }
}

.item_search{
ul{
  flex: 1;
}
 ul{
    display: flex;
    flex-wrap: wrap;
    height: 100%;
    overflow: hidden;
    overflow-y: auto; 
    gap: 20px;
    list-style: none;
    padding: 0;
    margin: 0;
}

 li{
  align-items: center;
  display: flex;
  margin: 0px 0px 10px 0px;
  border-bottom: 2px solid #00000020;
  padding: 0px 0px 10px 0px;
  flex: 0 0 calc((100% - 40px) / 3); 
  box-sizing: border-box;
}
}

.navSearchLayout a{
  width: 100%;
  display: flex;
  align-items: center;
  gap: 20px;
  font-weight: 500;
}
.search_product_name{
  flex: 1 1 auto;
  min-width: 0;
  font-weight: 500;
  font-size: 15px;
  line-height: 1.35;
  margin: 0;
  width: auto;
}
.navSearchLayout img {
    max-width: 100%;
    display: block;
    max-height: 50px;
    border-radius: 5px;
    max-width: 50px;
    width: 50px;
    height: 50px;
    object-fit: contain;
    flex: 0 0 50px;
}
.navSearchLayout{
  width: 100%;
  max-width: 343.12px;
  position: relative;

  && input{
    width: 100%;
    height: 50px;
    border-radius: 25px;
    font-size: 15px;
    color: #959595;
    background-color: #F0F0F0;
    padding: 0px 50px 0px 20px;
  }
}
.searchInput{
  position: relative;
  width: 100%;
  height: max-content;

  && svg{
    position: absolute;
    top: 15px;
    right: 15px;
  }
}
.searchClose{
  position: absolute;
  right: 8px;
  top: 50%;
  transform: translateY(-50%);
  width: 44px;
  height: 44px;
  border: 0;
  background: transparent;
  color: #272727;
  font-size: 28px;
  line-height: 1;
  cursor: pointer;
  z-index: 2;
}

.navSearchLayout.active{
  width: 95%;
  max-width: 1320px;
  position: absolute;
  left: 0;
  right: 0;
  margin: 0 auto;
  z-index: 30000;
}

.search_categories{
  span{
    margin-bottom: 40px;
    display: flex;
  }
  ul{
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 10px;
    list-style: none;
    padding: 0;
    margin: 0;
    
    li{
      width: 100%;
      margin: 0px 0px 0px 0px;
      flex: auto;
      border: none;

      a{
        width: 100%;
        flex: auto;
      }
    }
  }
}

@media (min-width: 980px){
  .search_results{
    width: min(760px, calc(100vw - 48px));
    max-width: min(760px, calc(100vw - 48px));
    left: 0;
    right: auto;
  }
  .item_search li{
    flex: 0 0 calc((100% - 20px) / 2);
  }
  .navSearchLayout.active{
    top: 15px;
    width: 100%;
  }
  .navSearchLayout.active .search_results{
    width: 100%;
    max-width: 100%;
    right: 0;
  }
  .navSearchLayout.active .item_search li{
    flex: 0 0 calc((100% - 40px) / 3);
  }
}

@media (max-width: 979px){
  .navSearchLayout{
    display: none!IMPORTANT;
    visibility: hidden;
  }
  .navSearchLayout.active{
    width: 100%;
    max-width: none;
    position: fixed;
    left: 0;
    right: 0;
    top: 0;
    margin: 0;
    display: flex!IMPORTANT;
    flex-direction: column;
    padding: 12px 16px 8px;
    background-color: #FFFFFF;
    z-index: 30000;
    height: calc(100dvh - 60px);
    overflow: hidden;
    visibility: visible;
    box-sizing: border-box;
  }
  .navSearchLayout.active input{
    font-size: 16px;
    color: #272727;
    padding-right: 52px;
  }
  .search_results{
    position: relative;
    top: auto;
    left: auto;
    right: auto;
    flex: 1 1 auto;
    min-height: 0;
    width: 100%;
    max-width: 100%;
    margin: 12px 0 0;
    padding: 0 0 12px;
    border-radius: 0;
    box-shadow: none;
    max-height: none;
    overflow-x: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: column;
    flex-wrap: nowrap;
    -webkit-overflow-scrolling: touch;
  }
  .search_results span,
  .search_status{
    font-size: 15px;
    margin-bottom: 10px;
  }
  .search_categories{
    min-width: 0;
    max-width: none;
    width: 100%;
    border-right: none;
    border-bottom: 1px solid #00000014;
    padding: 0 0 12px;
    margin: 0 0 12px;
  }
  .search_categories span{
    margin-bottom: 10px;
  }
  .search_categories ul{
    flex-direction: row;
    flex-wrap: wrap;
    gap: 8px;
  }
  .search_categories li{
    width: auto;
    flex: 0 1 auto;
  }
  .search_categories li a{
    width: auto;
    max-width: 100%;
    min-height: 44px;
    padding: 10px 14px;
    border-radius: 16px;
    align-items: center;
    background: #F0F0F0;
    font-size: 14px;
    line-height: 1.3;
  }
  .item_search,
  .search_results.has-categories .item_search{
    width: 100%;
    min-width: 0;
    display: block;
  }
  .item_search ul{
    flex-direction: column;
    flex-wrap: nowrap;
    height: auto;
    max-height: none;
    overflow: visible;
    gap: 0;
  }
  .item_search li{
    flex: 0 0 auto;
    width: 100%;
    min-width: 0;
    margin: 0;
    padding: 10px 0;
    border-bottom: 1px solid #00000014;
  }
  .item_search li.search_empty_item{
    border-bottom: none;
    color: #6b6b6b;
    font-size: 15px;
  }
  .navSearchLayout a{
    gap: 12px;
    min-width: 0;
    align-items: center;
  }
  .search_product_name{
    overflow-wrap: anywhere;
    word-break: break-word;
  }
  .navSearchLayout img{
    flex: 0 0 56px;
    width: 56px;
    height: 56px;
    max-width: 56px;
    max-height: 56px;
    background: #F7F7F7;
  }
  .navSearchLayout ul{
    top: auto;
    height: auto;
    max-height: none;
  }
}
</style>
