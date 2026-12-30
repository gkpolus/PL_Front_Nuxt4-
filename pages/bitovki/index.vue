<template>
       <Head>
        <Title>ГК ПОЛЮС | Бытовки</Title>
        <Meta name="description" content="" />
       </Head>
      <div>
        <nav class="content" style="padding: 0px 0px 0px 0px;width: 100%;width: calc(100% - 29px);">
    <ol class="breadcrumb">
      <li>
        <NuxtLink to="/">Главная</NuxtLink>
      </li>
      <li>
        <NuxtLink to="/catalog">Каталог</NuxtLink>
      </li>
      <li>
        Бытовки
      </li>
    </ol>
  </nav>

    <section class="sub_cat_title">
      <h1>
        <span style="color:#CE2E41;">Бытовки</span>

        <!----> от производителя 
      </h1>
    </section>

    <section class="content" v-if="catalog?.tags_info?.length > 0">
      <div class="scope_application">
        <h2>Сфера применения</h2>
        <div class="scope_application_layout">
          <NuxtLink to="" v-for="tags in catalog?.tags_info">{{tags?.name}}</NuxtLink>

        </div>

    </div>
    </section>

    <section class="content" v-if="catalog?.subcategories?.length > 0">
      <div class="select_category">
        <h2>Выбирайте категорию</h2>
        <div class="select_category_layer">
          
          <NuxtLink :to="`/catalog/${catalog?.slug}/${sub_categories?.slug}/`" v-for="sub_categories in catalog?.subcategories" :key="sub_categories?.id">
            <img :src="sub_categories?.image" alt="">
            <span>{{sub_categories?.name}}</span>
          </NuxtLink>

        </div>
        <button class="showAll">Показать все</button>
    </div>
    </section>
    
    <div class="catalog_layer df fd-c p-125-0 bc-white">
      <div class="catalog_page content">
        <div class="catalog_filter_layer" :class="{'active': FilterActive}">
          <div class="close_filter" @click="ShowFilter">

            <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19 6.91L17.59 5.5L12 11.09L6.41 5.5L5 6.91L10.59 12.5L5 18.09L6.41 19.5L12 13.91L17.59 19.5L19 18.09L13.41 12.5L19 6.91Z" fill="#272727"/>
</svg>




          </div>
          <div class="filter_section">
            <div>
          <div class="filter_section_title">Категории</div>
            <ul class="filter_category_ul">
              <li v-for="(category, index) in displayedCategories" :key="index">
                <NuxtLink :to="`/bitovki/catalog/${category?.slug}/`">{{ category.name }}</NuxtLink>
              </li>
            </ul>
            <button class="filter_category_ul_button" @click="toggleCategories" v-if="displayedCategories?.length >= 4">
              {{ showAll ? 'Скрыть остальные' : 'Показать остальные' }}
            </button>
          </div>
          </div>

      <div class="filter_section">
        <div class="filter_section_title">Цена</div>
        <div class="wrapper">
    <div class="price-input">
      <div class="field">
        <!-- <span>Мин</span> -->
        <input type="number" class="input-min" v-model.number="minPrice" @input="updateRange" />
      </div>
      <div class="separator">-</div>
      <div class="field">
        <!-- <span>Макс</span> -->
        <input type="number" class="input-max" v-model.number="maxPrice" @input="updateRange" />
      </div>
    </div>
    <div class="slider">
      <div class="progress" :style="progressStyle"></div>
    </div>
    <div class="range-input">
      <input type="range" class="range-min" min="0" :max="maxRange" v-model.number="minPrice" @input="updatePriceInputs" />
      <input type="range" class="range-max" min="0" :max="maxRange" v-model.number="maxPrice" @input="updatePriceInputs" />
    </div>
        </div>
      </div>

      <div class="filter_section">

<!-- Динамические параметры -->
<details v-for="(paramObj, paramName) in filters.parameters" :key="paramName">
  <summary class="font-bold">{{ paramObj?.name }}</summary>
  <div class="parametr_layer">
    <label
      v-for="(value, idx) in paramObj.values"
      :key="idx"
      class="flex items-center gap-2 mb-1"
    >
      <input
        type="checkbox"
        class="input_checkbox"
        :checked="selectedFilters[paramName]?.includes(value)"
        @change="handleCheckboxChange(paramName, value)"
      >
      <!-- отображаем значение + единицу -->
      <span>{{ value }}<span v-if="paramObj.unit"> ({{ paramObj.unit }})</span></span>
    </label>
  </div>
</details>

<!-- Бренды -->
<details v-if="filters.brand" open>
  <summary class="font-bold">Бренды</summary>
  <div class="parametr_layer">
    <label
      v-for="(value, idx) in filters.brand.values"
      :key="idx"
      class="flex items-center gap-2 mb-1"
    >
      <input
        type="checkbox"
        class="input_checkbox"
        :checked="selectedFilters.brand?.includes(value)"
        @change="handleCheckboxChange('brand', value)"
      >
      <span>{{ value }}</span>
    </label>
  </div>
</details>

<!-- Производители -->
<details v-if="filters.manufacturer" open>
  <summary class="font-bold">Производители</summary>
  <div class="parametr_layer">
    <label
      v-for="(value, idx) in filters.manufacturer.values"
      :key="idx"
      class="flex items-center gap-2 mb-1"
    >
      <input
        type="checkbox"
        class="input_checkbox"
        :checked="selectedFilters.manufacturer?.includes(value)"
        @change="handleCheckboxChange('manufacturer', value)"
      >
      <span>{{ value }}</span>
    </label>
  </div>
</details>
      </div>

        
  <button class="button filter_items_all_button" v-if="FilterActive && products_items?.length > 0 && !pending" @click="ShowFilter">Показать товары ({{products_items?.length}}) шт.</button>

    <button class="button filter_items_all_button" style="background-color: #000000;color: #FFFFFF;" v-if="FilterActive && products_items?.length <= 0 && !pending">Товары не найдены</button>
    
    
        </div>
  
        

        

        <div class="catalog_items_list_layer">
          <div class="catalog_sort">
            <button class="showAll" @click="ShowFilter">
              <span>Фильтры</span>

              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.00506 2H13.0051L7.99506 8.3L3.00506 2ZM0.255061 1.61C2.27506 4.2 6.00506 9 6.00506 9V15C6.00506 15.55 6.45506 16 7.00506 16H9.00506C9.55506 16 10.0051 15.55 10.0051 15V9C10.0051 9 13.7251 4.2 15.7451 1.61C16.2551 0.95 15.7851 0 14.9551 0H1.04506C0.215061 0 -0.254939 0.95 0.255061 1.61Z" fill="#CE2E41"/>
              </svg>
            </button>
            <div class="sort_rating_content">
              <span>
                Сортировка
              </span>
              <div class="sort_rating">

                <div class="hidden_sort_rating">
                  <select name="" id="">
                    <!-- <option value="">По популярности</option> -->
                    <option value="">Сначала дешевле</option>
                    <option value="">Сначала дороже</option>
                  </select>
                </div>


                <!-- <button class="hidden_class active">По популярности</button> -->
                <button class="hidden_class" :class="{'active_sort': active_asc}" @click="sortProducts('asc')">Сначала дешевле</button>
                <button class="hidden_class" :class="{'active_sort': active_desc}" @click="sortProducts('desc')">Сначала дороже</button>
              </div>
            </div>

          </div>


         
              <img src="~/assets/img/spiner_site.gif" v-if="pending" style="display: flex;margin: 250px auto 250px auto;width: 150px;height: 150px;object-fit: contain;">
                        <div class="items_alert" v-if="booths?.length <= 0 && !pending">
              <h1>Мы не нашли подходящих товаров</h1>
              <p>Попробуйте изменить условия поиска</p>
            </div>
          <div class="catalog_list_items" v-if="!pending">
  
            
              
            <CatalogBoothCart v-for="booth in booths" :product_item="booth" :key="booth?.id"></CatalogBoothCart>

          </div>
          <button class="showAllProductsItems" v-if="nextPageUrl && booths?.length > 0" @click="loadProducts" :disabled="loading_products">
            {{ loading_products ? 'Загрузка...' : 'Показать ещё' }}
          </button>
        </div>
      </div>


    </div>


    <IndexBetstConditions></IndexBetstConditions>

    
    <IndexHelpMaterialsLayer></IndexHelpMaterialsLayer>

  <IndexReviews></IndexReviews>
  <div class="content">
    <IndexReviewsForm></IndexReviewsForm>
  </div>
  
  <IndexInfoProducts></IndexInfoProducts>
  <IndexYouPlans></IndexYouPlans>
  <IndexCerificates></IndexCerificates>
  <IndexTrends></IndexTrends>
  <IndexGiveLead></IndexGiveLead>
  <IndexLoremIpsum></IndexLoremIpsum>
  </div>  
</template>

<script lang="ts" setup>
// @ts-nocheck
import axios from 'axios';
const route = useRoute();
const slug = route.params.category

// const {data: catalog, error, pending} = useFetch(`${apiConfig.categories}${slug}/`);
const catalog = ref([]);
const error = ref(null);
const pending = ref(true);
const loading_products = ref(true)
const selectedFilters = ref({});
const products_items = ref([]);
const products_items_errors = ref(null);
const products_items_pending = ref(true);
const checkedValues = ref([]); 
const active_asc = ref(false);
const active_desc = ref(false);
const filter_sort = ref('');
const filter_order = ref('asc');
// Функция для сортировки товаров
const sortProducts = (order) => {
  if (order === 'asc') {   
    filter_sort.value = 'order';
    filter_order.value = 'asc';
  } else if (order === 'desc') {
    // Сортировка от дорогих к дешевым
    booths.value.sort((a, b) => b.price - a.price);
    filter_order.value = 'desc';
    filter_sort.value = 'order';
  }
  GoFilter();
  active_asc.value = order === 'asc';
  active_desc.value = order === 'desc';
};


function ShowFilter(){
  FilterActive.value = !FilterActive.value
}


let filterTimeout = null; // Переменная для хранения таймера


const startFiltering = async () => {
  if (filterTimeout) clearTimeout(filterTimeout);
  filterTimeout = setTimeout(() => GoFilter(), 800);
};

const fetchFilters = async (slug) => {
  try {
    const response = await axios.get(`${apiConfig.filter_options}`, {
      params: { category: slug } // или category_id — зависит от твоего бэка
    });

    // Сохраняем фильтры в реактивную переменную
    filters.value = response.data.filters;

    console.log('✅ Фильтры успешно загружены:', filters.value);
  } catch (err) {
    console.error('Ошибка при загрузке фильтров:', err);
  }
};

const fetchCatalog = async () => {
  try {
    // products_items.value = [];
    // 1️⃣ Получаем данные категории
    const response = await axios.get(`${apiConfig.booths_categories}`);
    categories.value = response.data;
    // 2️⃣ Если категория успешно получена — подгружаем товары
    // if (response.data) {
    //   await fetchProducts();
    // }

    // 3️⃣ Загружаем фильтры для этой категории
   

  } catch (err) {
    error.value = err;
  } finally {
    // pending.value = false;
  }
};


const booths = ref([])

const get_booths = async () =>{
  try{
    const request = await axios.get(apiConfig.booths)
    booths.value = request.data.results
    products_items.value = request.data.results
  } catch(err){}
  finally{
    pending.value = false
  }
}

const test = ref()

const fetchProducts = async () => {
  try {
    if (catalog?.value?.name){
          loading_products.value = true
          const response = await axios.post(apiConfig.booths, {
          category: catalog?.value?.slug,
          // subcategories: '',
    });
    products_items.value = response.data;
    test.value = response.data;
    nextPageUrl.value = response.data.next
    loading_products.value = false
     await fetchFilters(slug);
    
    // Извлекаем цены из товаров
    const prices = products_items?.value.map(product => product?.price); 
    const min_pro = Math.min(...prices);
    const max_pro = Math.max(...prices);

    }

  } catch (err) {
    products_items_errors.value = err;
  } finally {
    pending.value = false;
    products_items_pending.value = false;
    loading_products.value = false
  }
};

async function loadProducts() {
  if (!nextPageUrl.value) return

  loading_products.value = true
  try {
    const response = await axios.post(nextPageUrl.value)

    if (response.data){
      products_items.value.push(...response?.data) // добавляем новые товары в конец списка
      booths.value.push(...response?.data) // добавляем новые товары в конец списка
      nextPageUrl.value = response.data.next // ссылка на следующую страницу
    }

  } finally {
    loading_products.value = false
  }
}
// Создаем реактивную переменную для хранения уникальных параметров
const filters = ref([]);

class Brand {
    constructor(id, name, slug) {
        this.id = id;
        this.name = name;
        this.slug = slug;
    }

    equals(otherBrand) {
        return otherBrand && this.id === otherBrand.id;
    }
}

class Manufacturer {
    constructor(id, name, slug) {
        this.id = id;
        this.name = name;
        this.slug = slug;
    }

    equals(otherManufacturer) {
        return otherManufacturer && this.id === otherManufacturer.id;
    }
}

// Функция остается практически неизмененной, кроме добавления конструкторов классов
function collectUniqueParameters(products) {
    const uniqueParameters = new Map();
    const uniqueBrands = new Set(); // Используем Set для уникальных брендов
    const uniqueManufacturers = new Set(); // Используем Set для уникальных производителей

    try {
        products.forEach(product => {
            console.log(`Обрабатываем продукт: ${product.name}`);
            
            // Обработка бренда
            if (product.brand) {
                const brandObj = new Brand(
                    product.brand.id,
                    product.brand.name,
                    product.brand.slug
                );
                
                // Если бренд уже существует в множестве, пропускаем
                if (!Array.from(uniqueBrands).some(brand => brand.equals(brandObj))) {
                    uniqueBrands.add(brandObj);
                }
            } else {
                console.warn(`Бренд отсутствует для продукта: ${product.name}`);
            }

            // Обработка производителя
            if (product.manufacturer) {
                const manufacturerObj = new Manufacturer(
                    product?.manufacturer?.id,
                    product?.manufacturer?.name,
                    product?.manufacturer?.slug
                );
                
                // Если производитель уже существует в множестве, пропускаем
                if (!Array.from(uniqueManufacturers).some(manuf => manuf.equals(manufacturerObj))) {
                    uniqueManufacturers.add(manufacturerObj);
                }
            } else {
                console.warn(`Производитель отсутствует для продукта: ${product?.name}`);
            }

            // Остальная логика обработки параметров остаётся прежней...
            product.dynamic_parameter_values.forEach(param => {
                const paramName = param.dynamic_parameter.name;
                const paramId = param.dynamic_parameter.id;
                const paramType = param.dynamic_parameter.param_type;
                console.log(`Обрабатываем параметр: ${paramName}, ID: ${paramId}, Тип: ${paramType}`);

                if (!uniqueParameters.has(paramName)) {
                    uniqueParameters.set(paramName, {
                        id: paramId,
                        name: paramName,
                        paramType: paramType,
                        values: [],
                        units: []
                    });
                    console.log(`Добавлен новый параметр: ${paramName}`);
                }

                const valueId = `${paramId}-${param.value}-${Date.now()}`;
                const valueObject = { id: valueId, value: param.value };

                if (!uniqueParameters.get(paramName).values.some(v => v.id === valueObject.id)) {
                    uniqueParameters.get(paramName).values.push(valueObject);
                    console.log(`Добавлено значение: ${valueObject.value} (ID: ${valueObject.id}) для параметра: ${paramName}`);
                }

                const unit = {
                    id: param?.info?.id,
                    name: param?.info?.name
                };

                const existingUnits = uniqueParameters.get(paramName).units;
                if (!existingUnits.some(u => u.id === unit?.id)) {
                    existingUnits.push(unit);
                    console.log(`Добавлена единица измерения: ${unit.name} (ID: ${unit.id}) для параметра: ${paramName}`);
                }
            });
        });
        
        filters.value = {
            parameters: Array.from(uniqueParameters.values()),
            brands: Array.from(uniqueBrands),   // Преобразование Set обратно в массив
            manufacturers: Array.from(uniqueManufacturers) // Преобразование Set обратно в массив
        };
    
        console.log('Уникальные параметры, бренды и производители успешно собраны:', filters.value);
    } catch (error) {
        console.error('Ошибка при сборе уникальных параметров:', error);
    }
}


const nextPageUrl = ref()
const loading = computed(() => status === 'pending' || products_items_pending);

const cat = ref([])
let load_filter = ref(false);
let get_brands = ref([]);
let get_manufacturers = ref([]);

// async function get_brands_function(get_brand){
//   const index = get_brands.value.indexOf(get_brand);

//   if(index === -1){
//     get_brands.value.push(get_brand)
//   } else {
//     get_brands.value.splice(index, 1)
//   };

//  await startFiltering();
// };

// async function get_manufacturers_function(get_manufacturer){
//   const index = get_manufacturers.value.indexOf(get_manufacturer);

//   if (index === -1){
//     get_manufacturers.value.push(get_manufacturer);
//   } else{
//     get_manufacturers.value.splice(index, 1);
//   }

//  await startFiltering();
// }

let get_parametrs = ref([])

function handleCheckboxChange(param, value) {
  if (!selectedFilters.value[param]) selectedFilters.value[param] = [];

  const idx = selectedFilters.value[param].indexOf(value);
  if (idx > -1) {
    selectedFilters.value[param].splice(idx, 1); // убрать
    if (selectedFilters.value[param].length === 0) delete selectedFilters.value[param];
  } else {
    selectedFilters.value[param].push(value); // добавить
  }

  startFiltering(); // обновляем товары
}


async function get_parametrs_function(name, value, unit) {
  const parametr = { name, value, unit };
  // Находим индекс параметра в массиве
  const index = get_parametrs.value.findIndex(param => 
    param.name === name && param.value === value && param.unit === unit
  );
  if (index === -1) {
    // Если параметр не найден, добавляем его
    get_parametrs.value.push(parametr);
  } else {
    // Если параметр найден, удаляем его
    get_parametrs.value.splice(index, 1);
  }
  // Запускаем фильтрацию
  startFiltering();
}


const GoFilter = async () => {
  products_items.value = [];
  pending.value = true;
  error.value = null;

  try {
    // ✅ Динамические параметры
    const parameters = {};
    // for (const [param, values] of Object.entries(selectedFilters.value)) {
    //   if (param !== "brand" && param !== "manufacturer" && values?.length > 0) {
    //     parameters[param] = values;
    //   }
    // }

    const orderValue =
      filter_order.value === "asc"
        ? "prices__price"
        : filter_order.value === "desc"
        ? "-prices__price"
        : null;

    const payload = {
      price_min: minPrice.value,
      price_max: maxPrice.value,
      parameters:
        Object.keys(parameters).length > 0
          ? JSON.stringify(parameters)
          : null,
      // brands,
      // manufacturers,
      category: catalog?.value?.slug,
      order: orderValue,
    };

    console.log("📤 Отправка фильтров на бэк:", payload);

    const response = await axios.post(apiConfig.get_booths, payload, {
      headers: { "Content-Type": "application/json" },
    });

    console.log("📥 Ответ от бэка:", response.data);

    products_items.value = response.data.results || [];
    booths.value = response.data.results || [];
    console.log("✅ Получено:", products_items?.value?.length, "товаров");
  } catch (err) {
    console.error("❌ Ошибка при фильтрации:", err);
    error.value = err;
    products_items.value = [];
    booths.value = [];
  } finally {
    pending.value = false;
  }
};

onMounted(async () => {
  fetchCatalog();
  get_booths();
})


const FilterActive = ref(false)

import { useAuthStore } from '@/stores/auth';
const store = useAuthStore();
const categories = ref([])


const showAll = ref(false)

const displayedCategories = computed(() => {
  return showAll.value ? categories?.value : categories?.value?.slice(0, 4)
})

const toggleCategories = () => {
  showAll.value = !showAll.value
}

const minPrice = ref(999);
const maxPrice = ref(75000);
const maxRange = ref(250000);
const priceGap = 999;
let isUpdating = false;

const updateRange = () => {
  // isUpdating = true;
  // Ограничение минимального значения
  if (minPrice.value < 999) {
    minPrice.value = 999
  }

  // Ограничение максимального значения
  if (maxPrice.value < minPrice.value + priceGap) {
    maxPrice.value = minPrice.value + priceGap
  }

  // Ограничение, чтобы минимальная цена не превышала максимальную
  if (minPrice.value >= maxPrice.value) {
    minPrice.value = maxPrice.value - priceGap; // Установить minPrice на maxPrice - priceGap
  }
  startFiltering()
  
}



const updatePriceInputs = () => {
  // isUpdating = true;
  // Ограничение минимального значения
  if (minPrice.value < 999) {
    minPrice.value = 999
  }

  // Ограничение максимального значения
  if (maxPrice.value < minPrice.value + priceGap) {
    maxPrice.value = minPrice.value + priceGap
  }

  // Ограничение, чтобы минимальная цена не превышала максимальную
  if (minPrice.value >= maxPrice.value) {
    minPrice.value = maxPrice.value - priceGap; // Установить minPrice на maxPrice - priceGap
  }


  startFiltering()
  
}

const progressStyle = computed(() => {
  const left = (minPrice.value / maxRange.value) * 100
  const right = 100 - (maxPrice.value / maxRange.value) * 100
  return {
    left: `${left}%`,
    right: `${right}%`
  }
})


import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
// import Carousel from 'primevue/carousel';

const hitsTitlesActive = ref(true)
const hitsSalesActive = ref(false)
function hitsTitlesActiveFunction(){
  hitsTitlesActive.value = !hitsTitlesActive.value
  hitsSalesActive.value = false
}
function hitsSalesActiveFunction(){
  hitsSalesActive.value = !hitsSalesActive.value
  hitsTitlesActive.value = false
}

import {
  SfLink,
  SfButton,
  SfIconFavorite,
  SfIconChevronLeft,
  SfIconChevronRight,
  SfScrollable,
} from '@storefront-ui/vue';
import { apiConfig } from '~/api/api';

const products = Array.from(Array(10), (_, i) => ({
  id: i.toString(),
  name: 'Кирпич полнотелый рядовой М-150, красный',
  price: '$2,345.99',
  img: {
    src: 'https://storage.googleapis.com/sfui_docs_artifacts_bucket_public/production/sneakers.png',
    alt: 'White sneaker shoe',
  },
}));
</script>

<style scoped>
.items_alert{
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 9px;
    margin: 50px auto 50px auto
}.items_alert h1{
  font-size: 25px!IMPORTANT;
}
.items_alert p{
  font-size: 15px!IMPORTANT;
}
@media (max-width: 768px){
  .filter_section{
    padding: 0px 15px 40px 15px!IMPORTANT;
  }
}
.filter_items_all_button{
  position: fixed;
  bottom: 20px;
  left: 0;
  right: 0;
  width: 90%;
  margin: 0 auto
}
.active_sort{
background-color: #151515!IMPORTANT;color: #FFFFFF;}
.parametr{
  display: flex;
  
  label {
    display: flex;
    align-items: center;
    gap: 5px;
    padding: 5px 0px 5px 0px;
  }
  .parametr_layer{
    padding: 10px 0px 10px 0px;
    cursor: pointer;
    overflow: hidden;
    overflow-y: auto;
    max-height: 250px;
  }
  input{cursor: pointer;}
  span{cursor: pointer;}

  input{
    height: 40px;
    outline: none;
    font-size: 15px;
    margin-left: 12px;
    border-radius: 5px;
    text-align: center;
    border: 1px solid #999;
    width: 100%;
  }
  
  .input_checkbox{
    height: 19px;width: 19px;gap: 5px;margin: 0px 5px 0px 0px;align-items: center;display: flex;
  }
}

.filter_section{
  details{
    margin: 20px 0px 0px 0px;
  }
  summary{
    border-top: 1px solid #F0F0F0;
    font-size: 18px;
    font-weight: 700;
    cursor: pointer;
    padding: 15px 0px 0px 0px;
  }
}
.catalog_items_list_layer{
  padding: 0px 0px 0px 3%;
  width: 100%;
}
.filter_button{
  background-color: #CE2E411A;
  width: 100%;
  max-width: 100%;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;
  font-weight: 700;
  font-size: 15px;
  padding: 25px 25px 25px 25px;
}
.filter_checkout_ul_li{
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  padding: 0px 0px 0px 0px;
}
.filter_checkout_ul_li li{
  display: flex;
  align-items: center;
  padding: 0px 0px 0px 0px;
}
.filter_checkout_ul_li input{
  max-width: 0px 15px 0px 0px;
  height: 15px;
  width: 15px;
}
.checkbox-list {
  width: 100%;
  max-width: 100%;
  margin: 0 auto;

  label{
    margin: 0px 0px 0px 0px;
  }
}

.checkbox-item {
  margin: 0px 0px 5px 0px;
  display: flex;
  align-items: center;
  
  label{
    display: flex;
    align-items: center;
    margin: 0px 15px 0px 0px;
  }

  input{
    margin: 0px 10px 0px 0px;
  }
}


.catalog_list_items article{
  width: 31.3%;
  margin: 3% 0px 0px 0px;
  min-width: auto;
  width: 100%;
  height: 100%;
}
.catalog_page{
  display: flex;
  justify-content: space-between;
}
.catalog_list_items{
  display: flex;
  flex: 1;
  width: 100%;
  flex-wrap: wrap;
  gap: 3%;
  padding: 0px 0px 0px 0px;
  display: grid;
  grid-template-columns: repeat(3, 1fr); /* 👈 ровно 3 карточки в ряд */
  gap: 20px; /* расстояние между карточками */
}
.filter_category_ul_button{
  color: #CE2E41;
  margin: 5px 0px 0px 0px;
  font-size: 15px;
}

.filter_category_ul{
  line-height: 29px;
  font-size: 15px;
}

::selection {
  color: #fff;
  background: #17a2b8;
 
}
.wrapper {
  width: 100%;
  border-radius: 10px;
  padding: 0px 0px 0px 0px;

}
header h2 {
  font-size: 24px;
  font-weight: 600;
}
header p {
  margin-top: 5px;
  font-size: 16px;
}
.price-input {
  width: 100%;
  display: flex;
  margin: 0px 0 15px;
}
.price-input .field {
  display: flex;
  width: 100%;
  height: 45px;
  align-items: center;
}
.field input {
  width: 100%;
  height: 100%;
  outline: none;
  font-size: 15px;
  margin-left: 12px;
  border-radius: 5px;
  text-align: center;
  border: 1px solid #999;
  -moz-appearance: textfield;
}
input[type="number"]::-webkit-outer-spin-button,
input[type="number"]::-webkit-inner-spin-button {
  -webkit-appearance: none;
}
.price-input .separator {
  width: 130px;
  display: flex;
  font-size: 15px;
  align-items: center;
  justify-content: center;
}
.slider {
  height: 5px;
  position: relative;
  background: #ddd;
  border-radius: 5px;
  overflow: hidden
}
.slider .progress {
  height: 100%;
  left: 25%;
  right: 25%;
  position: absolute;
  border-radius: 5px;
  background: #CE2E41;
}
.range-input {
  position: relative;
}
.range-input input {
  position: absolute;
  width: 100%;
  height: 5px;
  top: -5px;
  background: none;
  pointer-events: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  font-size: 15px;
}
input[type="range"]::-webkit-slider-thumb {
  height: 17px;
  width: 17px;
  border-radius: 50%;
  background: #CE2E41;
  pointer-events: auto;
  -webkit-appearance: none;
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.05);
}
input[type="range"]::-moz-range-thumb {
  height: 17px;
  width: 17px;
  border: none;
  border-radius: 50%;
  background: #1F5785;
  pointer-events: auto;
  -moz-appearance: none;
  box-shadow: 0 0 6px rgba(0, 0, 0, 0.05);
}
 
/* Support */
.support-box {
  top: 2rem;
  position: relative;
  bottom: 0;
  text-align: center;
  display: block;
}
.b-btn {
  color: white;
  text-decoration: none;
  font-weight: bold;
}
.b-btn.paypal i {
  color: blue;
}
.b-btn:hover {
  text-decoration: none;
  font-weight: bold;
}
.b-btn i {
  font-size: 20px;
  color: yellow;
  margin-top: 2rem;
}

.filter_section{
  display: flex;
  flex-direction: column;
  border-bottom: 1px solid #F0F0F0;
  padding: 0px 0px 15px 0px;
  margin: 0px 0px 15px 0px;
  font-size: 15px;
}

.filter_section_title{
  font-size: 18px;
  font-weight: 700;
  margin: 0px 0px 15px 0px;
}
.catalog_filter_layer{
  max-width: 312px;
  width: 100%;
  width: 312px;
  min-width: 312px;
  box-sizing: border-box;
  padding: 0px 0px 0px 0px;
}
.catalog_layer{

}

.sub_cat_title{
  max-width: 1320px!IMPORTANT;
  margin: 25px auto 25px auto;
  width: calc(100% - 29px);

  h1{
    font-size: 40px;
    font-weight: 700;
    margin: 0px 0px 75px 0px;
  }
}

.scope_application{
  display: flex;
  flex-direction: column;
  margin: 75px 0px 75px 0px;
  margin: 75px 0px 20px 0px;

  && h2{
    font-size: 25px;
    font-weight: 700;
  }
}
.scope_application_layout{
  display: flex;
  flex-wrap: wrap;
  margin: 25px 0px 25px 0px;
  gap: 10px;
  

  && a{
  background-color: #FFFFFF;
  padding: 10px 10px 10px 10px;
  font-size: 15px;
  display: flex;
  border-radius: 5px;
  }
   && a:hover{
    color: #000000;
    cursor: default;
   }
}
.select_category{
  display: flex;
  flex-direction: column;
  margin: 75px 0px 75px 0px;
  margin: 0px 0px 75px 0px;

  && h2{
    font-size: 25px;
    font-weight: 700;
  }
}
.select_category_layer{
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(min(168px, 100%), 1fr));
  margin: 25px 0px 25px 0px;
  gap: 10px;
  flex: 1;
  align-items: stretch;

  && a{
  background-color: #FFFFFF;
  padding: 110px 12px 16px 12px;
  font-size: 15px;
  display: flex;
  border-radius: 5px;
  flex-direction: column;
  justify-content: flex-start;
  align-items: center;
  text-align: center;
  width: auto;
  min-width: 0;
  box-sizing: border-box;
  overflow-wrap: anywhere;
  word-break: break-word;
  position: relative;
  }

  && a span{
    max-width: 100%;
    min-width: 0;
  }


  && a img{
    width: 100%;
    object-fit: contain;
    height: 100%;
    max-height: 100px;
    min-height: 100px;
    min-width: 100px;
    max-width: 100px;
    position: absolute;
    top: 10px;
    right: 0;
    left: 0;
    margin: 0 auto;
  }
}
.showAll {
    background-color: #CE2E411A;
    width: 100%;
    max-width: max-content;
    padding: 0px 15px 0px 15px;
    border-radius: 5px;
    display: flex;
    justify-content: center;
    align-items: center;
    height: 50px;
    font-weight: 500;
    font-size: 15px!IMPORTANT;
    display: none;

    && svg{
      margin: 0px 0px 0px 10px;
    }
}





.sort_rating{
  display: flex;
  gap: 10px;

  && button{
    background-color: #F0F0F0;
    font-size: 15px;
    padding: 10px 10px 10px 10px;
    border-radius: 5px;
    font-weight: 500;
  }

  && button.active{
    background-color: #151515;
    color: #FFFFFF;
  }
}

.sort_rating_content{
  display: flex;
  align-items: center;
  gap: 15px;
  font: 15px;
}

.hidden_sort_rating{
  display: none;
}

.sort_count{}
  select.sort_count_select{
    background-color: #F0F0F0!IMPORTANT;
    /* background: #F0F0F0!IMPORTANT; */
    padding: 10px 20px 10px 15px!IMPORTANT;
    cursor: pointer;
    border-radius: 5px;
    appearance: none;
    background: url('~/assets/img/keyboard_arrow_right.svg') no-repeat right;
    background-position-x: calc(100% - 15px);
    
  }

  .hidden_sort_rating{
    && select{
      background-color: #F0F0F0!IMPORTANT;
    /* background: #F0F0F0!IMPORTANT; */
    padding: 10px 35px 10px 15px!IMPORTANT;
    cursor: pointer;
    border-radius: 5px;
    appearance: none;
    background: url('~/assets/img/keyboard_arrow_right.svg') no-repeat right;
    background-position-x: calc(100% - 15px);
    }
  }


  .scope_application_layout a:nth-child(n+12) {
    display: none;
  }

.indexSalesLayout {
    width: 100%;
    margin: 0px 0px 0px 0px;
}



.catalog_sort{
  display: flex;
  justify-content: space-between;
  align-items: center;


}

@media (max-width: 1275px){
  .hidden_sort_rating{
    display: block;
  }
  .hidden_class{
    display: none;
  }
}
@media (max-width: 979px){
  .showAll{display: flex;}
  .scope_application_layout a:nth-child(n+7) {
    display: none;
  }
  .select_category_layer{
    && a:nth-child(n+5) {
      display: none;
    }
  }
  .catalog_list_items article{
    min-width: 48.5%;
  }
  .catalog_layer{
    padding: 25px 0px 0px 0px!IMPORTANT;
  }
  .sub_cat_title h1{
    margin: 0px 0px 0px 0px;
    padding: 0px 0px 0px 0px;
    font-size: 25px;
  }
  .sub_cat_title{
    padding: 0px 0px 0px 0px;
    margin: 25px auto 50px auto;
  }
  .scope_application{
  display: flex;
  flex-direction: column;
  margin: 50px 0px 50px 0px;

  && h2{
    font-size: 25px;
    font-weight: 700;
  }
  }

  .catalog_list_items{
    padding: 0px 0px 0px 0px;
  }

  .catalog_filter_layer{
    display: none;
  }



 
  .catalog_filter_layer.active{
    display: flex;
    flex-direction: column;
    position: fixed;
    width: 100%;
    height: 100dvh;
    background-color: #FFFFFF;
    z-index: 115;z-index: 900;
    max-width: 100%;
    top:0;
    right: 0;
    left: 0;
    padding: 20px 20px 20px 20px;
    overflow: hidden;
    overflow-y: auto;
  }
  .catalog_layer{
    padding: 25px 0px 0px 0px!IMPORTANT;
  }
  .catalog_items_list_layer{
    padding: 0px 0px 0px 0px;
  }
}


.close_filter{
  position: absolute;
  right: 15px;
  top:15px;
  z-index: 116;
  cursor: pointer;
}

@media (max-width: 679px){
  .scope_application_layout a:nth-child(n+5) {
    display: none;
  }
  .catalog_list_items article{
    min-width: 100%!IMPORTANT;
  }
  .showAll{
    && span{
      display: none;
    }
  }
  .sort_rating_content{
    && span{
      display: none;
    }
  }

  .sort_count{
    && span{
      display: none;
    }
  }

  .showAll.showAll svg{
    margin: 0px 0px 0px 0px;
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


@media (max-width: 1024px) {
  .catalog_list_items {
    grid-template-columns: repeat(2, 1fr)!IMPORTANT;
  }
}

@media (max-width: 600px) {
  .catalog_list_items {
    grid-template-columns: 1fr!IMPORTANT;
  }
}
</style>