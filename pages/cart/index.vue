<template>
  <Head>
    <Title>ГК ПОЛЮС | Корзина</Title>
    <Meta name="description" content="" />
  </Head>
  <section>
    <div class="content" style="margin: 0px auto 90px auto;">
    <nav class="content" style="padding: 0px 0px 0px 0px;width: 100%;    padding: 0px;
    width: calc(100% - 29px);width: 100%;
    display: flex;
    align-items: center;">
              <svg style="    height: max-content;
    width: 30px;min-width: 30px;max-width: 30px;
    border: 2px solid #000000;
    border-radius: 50px;padding: 4px;
    margin: 0px 20px 0px 0px;cursor: pointer;"   @click="goBack" fill="#000000" width="64px" height="64px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g data-name="Layer 2"> <g data-name="arrow-ios-back"> <rect width="24" height="24" transform="rotate(90 12 12)" opacity="0"></rect> <path d="M13.83 19a1 1 0 0 1-.78-.37l-4.83-6a1 1 0 0 1 0-1.27l5-6a1 1 0 0 1 1.54 1.28L10.29 12l4.32 5.36a1 1 0 0 1-.78 1.64z"></path> </g> </g> </g></svg>
    <ol class="breadcrumb">
      <li>
        <NuxtLink to="/">Главная</NuxtLink>        
      </li>
      <li><span>Корзина</span></li>
    </ol>
  </nav>
      <h1 v-if="local_cart?.length > 0">Корзина</h1>
      <div class="cart_layout">

        
        <img src="~/assets/img/spiner_site.gif" alt="" v-if="ifloading" style="display: flex;margin: 250px auto 250px auto;width: 150px;height: 150px;object-fit: contain;">


        <template v-else>
                <template v-if="local_cart?.length <= 0">
          <section class="content page_404_section">
        <svg width="100" height="100" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M50.0013 27.0415L81.3763 81.2498H18.6263L50.0013 27.0415ZM50.0013 10.4165L4.16797 89.5832H95.8346L50.0013 10.4165ZM54.168 68.7498H45.8346V77.0832H54.168V68.7498ZM54.168 43.7498H45.8346V60.4165H54.168V43.7498Z" fill="#CE2E41"/>
        </svg>

        <h1>Ваша корзина пока пуста</h1>
        <p>Найдите то, что вам нужно в каталоге или при помощи поиска</p>
        <NuxtLink to="/catalog/"><button class="button">Смотреть каталог
            <svg width="8" height="13" viewBox="0 0 8 13" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 11.09L4.58 6.5L0 1.91L1.41 0.5L7.41 6.5L1.41 12.5L0 11.09Z" fill="white"/>
            </svg>

        </button>
      </NuxtLink>
    </section>
        </template>

 
                <template v-else>
          <div class="cart_items">
          <CartItem v-for="cart_item in local_cart" :key="cart_item?.id" :cart_item="cart_item"></CartItem>
          <!-- <CartItem></CartItem>
          <CartItem></CartItem>
          <CartItem></CartItem>
          <CartItem></CartItem> -->

          <div class="cart_list_action_buttons">
            <!-- <button style="background-color: #CE2E411A;color: #272727;" @click="() => $router.go(-1)">
              <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.5 10.59L4.92 6L9.5 1.41L8.09 0L2.09 6L8.09 12L9.5 10.59Z" fill="#CE2E41"/>
              </svg>
              Вернуться к покупкам
            </button> -->
            <!-- <button
  style="background-color: #CE2E411A; color: #272727;"
  @click="goBack"
>
  <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M9.5 10.59L4.92 6L9.5 1.41L8.09 0L2.09 6L8.09 12L9.5 10.59Z" fill="#CE2E41" />
  </svg>
  Вернуться к покупкам
</button> -->
            <!-- <button style="background-color: #272727;color: #FFFFFF;" v-if="!isAuthenticated && totalAmount > 20000">
              Купить в 1 клик
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 10.59L7.58 6L3 1.41L4.41 0L10.41 6L4.41 12L3 10.59Z" fill="white"/>
              </svg>
            </button> -->
          </div>
        </div>

        <div class="cart_actions">
          <div class="cart_allert" v-if="!canCheckout">
            <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
            <circle cx="10.0026" cy="10.5002" r="9.16667" stroke="#CE2E41" stroke-width="1.5"/>
            <path d="M10 6.3335V10.5002" stroke="#CE2E41" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M10 13.8335V14.2502" stroke="#CE2E41" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <div class="cart_allert_text">
              <span>Минимальная сумма заказа 20 000 руб.</span>
              <p>Пожалуйста, добавьте ещё товаров в корзину</p>
            </div>

          </div>
          <div class="cart_allert" v-if="hasPriceOnRequestItems" style="background-color: #FFF8E6;">
            <div class="cart_allert_text">
              <span>Есть товары с ценой по запросу</span>
              <p>Их стоимость не входит в итог — менеджер уточнит цену при оформлении</p>
            </div>
          </div>
          <!-- <div class="cart_reserve">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <circle cx="10.0026" cy="10.0002" r="9.16667" stroke="#CE2E41" stroke-width="1.5"/>
              <path d="M10 5.8335V10.8335L12.0833 12.9168" stroke="#CE2E41" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>

              <span>До конца резерва по оптовой цене осталось</span>

              <p v-if="timeLeft >= 0">{{ formatTime(timeLeft) }}</p>
              <p v-else>00:00 Время вышло!</p>
          </div> -->
          <div class="cart_info">
            <ul>
              <li>
                <span>Товары</span>
                <span style="justify-content: flex-end;text-align: right;">
                  <!-- {{totalAmountWithoutDiscount}} руб. -->
                  {{formatPrice(totalAmountWithoutDiscount)}} руб.
                </span>
              </li>
              <li>
                <span>Скидка</span>
                <span style="justify-content: flex-end;text-align: right;">
                  <!-- {{totalDiscount}} руб. -->
                  {{formatPrice(totalDiscount)}} руб.
                </span>
              </li>
              <li>
                <span>Итого</span>
                <span style="justify-content: flex-end;text-align: right;font-size: 20px;font-weight: 700;color: #CE2E41;">
                  <!-- {{totalAmount}} руб. -->
                  {{formatPrice(totalAmount)}} руб.
                </span>
              </li>
              <li v-if="totalWeight > 0">
                <span>Общий вес корзины</span>
                <span style="justify-content: flex-end;text-align: right;font-size: 20px;font-weight: 700;color: #CE2E41;">
                  <!-- {{totalWeight}} кг. -->
                  {{ formatPrice(totalWeight) }} кг.

                </span>
              </li>
            </ul>
          </div>

          <hr>
          <!-- <div class="cart_promocode">
            <div class="cart_promocode_title">
              Есть промокод на скидку?
            </div>
            <div class="cart_promocode_input">
              <input type="text" placeholder="Введите промокод">
              <button>
                Применить
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 10.59L7.58 6L3 1.41L4.41 0L10.41 6L4.41 12L3 10.59Z" fill="#CE2E41"/>
                </svg>
              </button>
            </div>
          </div> -->
          
          <a href="/order">
            <button class="button" v-if="canCheckout">
              <!-- @click="navigateTo('/order')" -->
              Оформить заказ
              <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 10.59L7.58 6L3 1.41L4.41 0L10.41 6L4.41 12L3 10.59Z" fill="white"/>
              </svg>
            </button>
          </a>
        </div>
        </template>
        </template>



      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'page'
})

const timeLeft = ref(15 * 60 + 20); // 15 минут 20 секунд в секундах
const formatTime = (seconds) => {
  const minutes = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};



  const ifloading = ref(true)
    // onMounted(async () => {
    //   ifloading.value = false
    // })
onMounted(async () => {
  
  // const timer = setInterval(() => {
  //   if (timeLeft.value > 0) {
  //     timeLeft.value -= 1;
  //   } else {
  //     clearInterval(timer); // Остановить таймер, когда время истекло
  //   }
  // }, 1000);

  if (totalAmountWithoutDiscount.value === 0) {
    // Если корзина пуста, сразу отключаем загрузку
    ifloading.value = false;
  //  ifloading.value = false
  } else {
    // Имитируем задержку для демонстрации спиннера
    setTimeout(() => {
      ifloading.value = false;
    }, 1000); // Задержка в 1 секунду
  }
});

import {useAuthStore} from '@/stores/auth';
import { storeToRefs } from 'pinia';
import { apiConfig } from '~/api/api';
import { getProductUnitPrice, isPriceOnRequest } from '@/utils/productPrice';
const auth_store = useAuthStore();
const {auth_user_type, user_number, accessToken, refreshToken, isAuthenticated, login, cartItemCount, local_cart} = storeToRefs(auth_store);


//console.log(local_cart.value)

const pricedCartItems = computed(() =>
  local_cart.value.filter((item) => !isPriceOnRequest(item)),
)

const hasPriceOnRequestItems = computed(() =>
  local_cart.value.some((item) => isPriceOnRequest(item)),
)

const canCheckout = computed(() => {
  if (local_cart.value.length === 0) return false
  if (pricedCartItems.value.length === 0) return true
  return totalAmount.value >= 20000
})

// Вычисляем общую сумму товаров в корзине без учета скидок
const totalAmountWithoutDiscount = computed(() => {
    return local_cart.value.reduce((total, item) => {
        if (isPriceOnRequest(item)) return total
        const unitPrice = getProductUnitPrice(item)
        return Math.round(total + (unitPrice * item.quantity));
    }, 0);
});

// Вычисляем общую сумму товаров в корзине
const totalAmount = computed(() => {
    return local_cart.value.reduce((total, item) => {
        if (isPriceOnRequest(item)) return total
        const unitPrice = getProductUnitPrice(item)
        const discountAmount = Math.round((unitPrice * item.discount / 100) * item.quantity);
        return Math.round(total + (unitPrice * item.quantity) - discountAmount);
    }, 0);
});

// Вычисляем общую скидку
const totalDiscount = computed(() => {
    return local_cart.value.reduce((total, item) => {
        if (isPriceOnRequest(item)) return total
        const unitPrice = getProductUnitPrice(item)
        const discountAmount = Math.round((unitPrice * item.discount / 100) * item.quantity);
        return Math.round(total + discountAmount);
    }, 0);
});

// Вычесляем вес корзины и всех товаров
const totalWeight = computed(() => {
  return local_cart.value.reduce((total, item) => {
    const weightParam = item.dynamic_parameter_values?.find(
      param => param.dynamic_parameter?.name?.toLowerCase() === 'вес'
    );
    const weight = parseFloat(weightParam?.value) || 0;
    return total + (weight * item.quantity);
  }, 0);
});




const router = useRouter()

const goBack = () => {
  router.go(-1)
  // подождать чуть, пока произойдёт навигация
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100)
}
</script>

<style scoped>


h1{
  font-size: 35px;
  font-weight: 700;
  margin: 25px 0px 25px 0px;
}
.cart_layout{
  display: flex;
  justify-content: space-between;
  gap: 20px;
}


.cart_items{
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 0px 0px 50px 0px;
  max-width: 100%;
  width: calc(100% - 424px);
}

.cart_list_action_buttons{
  display: flex;
  align-items: center;
  gap: 10px;
}
.cart_list_action_buttons button{
  display: flex;
  width: 50%;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 20px 20px 20px 20px;
  border-radius: 5px;
}

.cart_actions{
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 20px 20px 20px 20px;
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 424px;
  height: max-content;
  gap: 20px;
}



.cart_allert{
  border: 1px solid #CE2E41;
  border-radius: 5px;
  padding: 10px 20px 10px 20px;
  display: flex;
  gap: 15px;
  align-items: center;
}

.cart_allert_text{}
.cart_allert_text span{
  font-size: 16px;
  font-weight: 700;
  color: #CE2E41;
}
.cart_allert_text p{
  font-size: 13px;
  font-weight: 400;
  color: #272727;
}

.cart_reserve{
  background-color: #CE2E411A;
  padding: 10px 20px 10px 20px;
  border-radius: 5px;
  display: flex;
  justify-content: space-between;
  font-size: 13px;
  align-items: center;
}

.cart_reserve p{
  color: #CE2E41;
  font-size: 16px;
  font-weight: 500;
}
.cart_info{
  width: 100%;
}
.cart_info ul{
  gap: 10px;
  display: flex;
  flex-direction: column;
}
.cart_info li{
  width: 100%;
}

.cart_info li span{
  width: 50%;
  display: flex;
  align-items: center;
}

.cart_promocode{
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.cart_promocode_input{
  display: flex;
  gap: 10px;
}
.cart_promocode_input input{
  font-size: 15px;
  padding: 20px 20px 20px 20px;
  border-radius: 5px;
  border: 1px solid #00000020;
  width: 100%;
  height: 50px;
}

.cart_promocode_input button{
  background-color: #CE2E411A;
  border-radius: 5px;
  padding: 20px 20px 20px 20px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  font-weight: 500;
  height: 50px;
}


.page_404_section{
    display:flex;
    justify-content: center;
    flex-direction: column;
    align-items: center;
    min-height: 40dvh;
    text-align: center;

    && h1{
        font-size: 40px;
        font-weight: 700;
    }

    && p{
        font-size: 20px;
    }

    && button{
        width: max-content;
        padding: 25px 25px 25px 25px;
        margin: 20px 0px 0px 0px;
        gap: 10px;
    }
}

@media (max-width: 979px){
    .page_404_section{
        && h1{
            font-size: 25px;
        }

        && p{
            font-size: 15px;
        }
    }
    .cart_layout{
      flex-direction: column;
    }
    .cart_items{
      width: 100%;
      margin: 0px 0px 0px 0px;
    }
    .cart_list_action_buttons{
      flex-direction: column;

      button {
        width: 100%;
      }
    }
    .cart_actions{
      width: 100%;
      max-width: 100%;
    }
}
nav{
  margin: 25px auto auto auto;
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
  content: '';
  color: #959595;
}
</style>