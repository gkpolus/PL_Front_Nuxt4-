<template>
  <BreadCrabms class="content"></BreadCrabms>
  <div>
    <section class="content features_section">
      <h1>Актуальный прайс-лист на продукцию</h1>
      <p>Прайс-лист на строительные материалы по оптовым ценам <span style="color: #CE2E41;">от официального дилера без накруток посредниками</span></p>

<div class="documents_layer">

  <div class="price_form">
    <h2>Куда вам отправить</h2>
    <div class="tab_buttons">
      <button @click="toggleFormType('whatsapp')" :class="{'active': FormType == 'whatsapp'}">Whatsapp</button>
      <button @click="toggleFormType('telegram')" :class="{'active': FormType == 'telegram'}">Telegram</button>
      <button @click="toggleFormType('email')" :class="{'active': FormType == 'email'}">Email</button>
    </div>
    <form action="" @submit.prevent="submitForm" style="display: flex;flex-direction: column;gap:20px;align-items: center;">
    <input v-model="Phone" placeholder="Ваш номер телефона" v-if="FormType == 'phone' || FormType == 'whatsapp' || FormType == 'telegram'" required>
    <input required type="email" v-model="Email" placeholder="Ваш email" v-if="FormType == 'email'">
    <textarea name="" id="" v-model="PriceText" placeholder="Укажите необходимые товары и количество *" required></textarea>
    <button class="button">
       <!-- @click="submitForm" -->
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2H6C4.9 2 4.01 2.9 4.01 4L4 20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2ZM18 20H6V4H13V9H18V20Z" fill="white"/>
    </svg> Получить прайс-лист</button>
    </form>
  </div>

  
  <!-- <label for="category">Выберите категорию</label>
  <select id="category" v-model="selectedFile">
    <option v-for="cat in categoriesList" :key="cat.file" :value="cat.file">{{ cat.label }}</option>
  </select>
  <a :href="selectedFile" download class="button">
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M14 2H6C4.9 2 4.01 2.9 4.01 4L4 20C4 21.1 4.89 22 5.99 22H18C19.1 22 20 21.1 20 20V8L14 2ZM18 20H6V4H13V9H18V20Z" fill="white"/>
    </svg>
    Скачать прайс-лист
  </a>
  <p>Скачается на ваше устройство.</p>
  <p>Во вкладках файла сможете выбрать нужную категорию товара.</p> -->
</div>
</section>

    <section>    
      <div class="indexAdvantagesLayout">
    <div class="content indexAdvantages">
      <div class="Advantage">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" rx="5" fill="#CE2E41"/>
          <path d="M30.0737 14.1776C30.045 13.5462 30.045 12.9435 30.045 12.3408C30.045 11.8529 29.6719 11.4798 29.184 11.4798C25.5966 11.4798 22.8701 10.4466 20.6029 8.23677C20.2585 7.92108 19.7419 7.92108 19.3975 8.23677C17.1302 10.4466 14.4038 11.4798 10.8163 11.4798C10.3284 11.4798 9.95535 11.8529 9.95535 12.3408C9.95535 12.9435 9.95535 13.5462 9.92665 14.1776C9.81185 20.2045 9.63965 28.47 19.7132 31.9426L20.0002 32L20.2872 31.9426C30.332 28.47 30.1885 20.2332 30.0737 14.1776ZM19.3114 22.5291C19.1392 22.6726 18.9383 22.7587 18.7087 22.7587H18.68C18.4504 22.7587 18.2208 22.6439 18.0773 22.4717L15.4083 19.5157L16.6997 18.3677L18.7948 20.6924L23.4441 16.2726L24.6208 17.5354L19.3114 22.5291Z" fill="white"/>
        </svg>
        <span>Официальный дистрибьютор</span>
        <p>прямые поставки от заводов-производителей с гарантией качества</p>
      </div>
      <div class="Advantage">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" rx="5" fill="#CE2E41"/>
          <g clip-path="url(#clip0_101_2082)">
          <path d="M23.7178 22.887C24.0775 21.2083 25.6363 20.0092 27.4349 20.0092H30.7924V16.412C30.7924 15.6925 30.3128 15.2129 29.5933 15.2129H9.20884C8.48938 15.2129 8.00977 15.6925 8.00977 16.412V30.801C8.00977 31.5205 8.48938 32.0001 9.20884 32.0001H29.5934C30.3128 32.0001 30.7924 31.5205 30.7924 30.801V27.2038H27.1952C25.0368 27.2038 23.2382 25.1653 23.7178 22.887Z" fill="white"/>
          <path d="M27.1952 22.4073C26.4757 22.4073 25.9961 22.8869 25.9961 23.6064C25.9961 24.3258 26.4757 24.8054 27.1952 24.8054H31.9915V22.4072H27.1952V22.4073Z" fill="white"/>
          <path d="M27.1955 9.21731C27.1955 8.37797 26.476 7.8983 25.6367 8.01824L10.4082 12.8146H27.1955V9.21731Z" fill="white"/>
          </g>
          <defs>
          <clipPath id="clip0_101_2082">
          <rect width="24" height="24" fill="white" transform="translate(8 8)"/>
          </clipPath>
          </defs>
        </svg>
        <span>Гибкие условия оплаты</span>
        <p>Наличный и безналичный расчет, банковские карты, рассрочка, возврат НДС</p>
      </div>
      <div class="Advantage">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" rx="5" fill="#CE2E41"/>
          <path d="M8.76658 13.5181C8.34394 13.5181 8 13.1743 8 12.7515V10.1025C8 9.67977 8.34394 9.33594 8.76658 9.33594H18.4668C18.8894 9.33594 19.2334 9.67977 19.2334 10.1025V12.7515C19.2334 13.1743 18.8894 13.5181 18.4668 13.5181H8.76658ZM31.2334 13.5181C31.6561 13.5181 32 13.1743 32 12.7515V10.1025C32 9.67977 31.6561 9.33594 31.2334 9.33594H21.5332C21.1106 9.33594 20.7666 9.67977 20.7666 10.1025V12.7515C20.7666 13.1743 21.1106 13.5181 21.5332 13.5181H31.2334ZM24.8501 19.2333C25.2727 19.2333 25.6166 18.8894 25.6166 18.4667V15.8178C25.6166 15.3951 25.2727 15.0513 24.8501 15.0513H15.1498C14.7272 15.0513 14.3833 15.3951 14.3833 15.8178V18.4668C14.3833 18.8895 14.7272 19.2334 15.1498 19.2334L24.8501 19.2333ZM12.0835 19.2333C12.5063 19.2333 12.8501 18.8895 12.8501 18.4667V15.8178C12.8501 15.3951 12.5063 15.0513 12.0835 15.0513H8.82259C8.39985 15.0513 8.05601 15.3951 8.05601 15.8178V18.4668C8.05601 18.8896 8.39985 19.2334 8.82259 19.2334L12.0835 19.2333ZM31.1774 19.2333C31.6002 19.2333 31.944 18.8895 31.944 18.4667V15.8178C31.944 15.3951 31.6002 15.0513 31.1774 15.0513H27.9165C27.4937 15.0513 27.1499 15.3951 27.1499 15.8178V18.4668C27.1499 18.8896 27.4937 19.2334 27.9165 19.2334L31.1774 19.2333ZM18.4668 24.9486C18.8894 24.9486 19.2334 24.6048 19.2334 24.182V21.5331C19.2334 21.1104 18.8894 20.7665 18.4668 20.7665H8.76658C8.34394 20.7665 8 21.1104 8 21.5331V24.182C8 24.6048 8.34394 24.9486 8.76658 24.9486H18.4668ZM31.2334 24.9486C31.6561 24.9486 32 24.6048 32 24.182V21.5331C32 21.1104 31.6561 20.7665 31.2334 20.7665H21.5332C21.1106 20.7665 20.7666 21.1104 20.7666 21.5331V24.182C20.7666 24.6048 21.1106 24.9486 21.5332 24.9486H31.2334ZM24.8501 30.6639C25.2727 30.6639 25.6166 30.3201 25.6166 29.8974V27.2484C25.6166 26.8256 25.2727 26.4818 24.8501 26.4818H15.1498C14.7272 26.4818 14.3833 26.8256 14.3833 27.2484V29.8974C14.3833 30.3201 14.7272 30.6639 15.1498 30.6639H24.8501ZM12.0835 30.6639C12.5063 30.6639 12.8501 30.3201 12.8501 29.8974V27.2484C12.8501 26.8256 12.5063 26.4818 12.0835 26.4818H8.82259C8.39985 26.4818 8.05601 26.8256 8.05601 27.2484V29.8974C8.05601 30.3201 8.39985 30.6639 8.82259 30.6639H12.0835ZM31.1774 30.6639C31.6002 30.6639 31.944 30.3201 31.944 29.8974V27.2484C31.944 26.8256 31.6002 26.4818 31.1774 26.4818H27.9165C27.4937 26.4818 27.1499 26.8256 27.1499 27.2484V29.8974C27.1499 30.3201 27.4937 30.6639 27.9165 30.6639H31.1774Z" fill="white"/>
        </svg>
        <span>90% товара в наличии</span>
        <p>На собственном складе  1000 м² доставка 1-7 дней</p>
      </div>
    </div>
      </div>
    </section>
    
    <section class="best_conditins_section"><IndexBetstConditions></IndexBetstConditions></section>
    <!-- <section class="best_conditins_section"><IndexBetstConditions></IndexBetstConditions></section> -->
    <!-- <div class="content CatalogCategories">
        <h1>Каталог товаров</h1>
        <div class="categoryList">
          <CatalogCategory :title="`Кирпичи`" />
          <CatalogCategory :title="`Блоки строительные`" />
          <CatalogCategory :title="`Теплоизоляция`" />
          <CatalogCategory :title="`Сухие строительные смеси`" />
          <CatalogCategory :title="`Пиломатериалы`" />
          <CatalogCategory :title="`Электрика`" />
        </div>
      </div> -->
          <section>
      <LazyIndexPopularCategoriesLayer :categories="categories"></LazyIndexPopularCategoriesLayer>
    </section>
    <!-- <IndexReviewsWho></IndexReviewsWho>     -->
    <!-- <section><IndexHelpMaterialsLayer></IndexHelpMaterialsLayer></section>
     <IndexReviewsForm class="content reviews_form_section" style="margin: 0 auto;"></IndexReviewsForm>
     <IndexInfoProducts></IndexInfoProducts>
    <IndexYouPlansFeatures></IndexYouPlansFeatures>
    
    <IndexCerificates></IndexCerificates>
    <IndexTrendsWholesale></IndexTrendsWholesale> -->
  </div>  
  <!-- <IndexGiveLead></IndexGiveLead> -->
</template>
<script lang="ts" setup>
import { applyListedSeo } from '~/utils/pageSeo'
applyListedSeo('/pricelist')
definePageMeta({
  layout: 'page',
  title: 'Прайс-лист',
  description: 'Прайс-лист',
  breadcrumbs: [
    {
      title: 'Прайс-лист',
      url: '/pricelist'
    }
  ],
  breadcrumbsTitle: 'Прайс-лист',
  breadcrumbsDescription: 'Прайс-лист'
})

// Категории и соответствующие файлы
const categoriesList = [
  { label: 'Кирпичи, блоки', file: '/about.pdf' },
  { label: 'Сухие смеси', file: '/about.pdf' },
  { label: 'Теплоизоляция', file: '/about.pdf' },
  { label: 'Пиломатериалы', file: '/about.pdf' },
  { label: 'Электрика', file: '/about.pdf' },
];

const FormType = ref('whatsapp'); // 'phone' или 'email'
const Phone = ref('');
const Email = ref('');
const PriceText = ref('');
const requestKey = createRequestKey();

function validateForm() {
  if (FormType.value === 'phone' || FormType.value === 'whatsapp' || FormType.value === 'telegram') {
    const phonePattern = /^\+?[0-9\s\-()]{7,}$/;
    return phonePattern.test(Phone.value);
  } else if (FormType.value === 'email') {
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailPattern.test(Email.value);
  }
  return false;
}
function toggleFormType(type: string) {
  FormType.value = type;
}

import axios from 'axios';

async function submitForm() {
  if (!validateForm() || isBlank(PriceText.value)) {
    alert('Заполните обязательные поля')
    return
  }
  if (!beginTicketSubmit()) return
  try {
    const response = await axios.post(apiConfig.tickets_all, {
      phone: FormType.value === 'phone' || FormType.value === 'whatsapp' || FormType.value === 'telegram' ? Phone.value : '',
      communication_method: FormType.value,
      email: FormType.value === 'email' ? Email.value : '',
      text: PriceText.value,
      page: window.location.href,
      ticket_name: 'прайс-лист',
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
const selectedFile = ref(categoriesList[0].file);

import { useAuthStore } from '@/stores/auth';
import { apiConfig } from '~/api/api';
const store = useAuthStore();
const {categories} = storeToRefs(store);
</script>
<style>
.tab_buttons{
  display: flex;
  gap: 10px;
  width: 100%;
}.tab_buttons button{
  padding: 10px 20px 10px 20px;
  border: 1px solid #F0F0F0;
  border-radius: 5px;
  background-color: #FFFFFF;
  cursor: pointer;
  width: 100%;
}
.tab_buttons button.active{
  background-color: #272727;
  color: #FFFFFF;
  border: none;
}
.price_form{
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.price_form h2{
  font-size: 25px;
  font-weight: 700;
}
.price_form input, .price_form textarea{
  width: 100%;
  padding: 20px 20px 20px 20px;
  border: 1px solid #F0F0F0;
  border-radius: 5px;
}
.documents_layer{
  max-width: 536px;
  min-width: 536px;
  width: 50%;
  background-color: #FFFFFF;
  padding: 40px 40px 40px 40px;
  border-radius: 5px;
  gap: 30px;
  display: flex;
  flex-direction: column;
  z-index: 20;
}.documents_layer select{
  width: 100%;
  height: 60px;
  display: flex;
  align-items: center;
  padding: 20px 20px 20px 20px;
  border: 1px solid #F0F0F0;
  border-radius: 5px;
}
.CatalogCategories{
  margin: 125px auto 125px auto;
}
.features_section{
  display: flex;
  width: 95%;
  margin: 40px auto 70px auto;
  gap: 2%;
  align-items: center;
}
.features_section h1{font-size: 40px;font-weight: 700;}
.all_bests{
  display: flex;
  gap: 2%;
  flex-wrap: wrap;
}
.all_best_section{
  margin: 125px auto auto auto;
  padding: 0px 0px 0px 40px;
}
.all_best_section h2{font-size: 40px;font-weight: 700;}
.all_best{
  width: 30%;
  display: flex;
  flex-direction: column;
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 20px 20px 20px 40px;
  position: relative;
  margin: 2% 2% 0% 0%;
}
.all_best span{font-weight: 700;display: inline;}
.all_best svg{
  position: absolute;
  left: -20px;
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
    flex-direction: column;
    margin: 125px auto auto auto;
    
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
    p{
      display: flex;
      align-items: center;

      svg{
        margin: 0px 10px 0px 0px;
      }
    }
  }
}
.number_contacts{
  display: flex;
  flex-direction: row!IMPORTANT;
  align-items: center;
  width: 100%;
}.number_contacts span{
  display: flex;
  align-items: center;
}
.dn-de textarea{
  margin: 0px 0px 9px 0px;
  height: 110px;
}
.contact_section.contact_section div {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 50%;
}
.dn{
    display: none!IMPORTANT;
  }
.contacts_layer {
    width: 100% ! IMPORTANT;
    display: flex;
    flex-direction: row ! IMPORTANT;
}
.contact_section.contact_section form{
  margin: 40px 0px 0px 0px;
}
.count_materials_form_contant_title{
    width: 100% ! IMPORTANT;
    margin: 0px 0px 40px 0px;
}
.quality_section_boxs{
  display: flex;
  width: 65%;
  justify-content: space-between;
  gap: 40px;
}
.quality_section{
  display: flex;
  gap: 25px;
  padding: 125px 0px 125px 40px;
  justify-content: space-between;
  align-items: center;
  margin: 125px auto auto auto;
}

.contact_section.contact_section div {
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 50%;
}


.quality_section h2{
  font-size: 40px;
  font-weight: 700;
}
.quality_info{
  display: flex;
  align-items: self-start;
}
.quality_title{
  font-size: 25px;
  font-weight: 700;
  margin: 0px 0px 20px 0px;
}
.quality{
  display: flex;
  background-color: #F0F0F0;
  padding: 40px;
  border-radius: 5px;
  flex-direction: column;
  width: 50%;
}
.quality svg{
  display: flex;
  margin: 0px 10px 0px 0px;
  height: 18px;
  width: 18px;
  min-height: 18px;
  min-width: 18px;
}
.indexBannerLayout{
  width: 100%;
  background-color: ;
  background: rgb(240,240,242);
  background: radial-gradient(circle, rgba(240,240,242,1) 0%, rgba(213,214,216,1) 100%);
  height: 481px;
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
  z-index: 114;
  position: relative;
}

.Advantage{
  width: 100%;
  max-width: 404px;
  border-radius: 16px;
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

.indexBannerImg{
  display: none;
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
  .documents_layer{
    min-width: 349px;
  }
  .reviews_form_section{
    margin: 40px auto 0px auto!IMPORTANT;
  }
  .best_conditins_section{
    margin: 40px 0px 0px 0px;
  }
  .features_section{width: 95%;}
  .features_section h1{
    font-size: 25px;
  }
  .all_best_section{
    margin: 70px auto 40px auto;padding: 0px 0px 0px 20px;
  }.all_best_section h2{font-size: 25px;}
  .all_best{width: 47%;margin: 20px 0px 0px 0px;}.all_bests{gap: 0%;justify-content: space-between;}
  .contact_section.contact_section div{
    width: 100%;
  }
  .quality_section{
  flex-direction: column;
  padding: 40px 0px 50px 20px;
}.quality_section h2{
  font-size: 25px;
}
.quality_section_boxs{
  flex-direction: column;
  justify-content: flex-start;
  align-items: flex-start;
  width: 100%;
}
.quality{
  width: 100%;
}
.quality_section h2{
  width: 100%;
}
  .Advantage.Advantage span{
    font-size: 18px;
  }
  .Advantage.Advantage p{
    font-size: 14px;
  }
  .indexSalesLayout{
    margin: 50px 0px 0px 0px;
  }
  .popularCategoriesLayer{
    margin: 50px 0px 0px 0px;
  }
  .indexBannerLayout{
    height: max-content;
    padding: 50px 0px 100px 0px;
  }
  .indexBannerTitle.indexBannerTitle h1{
    font-size: 25px!IMPORTANT;
  }
  .indexBannerTitle.indexBannerTitle p{
    font-size: 18px!IMPORTANT;
  }

  .hitsLayer{
    margin: 0px 0px 50px 0px;
    padding: 50px 0px;
  }
  .hitsTitles.hitsTitles span{
    font-size: 25px;
  }
  .p-tab{
    font-size: 15px;
  }
  .index-tab{
    min-width: 40%!IMPORTANT
  }
  .betst_сonditions_title{
    font-size: 25px;
    margin: 0px 0px 15px 0px;
  }
  .betst_сonditions_info{
    flex-direction: column;
    width: 100%;
    justify-content: flex-start;
    align-items: flex-start;
  }
  .betst_сonditions_card_navigation{
    flex-direction: column
  }
  .betst_сonditions_card_info.betst_сonditions_card_info span{
    font-size: 20px!IMPORTANT;
  }
  .betst_сonditions_card_navigation{
    margin: 15px 0px 0px 0px;
  }
  .betst_сonditions_card_navigation.betst_сonditions_card_navigation button{
    margin: 0px 0px 15px 0px;
  }
  .betst_сonditions_card_navigation.betst_сonditions_card_navigation span{
    font-size: 13px;
  }
  .small_price_title{
    font-size: 25px;
  }
  .small_price_info_card_title{
    font-size: 20px;
  }
  .small_price.small_price img{
    right: -15%;
  }
  .help_materials_layer{
    margin: 50px 0px 0px 0px;
    padding: 50px 0px 50px 0px;
  }

  .help_materials_info.help_materials_info span{
    font-size: 25px;
    margin: 0px 0px 0px 0px;
  }
  .help_materials{
    flex-direction: column;
  }
  .help_materials_info{
    width: 100%;
    max-width: 100%;
    margin: 0px 0px 20px 0px;
  }

  .help_materials_info_img{
    display: flex;
    justify-content: space-between;
    gap: 0%;
  }

  .small_price{
    padding: 30px 30px 30px 30px;
  }
  .small_price_title{
    margin: 0px 0px 30px 0px;
  }

  .small_price_info_card.small_price_info_card p{
    margin: 0px 0px 20px 0px;
  }
}

@media (max-width: 768px){
  .dn{
    display: flex!IMPORTANT;
  }
  .dn-de{
    display: none!IMPORTANT;
  }
  .info_layer{
    gap: 20px;
  }
  .indexBannerTitle.indexBannerTitle h1{
    font-size: 25px!IMPORTANT;
  }
  .indexBannerTitle.indexBannerTitle p{
    font-size: 18px!IMPORTANT;
  }

  .indexBannerLayout{
    height: max-content;
    padding: 50px 0px 100px 0px;
  }
}

@media (max-width: 679px){
  .features_section{
    flex-direction: column;
  }
  .features_section h1{
    margin: 0px 0px 20px 0px;
  }
  .documents_layer{
    width: 100%;
    max-width: 100%;
  }
  .all_best_section{
    margin: 70px auto 40px auto;padding: 0px 0px 0px 20px;
  }.all_best_section h2{font-size: 25px;}
  .all_best{width: 100%;margin: 20px 0px 0px 0px;}.all_bests{gap: 0%;justify-content: space-between;}
.small_price_info_card{
  width: 100%;
}
  .indexAdvantages{
    flex-direction: column;
  }
  .Advantage{
    margin: 12px 0px 0px 0px;
    width: 100%;
    max-width: 100%;
    align-items: flex-start;
  }

  .indexBannerDesc{
    flex-direction: column;
    align-items: flex-start;
  }
  
  .priceButton{
    display: none!IMPORTANT;
  }
  .minimumPay{
    display: none!IMPORTANT;
  }

  .categoryList{
    flex-direction: column;
  }

  .index-tab{
    min-width: 90%!IMPORTANT;
  }

  .betst_сonditions_content{
    flex-direction: column;
  }
  .betst_сonditions_content.betst_сonditions_content img{
    width: 100%;
    margin: 12px 0px 0px 0px;
  }

  .betst_сonditions_card_layer{
    flex-direction: column;
  }

  .betst_сonditions_card{
    width: 100%;
    max-width: 100%;
    margin: 12px 0px 0px 0px;
  }

  .small_price_info{
    flex-direction: column;
  }

  
  .small_price_info_card{
    margin: 20px 0px 0px 0px;
  }

  .small_price.small_price img {
        right: -25%;
        height: 100%;
        width: 100%;
        max-width: 100%;
        max-height: 100%;
        object-fit: cover;
    }

    .help_materials_info_img{
      flex-direction: column;
    }

    .help_materials.help_materials img{
      margin: 12px 0px 0px 0px;
      width: 100%!IMPORTANT;
      max-width: 100%!IMPORTANT;
    }
    .indexBannerDesc.indexBannerDesc span {
      /* white-space: pre-wrap;
      flex-wrap: wrap; */
      width: 100%;
      align-items: flex-start;
      display: flex;
    }
    .indexBannerTitle.indexBannerTitle p{
      margin: 20px 0px 20px 0px;
    }
    .indexBannerDesc{
      gap: 10px;
    }
    .hitsTitles.hitsTitles span{
      font-size: 20px;
    }
}
</style>