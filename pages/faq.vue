<template>
  <div>
    <BreadCrabms style="margin: 0px 0px 20px 0px;"></BreadCrabms>
    <PageTitle :title="'Часто задаваемые вопросы'"></PageTitle>
    <section class="content faq_section">
      <Tabs value="0">
    <TabList>
        <Tab value="0">Частники</Tab>
        <Tab value="1">Компании</Tab>
    </TabList>
    <TabPanels>
        <TabPanel value="0">
            <p class="m-0">
              <Accordion value="0">
                
                <AccordionPanel :value="faq?.id" v-for="faq in faqs" :key="faq?.id">
                  <template v-if="faq?.faqs_type == 'FL'">
                    <AccordionHeader>
                    {{faq?.question}}
                  </AccordionHeader>
                  <AccordionContent>
                      <p class="m-0">
                        {{faq?.answer}}
                      </p>
                  </AccordionContent>
                  </template>

                </AccordionPanel>

              <!-- <AccordionPanel value="0">
                  <AccordionHeader>У вас товар в наличии или нужно ждать?</AccordionHeader>
                  <AccordionContent>
                      <p class="m-0">
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                          consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                      </p>
                  </AccordionContent>
              </AccordionPanel>
              <AccordionPanel value="1">
                  <AccordionHeader>Как я могу оплатить заказ?</AccordionHeader>
                  <AccordionContent>
                      <p class="m-0">
                          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                          ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                      </p>
                  </AccordionContent>
              </AccordionPanel>
              <AccordionPanel value="2">
                  <AccordionHeader>Могу ли я сам приехать за товаром?</AccordionHeader>
                  <AccordionContent>
                      <p class="m-0">
                          At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                          qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                      </p>
                  </AccordionContent>
              </AccordionPanel>
              <AccordionPanel value="3">
                  <AccordionHeader>Какие сроки доставки?</AccordionHeader>
                  <AccordionContent>
                      <p class="m-0">
                          At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                          qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                      </p>
                  </AccordionContent>
              </AccordionPanel> -->
          </Accordion>
            </p>
        </TabPanel>
        <TabPanel value="1">
            <p class="m-0">
              <Accordion value="0">
                <AccordionPanel :value="faq?.id" v-for="faq in faqs" :key="faq?.id">
                  <template v-if="faq?.faqs_type == 'UL'">
                    <AccordionHeader>{{faq?.question}}</AccordionHeader>
                  <AccordionContent>
                      <p class="m-0">
                        {{faq?.answer}}
                      </p>
                  </AccordionContent>
                  </template>

              </AccordionPanel>
              <!-- <AccordionPanel value="0">
                  <AccordionHeader>У вас товар в наличии или нужно ждать?</AccordionHeader>
                  <AccordionContent>
                      <p class="m-0">
                          Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo
                          consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
                      </p>
                  </AccordionContent>
              </AccordionPanel>
            <AccordionPanel value="1">
                <AccordionHeader>Как я могу оплатить заказ?</AccordionHeader>
                <AccordionContent>
                    <p class="m-0">
                        Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo. Nemo enim
                        ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores eos qui ratione voluptatem sequi nesciunt. Consectetur, adipisci velit, sed quia non numquam eius modi.
                    </p>
                </AccordionContent>
            </AccordionPanel>
            <AccordionPanel value="2">
                <AccordionHeader>Могу ли я сам приехать за товаром?</AccordionHeader>
                <AccordionContent>
                    <p class="m-0">
                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                        qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                    </p>
                </AccordionContent>
            </AccordionPanel>
            <AccordionPanel value="3">
                <AccordionHeader>Какие сроки доставки?</AccordionHeader>
                <AccordionContent>
                    <p class="m-0">
                        At vero eos et accusamus et iusto odio dignissimos ducimus qui blanditiis praesentium voluptatum deleniti atque corrupti quos dolores et quas molestias excepturi sint occaecati cupiditate non provident, similique sunt in culpa
                        qui officia deserunt mollitia animi, id est laborum et dolorum fuga. Et harum quidem rerum facilis est et expedita distinctio. Nam libero tempore, cum soluta nobis est eligendi optio cumque nihil impedit quo minus.
                    </p>
                </AccordionContent>
            </AccordionPanel> -->
              </Accordion>
            </p>
        </TabPanel>
    </TabPanels>
</Tabs>
    </section> 
    <section class="content contact_section">
      <form action="" @submit.prevent="submitForm">
        <div class="">
          <h2>
            Не нашли ответ на свой вопрос?            
          </h2>
          <p>Задайте его и получите ответ в течение  15 минут</p>
        </div>
        <div class="">
          <textarea name="" id="" v-model="text" placeholder="Напишите вопрос *" required="true"></textarea>
          <input type="tel" v-model="phone" placeholder="Ваш телефон *" required="true">
          <button class="button">Отправить вопрос 
            <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.5 10.59L8.08 6L3.5 1.41L4.91 0L10.91 6L4.91 12L3.5 10.59Z" fill="white"/>
            </svg>
          </button>
          <label for="">
            <input type="checkbox" checked>
            Нажимая на кнопку, Вы даете согласие на обработку Ваших персональных данных на условиях и для целей, определенных в политике конфиденциальности, политике обработки персональных данных и пользовательском соглашении
          </label>
        </div>
      </form>
    </section>
    <!-- <IndexInfoProducts></IndexInfoProducts> -->
 

    <!-- <IndexTrends></IndexTrends> -->
    <!-- <IndexGiveLead></IndexGiveLead> -->
    <!-- <IndexLoremIpsum></IndexLoremIpsum> -->
  </div>  
</template>
<script lang="ts" setup>
import { applyListedSeo } from '~/utils/pageSeo'
applyListedSeo('/faq')
const {data: faqs, error, pending} = useFetch(apiConfig.faqs);
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import Accordion from 'primevue/accordion';
import AccordionPanel from 'primevue/accordionpanel';
import AccordionHeader from 'primevue/accordionheader';
import AccordionContent from 'primevue/accordioncontent';
import { apiConfig } from '~/api/api';
definePageMeta({
  layout: 'page',
  title: 'Вопросы и ответы',
  description: 'Вопросы и ответы',
  breadcrumbs: [
  {
    title: 'Вопросы и ответы',
    url: '/faq'
  }
  ],
  breadcrumbsTitle: 'Вопросы и ответы',
  breadcrumbsDescription: 'Вопросы и ответы'
})


const phone = ref('')
const text = ref('')
const requestKey = createRequestKey()
import axios from 'axios';
async function submitForm() {
  if (missingRequired([text.value, phone.value]) || invalidPhone(phone.value)) {
    alert('Напишите вопрос и укажите телефон цифрами, без букв')
    return
  }
  if (!beginTicketSubmit()) return
  try {
    const response = await axios.post(apiConfig.tickets_all, {
      phone: phone.value,
      communication_method: 'Телефон',
      email: '',
      text: text.value,
      page: window.location.href,
      ticket_name: 'вопрос-ответ',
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
  background-color: #FFFFFF!IMPORTANT;
  background: #FFFFFF!IMPORTANT;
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
}


@media (max-width: 679px){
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
}
</style>