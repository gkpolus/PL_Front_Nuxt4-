<template>
  <div>
    <BreadCrabms class="content"></BreadCrabms>
    <PageTitle :title="'Доставка строительных материалов'"></PageTitle>
    <section class="content delivery_layer">
      <IndexDelivery :hidden="false"></IndexDelivery>
    </section>
    
    <section class="content delivery_text">
      <EditorJsRenderer :content="delivery_text"></EditorJsRenderer>
    </section>


    <section class="content contact_section">
      <form action="" @submit.prevent="submitForm">
        <div class="form_title">
          <h2>
            Рассчитайте стоимость     
          </h2>
          <p><svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0.5C4.032 0.5 0 4.532 0 9.5C0 14.468 4.032 18.5 9 18.5C13.968 18.5 18 14.468 18 9.5C18 4.532 13.968 0.5 9 0.5ZM7.2 14L2.7 9.5L3.969 8.231L7.2 11.453L14.031 4.622L15.3 5.9L7.2 14Z" fill="#CE2E41"/>
<path d="M7.2 14L2.7 9.5L3.969 8.231L7.2 11.453L14.031 4.622L15.3 5.9L7.2 14Z" fill="white"/>
</svg>
 Перезвоним в течение  15 минут рассчитаем стоимость и при необходимости подберем стройматериалы</p>
        </div>
        <div class="inputtextarea_layout">
          
          <div class="delivery_inputs">
          <input type="text" v-model="user_address" placeholder="Укажите адрес доставки" required>
          <input type="tel" v-model="phone" placeholder="Ваш телефон *" required>
          <textarea name="" id="" v-model="text" class="display_phone" placeholder="Напишите подробности (какие товары, количество и прочее)" required></textarea>
          <button class="button" type="submit">
            Рассчитать стоимость доставки
            <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.5 10.59L8.08 6L3.5 1.41L4.91 0L10.91 6L4.91 12L3.5 10.59Z" fill="white"/>
            </svg>
          </button>
          </div>

          <div class="delivery_textarea">
          <textarea name="" id="" v-model="text" class="display_desktop" placeholder="Напишите подробности (какие товары, количество и прочее)" required></textarea>

          <div class="delivery_form_contants"><span @click="window.location.href = 'tel:+7 (901) 469-19-10';"><svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin: 0px 15px 0px 0px;"><path d="M4.12 7.79488C5.56 10.6249 7.88 12.9349 10.71 14.3849L12.91 12.1849C13.18 11.9149 13.58 11.8249 13.93 11.9449C15.05 12.3149 16.26 12.5149 17.5 12.5149C18.05 12.5149 18.5 12.9649 18.5 13.5149V17.0049C18.5 17.5549 18.05 18.0049 17.5 18.0049C8.11 18.0049 0.5 10.3949 0.5 1.00488C0.5 0.454883 0.95 0.00488281 1.5 0.00488281H5C5.55 0.00488281 6 0.454883 6 1.00488C6 2.25488 6.2 3.45488 6.57 4.57488C6.68 4.92488 6.6 5.31488 6.32 5.59488L4.12 7.79488Z" fill="#CE2E41"></path></svg> +7 (901) 469-19-10 </span><a><svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.00488281" width="30" height="30" rx="5" fill="#2AABEE"></rect><path fill-rule="evenodd" clip-rule="evenodd" d="M7.28977 14.8466C11.6626 12.9414 14.5785 11.6854 16.0374 11.0786C20.2031 9.34592 21.0687 9.04494 21.6329 9.035C21.757 9.03282 22.0344 9.06357 22.2141 9.2094C22.3659 9.33253 22.4076 9.49887 22.4276 9.61562C22.4476 9.73236 22.4725 9.99831 22.4527 10.2061C22.2269 12.578 21.2502 18.3338 20.7533 20.9904C20.543 22.1144 20.129 22.4913 19.7281 22.5282C18.8571 22.6084 18.1956 21.9525 17.3519 21.3995C16.0317 20.5341 15.2859 19.9954 14.0044 19.1509C12.5235 18.175 13.4835 17.6386 14.3275 16.762C14.5484 16.5325 18.3864 13.0416 18.4607 12.7249C18.4699 12.6853 18.4786 12.5377 18.3909 12.4597C18.3032 12.3818 18.1737 12.4084 18.0803 12.4296C17.9479 12.4597 15.8389 13.8537 11.7532 16.6116C11.1546 17.0227 10.6123 17.2229 10.1265 17.2124C9.59094 17.2009 8.5607 16.9096 7.79483 16.6607C6.85545 16.3553 6.10886 16.1939 6.17387 15.6753C6.20773 15.4052 6.5797 15.1289 7.28977 14.8466Z" fill="white"></path></svg></a><a><svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.00488281" width="30" height="30" rx="5" fill="#2CD44A"></rect><path d="M15.756 7.12354H15.7522C11.5468 7.12354 8.12695 10.5443 8.12695 14.7507C8.12695 16.4191 8.66467 17.9655 9.57897 19.2211L8.62844 22.0546L11.5601 21.1174C12.7661 21.9163 14.2048 22.3778 15.756 22.3778C19.9614 22.3778 23.3812 18.9561 23.3812 14.7507C23.3812 10.5453 19.9614 7.12354 15.756 7.12354ZM20.194 17.894C20.01 18.4136 19.2797 18.8445 18.6972 18.9704C18.2987 19.0552 17.7781 19.1229 16.0258 18.3964C13.7844 17.4678 12.3409 15.1902 12.2284 15.0424C12.1207 14.8946 11.3227 13.8364 11.3227 12.7419C11.3227 11.6474 11.8785 11.1144 12.1026 10.8856C12.2866 10.6978 12.5907 10.612 12.8825 10.612C12.9768 10.612 13.0617 10.6168 13.138 10.6206C13.362 10.6301 13.4745 10.6435 13.6223 10.9972C13.8063 11.4405 14.2544 12.535 14.3078 12.6475C14.3621 12.76 14.4165 12.9125 14.3402 13.0603C14.2687 13.2128 14.2058 13.2805 14.0933 13.4102C13.9808 13.5398 13.874 13.639 13.7615 13.7782C13.6585 13.8993 13.5422 14.0289 13.6719 14.253C13.8015 14.4723 14.2496 15.2035 14.9094 15.7908C15.7607 16.5487 16.451 16.7909 16.6979 16.8939C16.8819 16.9701 17.1012 16.952 17.2356 16.809C17.4063 16.625 17.617 16.3199 17.8315 16.0196C17.9841 15.8042 18.1766 15.7775 18.3788 15.8537C18.5847 15.9252 19.6744 16.4639 19.8985 16.5754C20.1225 16.6879 20.2703 16.7413 20.3246 16.8357C20.378 16.9301 20.378 17.3734 20.194 17.894Z" fill="white"></path></svg></a></div>
          </div>



        </div>

                  <label for="">
            <input type="checkbox" checked>
            Нажимая на кнопку, Вы даете согласие на обработку Ваших персональных данных на условиях и для целей, определенных в политике конфиденциальности, политике обработки персональных данных и пользовательском соглашении
          </label>
      </form>
    </section>







    
    <!-- <IndexInfoProducts></IndexInfoProducts> -->
 

    <!-- <IndexTrends></IndexTrends> -->
    <!-- <IndexGiveLead></IndexGiveLead> -->
    <!-- <IndexLoremIpsum></IndexLoremIpsum> -->
  </div>  
</template>
<script lang="ts" setup>
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import Accordion from 'primevue/accordion';
import AccordionPanel from 'primevue/accordionpanel';
import AccordionHeader from 'primevue/accordionheader';
import AccordionContent from 'primevue/accordioncontent';
import { loadDeliveryPage } from '~/utils/infoPage';
import { readNuxtPayload } from '~/utils/catalogPage';
import { applyListedSeo } from '~/utils/pageSeo';
applyListedSeo('/delivery')
definePageMeta({
  layout: 'page',
  title: 'Доставка',
  description: 'Доставка',
  breadcrumbs: [
  {
    title: 'Доставка',
    url: '/pay'
  }
  ],
  breadcrumbsTitle: 'Доставка',
  breadcrumbsDescription: 'Доставка'
})

const { data: deliveryPage } = await useAsyncData(
  'delivery-page',
  () => loadDeliveryPage(),
  { getCachedData: readNuxtPayload },
)

const table = computed(() => deliveryPage.value?.table || { columns: [], rows: [] })
const delivery_text = computed(() => deliveryPage.value?.content ?? null)
const phone = ref('')
const email = ref('')
const text = ref('')
const user_name = ref('')
const user_address = ref('')
const requestKey = createRequestKey()
import {apiConfig} from '~/api/api';
import axios from 'axios';
async function submitForm() {
  if (missingRequired([user_address.value, phone.value, text.value]) || invalidPhone(phone.value)) {
    alert('Укажите адрес, подробности и телефон цифрами, без букв')
    return
  }
  if (!beginTicketSubmit()) return
  try {
    const response = await axios.post(apiConfig.tickets_all, {
      phone: phone.value,
      communication_method: 'Телефон',
      email: email.value,
      text: text.value,
      user_name: user_name.value,
      user_address: user_address.value,
      page: window.location.href,
      ticket_name: 'Доставка товаров',
      request_key: requestKey,
    });
    if (response.status === 201) {
      navigateTo('/pay-finish');
    }
  } catch (error){
    alert('Ошибка при отправке формы. Попробуйте позже.');
    return;
  } finally {
    endTicketSubmit()
  }
  // Логика отправки формы
  // alert('Форма отправлена!');
}
</script>
<style scoped>
.delivery_text.delivery_text p{width:100%;overflow-x: auto;}
.delivery_form_contants{
  display: flex!IMPORTANT;
  flex-direction: row!IMPORTANT;
  width: 100%!IMPORTANT;
  align-items: center!IMPORTANT;
  gap: 10px!IMPORTANT;
  margin: 20px 0px 0px 20px!IMPORTANT;

  span{
    display: flex;
  }
}
.contact_section{
  form{
    display: flex;
    flex-direction: column;
    justify-content: flex-start;
    gap: 20px;
  }
}
.form_title{
  width: 100%!IMPORTANT;
}
.inputtextarea_layout{
  width: 100%!IMPORTANT;max-width: 100%!IMPORTANT;
  display: flex;
  justify-content: space-between;
  gap: 10px;
  flex-direction: row!IMPORTANT;
}
@media (max-width: 768px){
  .inputtextarea_layout{
    flex-direction: column!IMPORTANT;
  }
  .delivery_inputs{
    width: 100%!IMPORTANT;
  }
  .delivery_textarea{
    width: 100%!IMPORTANT;
  }
  .delivery_form_contants{
    margin: 20px 0px 0px 0px!IMPORTANT;
    flex-direction: column!IMPORTANT;
    flex-direction: row!IMPORTANT;
  }
}
.delivery_inputs{
  width: calc(50% - 5px);
}
.delivery_textarea{
  width: calc(50% - 5px);
}
.p-tablist-tab-list{
  padding: 0!IMPORTANT;
  margin: 0!IMPORTANT;
}
.delivery_table{
  width:100%;
  border: 1px solid #95959540;
  padding: 10px 10px;
  text-align: center;
  font-size: 14px;
  color: #777777;
  margin: 0px 0px 0px 0px;
  min-width: 768px;

  tr{
    border-bottom: 1px solid #95959540;
  }
  td{
    padding: 10px 10px;
    border: 1px solid #95959540;
  }
  thead{
    tr{
      padding: 10px 10px;
      color: #000000;
    }
    th{
      padding: 10px 10px;
      border: 1px solid #95959540;
    }
  }
}
.big_h2{font-size: 30px!IMPORTANT;margin: 20px 0px 0px 0px;}
.delivery_maps{
  display: flex;
  justify-content: space-between;
  gap: 20px;
}

.delivery_tabs{
  width: calc(50% - 10px);
}

.delivery_map{
  width: calc(50% - 10px);
}
@media (max-width: 768px){
  .delivery_maps{
    flex-direction: column;
  }
  .delivery_tabs{
    width: 100%;
  }
  .delivery_map{
    width: 100%;
  }
}
.delivery_text{
  padding: 40px 40px 40px 40px;
  background-color: #FFFFFF;
  margin: auto auto 40px auto;
  
  && h2{
    font-size: 30px;
    font-weight: 700;
  }
  && p{
    margin: 20px 0px 0px 0px;
    display: flex;
    gap: 10px;
  }
  
  && span{
    font-size: 20px;
    font-weight: 700;
    margin: 20px 0px 0px 0px;
    display: flex;
  }
  && ul{
    margin: 20px 0px 0px 0px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    div{
      width: 50%;
      width: 100%;
      max-width: 250px;
      width: 200px;
      display: flex;
      align-items: center;

      svg{
        min-width: 16px;
        min-height: 16px;
        max-width: 16px;
        max-height: 16px;
      }
    }
  }
}

.ul-text{
  width: 100%;
  border-radius: 5px;
  background-color: #FFFFFF;
  padding: 40px 40px 40px 40px;

  && span{
    font-weight: 700;
    margin: 0px 0px 10px 0px;
    display: flex;
  }

  && p{
    margin: 0px 0px 10px 0px;
  }
}

.pay_ul_layer{
  width: 100%;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}

.ul_info{
  display: flex;
  align-items: flex-start;
  max-width: 404px;
  width: 100%;
  border-radius: 5px;
  padding: 20px 20px 20px 40px;
  background-color: #FFFFFF;
  position: relative;
  max-height: max-content;

  && svg{
    position: absolute;
    left: -25px;
  }
  
  && span{
    font-size: 20px;
    font-weight: 700;
  }
}

.ul{
  display: flex;
  width: 50%;
  flex-wrap: wrap;
  gap: 4%;
  justify-content: flex-end;
}

.ul_card{
  display: flex;
  align-items: center;
  border-radius: 5px;
  background-color: #FFFFFF;
  padding: 20px 20px 20px 20px;
  margin: 0px 0px 4% 0px;
  width: 48%;

  && svg{
    margin: 0px 15px 0px 0px;
    min-width: 50px;
    min-height: 50px;
  }
}


.ul_ul_ul{
  gap: 0;
  width: 40%;
}
.pay_section{
  margin: auto auto 125px auto;
}

.phusic_info{
  width: 100%;
  padding: 40px 40px 40px 40px;
  background-color: #FFFFFF;
  border-radius: 5px;
  display: flex;

  && div{
    display: flex;
    align-items: center
  }

  && span{
    font-size: 25px;
    font-weight: 700;
    margin: 0px 0px 10px 0px;
  }

  && a{
    margin: 0px 5px 0px 0px;
  }
}

.phusic_info div:first-child{
  flex-direction: column;
  align-items: flex-start;
  width: 50%;
  
}
.phusic_info div:last-child{
  flex-direction: row;
  width: 50%;
}
.physic_number{
  display: flex;
  align-items: center;
  flex-direction: row!IMPORTANT;
  margin: 0px 20px 0px 0px;
  font-size: 20px;
  max-width: max-content;
  line-height: 0.9;
  
  && svg{
    margin: 0px 10px 0px 0px;
  }
}
.pay_physics_layer{
  display: flex;
  justify-content: space-between;
  gap: 2%;
  flex-wrap: wrap;
}

.physic{
  display: flex;
  gap: 2%;
  flex-wrap: wrap;
  width: 49%;
  justify-content: flex-end;

  && .fuck{
    background-color: #FFFFFF;
    height: max-content;
    padding: 20px 20px 20px 29px;
    gap: 10px;

    span{
      font-size: 20px;
      margin: 0px 0px 0px 0px;
    }

    p{
      font-size: 15px;
    }
    
    svg{
      top: 15px;
    }
  }
}

.pay_physics_layer .physic:first-child{
  justify-content: flex-start
}
.physic_card{
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 20px 20px 20px 20px;
  width: 49%;
  margin: 0% 0% 2% 0%;
  display: flex;
  align-items: center;
  gap: 10px;

  && svg{
    min-width: 50px;
    min-height: 50px;
  }
}


.contact_section{
  background-color: #272727;
  border-radius: 5px;
  color: #FFFFFF;
  margin: auto auto 125px auto;

  && h2{
    font-size: 35px;
    font-weight: 700;
  }

  && p{
    font-size: 20px;
  }

  && div{
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 50%;
  }

  && form{
    padding: 40px 40px 40px 40px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    
    textarea{
      padding: 20px 20px 20px 20px;
      border-radius: 5px;
      color: #272727;
    }
    
    input{
      padding: 15px 20px 15px 20px;
      border-radius: 5px;
      color: #272727;

    }
    
    label{
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 12px;
      color: #959595;

      input{
        margin: 0px 10px 0px 0px;
      }
    }
  }
}

.faq_section{
  padding: 0px 0px 125px 0px;
}
.p-accordioncontent-content{
  border: none;
  padding: 0;
  outline: none;
  border-style: none;
  border-color: #FFFFFF!IMPORTANT;
}
.p-tabpanels{
  border: none!IMPORTANT;
  outline: none!IMPORTANT;
  background-color: inherit!IMPORTANT;
  background: inherit!IMPORTANT;
  border-radius: 5px;
  overflow: hidden;
  border-style: none;
  border-color: #FFFFFF!IMPORTANT;
}
.p-tabpanel{
  border: none;
  border-style: none;
  border-color: #FFFFFF!IMPORTANT;
}
.p-accordionheader{
  padding: 20px;
  border: none;
  border-style: none;
  border-color: #FFFFFF!IMPORTANT;
}
.p-accordioncontent-content{
  border: none;
  padding: 20px;
  border-style: none;
  border-color: #FFFFFF!IMPORTANT;

  && p{
    border: none!IMPORTANT;
    padding: 20px;
    border-style: none;
    border-color: #FFFFFF;
  }
}
.p-accordionpanel:not(.p-disabled).p-accordionpanel-active > .p-accordionheader{
  color: #FFFFFF;
  background-color: #272727;
  border: none;
}
.garantiya_contacts{
  background-color: #272727;
  padding: 40px 40px 40px 40px;
  border-radius: 5px;
  position: relative;
  margin: 0 auto 150px auto;
  max-width: 1320px;
  overflow: hidden;
  width: calc(100% - 29px);
  color: #FFFFFF;
  
  && span{
    display: flex;
    align-items: center;

    svg{
      margin: 0px 10px 0px 0px;
    }
  }

  && p{
    margin: 20px 0px 20px 0px;
  }

  && h2{
    font-size: 40px;
    color: #FFFFFF;
    font-weight: 700;
  }

  && div{
    background-color: #CE2E41;
    padding: 20px 20px 20px 20px;
    color: #FFFFFF;
    border-radius: 5px;
    font-size: 20px;
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin: 20px 0px 20px 0px;
    width: max-content;
    
    span{
      display: flex;
      align-items: center;
      margin: 0px 10px 0px 10px;
      
      svg{
        margin: 0px 10px 0px 0px;
      }
    }

    p{
      display: flex;
      align-items: center;
      margin: 0px 0px 0px 0px;
    }
  }

}

.garantiya_contacts_fon{
  position: absolute;
  right: 0%;
  bottom: 0;
  top: 25%;
}
.garantiya_info{
  padding: 40px 40px 40px 40px;
  background-color: #FFFFFF;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  gap: 0px;
  margin: 0px auto 125px auto;

  && span{
    font-size: 25px;
    font-weight: 700;
    display: flex;
    width: 100%;
  }
  
  && p{
    display: flex;
    width: 100%;
    margin: 0px 0px 20px 0px;
  }

  && div{
    display: flex;
    align-items: center;
    margin: 0px 0px 20px 0px;
    
    svg{
      margin: 0px 10px 0px 0px;
    }
  }
  && ul{
    margin: 0px 0px 20px 0px;
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
}

.garantiya_info.garantiya_info span{
  margin: 0px 0px 20px 0px;
}


.p-tablist-tab-list{
  margin: 0px 0px 0px 0px!IMPORTANT;
}

.fuck_layer{
 padding: 0px 0px 0px 25px;
 margin: 0px 0px 125px 0px!IMPORTANT;
 margin: 0 auto 50px auto!IMPORTANT;
 display: flex;
 gap: 50px;
 max-width: 1320px;
}
.fuck{
  width: 50%;
  padding: 35px 20px 35px 45px;
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 10px;

  && span{
    font-size: 25px;
    font-weight: 700;
  }

  && p{
    font-size: 17px;
  }
}
.fuck_svg{
  position: absolute;
  left: -25px;
  top: 25px;
}
.fuck_phone{
  display: flex;
  padding: 0px 0px 0px 0px;
  gap: 10px;

  && span{
    font-size: 20px;
    font-weight: 400;
    display: flex;
    align-items: center;
    gap:10px;
    margin: 0px 10px 0px 0px;
  }
}

















.other_sales{
  margin: 125px auto auto auto;
  && h2{
    font-size: 40px;
    font-weight: 700;
  }
}
.sale_section{
  padding: 10px 0px 125px 0px;
}
.sale_info{
  && div{
    padding: 20px 40px 20px 40px;
    width: 100%;
    background-color: #FFFFFF;
    border-radius: 5px;

    span{
      margin: 0px 20px 0px 0px;
    }
  }

  && SaleInfo{
    color: #777777;
  }

  && span{
    margin: 0px 20px 0px 0px;
  }

  && a{
    margin: 0px 10px 0px 0px;
  }
}

.sale_layer{
  display: flex;
  gap: 20px;
  
  && img{
    width: 100%;
    height: 100%;
    max-width: 312px;
    max-height: 312px;
    min-width: 312px;
    min-height: 312px;
    border-radius: 5px;
  } 

}
.tab_content{
  display: flex;
  gap: 2%;
  width: 100%;
  flex-wrap: wrap;
  background-color: #FFFFFF;
  padding: 40px 40px 40px 40px;
  border-radius: 5px;
  width: 100%;

  && h2{
    font-size: 25px;
    font-weight: 700;
    margin: 0px 0px 0px 0px;
  }

  && p{
    margin: 20px 0px 0px 0px;
  }
}
.p-tablist-tab-list{
  flex-direction: column!IMPORTANT;
}
.sale_info{
  display: flex;
  flex-direction: column;
  gap: 15px;
}
.sale_item{
  width: 100%;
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
    width: 100%;
    height: 100%;
    object-fit: contain;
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

.tab_list_custom_page{
  display: flex;
  flex-direction: column;
  
}
.p-tablist-tab-list{
  flex-direction: column!IMPORTANT;
}
.tab_list_custom_page .p-tablist-tab-list{
  flex-direction: column!IMPORTANT;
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
  display: flex;
  /* justify-content: space-between;
  flex-direction: row; */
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
    min-width: 50%!IMPORTANT
  }
}


@media (max-width: 979px){

  .ul_card.ul_card svg{
    min-width: 25px;
    min-height: 25px;
  }
  .ul_info.ul_info span{
    font-size: 18px;
  }

  .physic_card.physic_card svg{
    min-width: 27px;
    min-height: 27px;
  }
  .fuck{
    width: 90%;
  }
  .phusic_info.phusic_info span{
    font-size: 20px;
  }
  .phusic_info{
    padding: 20px 20px 20px 20px;
  }
  
  .faq_section{
    padding: 0px 0px 50px 0px;
  }
  .contact_section{
    margin: auto auto 50px auto;
  }
  .contact_section.contact_section form{
    align-items: flex-start;
  }
  .contact_section.contact_section h2{
    font-size: 25px;
  }
  .contact_section.contact_section p{
    font-size: 15px;
  }
  .garantiya_contacts{
    padding: 20px 20px 20px 20px;
    margin: 0 auto 50px auto;
  }
  .garantiya_contacts.garantiya_contacts h2{
    font-size: 25px;
  }
  .garantiya_contacts.garantiya_contacts div{
    font-size: 15px;
  } 
  .sale_info{
    && div{
      padding: 20px 20px 20px 20px;
    }
  }
  .sale_title{
    flex-direction: column;
    gap: 10px;
    display: flex;
  }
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
    .other_sales.other_sales h2{
      font-size: 25px;
    }
    .other_sales{
      margin: 50px auto auto auto;
    }
    .sale_section{
      margin: 10px auto 50px auto;
      padding: 0px 0px 0px 0px;
    }

    .fuck_layer{
      padding: 0px 20px 0px 45px;
    }

    .fuck{
      && span{
        font-size: 20px;
      }
    }
    .garantiya_info{
      margin: auto auto 50px auto;
    }
    .content.tabs_layer{
      margin: auto auto 50px auto;
    }


    .physic.physic .fuck span{
      font-size: 18px;
    }
    .ul-text{
      padding: 20px 20px 20px 20px;
    }
}


@media (max-width: 679px){
  .pay_physics_layer{
    flex-direction: column;
  }
  .pay_physics_layer .physic{
    width: 100%;
    flex-direction: column;
  }
  .physic_card{
    width: 100%;
    padding: 10px 10px 10px 10px;
    padding: 20px 20px 20px 20px;
  }
  .physic_card.physic_card svg{
    min-width: 25px;
    min-height: 25px;
    height: 25px;
    width: 25px;
  }
  .faq_section{
    padding: 0px 0px 40px 0px;
  }
  .contact_section{
    margin: auto auto 40px auto;
  }
  .contact_section.contact_section form{
    flex-direction: column;
    gap: 20px;
    padding: 20px 20px 20px 20px;
    div{
      width: 100%;
    }
  }
  .garantiya_contacts.garantiya_contacts div{
    width: 100%;
    align-items: flex-start;
    justify-content: flex-start;
    p{
      display: flex;
      flex-direction: column;
      align-items: flex-start;
      justify-content: flex-start;

      svg{
        margin: 0px 10px 0px 0px;
      }
    }
    span{
      width: 100%;
      padding: 0px 0px 0px 0px;
      margin: 10px 0px 0px 0px;
    }
  }
  .garantiya_contacts.garantiya_contacts h2{
    font-size: 20px;
  }
  .sale_section{
    margin: 0 auto;
  }
  .sale_layer{
    flex-direction: column;

    && img{
      width: 100%;
      max-width: 100%;
    }
  }
  .p-tablist-tab-list{
      margin: 0px 0px 10px 0px!IMPORTANT;
    }

  .sale_item{
    flex-direction: column;
    width: 100%;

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
 padding: 0px 20px 0px 35px;
 margin: 0px 0px 125px 0px!IMPORTANT;
 margin: 0;
 display: flex;
 gap: 20px;
 flex-direction: column;
}
.fuck{
  width: 100%;
  padding: 20px 20px 20px 40px;
  display: flex;
  flex-direction: column;
  position: relative;
  gap: 10px;
  margin: 0px 0px 2% 0px;

  && span{
    font-size: 20px;
    font-weight: 700;
  }

  && p{
    font-size: 17px;
  }
}
.fuck_svg{
  position: absolute;
  left: -25px;
  top: 20px;
}
.fuck_phone{
  display: flex;
  padding: 0px 0px 0px 0px;
  gap: 10px;

  && span{
    font-size: 20px;
    font-weight: 400;
    display: flex;
    align-items: center;
    gap:10px;
    margin: 0px 10px 0px 0px;
  }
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
  .pay_physics_layer .physic:nth-last-child(2){
    padding: 0px 0px 0px 20px!IMPORTANT;
  }
  .phusic_info{
    flex-direction: column;
    gap: 10px;
  }
  .phusic_info div{
    width: 100%;
    max-width: 100%;
  }
  .phusic_info div:first-child{
    width: 100%;
  }
  .phusic_info div:last-child{
    width: 100%;
  }
  .p-tablist-tab-list{
    margin: 0px 0px 0px 0px!IMPORTANT;
  }
  .pay_ul_layer{
    flex-direction: column;
  }
  .ul{
    width: 100%;
    flex-direction: column;
  }
  .ul_card{
    width: 100%;
  }
  .ul_card.ul_card svg{
    width: 25px;
    height: 25px;
  }
  .ul_ul_ul{
    padding: 0px 0px 0px 25px;
    margin: 0px 0px 4% 0px;
  }
  .ul_info{
    padding: 20px 20px 20px 29px;
  }
}
</style>