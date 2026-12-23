<template>
  <div class="cart_item">
    <!-- <input type="checkbox" checked class="cart_item_checkbox_action"> -->
    <img v-if="store?.isAuthenticated" :src="`${base_url}${cart_item?.image}`" :alt="cart_item?.alt_image" :title="cart_item?.title_image">
    <img v-else :src="cart_item?.image" :alt="cart_item?.alt_image" :title="cart_item?.title_image">
    <div class="cart_item_info">
      <div class="cart_item_title">
        <h2>
          <NuxtLink :to="`/product/${cart_item?.slug}/`">
          {{cart_item?.name}}
          </NuxtLink>
          
          <!-- Кирпич полнотелый рядовой М-15 -->
          

          <br>
          <span>
            <!-- Артикул товара: 7606 -->
            Артикул товара:
            {{cart_item?.article}}
          </span>
        </h2>
        <button @click="removeFromCartItem">
          <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M4.25863 15.1999L3.71531 4.3335H18.2795L17.7362 15.1999C17.6297 17.3288 15.8726 19.0002 13.7412 19.0002H8.25364C6.12215 19.0002 4.36507 17.3288 4.25863 15.1999Z" stroke="#CE2E41" stroke-width="2"/>
          <path d="M7.83594 4H14.1693V3C14.1693 1.89543 13.2738 1 12.1693 1H9.83594C8.73137 1 7.83594 1.89543 7.83594 3V4Z" stroke="#CE2E41" stroke-width="2"/>
          <path d="M1.83594 4.1665H20.1693" stroke="#CE2E41" stroke-width="2" stroke-linecap="round"/>
          <path d="M13.5 9.1665V13.3332" stroke="#CE2E41" stroke-width="2" stroke-linecap="round"/>
          <path d="M8.5 9.1665V13.3332" stroke="#CE2E41" stroke-width="2" stroke-linecap="round"/>
          </svg>
        </button>
      </div>
      <div class="cart_item_actions">
        <div class="cart_item_price">
          <div class="cart_item_fimal_price">
            <h3>
              {{ priceOnRequest ? PRICE_ON_REQUEST_LABEL : `${formatPrice(total_price)} руб.` }}
            </h3>
            <span v-if="!priceOnRequest">
              {{formatPrice(price)}} руб. шт.
            </span>
          </div>
          <p v-if="!priceOnRequest && discountAmount > 0">
            Скидка {{formatPrice(discountAmount)}} руб.
          </p>
        </div>
        <div class="cart_item_count">
          <div class="item_count no-select">
          <span @click="decrement">
            <!-- - -->
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.5 10L17.5 10" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

          </span>
            <input class="br-5 jc-c df tc-c no-select" type="number" disabled :value="count" @input="onCountInput($event)">
          <span @click="increment">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 1.5V16.5" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1.5 9L16.5 9" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

            <!-- + -->
          </span>

        </div>
        <!-- <span>Количество: 1 шт.</span> -->
        <!-- <span>Количество: {{cart_item?.quantity}} шт.</span> -->
        </div>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
// Обработка ручного ввода количества
function onCountInput(e) {
  let val = Number(e.target.value);
  if (isNaN(val) || val < 1) val = 1;
  count.value = val;
  if (!store.accessToken && !store.isAuthenticated){
    updateCartInLocalStorage();
  } else {
    updateCartInLocalServer();
  }
  // Пересчитываем цену и скидку
  if (priceOnRequest.value) {
    discountAmount.value = 0
    total_price.value = 0
    return
  }
  if (price.value && discount.value > 0) {
    discountAmount.value = Math.round(((price.value * count.value) * discount.value) / 100);
    total_price.value = Math.round(price.value * count.value - discountAmount.value);
  } else {
    discountAmount.value = 0;
    total_price.value = Math.round(Number(props.cart_item?.price) * count.value);
  }
}

import {base_url} from '@/api/api';
import axios from 'axios';
import { authAxios } from "@/composables/authAxiosSettings";
import { getProductUnitPrice, isPriceOnRequest, PRICE_ON_REQUEST_LABEL } from '@/utils/productPrice';
const newAxios = authAxios();
const props = defineProps(['cart_item']);


const count = ref(Math.round(props?.cart_item?.quantity));

// console.log(props.cart_item);
import { useAuthStore } from '@/stores/auth';
const store = useAuthStore();

const removeFromCartItem = () => {
  store.removeFromCart(props.cart_item?.id);
}
const total_price = ref(0)

const priceOnRequest = computed(() => isPriceOnRequest(props.cart_item))
const unitPrice = computed(() => getProductUnitPrice(props.cart_item))
const price = ref(unitPrice.value)
const discount = ref(priceOnRequest.value ? 0 : Number(props.cart_item?.discount))
const discountAmount = ref(Number(0))

// Проверяем, есть ли цена и скидка
if (!priceOnRequest.value && price.value && discount.value > 0) {
  discountAmount.value = Math.round(((price.value * count.value) * discount.value) / 100); // Сумма скидки
  total_price.value = Math.round(price.value * count.value - discountAmount.value); // Итоговая цена
} else if (!priceOnRequest.value) {
  discountAmount.value = 0;
  discount.value = 0
  total_price.value = Math.round(price.value) * count.value; // Если скидки нет, итоговая цена равна цене
  price.value = Math.round(price.value) * count.value; // Если скидки нет, итоговая цена равна цене
}


async function updateCartInLocalServer() {
  const productId = props?.cart_item?.id;

              try {
            const response = await newAxios.post('carts/add/', {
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
  // Предположим, что у нас есть идентификатор продукта, который вы хотите обновить
  const productId = props?.cart_item?.id;
   
  // Находим продукт в корзине
  const productInCart = cart.find(item => item.id === productId);
  if (productInCart) {
    productInCart.quantity = Math.round(count.value); // Обновляем количество
  } else {
    // Если продукта нет в корзине, можно добавить его с количеством
    cart.push({id: productId, quantity: count.value});
  }
  // Сохраняем обновленную корзину обратно в localStorage
  localStorage.setItem(cartKey, JSON.stringify(cart));
}

function increment() {
  count.value++;
  store.incrementItemCount(props?.cart_item?.id);
  if (!store.accessToken && !store.isAuthenticated){
    updateCartInLocalStorage();
  } else {
    updateCartInLocalServer();
  };
  
  if (priceOnRequest.value) return

  if (price.value && discount.value > 0) {
    discountAmount.value = ((price.value * count.value) * discount.value) / 100; // Сумма скидки
    total_price.value = (props.cart_item?.price * count.value) - discountAmount.value; // Итоговая цена
} else {
    total_price.value = Math.round(price.value + props.cart_item?.price); // Если скидки нет, итоговая цена равна цене
    price.value += props.cart_item?.price
}
}



function decrement() {

  if (count.value < 2) {
    return
  }
  else{
    count.value--;
    store.decrementItemCount(props?.cart_item?.id);
          // Обновление корзины в localStorage
      if (!store?.accessToken && !store?.isAuthenticated){
      updateCartInLocalStorage();
          } else {
      updateCartInLocalServer();
    }
    if (priceOnRequest.value) return

    if (price.value && discount.value > 0) {
      discountAmount.value = Math.round(((price.value * count.value) * discount.value) / 100); // Сумма скидки
      total_price.value = Math.round((props.cart_item?.price * count?.value) - discountAmount.value); // Итоговая цена
    } else {
      total_price.value = Math.round(price.value - props.cart_item?.price); // Если скидки нет, итоговая цена равна цене
      price.value -= props.cart_item?.price;
      }
      // // Обновление корзины в localStorage
      // updateCartInLocalStorage();
  }
}
</script>

<style scoped>
.cart_item{
  width: 100%;
  max-width: 879px;
  padding: 20px 20px 20px 20px;
  border-radius: 5px;
  background-color: white;
  display: flex;
  gap: 20px;
  position: relative;
}

.cart_item img{
  max-width: 100px;
  max-height: 100px;
  height: 100px;
  width: 100px;
  border: 1px solid #00000020;
  padding: 10px 10px 10px 10px;
  border-radius: 5px;
}
.cart_item_info{
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.cart_item_title{
  display: flex;
  justify-content: space-between;
  width: 100%;
}

.cart_item_title h2{
  font-size: 20px;
  font-weight: 700;
}

.cart_item_title h2 span{
  font-size: 14px;
  font-weight: 400;
  color: #777777;
}

.cart_item_fimal_price{
  display: flex;
  gap: 10px;
  align-items: center;
}
.cart_item_fimal_price span{
  font-size: 13px;
  text-decoration: line-through;
}

.cart_item_fimal_price h3{
  font-size: 24px;
  font-weight: 700;
  color: #CE2E41;
}

.cart_item_price{
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.cart_item_price p{
  font-size: 15px;
}

.cart_item_actions{
  display: flex;
  justify-content: space-between;
}


.item_count{
  display: flex;
  justify-content: space-between;
  font-size: 15px;
  font-weight: 700;
  width: max-content;
  align-items: center;
  gap: 10px;
  border: 1px solid #f0f0f0;
  padding: 5px 20px 5px 20px;
  border-radius: 5px;
  height: 50px;
  max-width: max-content!IMPORTANT;
  && input{
    width: max-content;
    min-width: max-content;
    width: 35px;
    min-width: auto;
    padding: 0px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    line-height: 0;
    position: relative;
    left: 9px;
    font-weight: 500;
    font-size: 20px;
  }
  && span{
    color: #CE2E41;
    font-weight: 700;
    font-size: 20px;
    z-index: 15;
    cursor: pointer;
  }
}

.cart_item_count{
  display: flex;
  gap: 20px;
  align-items: center;
}
.cart_item_count span{
  font-size: 15px;
  font-weight: 400;
  color: inherit;
  min-width: max-content;
}
.cart_item_checkbox_action{
  position: absolute;
  width: 20px;
  height: 20px;
  border-radius: 5px;
  top: 15px;
  left: 15px;
}
input[type="checkbox"] { accent-color: #CE2E41; cursor: pointer;}

@media (max-width: 979px){
  .cart_item_actions{
    flex-direction: column;
  }
  .cart_item_title h2{
    font-size: 16px;
  }
  .cart_item_title{
    && button{
      padding: 0px 0px 0px 0px;
      margin: -29px 0px 0px 0px;
      top: -15px;
    }

  }
    .cart_item_count{
      margin: 0px 0px 0px 0px!IMPORTANT;
    }
  .item_count{width: 100%;padding: 0px 15px 0px 15px;}
  .cart_item_fimal_price h3{
    font-size: 20px;
  }
  .cart_item_price p{
    margin: 0px 0px 15px 0px;
  }
}
</style>