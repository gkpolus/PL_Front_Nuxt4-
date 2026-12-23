<template>
      <BreadCrabms class="content"></BreadCrabms>
    <PageTitle :title="'Акции и спецпредложения'"></PageTitle>
  <div class="content">

   <section>
    <Tabs value="0" class="tabs_layer tabs_sales">
        <TabList>
            <Tab value="0">Все</Tab>
            <Tab value="1">Действуют всегда</Tab>
            <Tab value="2">Ограниченные по времени</Tab>
        </TabList>
        <TabPanels>

            <TabPanel value="0">
                <p class="m-0 tab_content" style="background-color: #f0f0f0;">

                  <div class="sale_item" v-for="sale in sales" :key="sale?.id">
                    <!-- <img src="~/assets/img/sale_image.png" alt=""> -->
                    <img :src="sale?.image" alt="">
                    <div class="sale_info">
                      <span @click="navigateTo(`/sales/${sale?.slug}/`)" style="cursor:pointer;">{{sale?.title}}</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo>{{sale?.start_date}}</li>
                        <li><SaleInfo>На что действует:</SaleInfo>{{sale?.what_the_promotion_is_valid_for}}</li>
                      </ul>
                      <NuxtLink :to="`/sales/${sale?.slug}/`">Узнать подробнее</NuxtLink>
                    </div>
                  </div>

                  <!-- <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div>

                  <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div>


                  <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div>


                  <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div>


                  <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div>


                  <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div>


                  <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div>


                  <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div>

                  <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div>


                  <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div>

                  <div class="sale_item">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span>Купи на 5000 р получишь в подарок</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo> действует всегда</li>
                        <li><SaleInfo>На что действует:</SaleInfo> на пиломатериалы</li>
                      </ul>
                      <NuxtLink to="">Узнать подробнее</NuxtLink>
                    </div>
                  </div> -->
                </p>
            </TabPanel>
            <TabPanel value="1">
                <p class="m-0 tab_content" style="background-color: #f0f0f0;">

                  <template v-for="sale in sales" :key="sale?.id">
                    <div class="sale_item" v-if="sale?.this_promotion_is_always_valid">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span @click="navigateTo(`/sales/${sale?.slug}/`)" style="cursor: pointer;">{{sale?.title}}</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo>{{sale?.start_date}}</li>
                        <li><SaleInfo>На что действует:</SaleInfo>{{sale?.what_the_promotion_is_valid_for}}</li>
                      </ul>
                      <NuxtLink :to="`/sales/${sale?.slug}/`">Узнать подробнее</NuxtLink>
                    </div>
                  </div> 
                  </template>
                  



                </p>
            </TabPanel>
            <TabPanel value="2">
                <p class="m-0 tab_content" style="background-color: #f0f0f0;">
                  <template v-for="sale in sales" :key="sale?.id">
                    <div class="sale_item" v-if="sale?.end_date">
                    <img src="~/assets/img/sale_image.png" alt="">
                    <div class="sale_info">
                      <span @click="navigateTo(`/sales/${sale?.slug}/`)" style="cursor: pointer;">{{sale?.title}}</span>
                      <ul>
                        <li><SaleInfo>Срок акции:</SaleInfo>{{sale?.start_date}}</li>
                        <li><SaleInfo>На что действует:</SaleInfo>{{sale?.what_the_promotion_is_valid_for}}</li>
                      </ul>
                      <NuxtLink :to="`/sales/${sale?.slug}/`">Узнать подробнее</NuxtLink>
                    </div>
                  </div> 
                  </template>
                </p>
            </TabPanel>
        </TabPanels>
   </Tabs>
   </section>


    <!-- <IndexInfoProducts></IndexInfoProducts> -->
 

    <!-- <IndexTrends></IndexTrends> -->
    <!-- <IndexGiveLead></IndexGiveLead> -->
    <!-- <IndexLoremIpsum></IndexLoremIpsum> -->
  </div>  
</template>
<script lang="ts" setup>
import { applyListedSeo } from '~/utils/pageSeo'
applyListedSeo('/sales')
const {data: sales, pending, error} = useFetch(apiConfig.sales);





const company_info = ref(false)
function company_card(){
  company_info.value = !company_info.value
}
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import { apiConfig } from '~/api/api';
definePageMeta({
  layout: 'page',
  title: 'Акции',
  description: 'Акции компании',
  breadcrumbs: [
  {
    title: 'Акции',
    url: '/sales'
  }
  ],
  breadcrumbsTitle: 'Акции',
  breadcrumbsDescription: 'Акции компании'
})
</script>
<style scoped>
.tab_content{
  display: flex;
  gap: 2%;
  width: 100%;
  flex-wrap: wrap;
}
.sale_info{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.sale_item{
  width: 49%;
  padding: 0px 0px 0px 0px;
  background-color: #ffffff;
  border-radius: 5px;
  margin: 0px 0px 20px 0px;
  display: flex;
  align-items: center;
  gap: 40px;
  overflow: hidden;

  && span{
    font-size: 20px;
    font-weight: 700;
  }

  && img{
    width: 100%;width: 100vw;
    height: 100%;height: 100vw;
    object-fit: contain;object-fit: cover;
    max-height: 195px;
    max-width: 195px;
  }

  && SaleInfo{
    color: #777777;
  }

  && a{
    color: #CE2E41;
  }
}
.working_time{
  background-color: #ffffff;
  padding: 40px 40px 40px 40px;
  border-radius: 5px;
  margin: 125px auto 20px auto;
  display: flex;
  align-items: flex-start;

  && svg{
    margin: 0px 15px 0px 0px;
    min-width: 35px;
    min-height: 35px;
  }
  && h2{
    font-size: 25px;
    font-weight: 700;
    margin: 0px 0px 20px 0px;
  }
  && h3{
    font-size: 25px;
    font-weight: 700;
    margin: 0px 0px 10px 0px;
    
  }
}
.company_button{
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin: 40px 0px 0px 0px;
}
.company_info{
  padding: 40px 40px 40px 40px;
  background-color: #ffffff;
  border-radius: 5px;
  margin: 0px auto 125px auto;
  && li{
    display: flex;
    width: 100%;
  }
  && div{
    display: flex;
    width: 100%;
  }
  && span{
    width: 49%;
    display: flex;
  }
  && h2{
    font-size: 25px;
    font-weight: 700;
    margin: 0px 0px 20px 0px;
  }
  && a button{
    background-color: #CE2E411A;
    width: 100%;
    max-width: 215px;
    border-radius: 5px;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    font-weight: 700;
    font-size: 15px;
    padding: 25px 25px 25px 25px;
  }
}


.company_info{
  && button{
    color: #CE2E41;
    min-width: max-content;
    width: max-content;

    span{
      width: max-content;
      min-width: max-content;
      margin: 0px 0px 0px 0px;
    }
  }
}

.tabs_layer{
  padding: 20px 0px 125px 0px;
}
.tab_content{
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.tab_navigate{
  width: 50%;
}
.tab_adres{
  width: 40%;
  && h2{
    font-size: 40px;
    font-weight: 700;
  }

  && span{
    display: flex;
    align-items: center;
    margin: 20px 0px 50px 0px;
  }

  && h3{
    font-size: 25px;
    font-weight: 700;
    margin: 20px 0px 20px 0px;
  }
}

.p-tablist-content{
  overflow: hidden!IMPORTANT;
  overflow-y: auto!IMPORTANT;
  overflow-x: auto!IMPORTANT;
}
@media (max-width: 1200px){
  .index-tab{
    min-width: 32%!IMPORTANT
  }
}


@media (max-width: 979px){
  .sale_item{
    gap: 20px;
    font-size: 13px;

    && img{
      width: 100vw;
      height: auto;
      max-width: 23vw;
      object-fit: cover;
    }

    && li{
      flex-direction: column;
      display: flex;
      align-items: flex-start;
      justify-content: flex-start;
      text-align: left;
    }
    && ul{
      display: flex;
      gap: 10px;
      flex-direction: column;
    }
    && div{
      padding: 10px 10px 10px 0px;
    }
  }
  .sale_item.sale_item span{
    font-size: 14px;
  }
    .tabs_layer{
      padding: 50px 0px 50px 0px!IMPORTANT;
      padding: 0px 0px 0px 0px!IMPORTANT;
    }

    .tab_adres{
      width: 50%;
      && h2{
        font-size: 25px;
      }
      
    }
    .p-tab{
      font-size: 14px;
    }
    .tab_adres.tab_adres span{
      margin: 10px 0px 10px 0px;
    }
    .tab_adres.tab_adres h3{
      font-size: 20px;
    }
    .p-tabpanels{
      && p{
        font-size: 14px;
      }
    }
    .working_time{
      margin: 50px auto 0px auto;
      padding: 20px 20px 20px 20px;

      && h3{
        font-size: 20px;
      }

      && svg{
        min-width: 25px;
        min-height: 25px;
      }
    }
    .company_info{
      padding: 20px 20px 20px 20px;
      margin: 20px auto 50px auto;
    }
    .company_info.company_info h2{
      font-size: 20px;
    }
    .company_info.company_info span{
      font-size: 14px;
    }
}


@media (max-width: 679px){
  .p-tablist-tab-list{
      margin: 0px 0px 10px 0px!IMPORTANT;
    }

  .sale_item{
    flex-direction: column;
    width: 48%;

    && img{
      width: 100%;
      max-width: 100%;
      max-height: auto;
    }

    && div{
      padding: 0px 10px 20px 20px;
    }
  }
  .fuck_layer{
    flex-direction: column;
    margin: 0px 0px 20px 0px;
    gap: 20px;
    padding: 0px 0px 0px 17.5px!IMPORTANT;
  }
  .fuck{
    width: 100%;
    padding: 17.5px 25px 20px 29px;
  }
  .tab_content{
    gap: 4%;
    /* width: 100%;
    flex-direction: column; */
  }
  .tab_adres{
    width: 100%;
  }
  .tab_navigate{
    width: 100%;
  }
  .fuck_svg{
    width: 35px;
    height: 35px;
    left: -17.5px;
    top: 15px;
  }
  .fuck.fuck p{
    font-size: 14px;
  }
  .company_button{
    flex-direction: column;
    gap:20px;
    justify-content: flex-start;
    align-items: flex-start;
  }
  .fuck_layer{
    margin: 0px 0px 40px 0px!IMPORTANT;
  }
}
</style>