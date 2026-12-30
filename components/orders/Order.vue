<template>
  <!-- {{item}} -->
        <div class="order">

          


        <div @click="info_active = !info_active">
          <button class="order_number">
            №{{order.id}}
           <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1.41 3L6 7.58L10.59 3L12 4.41L6 10.41L0 4.41L1.41 3Z" fill="#CE2E41"/>
            </svg>
          </button>
        </div>
        <div @click="info_active = !info_active">
          <span>{{order.order_date}}</span>
          <p>Способ доставки: {{order.delivery_method}}</p>
        </div>
        <div @click="info_active = !info_active">
          <span>
             <!--{{order_price}} руб. -->
            {{formatPrice(order_price)}} руб.
          </span>
          <p>{{order.order_items.length}} тов.</p>
        </div>
        <div @click="info_active = !info_active">
          <span>Статус:</span>
          <p>{{order.status}}</p>
        </div>
        <div>
          <!-- <button v-if="order.status == 'не оплачен'" style="background: rgb(236 236 236);" @click="copy_order">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 10V3L18.36 5.64C16.74 4.01 14.49 3 12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12H19C19 15.86 15.86 19 12 19C8.14 19 5 15.86 5 12C5 8.14 8.14 5 12 5C13.93 5 15.68 5.79 16.95 7.05L14 10H21Z" fill="#CE2E41"/>
            </svg>
            Оплатить
          </button>
          <button v-else @click="copy_order">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M21 10V3L18.36 5.64C16.74 4.01 14.49 3 12 3C7.03 3 3 7.03 3 12C3 16.97 7.03 21 12 21C16.97 21 21 16.97 21 12H19C19 15.86 15.86 19 12 19C8.14 19 5 15.86 5 12C5 8.14 8.14 5 12 5C13.93 5 15.68 5.79 16.95 7.05L14 10H21Z" fill="#CE2E41"/>
            </svg>
            Повторить
          </button> -->
        </div>

        <div class="order_info" v-if="info_active">
          <ul>
            <li v-for="item in order.order_items" :key="item.id">
              <NuxtLink :to="`/product/${item?.order_product?.slug}`">
                <!-- <img src="~/assets/img/product_image.svg" alt=""> -->
                <img :src="item?.order_product?.image" alt="">
              
              <div>
                <span>{{item.order_product.name}}</span>
                <p style="color: #CE2E41;">{{Math.round(item.order_product.price - (item.order_product.price / 100 * item.order_product.discount))}} руб.</p>
              </div>
              <span style="min-width:max-content;">Кол-во: {{ item.quantity}}</span>
              </NuxtLink>
            </li>
          </ul>
        </div>
        </div>
</template>

<script lang="ts" setup>
import { apiConfig } from '~/api/api';
import { authAxios } from '~/composables/authAxiosSettings';
const newAxios = authAxios();
const info_active = ref(false)
  const props = defineProps(['order'])
  const item = props.order;

  const order_price = computed( () => {
    // Проверка на наличе товаров в заказе
    if (!item.order_items || item.order_items.length === 0){
      return 0
    }

    if (item.pay_price && item.status == 'оплачен'){
      return item.pay_price
    } else {
      return item.order_items.reduce((total, el) => {
      let product_price = el.order_product.price;
      let discount = el.order_product.discount;
      let quantity = el.quantity;
      let total_discount = (product_price * discount / 100) * quantity
      let total_price = (product_price * quantity) - total_discount
      return total + total_price
    }, 0)
    }
  })


  async function copy_order(){
    const response = await newAxios.post(apiConfig.copy_order, {
      order_id: item.id,
    });

    if (response.data.confirmation_url){
       window.location.href = response.data.confirmation_url;
    }
  }


</script>

<style scoped>
.order{
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 2%;
  flex-wrap: wrap;
  /* border: 1px solid #F0F0F0;
  padding: 25px 25px 25px 25px; */
  border-radius: 5px;
  margin: 0px 0px 20px 0px;
  cursor: pointer;

  && div{
    width: max-content;
    justify-content: space-between;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }

  && button{
    background: #FBEBEC;
    padding: 15px 25px;
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: 5px;
    font-size: 15px;
    font-weight: 500;
  }

  && span{
    font-weight: 700;
  }
}
.order_number{
  background-color: inherit!IMPORTANT;
  padding: 0!IMPORTANT;
}

.order_info{
  padding: 20px;
  border: 1px solid #F0F0F0;
  border-radius: 5px;
  margin: 25px 0px 0px 0px!IMPORTANT;
  width: 100%!IMPORTANT;
  gap: 0px!IMPORTANT;

  && li{
    width: 100%;
    display: flex;
    align-items: center;
    gap: 20px;
  }
  
  && a{
    width: 100%;
    display: flex;
    align-items: center;
    gap: 20px;
    text-decoration: none;
    color: inherit;
  }
  
  && span{
    min-width: max-content;
    min-width: 79%;
    max-width: 79%;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  && div{
    width: 100%;
    gap: 0px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    text-wrap: nowrap;
  }

  && img{
    width: 50px;
    height: 50px;
  }

  && ul{
    display: flex;
    flex-direction: column;
    gap: 20px;
    width: 100%;
  }
}

@media (max-width: 979px){
  
  .order div:first-child{
  width: 100%;
  align-items: flex-start;
  margin: 0px 0px 20px 0px;
}
.order div:last-child{
  width: 100%;
  max-width: 100%;
  margin: 20px 79px 0px 0px;
}
}


@media (max-width: 679px){
  .order_info{
    border: none;
    padding: 10px 10px 10px 10px;
  }
  .order{
    width: 100%;
    max-width: 100%;
    flex-direction: column;
    padding: 0px 0px 0px 0px;

    && div{
      width: 100%;
      max-width: 100%;
      align-items: flex-start;
      justify-content: flex-start;
      padding: 0px 0px 0px 0px;
    }
  }
  
  .order div:last-child{
    margin: 20px 0px 0px 0px;
  }

  .order_info{
    && ul{
      border: none;
      padding: 0px 0px 0px 0px;
    }
    && li{
      flex-direction: column;
      align-items: flex-start
    }
    && a{
      flex-direction: column;
      align-items: flex-start;
      border: 1px solid #F0F0F0;
      padding: 10px 10px 10px 10px;
    }
  }
}
</style>