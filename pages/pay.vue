<template>
  <div>
    <BreadCrabms class="content"></BreadCrabms>
    <PageTitle :title="'Способы оплаты заказов'" :p="'Работаем с частными лицами и компаниями - без скрытых комиссий и лишних звонков.'"></PageTitle>
    <section class="content pay_section">
      <Tabs v-model:value="activeTab">
    <TabList>
        <Tab value="0">Частные лица</Tab>
        <Tab value="1">Юридические лица</Tab>
    </TabList>
    <TabPanels>
        <TabPanel value="0">
            <p class="m-0">
              <div class="pay_physics_layer">
                <div class="physic">
                  <div
                    class="physic_card"
                    v-for="block in payment_blocks_private"
                    :key="block.id"
                  >
                    <img
                      v-if="block.image"
                      :src="block.image"
                      :alt="block.title || ''"
                      style="width:50px;height:50px;object-fit:contain;margin:0px 15px 0px 0px;"
                    />
                    <div style="display:flex;flex-direction:column;">
                      <span v-if="block.title" style="font-weight:600;">{{ block.title }}</span>
                      <span v-if="block.description">{{ block.description }}</span>
                    </div>
                  </div>
                </div>
                <!-- <div class="physic">
                  <div class="fuck">
                    <svg class="fuck_svg" width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect width="40" height="40" rx="5" fill="#CE2E41"/>
                    <path d="M30.0757 14.1776C30.047 13.5462 30.047 12.9435 30.047 12.3408C30.047 11.8529 29.6739 11.4798 29.186 11.4798C25.5986 11.4798 22.8721 10.4466 20.6048 8.23677C20.2604 7.92108 19.7438 7.92108 19.3995 8.23677C17.1322 10.4466 14.4057 11.4798 10.8183 11.4798C10.3304 11.4798 9.9573 11.8529 9.9573 12.3408C9.9573 12.9435 9.9573 13.5462 9.9286 14.1776C9.8138 20.2045 9.64161 28.47 19.7151 31.9426L20.0021 32L20.2891 31.9426C30.334 28.47 30.1905 20.2332 30.0757 14.1776ZM19.3134 22.5291C19.1412 22.6726 18.9403 22.7587 18.7107 22.7587H18.682C18.4524 22.7587 18.2228 22.6439 18.0793 22.4717L15.4102 19.5157L16.7017 18.3677L18.7968 20.6924L23.4461 16.2726L24.6228 17.5354L19.3134 22.5291Z" fill="white"/>
                    </svg>
                    <span>Цены фиксируются</span>
                    <p>в договоре поставки
                      и не подлежат изменению</p>
                  </div>
                </div> -->
                <!-- <div class="phusic_info">
                  <div>
                    <span>Вы можете оформить заказ</span>
                    <p> на сайте или связавшись с нами любым удобным способом</p>
                  </div>
                  <div>
                    <div class="physic_number" @click="window.location.href = 'tel:+74951590110';">
                      <svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4.12 7.79C5.56 10.62 7.88 12.93 10.71 14.38L12.91 12.18C13.18 11.91 13.58 11.82 13.93 11.94C15.05 12.31 16.26 12.51 17.5 12.51C18.05 12.51 18.5 12.96 18.5 13.51V17C18.5 17.55 18.05 18 17.5 18C8.11 18 0.5 10.39 0.5 1C0.5 0.45 0.95 0 1.5 0H5C5.55 0 6 0.45 6 1C6 2.25 6.2 3.45 6.57 4.57C6.68 4.92 6.6 5.31 6.32 5.59L4.12 7.79Z" fill="#CE2E41"/>
                      </svg>
                      {{ contacts?.phone }}
                    </div>
                    <NuxtLink to="">
                      <svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="0.5" width="30" height="30" rx="5" fill="#2AABEE"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M7.28782 14.8414C11.6606 12.9363 14.5765 11.6803 16.0355 11.0734C20.2011 9.34081 21.0667 9.03983 21.6309 9.02989C21.755 9.02771 22.0324 9.05846 22.2122 9.20429C22.3639 9.32742 22.4057 9.49376 22.4256 9.6105C22.4456 9.72725 22.4705 9.9932 22.4507 10.201C22.225 12.5729 21.2482 18.3287 20.7513 20.9852C20.541 22.1093 20.127 22.4862 19.7262 22.5231C18.8551 22.6033 18.1937 21.9474 17.35 21.3944C16.0298 20.529 15.2839 19.9903 14.0025 19.1458C12.5215 18.1698 13.4816 17.6335 14.3256 16.7568C14.5464 16.5274 18.3844 13.0365 18.4587 12.7198C18.468 12.6802 18.4766 12.5326 18.3889 12.4546C18.3012 12.3766 18.1718 12.4033 18.0783 12.4245C17.9459 12.4546 15.8369 13.8485 11.7513 16.6065C11.1526 17.0175 10.6104 17.2178 10.1246 17.2073C9.58899 17.1958 8.55875 16.9045 7.79288 16.6556C6.8535 16.3502 6.1069 16.1888 6.17192 15.6702C6.20578 15.4001 6.57775 15.1238 7.28782 14.8414Z" fill="white"/>
                      </svg>

                    </NuxtLink>
                    <NuxtLink to="">
                      <svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="0.5" width="30" height="30" rx="5" fill="#2CD44A"/>
                      <path d="M15.7579 7.11865H15.7541C11.5487 7.11865 8.12891 10.5394 8.12891 14.7458C8.12891 16.4142 8.66662 17.9606 9.58092 19.2162L8.63039 22.0497L11.5621 21.1125C12.7681 21.9115 14.2068 22.3729 15.7579 22.3729C19.9633 22.3729 23.3831 18.9512 23.3831 14.7458C23.3831 10.5404 19.9633 7.11865 15.7579 7.11865ZM20.196 17.8891C20.012 18.4087 19.2817 18.8396 18.6991 18.9655C18.3006 19.0503 17.7801 19.118 16.0277 18.3915C13.7863 17.4629 12.3429 15.1853 12.2304 15.0375C12.1227 14.8897 11.3247 13.8315 11.3247 12.737C11.3247 11.6425 11.8805 11.1095 12.1045 10.8807C12.2885 10.6929 12.5927 10.6071 12.8844 10.6071C12.9788 10.6071 13.0637 10.6119 13.1399 10.6157C13.364 10.6252 13.4765 10.6386 13.6242 10.9923C13.8082 11.4356 14.2563 12.5301 14.3097 12.6426C14.3641 12.7551 14.4184 12.9076 14.3421 13.0554C14.2706 13.208 14.2077 13.2756 14.0952 13.4053C13.9827 13.535 13.8759 13.6341 13.7634 13.7733C13.6605 13.8944 13.5442 14.0241 13.6738 14.2481C13.8035 14.4674 14.2516 15.1986 14.9113 15.7859C15.7627 16.5439 16.453 16.786 16.6999 16.889C16.8839 16.9653 17.1032 16.9471 17.2376 16.8041C17.4082 16.6201 17.6189 16.3151 17.8335 16.0147C17.986 15.7993 18.1786 15.7726 18.3807 15.8488C18.5866 15.9203 19.6764 16.459 19.9004 16.5706C20.1245 16.6831 20.2722 16.7365 20.3266 16.8308C20.38 16.9252 20.38 17.3685 20.196 17.8891Z" fill="white"/>
                      </svg>

                    </NuxtLink>
                  </div>
                </div> -->
              <section class="content pay_text">
                <EditorJsRenderer :content="pay_text_private"></EditorJsRenderer>
              </section>
              
              
              
              </div>
            </p>
        </TabPanel>
        <TabPanel value="1">
            <p class="m-0">
              <div class="pay_ul_layer">
                <div class="ul ul-ul">
                  <div
                    class="ul_card"
                    v-for="block in payment_blocks_legal"
                    :key="block.id"
                  >
                    <img
                      v-if="block.image"
                      :src="block.image"
                      :alt="block.title || ''"
                      style="width:50px;height:50px;object-fit:contain;margin:0px 15px 0px 0px;"
                    />
                    <div style="display:flex;flex-direction:column;">
                      <span v-if="block.title" style="font-weight:600;">{{ block.title }}</span>
                      <span v-if="block.description">{{ block.description }}</span>
                    </div>
                  </div>
                </div>
                <!-- <div class="ul ul_ul_ul">
                  <div class="ul_info">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="40" height="40" rx="5" fill="#CE2E41"/>
                      <path d="M30.0757 14.1776C30.047 13.5462 30.047 12.9435 30.047 12.3408C30.047 11.8529 29.6739 11.4798 29.186 11.4798C25.5986 11.4798 22.8721 10.4466 20.6048 8.23677C20.2604 7.92108 19.7438 7.92108 19.3995 8.23677C17.1322 10.4466 14.4057 11.4798 10.8183 11.4798C10.3304 11.4798 9.9573 11.8529 9.9573 12.3408C9.9573 12.9435 9.9573 13.5462 9.9286 14.1776C9.8138 20.2045 9.64161 28.47 19.7151 31.9426L20.0021 32L20.2891 31.9426C30.334 28.47 30.1905 20.2332 30.0757 14.1776ZM19.3134 22.5291C19.1412 22.6726 18.9403 22.7587 18.7107 22.7587H18.682C18.4524 22.7587 18.2228 22.6439 18.0793 22.4717L15.4102 19.5157L16.7017 18.3677L18.7968 20.6924L23.4461 16.2726L24.6228 17.5354L19.3134 22.5291Z" fill="white"/>
                    </svg>

                    <div>
                    <span>Цены фиксируются</span>
                    <p>в договоре поставки и не подлежат изменению</p>
                  </div>
                </div>
                  <div class="ul_info">
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect width="40" height="40" rx="5" fill="#CE2E41"/>
                      <g clip-path="url(#clip0_126_4248)">
                      <path d="M13.375 19.3438C9.88567 19.3438 7.04688 22.1825 7.04688 25.6719C7.04688 29.1612 9.88567 32 13.375 32C16.8643 32 19.7031 29.1612 19.7031 25.6719C19.7031 22.1825 16.8643 19.3438 13.375 19.3438ZM16.169 24.9034L12.8878 28.1847C12.7505 28.322 12.5706 28.3906 12.3906 28.3906C12.2107 28.3906 12.0307 28.322 11.8935 28.1847L10.4872 26.7784C10.2126 26.5039 10.2126 26.0586 10.4872 25.784C10.7618 25.5095 11.207 25.5095 11.4816 25.784L12.3906 26.6931L15.1747 23.909C15.4493 23.6345 15.8945 23.6345 16.1691 23.909C16.4436 24.1836 16.4436 24.6289 16.169 24.9034Z" fill="white"/>
                      <path d="M25.5625 14.0938C25.1742 14.0938 24.8594 13.7789 24.8594 13.3906V8H14.7812C13.6181 8 12.6719 8.94627 12.6719 10.1094V17.9698C12.9035 17.9488 13.138 17.9375 13.375 17.9375C15.7716 17.9375 17.917 19.0332 19.3368 20.75H26.9688C27.3571 20.75 27.6719 21.0648 27.6719 21.4531C27.6719 21.8414 27.3571 22.1562 26.9688 22.1562H20.2632C20.7027 23.0139 20.9861 23.964 21.0771 24.9688H26.9688C27.3571 24.9688 27.6719 25.2836 27.6719 25.6719C27.6719 26.0602 27.3571 26.375 26.9688 26.375H21.0771C20.8668 28.6971 19.6261 30.7262 17.8168 32H28.8438C30.0069 32 30.9531 31.0537 30.9531 29.8906V14.0938H25.5625ZM26.9688 17.9375H16.6562C16.2679 17.9375 15.9531 17.6227 15.9531 17.2344C15.9531 16.8461 16.2679 16.5312 16.6562 16.5312H26.9688C27.3571 16.5312 27.6719 16.8461 27.6719 17.2344C27.6719 17.6227 27.3571 17.9375 26.9688 17.9375Z" fill="white"/>
                      <path d="M26.2656 8.41162V12.6874H30.5411L26.2656 8.41162Z" fill="white"/>
                      </g>
                      <defs>
                      <clipPath id="clip0_126_4248">
                      <rect width="24" height="24" fill="white" transform="translate(7 8)"/>
                      </clipPath>
                      </defs>
                      </svg>

                    <div>
                    <span>Формируем полный пакет закрывающих документов</span>
                    <p>включая возврат НДС</p>
                  </div>
                </div>
                </div> -->
                

                <section class="content pay_text">
                  <EditorJsRenderer :content="pay_text_legal"></EditorJsRenderer>
                </section>

              </div>
              

              
                 <section class="content company_info" style="width:100%;margin: 20px auto auto auto;">
    <h2>Реквизиты компании</h2>
    <template v-if="!company_info">
      <ul>
      <li>
        <div>
          <span>Полное наименование </span>
          <span>Общество с ограниченной ответственностью ГК «ПОЛЮС» </span>
        </div>
      </li>
      <li>
        <div>
          <span>Краткое наименование </span>
          <span>ООО ГК «ПОЛЮС» </span>
        </div>
      </li>
    </ul>
    </template>
    <template v-else>
      <ul>
      <li>
        <div>
          <span>Полное наименование </span>
          <span>Общество с ограниченной ответственностью ГК «ПОЛЮС» </span>
        </div>
      </li>
      <li>
        <div>
          <span>Краткое наименование </span>
          <span>ООО ГК «ПОЛЮС» </span>
        </div>
      </li>
      <li>
        <div>
          <span>Адрес местонахождения компании (Юр.адрес)  </span>
          <span>117218, г. Москва, ул. Кржижановского, д. 24/35, к. 2, помещ. 5/2/П  </span>
        </div>
      </li>
      <li>
        <div>
          <span>Адрес местонахождения компании (Фактический) </span>
          <span>117303, г. Москва, ул. Малая Юшуньская, д. 1, корп. 1
            БЦ «Берлин», 17-й этаж, офис 1735  </span>
        </div>
      </li>
      <li>
        <div>
          <span>Основной государственный регистрационный номер (ОГРН) </span>
          <span>1125003006930  </span>
        </div>
      </li>
      <li>
        <div>
          <span>ИНН (идентификационный номер налогоплательщика)  </span>
          <span>5003101895  </span>
        </div>
      </li>
      <li>
        <div>
          <span>КПП </span>
          <span>772701001  </span>
        </div>
      </li>
      <li>
        <div>
          <span>E-mail для заказов </span>
          <span>zakaz@gk-polus.ru   </span>
        </div>
      </li>
      <li>
        <div>
          <span>Общий e-mail </span>
          <span>info@gk-polus.ru   </span>
        </div>
      </li>
      <li>
        <div>
          <span>Телефон </span>
          <span>+7 495 159 01 10  </span>
        </div>
      </li>
      <li>
        <div>
          <span>Мессенджеры </span>
          <span>+7 906 059 01 10  </span>
        </div>
      </li>
      <li>
        <div>
          <span>Банк </span>
          <span>ООО «Банк Точка» г. Москва  </span>
        </div>
      </li>
      <li>
        <div>
          <span>Расчетный счет  </span>
          <span>4070 2810 2200 0014 6455 в ООО «Банк Точка», г. Москва </span>
        </div>
      </li>
      <li>
        <div>
          <span>Кор/счет </span>
          <span>30101810745374525104  </span>
        </div>
      </li>

      <li>
        <div>
          <span>БИК </span>
          <span>044525104 </span>
        </div>
      </li>
      <li>
        <div>
          <span>Генеральный директор  </span>
          <span>Фомин Николай Александрович  </span>
        </div>
      </li>
      <li>
        <div>
          <span>Главный бухгалтер  </span>
          <span>Фомин Николай Александрович  </span>
        </div>
      </li>
      <li>
        <div>
          <span>Идентификатор ЭДО (Такском Файлер) </span>
          <span>2AL-EE1E9DEA-47B6-4CE2-B0B7-13B1F4887CC5-00000 </span>
        </div>
      </li>
      <li>
        <div>
          <span>Транспортный ЭДО (Точка Банк) </span>
          <span>2MH01A05D0ADBF275DA9E0EB528E47EAA20 </span>
        </div>
      </li>
    </ul>
    </template>

    <div class="company_button">
      <button @click="company_card">
      <span v-if="!company_info">Открыть полностью</span>
      <span v-else>Cкрыть</span>
    </button>

    
    <NuxtLink to="" @click="downloadPDF">
      <button class="button">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
        </svg>

        Сохранить реквизиты</button>
    </NuxtLink>
    </div>

   </section>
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
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import Accordion from 'primevue/accordion';
import AccordionPanel from 'primevue/accordionpanel';
import AccordionHeader from 'primevue/accordionheader';
import AccordionContent from 'primevue/accordioncontent';
import { loadPaymentPage } from '~/utils/infoPage';
import { readNuxtPayload } from '~/utils/catalogPage';
import { applyListedSeo } from '~/utils/pageSeo';
applyListedSeo('/pay')
import {useAuthStore} from '@/stores/auth';
const { contacts: contactsRef } = storeToRefs(useAuthStore())
const contacts = computed(() => contactsRef.value ?? ({} as any))

const activeTab = ref<'0' | '1'>('0')

const { data: paymentPage } = await useAsyncData(
  'payment-page',
  () => loadPaymentPage(),
  { getCachedData: readNuxtPayload },
)

const pay_text_private = computed(() => paymentPage.value?.privateContent ?? null)
const pay_text_legal = computed(() => paymentPage.value?.legalContent ?? null)
const payment_blocks_private = computed(() => paymentPage.value?.privateBlocks || [])
const payment_blocks_legal = computed(() => paymentPage.value?.legalBlocks || [])
definePageMeta({
  layout: 'page',
  title: 'Оплата',
  description: 'Оплата',
  breadcrumbs: [
  {
    title: 'Оплата',
    url: '/pay'
  }
  ],
  breadcrumbsTitle: 'Оплата',
  breadcrumbsDescription: 'Оплата'
})
const company_info = ref(false)
function company_card(){
  company_info.value = !company_info.value
}
function downloadPDF() {
  const link = document.createElement('a')
  link.href = '/partner-card.pdf'
  link.download = 'Карта партнера ООО ГК ПОЛЮС 04.09.pdf'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
</script>
<style scoped>




.pay_text{
  background-color: #FFFFFF;
    padding: 40px 40px 40px 40px;
    border-radius: 10px;
    width: 100%;
    margin: 20px 0px 0px 0px;
}


.ul-text{
  width: 100%;
  border-radius: 5px;
  background-color: #FFFFFF;
  padding: 40px 40px 40px 40px;
  display: flex;
  flex-direction: column;
  gap: 10px;

  && span{
    font-weight: 700;
    margin: 0px 0px 10px 0px;
    display: flex;
  }

  && p{
    margin: 0px 0px 10px 0px;
  }
}

ul{line-height: 2;}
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
  align-items: flex-start;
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
  align-items: flex-start;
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