<template>
  <article>
    <div class="product-cart">
      <svg width="43" height="25" viewBox="0 0 43 25" fill="none" xmlns="http://www.w3.org/2000/svg" v-if="product_item?.hit">
      <rect width="43" height="25" rx="5" fill="#FEF127"/>
      <path d="M19.373 17H16.799L14.693 13.828L12.587 17H10.013L13.406 12.203L10.325 7.9H12.886L14.693 10.591L16.5 7.9H19.061L15.98 12.203L19.373 17ZM19.8529 17V10.994H21.8159V14.244H21.8419L24.3899 10.994H26.1189V17H24.1559V13.75H24.1299L21.5819 17H19.8529ZM32.5824 10.994V12.762H30.6714V17H28.7084V12.762H26.7974V10.994H32.5824Z" fill="#272727"/>
      </svg>   
      <!-- <img @click="navigateTo(`/product/${product_item?.slug}/`)" :src="product_item?.image" :alt="product_item?.name" :title="product_item?.name" style="cursor: pointer;"> -->


      <img v-if="type == 'viewed'" @click="navigateTo(`/product/${product_item?.slug}/`)" :src="`${base_url}${product_item?.image}`" :alt="product_item?.name" :title="product_item?.name" style="cursor: pointer;">
      <img v-else @click="navigateTo(`/product/${product_item?.slug}/`)" :src="`${base_url}/media/${product_item?.image}`" :alt="product_item?.name" :title="product_item?.name" style="cursor: pointer;">
      <NuxtLink :to="`/product/${product_item?.slug}/`"><h2>{{product_item?.name}}</h2></NuxtLink>
      <!-- <NuxtLink :to="`/product/${product_item?.slug}/`"><h2>{{product_item?.name}}</h2></NuxtLink> -->
      <!-- <ul class="item_list_value_key">
        <li v-for="params in product_item?.dynamic_parameter_values">
          <div class="item_key">{{params?.dynamic_parameter?.name}}</div>
          <div class="item_value">{{params?.value}} {{params?.info?.name}}</div>
        </li> -->
        <!-- <li>
          <div class="item_key">Размер:</div>
          <div class="item_value">200*80*46</div>
        </li>
        <li>
          <div class="item_key">Тип:</div>
          <div class="item_value">керамический</div>
        </li>
        <li>
          <div class="item_key">Вид:</div>
          <div class="item_value">полнотелый</div>
        </li>
        <li>
          <div class="item_key">Марка плотности:</div>
          <div class="item_value">D500</div>
        </li>
        <li>
          <div class="item_key">Производитель:</div>
          <div class="item_value">Липковский завод</div>
        </li> -->
      <!-- </ul> -->
      <div class="item_actions" :class="{'active': mobileButton}">
        <div class="item_action">
          <div class="item_price"> 
          <!-- Цена -->
          <!-- <div class="price-main">
            {{ displayedPrice }} руб.
          </div> -->         
          <!-- Кнопки -->
          <div class="price-buttons">
            <!-- Всегда -->
            <div
              class="item_price_dymanic_yes"
              :class="{ active: selectedKey === 'base' }"
              @click="selectBase"
            >
              Цена за штуку
            </div>

            <!-- Динамические -->
            <div
              v-for="p in altPrices"
              :key="p.id"
              class="item_price_dymanic_yes"
              :class="{ active: selectedKey === p.id }"
              @click="selectAlt(p)"
            >
              {{ p.name }}
            </div>
          </div>
          <div class="buttons_layer" :class="{'phone': mobileButton}">
                  <img v-if="type == 'viewed' && mobileButton" @click="navigateTo(`/product/${product_item?.slug}/`)" :src="`${base_url}${product_item?.image}`" :alt="product_item?.name" :title="product_item?.name" style="cursor: pointer;min-width: 70px;min-height: 70px;width: 70px;height: 70px;max-height: 70px;max-width: 70px;border: 1px solid #00000020;border-radius: 5px;margin: 0 0 0 0;" >
                  <img v-else @click="navigateTo(`/product/${product_item?.slug}/`)" :src="`${base_url}/media/${product_item?.image}`" :alt="product_item?.name" :title="product_item?.name" style="cursor: pointer;min-width: 70px;min-height: 70px;width: 70px;height: 70px;max-height: 70px;max-width: 70px;border: 1px solid #00000020;border-radius: 5px;margin: 0 0 0 0;" >


            <!-- <img :src="product_item?.image" alt="" style="min-width: 70px;min-height: 70px;width: 70px;height: 70px;max-height: 70px;max-width: 70px;border: 1px solid #00000020;border-radius: 5px;margin: 0 0 0 0;" v-if="mobileButton"> -->

            <div class="items_action_content_layer">
            <p style="font-size: 14px;" v-if="mobileButton">{{product_item?.name}}</p>
            <span v-if="product_item">
              {{product_item?.price}} руб.
            </span>
            <div class="price">
              {{ displayedPrice }} руб.
            </div>
            </div>
                    <div class="item_pay_action item_pay_action_hidden_mobile_visible">

        <div class="item_count">
          <span @click="decrement">-</span>
            <input class="br-5 jc-c df tc-c" type="number" :value="count">
          <span @click="increment">+</span>
        </div>
        <button class="button" v-if="productExists" @click="removeFromCartItem">Удалить из корзины</button>
        <button type="button" class="button" data-v-33c21f61="" @click="add_to_cart_item" v-if="!productExists">
        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-33c21f61=""><path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white" data-v-33c21f61=""></path>
        </svg>
        
        <!-- В корзину -->
        </button>
        <!-- <button type="button" class="button bc-grey" data-v-33c21f61="" v-if="!productExists">
        Быстрый заказ
        </button> -->
        </div>
          <!-- {{product_item?.prices}} -->
          <!-- <p @click="add_to_cart_item">Добавить в корзину</p>     <button @click="add_to_cart_item" style="">добавить в корзину</button> -->
          <button type="button" class="button pc_button" @click="toogleItemMobileButton" v-if="!mobileButton" style="display: flex;gap: 9px;">
            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" v-if="!productExists">
            <path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white"/>
            </svg>
            <ghfhf v-if="!!productExists">
            <!-- В корзину -->
             
            <svg fill="#FFFFFF" height="20px" width="20px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 128.411 128.411" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <polygon points="127.526,15.294 45.665,78.216 0.863,42.861 0,59.255 44.479,113.117 128.411,31.666 "></polygon> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> </g> </g></svg>
            
            <!-- В корзине -->
            </ghfhf>
            
          </button>
          </div>
          </div>
          <button class="mobile_item_button" @click="add_to_cart_item" v-if="!productExists">
            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white"/>
            </svg>
            <!-- В корзину -->
          </button>
        </div>
        <!-- <div class="item_color_list">
          <span>Цвета</span>
            <div class="iten_list_layout">
              <span                 
                v-for="color in product.colors"
                :key="color"
                :class="{ active: selectedColor === color }"
                :style="{ backgroundColor: color }"
                @click="selectColor(color)">                
                <img src="~/assets/img/item_color.png" alt="">
              </span>
            </div>           
        </div> -->

        
        <div class="item_pay_action item_pay_action_hidden_mobile">

        <div class="item_count">
          <span @click="decrement">-</span>
            <input class="br-5 jc-c df tc-c" type="number" :value="count">
          <span @click="increment">+</span>
        </div>
        <!-- <button class="button" v-if="productExists" @click="removeFromCartItem">Удалить из корзины</button> -->
        <button class="button" v-if="productExists" @click="navigateTo('/cart')">В корзине</button>
        <button type="button" class="button" data-v-33c21f61="" @click="add_to_cart_item" v-if="!productExists">
        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-33c21f61=""><path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white" data-v-33c21f61=""></path>
        </svg>
        
        <!-- В корзину -->
        </button>
        <!-- <button type="button" class="button bc-grey" data-v-33c21f61="" v-if="!productExists">
        Быстрый заказ
        </button> -->
        </div>

        <!-- <div class="item_info_link">
          Нужно индивидуальное решение?
          <NuxtLink to="">
            Получить КП со сметой
          </NuxtLink>
        </div> -->
        <div class="cart_item_exit_button" @click="toogleItemMobileButton">
          
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="#272727"/>
</svg>
        <!-- X -->
        
        </div>
      </div>

        
    </div>
  </article>
</template>

<script lang="ts" setup>
import {base_url} from '@/api/api';
import { useAuthStore } from '@/stores/auth';
const store = useAuthStore();
const {cartItemCount, local_cart, isAuthenticated, accessToken} = storeToRefs(store);
const props = defineProps({
  product_item: {
    type: Object,
    requaired: true,
  },
  type: {
    type: String,
    requaired: true,
  }
})


const as = isAuthenticated

// import { useCartStore } from '@/stores/cart';
// const cart_store = useCartStore();
// const {local_cart} = storeToRefs(cart_store);
const maxCount = ref(0);
const minCount = ref(0)



const item_count = props.product_item?.quantity
const productId = props.product_item?.id;
// Функция для проверки, находится ли продукт в корзине
const isProductInCart = (productId) => {
  return local_cart.value.some(item => item?.id === productId);
};
// Используем computed для реактивного отслеживания
const productExists = computed(() => isProductInCart(productId));
// Функция для получения количества товара в корзине
const getProductQuantityInCart = (productId) => {
  const cartItem = local_cart.value.find(item => item?.id === productId);
  return cartItem ? cartItem.quantity : 0; // Если товар найден, возвращаем его количество, иначе 0
};
// Определяем количество товара
const productQuantity = computed(() => {
  // Если продукт существует в корзине, возвращаем его количество, иначе 1
  return productExists.value ? getProductQuantityInCart(productId) : 1;
});
// Используем ref для реактивного отслеживания количества
const count = ref(productQuantity.value);
// Обновляем count, когда productQuantity изменяется
watch(productQuantity, (newQuantity) => {
  count.value = newQuantity;
});

const showModal = ref(false)
const addedProduct = ref(null)
const recommendations = ref([])


// Используем watch для отслеживания изменений в local_cart
watch(local_cart, (newCart) => {
  if (productExists.value) {
    const productInCart = newCart.find(item => item.id === productId);
    if (productInCart) {
      count.value = productInCart.quantity; // Обновляем count
    } else {
      count.value = 1; // Если продукт не найден в корзине, сбрасываем count
      //console.log('Продукт не найден в корзине')
    }
  } else {
    count.value = 1; // Если продукт не в корзине, сбрасываем count
    //console.log('Продукт не найден в корзине')
  }
}, { deep: true }); // Убедимся, что отслеживаются изменения в массиве

const add_to_cart_item = async () => {
  const count_item = count.value
  store.addToCart(props.product_item, count_item);  
}


const other_products = ref(false)

const removeFromCartItem = () => {
  store.removeFromCart(props.product_item?.id);
}

//@ts-nocheck
const mobileButton = ref(false);

function toogleItemMobileButton(){
  mobileButton.value = !mobileButton.value;
  if (mobileButton.value){
    document.documentElement.style.overflow='hidden'
  }else{
    document.documentElement.style.overflow=''
  }


}
// const cartKey = 'cart';
// const local_cart = ref([]);
// onMounted(() => {
//   local_cart.value = JSON.parse(localStorage.getItem(cartKey)) || [];
// });

const total_price = ref(0)


const price = props.product_item?.price
const discount = props.product_item?.discount

const discountAmount = ref();


// Вычисляемое свойство для total_price
// const total_price = computed(() => {
//   if (price && discount) {
//     const discountAmount = (price * discount) / 100; // Сумма скидки
//     return Math.round(price - discountAmount); // Итоговая цена
//   } else {
//     return Math.round(price); // Если скидки нет, итоговая цена равна цене
//   }
// });













// Ключ выбранной цены — 'base' по умолчанию
const selectedKey = ref('base')

// Оставляем только цены > 0
const altPrices = computed(() =>
  (props.product_item?.prices || []).filter(p => Number(p?.price) > 0)
)

// Отображаемая цена
const displayedPrice = computed(() => {
  if (selectedKey.value === 'base') {
    return total_price.value ?? 0
  }
  const p = altPrices.value.find(x => x.id === selectedKey.value)
  return p?.price ?? (total_price.value ?? 0)
})

// Выборы
function selectBase() {
  selectedKey.value = 'base'
}
function selectAlt(p) {
  selectedKey.value = p.id
}

// При смене товара сбрасываем выбор
watch(() => props.product_item?.id, () => {
  selectedKey.value = 'base'
})





// Функция для пересчета total_price
const calculateTotalPrice = () => {
  if (price && discount) {
    const discountAmount = (price * discount) / 100; // Сумма скидки
    total_price.value = Math.round(price - discountAmount); // Итоговая цена
  } else {
    total_price.value = Math.round(price); // Если скидки нет, итоговая цена равна цене
  }
};

// Изначальный расчет
calculateTotalPrice();
// Используем watch для отслеживания изменений в props.product_item
watch(() => props.product_item, () => {
  calculateTotalPrice();
}, { immediate: true }); // immediate: true для начального вызова

// // Проверяем, есть ли цена и скидка
// if (price && discount) {
//   discountAmount.value = (price * discount) / 100; // Сумма скидки
//     total_price.value = Math.round(price - discountAmount.value); // Итоговая цена
// } else {
//     total_price.value = Math.round(price); // Если скидки нет, итоговая цена равна цене
// }

// const total_price = ref(
//   price.value / 100 * discount.value
// )

function updateCartInLocalStorage() {
  const cartKey = 'cart'; // Ключ для localStorage
  const cart = store.local_cart;
  const productId = props.product_item?.id;
  

 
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


import axios from 'axios';
import { authAxios } from "@/composables/authAxiosSettings";
const newAxios = authAxios();

async function updateCartInLocalServer() {
  const productId = props.product_item?.id/* наш ID продукта */;

              try {
            const response = await newAxios.post('carts/add/', {
                id: productId,
                quantity: count.value
            });

            //console.log('Данные на обновление корзины отправлены')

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
                //console.log(`Данные корзины с сервера${response.data.items}`)                
            };
            
            } catch (error){
                //console.error("Ошибка при обновлении корзины", error);
            }
}
function increment() {
  count.value++;
  store.incrementItemCount(productId);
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
    store.decrementItemCount(productId);
    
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










//@ts-nocheck
// const product_item = ref({
//     id: 4,
//     title: 'asdasdas',
//     colors: ['зеленый', 'голубой', 'серый', 'белый'],
//     image: '/item_color.png'
//   })

const selectedColor = ref(null);

// onMounted(() => {
//   if (props.product_item.colors.length > 0) {
//     selectedColor.value = product.value.colors[0]; // Устанавливаем первый цвет активным
//   }
// });
const selectColor = (color) => {
  selectedColor.value = color;
};
const buyProduct = () => {
  if (selectedColor.value) {
    //console.log('Выбранный цвет:', selectedColor.value);
  } else {
    alert('Пожалуйста, выберите цвет перед покупкой.');
  }
};
</script>

<style scoped>
.buttons_layer{
  display: flex;
  justify-content: space-between;
}
.item_count{
  display: flex;
  justify-content: space-between;
  font-size: 20px;
  font-weight: 700;
  width: 100px;
  align-items: center;
  gap: 10px;
  /* border: 1px solid #f0f0f0; */
  padding: 5px 10px 5px 10px;
  border-radius: 5px;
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
    z-index: 15;
    cursor: pointer;
  }
}
.item_pay_action{
  display: flex;
  gap: 10px;
  align-items: stretch;
  margin: 20px auto 20px auto;
  margin: 0px auto 20px auto;
  position: relative;

  && input{
    font-size: 15px;
    max-width: max-content;
  }
  
  && button{
    max-width: max-content;
    padding: 0px 25px 0px 25px;
    display: flex!IMPORTANT;
  }
}

.item_pay_action .fill-current{
  color: #CE2E41;
}

.item_price{
  margin: 0px 0px 15px 0px;
}

.item_price_input{
  border: 1px solid #F0F0F0!IMPORTANT;
  align-items: center!IMPORTANT;
  display: flex!IMPORTANT;
  justify-content: center;
  border-radius: 5px;
}

.item_social_number{
  display: flex;
  align-items: center;
  min-width: max-content;
}
.item_info_link{
  && a{
    color: #CE2E41;
  }
}
.index-tab{
  position: relative;
}
.item_color_list{
  display: flex;
  gap: 10px;
  width: 100%;
  padding: 0px 0px 0px 0px;
  flex-direction: column;
  border-bottom: 1px solid #f0f0f0;
  border-bottom: 1px solid #FFFFFF;
  margin: 0px 0px 0px 0px;
  visibility: hidden;
  display: none;

  && img{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  && span{
    width: 25px;
    height: 25px;
    font-size: 14px;
    margin: 0;
  }
}

.mobile_item_button{
  display: none;
}

.iten_list_layout{
  display: flex;
  gap: 10px;
  width: 100%;
  padding: 0px 0px 0px 0px;
}
.iten_list_layout span{
  border-radius: 5px;
  cursor: pointer;
  padding: 2px;
}
.iten_list_layout span.active{
  outline: 2px solid #CE2E41;
}

/* article:hover{

} */

 article{
  height: 100%;
 }
 
.item_pay_action_hidden_mobile_visible{display: none!IMPORTANT;}
@media (min-width: 979px){

  article{
  width: 100%;
  position: relative;
  height: 100%;
  display: flex;
  align-items: flex-start;
  min-width: 300px;
}
  /* article:hover{
  cursor: pointer;
  width: 100%;
  box-sizing: border-box;
  padding: auto;
  height: 100%;
  display: flex;
  align-items: flex-start;
} */
   /*.product-cart:hover{
    position: absolute;
    width: 100%;
    z-index: 115;
    background-color: #FFFFFF;
    //box-shadow: 0px 0px 20px 0px #00000020;
    overflow: hidden;
  } */

/* .item_pay_action{
  display: none;
} */

/* article:hover .item_pay_action{
  display: flex;
} */

/* .product-cart:hover .item_color_list{
  visibility: visible;
  display: flex;
} */
  .pc_button{
    display: none!IMPORTANT;
  }
.product-cart:hover{
  && button{
    display: none;
  }
  .pc_button{
    display: none!IMPORTANT;
  }

}
}

.product-cart{
  padding: 25px 25px 25px 25px;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border: 1px solid #F0F0F0;
  border-radius: 15px;
  position: relative;
  background-color: #FFFFFF;
  height: 100%;

  && button{
    width: max-content;
    padding: 15px;
    
    svg{
      margin: 0 auto;
    }
  }
}


.item_action{
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.product-cart img{
  width: auto;
  height: 159px;
  object-fit: contain;
  margin: 0px 0px 20px 0px;
}

.product-cart svg{
  position: absolute;
  left: 15px;
  top: 15px;
}

.product-cart h2{
  font-size: 18px;font-size: 14px;
  font-weight: 500;font-weight: 400;
  display: -webkit-box;
  /* -webkit-line-clamp: 2; */
  /* line-clamp: 2; */
  -webkit-box-orient: vertical;
  /* text-overflow: ellipsis; */
  /* overflow: hidden; */
  /* white-space: nowrap; */
  width: 100%;
  margin: 0px 0px 5px 0px;
  height: max-content;
}

dl{
  display: flex;
  width: 100%;

dd{
    width: 50%;
  }

dl{
    width: 50%;
  }
}

.cart_list dd{width: 50%;}
.cart_list dl{width: 50%;}
.item_list_value_key{
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  margin: 0px 0px 20px 0px;
}
.item_list_value_key ul{
  display: flex;
  flex-direction: column;
}
.item_list_value_key li{
  width: 100%;
  display: flex;
  align-items: center;
}
.item_key{
  min-width: 50%!IMPORTANT;
  font-size: 13px;
  min-width: max-content;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.item_value{
  min-width: 50%!IMPORTANT;
  font-size: 13px;
  min-width: max-content;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

button{
  svg{
    position: static!IMPORTANT;
    top: 0px!IMPORTANT;
  }
}

.item_price{
  display: flex;
  margin: 0px 0px 20px 0px;
  flex-direction: column;
  width: 100%;
}

.item_price span{
  font-size: 15px;
  text-decoration: line-through;
}

.price{
  font-size: 20px;
  font-size: 25px!IMPORTANT;
  font-weight: 700;
  color: #CE2E41!IMPORTANT;
}


.product-cart .active{
  position: relative;
  width: 100%;
  z-index: 115;
  background-color: #FFFFFF;
  box-shadow: none
}

.cart_item_exit_button{
  display: none;
}

@media (max-width: 1320px){
  .item_pay_action{
    flex-wrap: wrap;
  }
}

@media (max-width: 979px){
  .item_price button{
    display: flex!IMPORTANT;
    /* display: none!IMPORTANT; */
  }
  /* .mobile_item_button{
    display: flex!IMPORTANT;
  } */

  .mobile_item_button{
    display: none!IMPORTANT;
  }
    /* article:hover{
    .product-cart{
    position: relative;
    width: 100%;
    z-index: 115;
    background-color: #FFFFFF;
    box-shadow: none
  }

  button{
      display: flex!IMPORTANT;
    }
    } */

    .product-cart:hover{
      && button{
        display: flex;
      }
    }
  .item_pay_action{
      display: none;
    }
  .item_info_link{
    display: none;
  }
  .item_actions.active{
  position: fixed;
  bottom: 60px;bottom: 0px;
  /* box-shadow:0px -15px 25px 0px #00000020!IMPORTANT;box-shadow: -25px -36vw 1063px 1000px #00000045 ! IMPORTANT; */
  width: 100%;
  left: 0;
  right: 0;
  padding: 50px 20px 20px 20px;
  padding: 40px 20px 20px 20px;
  height: 70dvh;min-height: 40dvh;height: 40dvh;
  z-index: 9999;

  && button{display: none;}
  }
  .active .item_pay_action{
    display: flex;
  }
  .active .item_info_link{
    display: flex;
    flex-direction: column;
  }
 .active .item_color_list{
  visibility: visible;
  display: flex;
} 
.active .item_count.item_count input{left: 0px;}
}

.active .cart_item_exit_button{
  position: absolute;
  right: 25px;right: 35px;
  top: 25px;top: 20px;
  cursor: pointer;
  font-size: 25px;
  display: flex;
  
  svg{
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
  }
}
.price-main {
  font-weight: bold;
  font-size: 1.2rem;
  margin-bottom: 8px;
  z-index: 99999;
}

.price-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  /* z-index: 99999; */
  align-items: center;
  font-size: 13px;
  margin: 10px 0px 20px 0px;
  font-weight: 500;
}

.item_price_dymanic_yes {
  padding: 4px 8px;
  background-color: #F0F0F0;
  cursor: pointer;
  border-radius: 4px;
  z-index: 99999;z-index: 700;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item_price_dymanic_yes.active {
  background-color: #272727;
  width: max-content;
  color: #FFFFFF;
}

.item_price_dymanic_yes:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.reset-btn {
  background: #f4f4f4;
  font-size: 0.9rem;
    z-index: 99999;
      font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
    padding: 4px 8px;
  background-color: #F0F0F0;
  cursor: pointer;
  border-radius: 4px;
}


.buttons_layer img{
  display: none;
}
.items_action_content_layer p{
  display: none;
}
@media (max-width: 679px){
  .buttons_layer.phone{
    gap: 20px;

    img{
      display: flex;
    }
  }
  .phone .items_action_content_layer{
    p{
      display: flex;
    }
    .price{
      font-size: 15px!IMPORTANT;
    }
    span{
      font-size: 12px;
      color: #00000040;
    }
  }
}
.button{
  height: 40px;
}
/* Chrome, Safari, Edge */
input[type=number]::-webkit-inner-spin-button,
input[type=number]::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type=number] {
  -moz-appearance: textfield;
}
</style>