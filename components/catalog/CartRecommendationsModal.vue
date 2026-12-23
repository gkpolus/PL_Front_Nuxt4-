<script setup>
import { onMounted, onUnmounted } from 'vue';

let scrollY = 0;
let scrollbarWidth = 0;

function lockBodyScroll() {
  scrollY = window.scrollY;
  scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
  document.body.style.position = 'fixed';
  document.body.style.top = `-${scrollY}px`;
  document.body.style.left = '0';
  document.body.style.width = '100%';
  if (scrollbarWidth > 0) {
    document.body.style.paddingRight = `${scrollbarWidth}px`;
  }
}

function unlockBodyScroll() {
  document.body.style.position = '';
  document.body.style.top = '';
  document.body.style.left = '';
  document.body.style.width = '';
  document.body.style.paddingRight = '';
  window.scrollTo(0, scrollY);
}

onMounted(() => {
  lockBodyScroll();
});
onUnmounted(() => {
  unlockBodyScroll();
});
import {apiConfig, base_url} from '@/api/api';
const props = defineProps({
  product: Object,
  recommendations: Array
})
const emit = defineEmits(['close'])


// активная категория
const activeCategory = ref(null)

// onMounted(() => {
//   document.documentElement.style.overflow = 'hidden'
// })

onUnmounted(() => {
    // document.documentElement.style.overflow = 'hidden'
    document.documentElement.style.overflow = ''
  document.documentElement.style.overflow = ''
})
onMounted(() => {
    // document.documentElement.style.overflow = 'hidden'
    document.documentElement.style.overflow = ''
  const keys = Object.keys(props.recommendations)
  if (keys.length > 0) {
    activeCategory.value = keys[0]
  }
})
import axios from 'axios';
import { authAxios } from "@/composables/authAxiosSettings";
const newAxios = authAxios();
const recommendations = props.recommendations

import { useAuthStore } from '@/stores/auth';
const store = useAuthStore();
const {cartItemCount, local_cart, isAuthenticated, accessToken, get_opt, price_list} = storeToRefs(store);


const item_count = computed(() => props.product.value?.quantity); 
const productId = ref(props.product?.id);

// Функция для проверки, находится ли продукт в корзине
const isProductInCart = () => {
  // console.log(`Айди продукта ${productId.value}`);
  return local_cart.value.some(item => item?.id === productId.value);
};
// Используем computed для реактивного отслеживания
const productExists = computed(() => isProductInCart());
// Функция для получения количества товара в корзине
const getProductQuantityInCart = (productId) => {
  const cartItem = local_cart.value.find(item => item?.id === productId);
  return cartItem ? cartItem.quantity : 0; // Если товар найден, возвращаем его количество, иначе 0
};
// Определяем количество товара
const productQuantity = computed(() => {
  if (!productId.value) return 1; // Если productId не установлен, возвращаем 1
  return productExists.value ? getProductQuantityInCart(productId.value) : 1;
});

// Используем ref для реактивного отслеживания количества
const count = ref(productQuantity.value);
const product_name = ref('asdasda')
watch(productQuantity, (newQuantity) => {
  count.value = newQuantity;
});

async function updateCartInLocalServer() {
  const productId = props.product?.id;

              try {
            const response = await newAxios.post(`/carts/add/`, {
                id: productId,
                quantity: count.value
            });

            // console.log('Данные на обновление корзины отправлены')

            if (response.data) {
                        // local_cart.value = response.data.items.map(cartItem => {
                        // const { id, quantity, info } = cartItem; // Извлекаем id, quantity и info
                        //         return {
                        //             id,
                        //             quantity,
                        //             // image: `${window.location.origin}${info.image}`,
                        //             ...info // Распаковываем все поля из info
                        //             };
                        //    });      
                // console.log(`Данные корзины с сервера${response.data.items}`)                
            };
            
            } catch (error){
                // console.error("Ошибка при обновлении корзины", error);
            }
}

function updateCartInLocalStorage() {
  const cartKey = 'cart'; // Ключ для localStorage
  const cart = store.local_cart;

   // Находим продукт в корзине
  const productInCart = cart.find(item => item.id === productId.value);

  if (productInCart) {
    productInCart.quantity = Math.round(count.value); // Обновляем количество
  } else {
    // Если продукта нет в корзине, можно добавить его с количеством
    cart.push({id: productId.value, quantity: count.value});
  }
  // Сохраняем обновленную корзину обратно в localStorage
  localStorage.setItem(cartKey, JSON.stringify(cart));
}

function increment() {
  count.value++;
  store.incrementItemCount(productId.value);
  if(productExists.value){
    if (!accessToken.value && !isAuthenticated.value){
      updateCartInLocalStorage();
    } else {
      updateCartInLocalServer();
    }    
  }  
}
function decrement() {
  if (count.value < 2) {
    return
  }
  else{
    count.value--;
    // Пример вызова функции
    store.decrementItemCount(productId.value);
    
      if(productExists.value){
      // Обновление корзины в localStorage
      if (!accessToken.value && !isAuthenticated.value){
      updateCartInLocalStorage();
          } else {
      updateCartInLocalServer();
    }
      }

  }
}

// Закрытие только по клику на подложку
function onBackdropClick(e) {
  if (e.target === e.currentTarget) {
    emit('close');
  }
}


const imageUrl = computed(() => {
  const image = props.product?.image

  if (!image) return ''

  const isFullUrl = /^https?:\/\//i.test(image)

  return isFullUrl ? image : `${base_url}${image}`
})
</script>

<template>
  <div class="modal-backdrop" @click="onBackdropClick">
    <div class="modal">
      <button style="position: absolute;z-index: 9999;right: 30px;top: 20px;font-size: 25px;" @click="emit('close')">×</button>
      <h2>Товар добавлен в корзину</h2>
      <div class="product_info">
        <div class="product_title">
          <span>{{ product?.name }}</span>
          <span class="product_article">
            Артикул товара: {{ product?.article }}
          </span>
        </div>
        
        <div class="produt_layer">
            <div class="product_img">
            <img :src="imageUrl" :alt="product?.name" />
            </div>
            <div class="product_informations">
            <div class="product_price">
                {{ product?.price }} руб.

            <div class="item_count">
              <span @click="decrement" style="cursor: pointer;">
                
                
                <svg width="18" height="2" viewBox="0 0 18 2" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.5 1L16.5 1" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                <!-- - -->
              
              
              </span>
                <input class="br-5 jc-c df tc-c" type="number" :value="count" style="padding: 0px 0px 0px 0px;">
              <span @click="increment" style="cursor: pointer;">
                
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 1.5V16.5" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1.5 9L16.5 9" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                <!-- + -->
              
              
              </span>
            </div>

            </div>
            </div>
        </div>

      </div>
      
      <h3 v-if="recommendations && Object.keys(recommendations).length">Рекомендуем добавить к покупке</h3>
  <div class="products_list" v-if="recommendations && Object.keys(recommendations).length">
    <div class="tabs">
      <button
        v-for="(products, categoryName) in recommendations"
        :key="categoryName"
        @click="activeCategory = categoryName"
        :class="{ active: activeCategory === categoryName }"
      >
        {{ categoryName }}
      </button>
    </div>



        <SfScrollable class="m-auto py-4 items-center w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" buttons-placement="floating" drag>
      <template #previousButton="defaultProps">
      <SfButton
        v-bind="defaultProps"
        class="absolute z-10 left-4 bg-white bg-white hidden md:block item_preview"
       
        square
      >
      <!-- size="lg" -->
        <SfIconChevronLeft />
      </SfButton>
      </template>

          <CatalogProductCartRecommendation :product_item="item" v-for="item in recommendations[activeCategory]" :key="item.id" style="max-width: 316px;">
            {{item}}
          </CatalogProductCartRecommendation>

      <template #nextButton="defaultProps">
      <SfButton
        v-bind="defaultProps"
        class="absolute z-10 bg-white right-4 md:block item_next"
        square
      >
        <SfIconChevronRight />
      </SfButton>
      </template>
          </SfScrollable>
    
    <!-- <div class="recommendations">
      <div
        v-for="item in recommendations[activeCategory]"
        :key="item?.id"
        class="recommendation"
      >
      <img :src="`${base_url}${item?.image}`" alt="">
        {{ item?.name }}
      </div>
      <p>
{{item?.price}} р.
      </p>
    </div> -->
  </div>


<div class="modal_navigations">
  <button class="button button--secondary" @click="emit('close')">Продолжить покупки <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.5 10.59L8.08 6L3.5 1.41L4.91 0L10.91 6L4.91 12L3.5 10.59Z" fill="#CE2E41"/>
</svg>
</button>
  <a href="/cart"  @click="emit('close')"  style="width: 100%;"><button class="button button--primary"  @click="emit('close')">Перейти в корзину ({{ cartItemCount }}) <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.5 10.59L8.08 6L3.5 1.41L4.91 0L10.91 6L4.91 12L3.5 10.59Z" fill="white"/>
</svg>
</button>
</a>
</div>


    </div>
  </div>
</template>

<style scoped>
.modal_navigations{
  display: flex;
  gap: 10px;
  margin: 0px 0px 20px 0px;
}
.button--secondary{
  background: #CE2E411A;
  color: #272727;
  font-weight: 500;
  display: flex;
  gap: 9px;
}
.button--primary{
  color: #FFFFFF;
  background: #CE2E41;
  font-weight: 500;
  display: flex;
  gap: 9px;
}
.modal-backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 99999999999;
  height: 100dvh;
  width: 100%;
}
.modal {
  background: white;
  padding: 40px 40px 10px 40px;
  border-radius: 10px;
  max-width: 976px;
  width: 95%;
  display: flex;
  gap: 20px;
  flex-direction: column;
  overflow: hidden;
  overflow-y: auto;
  min-height: 450px;
  height: calc(100dvh - 100px);
  position: relative;
  max-height: calc(100dvh - 100px);
  position: relative;
  height: max-content;

  h2{
    font-size: 30px;
    font-weight: 700;
  }

  h3{
    font-size: 24px;
    font-weight: 700;
  }
}

.product_info{
    display: flex;
    gap: 20px;
    flex-direction: column;
    padding: 20px;
    border-radius: 5px;
    background: #a9d8bb20;
}

.product_img{
    width: 200px;width: 90px;
    height: 200px;height: 90px;
    padding: 10px 10px 10px 10px;
    border-radius: 5px;
    border: 1px solid #00000020;

    img{
        width: 100%;
        height: 100%;
        object-fit: contain;
        border-radius: 5px;
    }
}



.produt_layer{
    display: flex;
    gap: 20px;
}

.product_title{
    margin: 20px 0px 0px 0px;margin: 0px 0px 0px 0px;
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;gap: 9px;
    span{
        font-size: 24px;font-size: 20px;
        font-weight: 700;
    }
}

.product_price{
    padding: 20px 0px 0px 0px;
    padding: 0px 0px 0px 0px;
    font-size: 25px;font-size: 20px;
    color: #CE2E41;
    font-weight: 700;
}

.tabs {
  margin-bottom: 10px;
  width: 100%;
  overflow-x: auto;
  display: flex;
  gap: 10px;
}
.tabs button {
  padding: 5px 10px;
  cursor: pointer;
  padding: 15px 20px;
  border-radius: 5px;
  font-weight: 500;
  font-size: 15px;
  background-color: #F0F0F0;
    border-bottom: 2px solid #F0F0F0;
}
.tabs button.active {
  font-weight: 500;
  border-bottom: 2px solid #000;
  background-color: #000;
  color: #FFFFFF;
}

.item_count{
    display: flex;
    justify-content: space-between;
    font-size: 20px;
    font-weight: 700;
    width: 100px;
    align-items: center;
    display: flex;
    justify-content: space-between;
    font-size: 20px;
    font-weight: 700;
    width: 100px;
    align-items: center;
    gap: 0px;
    border: 1px solid #f0f0f0;
    padding: 5px 10px 5px 10px;
    border-radius: 5px;
    margin: 10px 0px 0px 0px;
    background-color: #FFFFFF;

    input{
      width: 100%;
      padding: 0px 0px 0px 20px;
    }
}

.product_article{
  font-size: 14px!IMPORTANT;
  font-weight: 500!IMPORTANT;
}

@media (max-width: 768px){
    .modal{
        h2{font-size: 20px;}
        h3{font-size: 18px;}
        height: 98dvh;
        padding: 20px 20px 10px 20px;


            background: white;
    padding: 40px 40px 10px 40px;
    padding: 20px 20px 10px 20px;
    border-radius: 10px;
    max-width: 976px;
    width: 99%;
    display: flex;
    gap: 20px;
    flex-direction: column;
    overflow: hidden;
    overflow-y: auto;
    min-height: 450px;
    height: calc(100dvh - 100px);
    max-height: 100dvh;
    position: relative;
    height: -moz-max-content;
    height: 100dvh;
    border-radius: 0;
    }
    .product_title{
        margin: 0px 0px 0px 0px;
        span{
            font-size: 18px;
        }
    }
    .product_info{
        gap: 10px;
    }
    .product_img{
        width: 150px;width: 90px;
        height: 150px;height: 90px;
    }
}

</style>
