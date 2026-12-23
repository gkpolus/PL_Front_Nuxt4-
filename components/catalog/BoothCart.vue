<template>
  <article>
    <div class="product-cart">
      <svg width="43" height="25" viewBox="0 0 43 25" fill="none" xmlns="http://www.w3.org/2000/svg" v-if="product_item?.hit">
      <rect width="43" height="25" rx="5" fill="#FEF127"/>
      <path d="M19.373 17H16.799L14.693 13.828L12.587 17H10.013L13.406 12.203L10.325 7.9H12.886L14.693 10.591L16.5 7.9H19.061L15.98 12.203L19.373 17ZM19.8529 17V10.994H21.8159V14.244H21.8419L24.3899 10.994H26.1189V17H24.1559V13.75H24.1299L21.5819 17H19.8529ZM32.5824 10.994V12.762H30.6714V17H28.7084V12.762H26.7974V10.994H32.5824Z" fill="#272727"/>
      </svg>   
      <!-- ЗАКАЗЧИК ПЛАТИТЬ КОПЕЙКИ ЛИБО ВООБЩЕ НЕ ПЛАТИТ, БУДЬТЕ ОСТОРОЖНЫ -->
      <div class="adaptive_info">
      <img @click="navigateTo(`/bitovka/${product_item?.slug}/`)" :src="product_item?.image" :alt="product_item?.name" :title="product_item?.name" style="cursor: pointer;">
      <NuxtLink :to="`/bitovka/${product_item?.slug}/`"><h2>{{product_item?.name}}</h2></NuxtLink>
      </div>
      <div class="item_actions">
        <div class="item_action">
          <div class="item_price"> 

          <div class="buttons_layer">
            <div class="items_action_content_layer">
            <span v-if="product_item">
              <!-- {{product_item?.price}} руб. -->
              {{formatPrice(product_item?.price)}} руб.
            </span>
            <div class="price">
              <!-- {{ displayedPrice }} руб. -->
              
              {{formatPrice(displayedPrice)}} руб.
            </div>
            </div>
            
          <button type="button" class="button pc_button" @click="toogleItemMobileButton" style="display: flex;gap: 9px;">
            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" v-if="!productExists">
            <path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white"/>
            </svg>
            <ghfhf v-if="productExists">
            <!-- В корзину -->             
            <svg fill="#FFFFFF" height="20px" width="20px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 128.411 128.411" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <polygon points="127.526,15.294 45.665,78.216 0.863,42.861 0,59.255 44.479,113.117 128.411,31.666 "></polygon> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> </g> </g></svg>
            
            <!-- В корзине -->
            </ghfhf>            
          </button>
          </div>
          </div>
        </div>


        
    
        <div class="item_pay_action item_pay_action_hidden_mobile" style="    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;">

        <div class="item_count">
          <span @click="decrement">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.5 10L17.5 10" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

          
          </span>
            <input class="br-5 jc-c df tc-c" type="number" :value="count" disabled style="    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;">
          <span @click="increment">
            
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10 2.5V17.5" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M2.5 10L17.5 10" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
          </span>
        </div>
        <button class="button no-select" style="display: flex;gap: 10px;align-items: center;">
          Сделать заказ
        </button>

        </div>
      </div>

      <!-- Управление товаров на мобильном -->
      <div class="phone_modal_wallpaper" v-if="mobileButton">
        <div class="phone_modal">
          <div class="phone_modal_nav">
            <span @click="toogleItemMobileButton">
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="#272727"/>
              </svg>
              <!-- Закрыть окно -->
            </span>
          </div>
          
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
          <div class="phone_modal_item_info_layer">
            <img :src="product_item?.image" alt="" style="min-width: 70px;min-height: 70px;width: 70px;height: 70px;max-height: 70px;max-width: 70px;border: 1px solid #00000020;border-radius: 5px;margin: 0 0 0 0;">
            <div class="phone_modal_item_info">
              <p style="font-size: 14px;">{{product_item?.name}}</p>
              <span v-if="product_item">
                {{product_item?.price}} руб.
              </span>
              <div class="price">
                {{ displayedPrice }} руб.
              </div>
            </div>
          </div>

          <div class="phone_modal_item_actions">
            <div class="item_count">
              <span @click="decrement">-</span>
                <input class="br-5 jc-c df tc-c" type="number" :value="count" style="    user-select: none;
    -webkit-user-select: none;
    -moz-user-select: none;
    -ms-user-select: none;">
              <span @click="increment">+</span>
            </div>

          <button type="button" class="button pc_button" style="display: flex;gap: 9px;">
            <incart v-if="!productExists && !load_add_to_cart" @click="add_to_cart_item">
            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white"/>
            </svg>
            Добавить в корзину
            </incart>
            
            <a href="/cart" v-if="productExists && !load_add_to_cart">        
            <svg fill="#FFFFFF" height="20px" width="20px" version="1.1" id="Capa_1" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 128.411 128.411" xml:space="preserve"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g> <g> <polygon points="127.526,15.294 45.665,78.216 0.863,42.861 0,59.255 44.479,113.117 128.411,31.666 "></polygon> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> <g> </g> </g> </g></svg>
            В корзине
            </a>

            <span v-if="load_add_to_cart">

 <img src="~/assets/img/90-ring-with-bg.svg" alt="" style="width: 20px;height: 20px;position: relative;top: 9px;">

            </span>
            
          </button>
          </div>

            


        </div>
      </div>


        
    </div>
  </article>
</template>

<script lang="ts" setup>
const props = defineProps({
  product_item: {
    type: Object,
    requaired: true,
  }
})

const total_price = ref(0)
const price = props.product_item?.price
const discount = props.product_item?.discount
const discountAmount = ref();
const count = ref(1)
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

watch(() => props.product_item, () => {
  calculateTotalPrice();
}, { immediate: true });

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

function increment() {
  count.value++;
}
function decrement() {
  if (count.value < 2) {
    return
  }
  else{
    count.value--;
  }
}
</script>

<style scoped>
.phone_modal_wallpaper{
  background-color: #00000070;
  width: 100%;
  height: 100dvh;
  z-index: 999999999!IMPORTANT;
  position: fixed;
  overflow: hidden;
  display: flex;
  top: 0;
  left: 0;
  right: 0;
  margin: 0 auto;
}
.phone_modal{
  width: 100%;
  display: flex;
  position: absolute;
  bottom: 0;
  background-color: #FFFFFF;
  height: max-content;
  z-index: 999999999!IMPORTANT;
  flex-direction: column;
  padding: 20px 20px 20px 20px;
}

.phone_modal_nav{
  display: flex;
  width: 100%;
  height: max-content;
  justify-content: flex-end;
  align-items: center;
  padding: 0px 20px 0px 0px;
  span{
    display: flex;
    position: relative;
    height: 20px;
    width: 20px;
    left: 10px;
    top: -10px;
    cursor: pointer;
  }
  svg{
    padding: 0;
    margin: 0;
  }
}

.phone_modal_item_info_layer{
  display: flex;
  gap: 20px;
}
.phone_modal_item_info{
  .price{
    font-size: 15px!IMPORTANT;
  }
  span{
    color: #00000040;
    text-decoration: line-through;
  }
}

.phone_modal_item_actions{
  display: flex;
  gap: 20px;
  align-items: center;
  margin: 20px 0px 0px 0px;

  a{
    display: flex;
    align-items: center;
    gap: 10px;
  }

  incart{
    display: flex;
    align-items: center;
    gap: 10px;
  }
}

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
    /* .product-cart:hover{
    position: absolute;
    width: 100%;
    z-index: 115;
    background-color: #FFFFFF;
  box-shadow: 0px 0px 20px 0px #00000020; 
    overflow: hidden;
  }*/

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
/* .product-cart:hover{
  && button{
    display: none;
  }
  .pc_button{
    display: none!IMPORTANT;
  }

} */
}

.product-cart{
  padding: 25px 25px 25px 25px;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;justify-content: space-between;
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

.adaptive_info{
  display: flex;
  flex-direction: column;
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

    /* .product-cart:hover{
      && button{
        display: flex;
      }
    } */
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