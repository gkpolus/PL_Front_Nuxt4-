<template>
  <div class="two_catalog" :class="{'active': mobile_catalog}">
    <h2>Каталог товаров</h2>
    <!--   <Accordion value="0">                
        <AccordionPanel :value="category?.id" v-for="category in categories" :key="category?.id">
          <template v-if="faq?.faqs_type == 'FL'"></template> 
            <AccordionHeader>
              <div class="category_layout">
                <img :src="category?.image" alt="" v-if="category?.image">
                <img src="~/assets/img/cart.png" alt="" v-else>
                <NuxtLink :to="`/catalog/${category?.slug}/`" @click="authStore?.toogle_mobile('catalog')">{{category?.name}}</NuxtLink>
              </div>
              
            </AccordionHeader>
            <AccordionContent>
                <p class="m-0" v-for="subcategory in category?.subcategories" :key="subcategory?.id">
                  <div class="subcategory_layout">
                    <img :src="subcategory?.image" alt="" v-if="subcategory?.image">
                    <img src="~/assets/img/cart.png" alt="" v-else>
                    <NuxtLink :to="`/catalog/${category?.slug}/${subcategory?.slug}/`" @click="authStore?.toogle_mobile('catalog')">{{subcategory?.name}}</NuxtLink>
                  </div>
                </p>
            </AccordionContent>          
        </AccordionPanel>
      </Accordion>
-->




        <Accordion value="0">
    <!-- 1. Категория -->
    <AccordionPanel
      v-for="category in categories"
      :key="category.id"
      :value="category.id"
    >
      <AccordionHeader>
        <div class="category_layout">
          <img :src="category.image" alt="" v-if="category.image" />
          <img src="~/assets/img/cart.png" alt="" v-else />
          <NuxtLink
            :to="`/catalog/${category.slug}/`"
            @click="authStore?.toogle_mobile('catalog')"
          >
            {{ category.name }}
          </NuxtLink>
        </div>
      </AccordionHeader>

      <AccordionContent>
        <!-- 2. Подкатегория -->
        <Accordion value="0">
          <AccordionPanel
            v-for="subcategory in category.subcategories"
            :key="subcategory.id"
            :value="subcategory.id"
          >
            <AccordionHeader>
              <div class="subcategory_layout">
                <img :src="subcategory.image" alt="" v-if="subcategory.image" />
                <img src="~/assets/img/cart.png" alt="" v-else />
                <NuxtLink
                  :to="`/catalog/${category.slug}/${subcategory.slug}/`"
                  @click="authStore?.toogle_mobile('catalog')"
                >
                  {{ subcategory.name }}
                </NuxtLink>
              </div>
            </AccordionHeader>

            <AccordionContent>
              <!-- 3. Под-подкатегория -->
              <div
                v-for="subsubcategory in subcategory.sub_subcategories"
                :key="subsubcategory.id"
                class="subsubcategory_layout"
              >
                <img :src="subsubcategory.image" alt="" v-if="subsubcategory.image" />
                <img src="~/assets/img/cart.png" alt="" v-else />
                <NuxtLink
                  :to="`/catalog/${category.slug}/${subcategory.slug}/${subsubcategory.slug}/`"
                  @click="authStore?.toogle_mobile('catalog')"
                >
                  {{ subsubcategory.name }}
                </NuxtLink>
              </div>
            </AccordionContent>
          </AccordionPanel>
        </Accordion>
      </AccordionContent>
    </AccordionPanel>
  </Accordion>
  </div>
</template>

<script lang="ts" setup>
import { useAuthStore } from '@/stores/auth';
const store = useAuthStore()

const auth_store = useAuthStore();
const {auth_user_type, ticket_tender, selection, wholesale_prices, opt_price, favorable_conditions, get_opt, price_list, cost_analysis, user_number, accessToken, refreshToken, isAuthenticated, login, cartItemCount, local_cart, auth_form, mobile_catalog, mobile_search,} = storeToRefs(auth_store);
const authStore = useAuthStore();


import Accordion from 'primevue/accordion';
import AccordionPanel from 'primevue/accordionpanel';
import AccordionHeader from 'primevue/accordionheader';
import AccordionContent from 'primevue/accordioncontent';
  const props = defineProps(['categories'])
  const two_catalog = ref(false)
  function two_catalog_activate_function(){
    two_catalog.value = !two_catalog.value;
    if (two_catalog.value){
      document.documentElement.style.overflow='hidden';
    } else {
      document.documentElement.style.overflow=''
    }
  }
  defineExpose({
    two_catalog_activate_function,
  })
</script>

<style scoped>
.two_catalog{
  display: none;
  visibility: hidden;
}

@media (max-width: 979px){
.two_catalog.active{
  width: 100%;
  height: calc(100dvh - 60px);
  background-color: #FFFFFF;
  padding: 20px 20px 20px 20px;
  overflow: hidden;
  overflow-y: auto;
  position: fixed;
  top: 0;left: 0;right: 0;
  z-index: 7000;
  display: flex;
  visibility: visible;
  flex-direction: column;
}

.two_catalog h2{
  font-size: 25px;
  font-weight: 700;
  padding: 0px 0px 0px 0px;
  margin: 0px 0px 20px 0px;
}
.category_layout{
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 15px;
}
.category_layout img{
  width: 25px;
  height: 25px;
  border-radius: 5px;
}
.subcategory_layout{
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 15px;
}
.subcategory_layout img{
  width: 25px;
  height: 25px;
  border-radius: 5px;
}
.subsubcategory_layout{
  display: flex;
  justify-content: flex-start;
  align-items: center;
  gap: 15px;
  height: 49cqmin;
  height: 70px;
}
.subsubcategory_layout  img{
  width: 25px;
  height: 25px;
  border-radius: 5px;
}
}

</style>