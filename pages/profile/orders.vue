<template>
        <Head>
      <Title>ГК ПОЛЮС | Заказы</Title>
      <Meta name="description" content="" />
      </Head>
  <div>
    <h1>Заказы</h1>
    <div class="order_list">
    
    <Tabs value="0">
    <TabList>
        <Tab value="0" >Все</Tab>
        <Tab value="1">Открытые</Tab>
        <Tab value="3">Выкупленные</Tab>
        <Tab value="4" >Отмененные</Tab>
    </TabList>

    <TabPanels>
        <TabPanel value="0">
            <p class="m-0">
              <template v-for="order in orders" :key="order.id">
                        <div class="order_layer">
            <LazyOrdersOrder :order="order"></LazyOrdersOrder>
          </div>
      <!-- <button>Показать ещё</button> -->
              </template>

            </p>
        </TabPanel>
        <TabPanel value="1">
            <p class="m-0">
              <template v-for="order in orders" :key="order.id">
                    <div class="order_layer" v-if="order.status !== 'отменен'">
            <LazyOrdersOrder :order="order"></LazyOrdersOrder>
          </div>
      <!-- <button>Показать ещё</button> -->
              </template>

    
            </p>
        </TabPanel>

                <TabPanel value="3">
            <p class="m-0">
              <template v-for="order in orders" :key="order.id">
                        <div class="order_layer" v-if="order.status == 'доставлен'">
            <LazyOrdersOrder :order="order"></LazyOrdersOrder>
          </div>
      <!-- <button>Показать ещё</button> -->
              </template>


            </p>
        </TabPanel>
        <TabPanel value="4">
            <p class="m-0">
              <template v-for="order in orders" :key="order.id">
                        <div class="order_layer" v-if="order.status == 'отменен'">
            <LazyOrdersOrder :order="order"></LazyOrdersOrder>
          </div>
      <!-- <button>Показать ещё</button> -->
              </template>


            </p>
        </TabPanel>
    </TabPanels>
</Tabs>




    </div>
  </div>
</template>


<script lang="ts" setup>
import { apiConfig } from '~/api/api';
import { authAxios } from '~/composables/authAxiosSettings';
const newAxios = authAxios();

definePageMeta({
  layout: 'profile',
  middleware: 'auth',


  title: 'Заказы',
  description: 'Заказы',
  breadcrumbs: [
  {
    title: 'Заказы',
    url: '/profile/orders'
  }
  ],
  breadcrumbsTitle: 'Заказы',
  breadcrumbsDescription: 'Заказы'
})

const orders = ref([]);

async function get_orders(){
  try {
    const response = await newAxios.get(apiConfig.get_orders);
    orders.value = response.data;
    //console.log(response.data);

  } catch(error){}
  
}

onMounted(async () => {
  get_orders();
})
</script>

<style scoped>
.order_list{
  flex-direction: column;
  display: flex;
  flex-wrap: wrap;
  gap: 20px;

  && button{
    background: #FBEBEC;
    padding: 20px 25px;
    display: flex;
    align-items: center;
    gap: 10px;
    border-radius: 5px;
    font-size: 15px;
    font-weight: 500;
    justify-content: center;
  }
}
h1{
  font-size: 29px;
  font-weight: 700;
  margin: 0px 0px 20px 0px;
}


.order_layer{
  padding: 20px 20px 20px 20px;
  border: 1px solid #F0F0F0;
  padding: 25px 25px 25px 25px;
  border-radius: 5px;
}


@media (max-width: 979px){
  
}


@media (max-width: 679px){

}
</style>