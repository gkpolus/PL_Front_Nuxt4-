<template>
      <Head>
      <Title>ГК ПОЛЮС | Контакты</Title>
      <Meta name="description" content="" />
      </Head>
  <div>
    <BreadCrabms class="content"></BreadCrabms>
    <PageTitle :title="'Контакты компании'" :p="'По любым вопросам звоните и пишите по указанным контактам'"></PageTitle>
    <section class="content">
      <div class="fuck_layer">
      <div class="fuck br-5 bc-white">
        <svg class="fuck_svg" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="5" fill="#CE2E41"/>
        <path d="M29.9246 26.0832C30.7371 26.0832 31.4521 25.639 31.8204 24.9673L35.6988 17.9365C36.0996 17.2215 35.5796 16.3332 34.7563 16.3332H18.7229L17.7046 14.1665H14.1621V16.3332H16.3288L20.2288 24.5557L18.7663 27.199C17.9754 28.6507 19.0154 30.4165 20.6621 30.4165H33.6621V28.2498H20.6621L21.8538 26.0832H29.9246ZM19.7521 18.4998H32.9146L29.9246 23.9165H22.3196L19.7521 18.4998ZM20.6621 31.4998C19.4704 31.4998 18.5063 32.4748 18.5063 33.6665C18.5063 34.8582 19.4704 35.8332 20.6621 35.8332C21.8538 35.8332 22.8288 34.8582 22.8288 33.6665C22.8288 32.4748 21.8538 31.4998 20.6621 31.4998ZM31.4954 31.4998C30.3038 31.4998 29.3396 32.4748 29.3396 33.6665C29.3396 34.8582 30.3038 35.8332 31.4954 35.8332C32.6871 35.8332 33.6621 34.8582 33.6621 33.6665C33.6621 32.4748 32.6871 31.4998 31.4954 31.4998Z" fill="white"/>
        </svg>
        <p>Работаем с частными лицами и компаниями</p>
        <span>Отдел продаж</span>
        Пн-Пт: с 9:00 до 18:00 по московскому времени.
        <div class="fuck_phone">
          <span @click="window.location.href = `tel:+${contacts?.phone}`;">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M3.62 7.79C5.06 10.62 7.38 12.93 10.21 14.38L12.41 12.18C12.68 11.91 13.08 11.82 13.43 11.94C14.55 12.31 15.76 12.51 17 12.51C17.55 12.51 18 12.96 18 13.51V17C18 17.55 17.55 18 17 18C7.61 18 0 10.39 0 1C0 0.45 0.45 0 1 0H4.5C5.05 0 5.5 0.45 5.5 1C5.5 2.25 5.7 3.45 6.07 4.57C6.18 4.92 6.1 5.31 5.82 5.59L3.62 7.79Z" fill="#CE2E41"/>
            </svg>
            
            <NuxtLink to="tel:+{{contacts?.phone}}">
            {{ contacts?.phone }}</NuxtLink></span>
            <NuxtLink to="https://t.me/{{contacts?.telegram}}" target="_blank" rel="noopener noreferrer nofollow">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="30" height="30" rx="5" fill="#2AABEE"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M6.78977 14.8414C11.1626 12.9363 14.0785 11.6803 15.5374 11.0734C19.7031 9.34081 20.5687 9.03983 21.1329 9.02989C21.257 9.02771 21.5344 9.05846 21.7141 9.20429C21.8659 9.32742 21.9076 9.49376 21.9276 9.6105C21.9476 9.72725 21.9725 9.9932 21.9527 10.201C21.7269 12.5729 20.7502 18.3287 20.2533 20.9852C20.043 22.1093 19.629 22.4862 19.2281 22.5231C18.3571 22.6033 17.6956 21.9474 16.8519 21.3944C15.5317 20.529 14.7859 19.9903 13.5044 19.1458C12.0235 18.1698 12.9835 17.6335 13.8275 16.7568C14.0484 16.5274 17.8864 13.0365 17.9607 12.7198C17.9699 12.6802 17.9786 12.5326 17.8909 12.4546C17.8032 12.3766 17.6737 12.4033 17.5803 12.4245C17.4479 12.4546 15.3389 13.8485 11.2532 16.6065C10.6546 17.0175 10.1123 17.2178 9.62652 17.2073C9.09094 17.1958 8.0607 16.9045 7.29483 16.6556C6.35545 16.3502 5.60886 16.1888 5.67387 15.6702C5.70773 15.4001 6.0797 15.1238 6.78977 14.8414Z" fill="white"/>
              </svg>

            </NuxtLink>
            <NuxtLink to="https://wa.me/{{contacts?.whatsapp}}" target="_blank" rel="noopener noreferrer nofollow">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="30" height="30" rx="5" fill="#2CD44A"/>
              <path d="M15.256 7.11865H15.2522C11.0468 7.11865 7.62695 10.5394 7.62695 14.7458C7.62695 16.4142 8.16467 17.9606 9.07897 19.2162L8.12844 22.0497L11.0601 21.1125C12.2661 21.9115 13.7048 22.3729 15.256 22.3729C19.4614 22.3729 22.8812 18.9512 22.8812 14.7458C22.8812 10.5404 19.4614 7.11865 15.256 7.11865ZM19.694 17.8891C19.51 18.4087 18.7797 18.8396 18.1972 18.9655C17.7987 19.0503 17.2781 19.118 15.5258 18.3915C13.2844 17.4629 11.8409 15.1853 11.7284 15.0375C11.6207 14.8897 10.8227 13.8315 10.8227 12.737C10.8227 11.6425 11.3785 11.1095 11.6026 10.8807C11.7866 10.6929 12.0907 10.6071 12.3825 10.6071C12.4768 10.6071 12.5617 10.6119 12.638 10.6157C12.862 10.6252 12.9745 10.6386 13.1223 10.9923C13.3063 11.4356 13.7544 12.5301 13.8078 12.6426C13.8621 12.7551 13.9165 12.9076 13.8402 13.0554C13.7687 13.208 13.7058 13.2756 13.5933 13.4053C13.4808 13.535 13.374 13.6341 13.2615 13.7733C13.1585 13.8944 13.0422 14.0241 13.1719 14.2481C13.3015 14.4674 13.7496 15.1986 14.4094 15.7859C15.2607 16.5439 15.951 16.786 16.1979 16.889C16.3819 16.9653 16.6012 16.9471 16.7356 16.8041C16.9063 16.6201 17.117 16.3151 17.3315 16.0147C17.4841 15.7993 17.6766 15.7726 17.8788 15.8488C18.0847 15.9203 19.1744 16.459 19.3985 16.5706C19.6225 16.6831 19.7703 16.7365 19.8246 16.8308C19.878 16.9252 19.878 17.3685 19.694 17.8891Z" fill="white"/>
              </svg>
            </NuxtLink>
        </div>
        <div @click="window.location.href = `mailto:${contacts?.email}`;">
          
          <NuxtLink to="mailto:{{contacts?.email}}">
          {{contacts?.email}}
          </NuxtLink>
        </div>       
      </div>
      <div class="fuck br-5 bc-white">
        <svg class="fuck_svg" width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="50" height="50" rx="5" fill="#CE2E41"/>
        <path d="M24.9885 14.1665C19.0085 14.1665 14.166 19.0198 14.166 24.9998C14.166 30.9798 19.0085 35.8332 24.9885 35.8332C30.9793 35.8332 35.8327 30.9798 35.8327 24.9998C35.8327 19.0198 30.9793 14.1665 24.9885 14.1665ZM28.5635 30.1023L23.916 25.444V19.5832H26.0827V24.5557L30.1018 28.5748L28.5635 30.1023Z" fill="white"/>
        </svg>

        <p>Прием заказов на сайте круглосуточно</p>
        <span>Время обработки заказов</span>
        <!-- Звоните, пишите    -->
        Пн-Пт: с 9:00 до 18:00 по московскому времени.
      </div>
      </div>
    </section>

   <section class="bc-white w-100">
    <Tabs value="0" class="content tabs_layer tabs_contacts">
        <TabList>
            <Tab value="0">Адрес склада самовывоза</Tab>
            <Tab value="1">Адрес офиса</Tab>
        </TabList>
        <TabPanels>
            <TabPanel value="0">
                <p class="m-0 tab_content">
                  <div class="tab_adres">
                  <h2>Адрес склада самовывоза</h2>
                  <span style="align-items: flex-start;gap: 15px;">
                    <svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 0C3.13 0 0 3.13 0 7C0 12.25 7 20 7 20C7 20 14 12.25 14 7C14 3.13 10.87 0 7 0ZM7 9.5C5.62 9.5 4.5 8.38 4.5 7C4.5 5.62 5.62 4.5 7 4.5C8.38 4.5 9.5 5.62 9.5 7C9.5 8.38 8.38 9.5 7 9.5Z" fill="#CE2E41"/>
                    </svg>
                    117218, г. Москва, ул. Кржижановского, дом 24/35, корп. 2</span>
                    <h3>Как доехать</h3>

                  <Tabs value="0">
                    <TabList>
                        <Tab value="0">Автомобиль</Tab>
                        <Tab value="1">Общественный транспорт</Tab>
                    </TabList>
                    <TabPanels>
                        <TabPanel value="0">
                            <p class="m-0">
                              <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra justo commodo. Proin sodales pulvinar sic tempor. Sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus mollis orci, sed rhoncus pronin sapien nunc accuan eget.
                              </p>
                            </p>
                        </TabPanel>
                        <TabPanel value="1">
                            <p class="m-0">
                              <p>
                                Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra justo commodo. Proin sodales pulvinar sic tempor. Sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus mollis orci, sed rhoncus pronin sapien nunc accuan eget.
                              </p>
                            </p>
                        </TabPanel>
                    </TabPanels>
                  </Tabs>
                </div>
                <div class="tab_navigate">
                  <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3Ac52f753d40a6f540aa5a5586e8a0b2ee7b1bea06166b18d7c640712ad13d78f8&amp;source=constructor" width="100%" height="400" frameborder="0"></iframe>
                </div>
                </p>
            </TabPanel>
            <TabPanel value="1">
                <p class="m-0 tab_content">
                  <div class="tab_adres">
      
                  <h2>Адрес офиса</h2>
                  <span style="align-items: flex-start;gap: 15px;">
                    <svg width="14" height="20" viewBox="0 0 14 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M7 0C3.13 0 0 3.13 0 7C0 12.25 7 20 7 20C7 20 14 12.25 14 7C14 3.13 10.87 0 7 0ZM7 9.5C5.62 9.5 4.5 8.38 4.5 7C4.5 5.62 5.62 4.5 7 4.5C8.38 4.5 9.5 5.62 9.5 7C9.5 8.38 8.38 9.5 7 9.5Z" fill="#CE2E41"/>
                    </svg>
                    117218, г. Москва, ул. Кржижановского, дом 24/35, корп. 2</span>
                    <h3>Как доехать</h3>
                 

        <Tabs value="0">
        <TabList>
            <Tab value="0">Автомобиль</Tab>
            <Tab value="1">Общественный транспорт</Tab>
        </TabList>
        <TabPanels>
            <TabPanel value="0">
                <p class="m-0">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra justo commodo. Proin sodales pulvinar sic tempor. Sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus mollis orci, sed rhoncus pronin sapien nunc accuan eget.
                  </p>
                </p>
            </TabPanel>
            <TabPanel value="1">
                <p class="m-0">
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Aenean euismod bibendum laoreet. Proin gravida dolor sit amet lacus accumsan et viverra justo commodo. Proin sodales pulvinar sic tempor. Sociis natoque penatibus et magnis dis parturient montes, nascetur ridiculus mus. Nam fermentum, nulla luctus pharetra vulputate, felis tellus mollis orci, sed rhoncus pronin sapien nunc accuan eget.
                  </p>
                </p>
            </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
      <div class="tab_navigate">
                    <iframe src="https://yandex.ru/map-widget/v1/?um=constructor%3Ac52f753d40a6f540aa5a5586e8a0b2ee7b1bea06166b18d7c640712ad13d78f8&amp;source=constructor" width="100%" height="400" frameborder="0"></iframe>
                  </div>
                </p>
            </TabPanel>
        </TabPanels>
    </Tabs>
   </section>
   <section class="content working_time">
    <svg width="35" height="35" viewBox="0 0 35 35" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M21.875 6.30772V6.29896L28.4244 9.2324L35 6.76709L17.5 0.20459L0 6.76709L17.5 13.3296L24.0494 10.873L17.5 8.17365V8.16709L21.875 6.30772Z" fill="#CE2E41"/>
<path d="M0 8.95459V28.6421L16.4062 34.7955V15.108L0 8.95459ZM8.75 28.7143L4.375 27.0737V24.7396L8.75 26.3802V28.7143Z" fill="#CE2E41"/>
<path d="M28.4375 11.4155V16.8952L24.0625 18.5358V13.0562L18.5938 15.108V34.7955L35 28.6421V8.95459L28.4375 11.4155Z" fill="#CE2E41"/>
</svg>

    <div>
      <h3>Доставка осуществляется 6 дней в неделю.</h3>
      <p>
        Если Вы находитесь на сайте нашей компании в нерабочее время, оставьте заявку и наши менеджеры ответят после открытия магазина.
      </p>
    </div>
   </section>
   <section class="content company_info">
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
          <span>117218, г. Москва, ул. Кржижановского, дом 24/35, корп. 2  </span>
        </div>
      </li>
      <li>
        <div>
          <span>Адрес местонахождения компании (Фактический) </span>
          <span>117218, г. Москва, ул. Кржижановского, дом 24/35, корп. 2  </span>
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
          <span>4070 2810 2200 0014 6455  </span>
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

    <!-- <IndexInfoProducts></IndexInfoProducts> -->
 

    <!-- <IndexTrends></IndexTrends> -->
    <IndexGiveLead></IndexGiveLead>
    <!-- <IndexLoremIpsum></IndexLoremIpsum> -->
  </div>  
</template>
<script lang="ts" setup>
const company_info = ref(false)
function company_card(){
  company_info.value = !company_info.value
}
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import { storeToRefs } from 'pinia';
import { useAuthStore } from '@/stores/auth';
const {contacts} = storeToRefs(useAuthStore())
definePageMeta({
  layout: 'page',
  title: 'Контакты',
  description: 'контакты компании',
  breadcrumbs: [
  {
    title: 'Контакты',
    url: '/contacts'
  }
  ],
  breadcrumbsTitle: 'Контакты',
  breadcrumbsDescription: 'Контакты компании'
})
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
  padding: 125px 0px 125px 0px;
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

.fuck_layer{
 padding: 0px 0px 0px 25px;
 margin: 0px 0px 125px 0px!IMPORTANT;
 margin: 0;
 display: flex;
 gap: 50px;
}
.fuck{
  width: 50%;
  padding: 35px 20px 20px 40px;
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
.missions_layer{
  display: flex;
  justify-content: space-between;
  align-items: stretch;
  padding: 125px 0px 0px 0px;
}
.mission{
  padding: 40px 40px 40px 45px;
  border-radius: 5px;
  background-color: #FFFFFF;
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 48%;
  position: relative;
  
  && span{
    font-size: 30px;
    font-weight: 700;
  }

  && p{
    font-size: 18px;
  }





  && svg{
    position: absolute;
    left: -25px;
    top: 30px;
  }
}
.services{
  h2{
    font-size: 27px;
    font-weight: 700;
    margin: 125px 0px 30px 0px;
  }
}
.services_layout{
  margin: 0 auto 125px auto;
  max-width: 1320px;
  width: 100%;
  justify-content: space-between;
  display: flex;
}

.service{
  background-color: #FFFFFF;
  border-radius: 5px;
  position: relative;
  padding: 50px 20px 50px 20px;
  width: 49%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  min-height: 200px;
  overflow: hidden;
}

.service span{
  z-index: 2;
  display: flex;
  font-size: 25px;
  font-weight: 700;
}
.service img{
  height: 100%;
  object-fit: contain;
  width: 100%;
  position: absolute;
  right: -25%;
  top: 0px;
}
.breadcrumb{
  margin: 25px 0px 20px 0px!IMPORTANT;
}
.popularCategoriesLayer {
    width: 100%;
    margin: 125px auto 0px auto;
}
.priceButton{
  max-width: 1320px;
  margin: 0px auto 50px auto;
  width: calc(100% - 29px);
}
.indexBannerLayout{
  width: 100%;
  background-color: ;
  background: rgb(240,240,242);
  background: radial-gradient(circle, rgba(240,240,242,1) 0%, rgba(213,214,216,1) 100%);
  height: 435px;
  align-items: center;
  display: flex;
  position: relative;
}
.IndexBanner{
  z-index: 2;
}
.indexBannerImgLayout{
  position: absolute;
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  height: 100%;
  z-index: 1;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
}
.indexBannerImg{
  position: absolute;
  right: 0;
}
.indexBannerTitle{
  width: 100%;
  max-width: 743px;
  z-index: 2;

  && h1{
    font-size: 40px;
    font-weight: 700;
    line-height: 1.2;

    && span{
    color: #CE2E41;
    }
    
  }

  && p{
    font-size: 24px;
    margin: 24px 0px 40px 0px;

    && span{
      color: #CE2E41;
    }
  }
}

.indexBannerDesc{
  width: 100%;
  align-items: center;
  display: flex;
  justify-content: flex-start;
  font-size: 15px;

  && span{
    margin: 0px 1.2vw 0px 0px;
    font-weight: 700;
    width: max-content;
    white-space: wrap;
    display:flex;
    align-items: flex-start;

  & svg{
    margin: 4px 7px 0px 0px;
  }
  }
}

.indexAdvantagesLayout{
  width: 100%;
  position: static;
  margin-top: -35px;
}

.indexAdvantages{
  display: flex;
  justify-content: space-between;
  padding: 0px 0px 0px 20px;
  gap: 5%;
  flex:1;
}

.Advantage{
  width: 100%;
  max-width: 404px;
  border-radius: 5px;
  background-color: #FFFFFF;
  padding: 25px 25px 35px 35px;
  box-shadow: 0px 0px 9px -7px #000000;
  position: relative;
  /* height: 121px;
  height: max-content; */
  min-height: 121px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: flex-start;
  text-align: left;

  && span{
    font-weight: 700;
    font-size: 20px;
    margin: 0px 0px 10px 0px;
    display: inline;
    display: flex;
    text-align: left;
    display: flex;
    width: 100%;
  }

  && p{
    font-size: 16px;
  }

  && svg{
    position: absolute;
    left: -20px;
    top: 15px;
  }
}

/* .indexBannerImg{
  display: none;
} */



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

  .fuck_layer{
    margin: 0px 0px 50px 0px!IMPORTANT;
    padding: 0px 0px 0px 25px!IMPORTANT;
  }

  .fuck.fuck span{
    font-size: 20px;
  }
  .fuck_phone{
    && span{
      font-size: 17px;
    }
  }

    .tabs_layer{
      padding: 50px 0px 50px 0px!IMPORTANT;
    }

    .tab_adres{
      width: 50%;
      && h2{
        font-size: 25px;
      }
      
    }
  
    .tab_content{
      gap: 20px;
    }

    .p-tab{
      font-size: 14px;
    }
    .tab_adres.tab_adres span{
      font-size: 14px;
      

      svg{
        margin: 0px 10px 0px 0px;
      }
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
    width: 100%;
    flex-direction: column;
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