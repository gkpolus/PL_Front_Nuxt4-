<template>
  <div>
    <nav class="content" style="padding: 0px 0px 0px 0px;width: calc(100% - 40px);">
    <ol class="breadcrumb">
      <li>
        <NuxtLink to="/">Главная</NuxtLink>        
      </li>
      <li>
        <span>Документы</span>
      </li>
    </ol>
  </nav>
    <section class="content title">
      <h1>Документы и сертификаты на продукцию</h1>
      <p>
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M10 0C4.48 0 0 4.48 0 10C0 15.52 4.48 20 10 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 10 0ZM8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z" fill="#CE2E41"/>
        <path d="M8 15L3 10L4.41 8.59L8 12.17L15.59 4.58L17 6L8 15Z" fill="white"/>
        </svg>

        Мы официальные дилеры крупных строительных брендов</p>
    </section>
    <section class="content">
<div class="select_manufacturer">
  <div class="manufacturer">
    <p>Производитель</p>
    <select v-if="mans.length" v-model="man" @change="filter_documents">
      <option value="" selected disabled>Выберите производителя</option>
      <option v-for="manss in mans" :key="manss?.id" :value="manss?.id">{{ manss?.name }}</option>
    </select>
    <div v-else>Загрузка производителей...</div>
  </div>
  <div class="manufacturer">
    <p>Категория</p>
    <select v-if="cats.length" v-model="cat" @change="filter_documents">
      <option disabled selected value="">Выберите категорию</option>
      <option v-for="catss in cats" :key="catss?.id" :value="catss?.id">{{ catss?.name }}</option>
    </select>
    <div v-else>Загрузка категорий...</div>
  </div>
</div>
    </section>
    <section class="content">
      <div class="documents_lists">
        <div class="document" v-for="docs in grouped_documents" :key="docs?.id">
          <div class="ducument_title">
            <span>{{ docs?.category?.name }}</span>
            <button class="button" @click="downloadDocuments(docs)">Скачать документы</button>
          </div>
          <div class="button_list">
             <!-- download="docdoc.document" -->
            <a :href="docdoc?.document" target="_blank" rel="noopener noreferrer" class="priceButton" v-for="docdoc in docs?.documents">
   
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              {{docdoc?.name}}
              
              <!-- Сертификат качества, 2,66 мб  -->
            
            </a>
            <!-- <button class="priceButton">
     
              
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              Сертификат качества, 2,66 мб </button>
            <button class="priceButton">

              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              
              
              Сертификат качества, 2,66 мб </button> -->
          </div>
        </div>
        <!-- <div class="document">
          <div class="ducument_title">
            <span>Кирпичи</span>
            <button class="button">Скачать документы</button>
          </div>
          <div class="button_list">
            <button class="priceButton">
   
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              
              
              Сертификат качества, 2,66 мб </button>
            <button class="priceButton">
     
              
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              Сертификат качества, 2,66 мб </button>
            <button class="priceButton">

              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              
              
              Сертификат качества, 2,66 мб </button>
          </div>
        </div>
        <div class="document">
          <div class="ducument_title">
            <span>Блоки строительные</span>
            <button class="button">Скачать документы</button>
          </div>
          <div class="button_list">
            <button class="priceButton">
   
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              
              
              Сертификат качества, 2,66 мб </button>
            <button class="priceButton">
     
              
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              Сертификат качества, 2,66 мб </button>
            <button class="priceButton">

              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              
              
              Сертификат качества, 2,66 мб </button>
          </div>
        </div>
        <div class="document">
          <div class="ducument_title">
            <span>Теплоизоляция</span>
            <button class="button">Скачать документы</button>
          </div>
          <div class="button_list">
            <button class="priceButton">
   
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              
              
              Сертификат качества, 2,66 мб </button>
            <button class="priceButton">
     
              
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              Сертификат качества, 2,66 мб </button>
            <button class="priceButton">

              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              
              
              Сертификат качества, 2,66 мб </button>
          </div>
        </div>
        <div class="document">
          <div class="ducument_title">
            <span>Гидроизоляция   </span>
            <button class="button">Скачать документы</button>
          </div>
          <div class="button_list">
            <button class="priceButton">
   
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              
              
              Сертификат качества, 2,66 мб </button>
            <button class="priceButton">
     
              
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>

              
              
              Сертификат качества, 2,66 мб </button>
            <button class="priceButton">

              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41"/>
</svg>
           
             
              Сертификат качества, 2,66 мб </button>
          </div>
        </div> -->
      </div>
    </section>
    <!-- {{grouped_documents}} -->
    <IndexGiveLead></IndexGiveLead>
  </div>
</template>

<script lang="ts" setup>
import axios from 'axios'
import { API, apiConfig } from '~/api/api';
import { applyListedSeo } from '~/utils/pageSeo';
import { readNuxtPayload } from '~/utils/catalogPage';
applyListedSeo('/documents')


const documents = ref([]);
const man = ref(null); // Инициализация как null
const cat = ref(null); // Инициализация как null
const mans = ref([]);
const cats = ref([]);
const filtered_documents = ref([]);
const grouped_documents = ref([]);
const { data: documentsPage } = await useAsyncData(
  'documents-index',
  async () => {
    try {
      const payload = await $fetch<any>(apiConfig.documents)
      return Array.isArray(payload) ? payload : (payload?.results || [])
    } catch {
      return []
    }
  },
  { getCachedData: readNuxtPayload },
)
const get_documents = async () => {
  const list = documentsPage.value || []
  if (!list.length) return
  try {
    const res = { data: list }
    if (res.data) {
      documents.value = res.data;
      filtered_documents.value = res.data;
      // Заполнение списка производителей
      const brands = documents.value.map(el => ({
        id: el.brand.id,
        name: el.brand.name
      }));
      mans.value = brands.filter((brand, index, self) => 
        index === self.findIndex(c => c.id === brand.id)
      );
      // Если есть производители, выбираем первого
      if (mans.value.length) {
        man.value = mans.value[0].id;
      }
      // Заполнение списка категорий без дубликатов
      const categories = documents.value.map(el => ({
        id: el.category.id,
        name: el.category.name
      }));
      cats.value = categories.filter((category, index, self) => 
        index === self.findIndex(c => c.id === category.id)
      );
      // Если есть категории, выбираем первую
      if (cats.value.length) {
        cat.value = cats.value[0].id;
      }
      // Группировка документов по категориям
      groupDocuments(documents.value);
    }
  } catch (err) {
    alert(err);
  }
};
// Функция для группировки документов по категориям
const groupDocuments = (docs) => {
  const grouped = docs.reduce((acc, doc) => {
    const categoryId = doc.category.id;
    if (!acc[categoryId]) {
      acc[categoryId] = {
        category: doc.category,
        documents: []
      };
    }
    acc[categoryId].documents.push(doc);
    return acc;
  }, {});
  // Преобразуем объект в массив для удобного отображения
  grouped_documents.value = Object.values(grouped);
};
get_documents();
const filter_documents = async () => {
  const params = new URLSearchParams();
  if (man.value) params.append("brand", man.value);
  if (cat.value) params.append("category", cat.value);

  const url = `${apiConfig.documents}?${params.toString()}`;

  try {
    const res = await axios.get(url);
    if (res.data) {
      filtered_documents.value = res.data;
      groupDocuments(res.data);
    }
  } catch (err) {
    alert(err);
  }
};


const downloadDocuments = async (group) => {
  const ids = group.documents.map(doc => doc.id);

  const res = await axios.post(
    `${API}/download-documents-zip/`,
    { ids },
    { 
      responseType: "blob",   // обязательно, чтобы не сломался архив
    }
  );

  const url = window.URL.createObjectURL(new Blob([res.data]));
  const a = document.createElement("a");
  a.href = url;
  a.download = "documents.zip";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
};
</script>

<style scoped>
.select_manufacturer{
  display: flex;
  justify-content: space-between;
  max-width: max-content;
  gap: 25px;
  margin: 0px 0px 25px 0px;
}
.manufacturer{
  && p{
    font-size: 15px;
    margin: 0px 0px 10px 0px;
    width: 100%;
  }

  && select{
    padding: 15px 15px 15px 15px;
    border-radius: 5px;
    width: 100%;
    background-color: #FFFFFF;
  }
}
.button_list{
  flex-direction: column;
  display: flex;
  width: 100%;
  gap: 10px;
  justify-content: flex-start;
  align-items: flex-start;
  padding: 20px 0px 20px 0px;

  && .priceButton{
    width: max-content;
    margin: inherit;
    float: left;
    padding: 25px 25px 25px 20px;
    display: flex;
    gap: 15px;
    width: -moz-max-content;
    width: max-content;
    margin: inherit;
    float: left;
    padding: 15px 25px 15px 20px;
    display: flex;
    gap: 15px;
    background-color: #faeaec!IMPORTANT;
    border-radius: 5px;
    align-items: center;
    font-weight: 500;
  }
}
.title{
  && p{
    font-size: 17px;
    font-weight: 400;
    display: flex;
    align-items: center;
  }
  && svg{
    margin: 0px 10px 0px 0px;
  }
  && h1{
    margin: 0px 0px 15px 0px;
  }
}
.ducument_title{
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  width: 100%;
  justify-content: space-between;
  padding: 25px 0px 0px 0px;

  && span{
    font-weight: 700;
    font-size: 25px;
  }

  && button{
    max-width: max-content;
    padding: 25px 25px 25px 25px;
  }
}
.documents_lists{
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  gap: 2%;
  margin: 0px 0px 125px 0px;
}
.document{
  background-color: #FFFFFF;
  padding: 20px 30px 20px 30px;
  border-radius: 5px;
  width: 49%;
  margin: 0px 0px 2% 0px;
}
.document .priceButton{
  margin: 10px auto 0px auto;
  width: 100%;
  min-width: max-content;
}
.review_layer{
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  gap: 20px 4%;
  padding: 0px 0px 25px 25px;
  width: calc(100% - 29px);
  /* justify-content: space-between; */
}
.maz_car{}
.maz_car::-webkit-scrollbar{width: 0!IMPORTANT;height: 0!IMPORTANT;}
.m-carousel__items::-webkit-scrollbar{width: 0!IMPORTANT;height: 0!IMPORTANT;}
.review_avatar_img{
  position: absolute;
  left: -20px;
  top: 10px;
  z-index: 2;
  border-radius: 5px;
}

.m-carousel__header{
  justify-content: space-between!IMPORTANT;
  width: 100%!IMPORTANT;
}

.m-carousel__header__actions{
  width: 100%!IMPORTANT;  
  justify-content: space-between!IMPORTANT;
}

.review_card{
  width: 48%!IMPORTANT;
  /* min-width: 31.2%!IMPORTANT; */
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 20px 25px 20px 35px;
  position: relative
}
  .reviews_title{
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin: 0px 0px 20px 0px;
    
    && span{
      font-size: 40px;
      font-weight: 700;
      width: 50%;
    }

    && svg{
      margin: 0px 10px 0px 0px;
      position: absolute!IMPORTANT;
      right: 20px!IMPORTANT;
      top: 10px!IMPORTANT;
    }
  }
  .reviews_layer{
    padding: 125px 0px 125px 0px;
  }

  @media (max-width: 979px){
    .ducument_title.ducument_title span{
      margin: 0px 0px 15px 0px;
    }
    .document{
      padding: 0px 15px 0px 15px;
    }
    .ducument_title{
      flex-direction: column;
      justify-content: flex-start;
      align-items: flex-start;
      padding: 15px 0px 0px 0px;
    }
    .review_card{
      width: 46%!IMPORTANT;
    }
    .review_layer{
      gap: 20px 7%;
    }
    .reviews_title.reviews_title span{
      font-size: 25px;
    }
    .reviews_title{
      width: 100%;
      max-width: 100%;
      flex-direction: column;
      align-items: center;

      div{
        width: 100%;
      }
    }
    .reviews_title.reviews_title span{
      max-width: 100%;
      width: 100%;
    }
    .reviews_layer{
      padding: 50px 0px 50px 0px;
    }
    .review_card{
      min-width: 40%!IMPORTANT;
    }
    .documents_lists{
      margin: 0px 0px 40px 0px;
    }
  }
  
  @media (max-width: 679px){
    .review_card{
      min-width: 100%!IMPORTANT;
    }
    .priceButton{
      display: flex!IMPORTANT;
    }
    .document{
      width: 100%;
    }
  }
  nav{
  margin: 25px auto auto auto;
}
.breadcrumb {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
}
.breadcrumb li {
  margin-right: 10px;
}
.breadcrumb li::after {
  content: '>';
  margin-left: 10px;
}
.breadcrumb li:last-child::after {
  content: '';
}
.breadcrumb li:last-child {
  content: '';
  color: #959595;
}
</style>