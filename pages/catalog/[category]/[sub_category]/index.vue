<template>
  <div>
      <Head>
      <Title>ГК ПОЛЮС | {{sub_category?.name}}</Title>
      <Meta name="description" :content="categoryMeta" />
      </Head>





    


    <!-- <section class="content">
      <div class="scope_application">
        <h2>Часто ищут</h2>
        <div class="scope_application_layout">
          <NuxtLink to="" v-for="tags in sub_category?.tags_info" :key="tags?.id">{{tags?.name}}</NuxtLink>
          <NuxtLink to="">Для фундамента</NuxtLink>
          <NuxtLink to="">Для печей</NuxtLink>
          <NuxtLink to="">Для фундамента</NuxtLink>
          <NuxtLink to="">Для печей</NuxtLink>
          <NuxtLink to="">Для фундамента</NuxtLink>
          <NuxtLink to="">Для печей</NuxtLink>
          <NuxtLink to="">Для фундамента</NuxtLink>
          <NuxtLink to="">Для печей</NuxtLink>
          <NuxtLink to="">Для фундамента</NuxtLink>
          <NuxtLink to="">Для печей</NuxtLink>
          <NuxtLink to="">Для фундамента</NuxtLink>
          <NuxtLink to="">Для печей</NuxtLink>
        </div>
        <button class="showAll">Показать ещё</button>
    </div>
    </section> -->
   
    <div class="catalog_layer df fd-c p-40-0 bc-white">
      <div class="catalog_page content">
        <div class="catalog_filter_layer" :class="{'active': FilterActive}">
          <div class="close_filter" @click="ShowFilter">

            <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19 6.91L17.59 5.5L12 11.09L6.41 5.5L5 6.91L10.59 12.5L5 18.09L6.41 19.5L12 13.91L17.59 19.5L19 18.09L13.41 12.5L19 6.91Z" fill="#272727"/>
</svg>
          </div>
          <!-- <div class="filter_section">
            <div>
          <div class="filter_section_title">Категории</div>
            <ul class="filter_category_ul">
              <li v-for="(category, index) in displayedCategories" :key="index">
                <NuxtLink :to="`/catalog/${category?.slug}/`">{{ category.name }}</NuxtLink>
              </li>
            </ul>
            <button class="filter_category_ul_button" @click="toggleCategories" v-if="displayedCategories?.length >= 4">
              {{ showAll ? 'Скрыть остальные' : 'Показать остальные' }}
            </button>
          </div>
          </div> -->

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
        <label class="filter-sale-toggle">
          <span class="filter-sale-toggle__text">Акции</span>
          <input
            type="checkbox"
            class="filter-sale-toggle__input"
            :checked="onSaleOnly"
            @change="toggleOnSale(!onSaleOnly)"
          >
          <span class="filter-sale-toggle__switch" aria-hidden="true"></span>
        </label>
      </div>

      <!-- {{get_manufacturers}} -->

     <!--  <div class="filter_section">
        <div class="filter_section_title">Производитель</div> -->
      <!--  <ul class="filter_checkout_ul_li">
          <li v-for="(item, index) in filters?.manufacturer" :key="item" class="checkbox-item">
            <label>
              <input 
                type="checkbox" 
      
                @click="get_manufacturers_function(item.name)"
              />
               {{ item.name }} 
            </label>
          </li>
        </ul>       
      </div>-->

      <!-- {{get_brands}} -->
      <!-- {{get_parametrs}} -->
      <div class="filter_section">
        <!-- <div class="filter_section_title">Бренд</div> -->
        <!-- <ul class="filter_checkout_ul_li">
          <li v-for="(item, index) in filters?.brand" :key="item?.id" class="checkbox-item">
            <label>
              <input 
                type="checkbox" 
          
                @click="get_brands_function(item.name)"
              />
              {{ item.name }} 
            </label>
          </li>
        </ul>  -->
        <!-- {{filters}} -->
        <!-- {{ get_parametrs }} -->
        <!-- <details v-for="filter in filters" :key="filter">
          <summary>{{filter?.name}}</summary>
          <p>
            <div class="parametr">
              <div class="parametr_layer" for="" v-if="filter?.paramType == 'text'">
              <label>
                <input type="number" placeholder="от">
                <input type="number" placeholder="до">
                <select name="" id="">
                  <option v-for="(unit, index) in filter?.units" :key="index" :value="parametr?.id">{{unit?.name}}</option>
                </select>
              </label>
              </div>
<div class="parametr_layer" v-if="filter?.paramType == 'checkbox'">
  <label
    v-for="(value, index) in filter.values"
    :key="index"
    :for="value?.id"
  >
    <input
      type="checkbox"
      class="input_checkbox"
      :checked="selectedFilters[filter.name]?.includes(value.value)"
      @change="handleCheckboxChange(filter.name, value.value, filter.units[0]?.name)"
    >
    <span>{{ value.value }}</span>
    <span>({{ filter.units?.[0]?.name }})</span>
  </label>
</div>
            </div>
          </p>
        </details> -->
<!-- {{filters}} -->
        <!-- <details v-for="(values, param) in filters" :key="param">
  <summary class="font-bold">{{ param }}</summary>
  <div class="parametr_layer">
    <label
      v-for="(value, idx) in values"
      :key="idx"
      class="flex items-center gap-2 mb-1"
    >
      <input
        type="checkbox"
        class="input_checkbox"
        :checked="selectedFilters[param]?.includes(value)"
        @change="handleCheckboxChange(param, value)"
      >
      <span>{{ value }}</span>
    </label>
  </div>
</details> -->


<!-- Бренды open-->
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

<!-- Производители open-->
<details v-if="filters.manufacturer" >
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
        :checked="selectedFilters[paramObj.name]?.includes(value)"
        @change="handleCheckboxChange(paramObj.name, value)"
      >
      <!-- отображаем значение + единицу -->
      <span>{{ value }}<span v-if="paramObj.unit"> ({{ paramObj.unit }})</span></span>
    </label>
  </div>
</details>


      </div>

      <!-- <div class="filter_section">
        <div class="filter_section_title">Тип кирпича</div>
        <ul class="filter_checkout_ul_li">
          <li v-for="(item, index) in type_of_brick" :key="index" class="checkbox-item">
            <label>
              <input 
                type="checkbox" 
                v-model="item.checked" 
              />
              {{ item.name }}
            </label>
          </li>
        </ul>       
      </div>     
            
      <div class="filter_section">
        <div class="filter_section_title">Прочность (марка)</div>
        <ul class="filter_checkout_ul_li">
          <li v-for="(item, index) in strength" :key="index" class="checkbox-item">
            <label>
              <input 
                type="checkbox" 
                v-model="item.checked" 
              />
              {{ item.name }}
            </label>
          </li>
        </ul>       
      </div>
      
      <div class="filter_section">
        <div class="filter_section_title">Цвет</div>
        <ul class="filter_checkout_ul_li">
          <li v-for="(item, index) in color" :key="index" class="checkbox-item">
            <label>
              <input 
                type="checkbox" 
                v-model="item.checked" 
              />
              {{ item.name }}
            </label>
          </li>
        </ul>       
      </div>

      <div class="filter_section">
        <div class="filter_section_title">Поверхность</div>
        <ul class="filter_checkout_ul_li">
          <li v-for="(item, index) in surface" :key="index" class="checkbox-item">
            <label>
              <input 
                type="checkbox" 
                v-model="item.checked" 
              />
              {{ item.name }}
            </label>
          </li>
        </ul>       
      </div> -->


      
      <!-- <button type="button" class="filter_button">Сбросить фильтр</button> -->
        
  <button class="button filter_items_all_button" v-if="FilterActive && products_items?.length > 0 && !pending" @click="ShowFilter">Показать товары ({{products_items?.length}}) шт.</button>

    <button class="button filter_items_all_button" style="background-color: #000000;color: #FFFFFF;" v-if="FilterActive && products_items?.length <= 0 && !pending">Товары не найдены</button>
    
    
        </div>      

        <div class="catalog_items_list_layer">



          <nav class="content" style="padding: 0px 0px 0px 0px;width: 100%;width: calc(100% - 0px);margin: 0px 0px 0px 0px;">
    <ol class="breadcrumb">
      <li>
        <NuxtLink to="/">Главная</NuxtLink>        
      </li>
      <li>
        <NuxtLink :to="`/catalog`">Каталог</NuxtLink>
      </li>
      <li>
        <span>{{sub_category?.name}}</span>
      </li>
    </ol>
  </nav>
    <section class="sub_cat_title">
      <h1>
        {{sub_category?.name}}
      </h1>
    </section>




    <section class="content" style="width: 100%;" v-if="sub_category?.sub_subcategories?.length > 0">
      <div class="select_category">
        <!-- <h2>Выбирайте категорию</h2> -->
        <div class="select_category_layer" :class="{ expanded: showAllSubcategories }">
          
          <NuxtLink :to="`/catalog/${sub_category?.category_info?.slug}/${sub_category?.slug}/${sub_categories?.slug}/`" v-for="sub_categories in sub_category?.sub_subcategories" :key="sub_categories?.id">
            <img :src="sub_categories?.image" alt="">
            <span>{{sub_categories?.name}}</span>
          </NuxtLink>

          <!-- <NuxtLink to="">
            <img src="~/assets/img/cart.png" alt="">
            Для фундамента</NuxtLink>
          <NuxtLink to="">
            <img src="~/assets/img/cart.png" alt="">
            Для печей</NuxtLink>
          <NuxtLink to="">
            <img src="~/assets/img/cart.png" alt="">
            Для фундамента</NuxtLink>
          <NuxtLink to="">
            <img src="~/assets/img/cart.png" alt="">
            Для печей</NuxtLink>
          <NuxtLink to="">
            <img src="~/assets/img/cart.png" alt="">
            Для фундамента</NuxtLink>
          <NuxtLink to="">
            <img src="~/assets/img/cart.png" alt="">
            Для печей</NuxtLink> -->
        </div>
        <button
          class="showAllSubcategories"
          v-if="sub_category?.sub_subcategories?.length > 4"
          @click="toggleSubcategories"
        >
          {{ showAllSubcategories ? 'Скрыть' : 'Показать все' }}
        </button>
    </div>
    </section>







          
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
                    <option value="">По популярности</option>
                    <option value="">Сначала дешевле</option>
                    <option value="">Сначала дороже</option>
                  </select>
                </div>


                <!-- <button class="hidden_class active">По популярности</button> -->
                <button class="hidden_class" :class="{'active_sort': active_asc}" @click="sortProducts('asc')">Сначала дешевле</button>
                <button class="hidden_class" :class="{'active_sort': active_desc}" @click="sortProducts('desc')">Сначала дороже</button>
              </div>
            </div>
            <!-- <div class="sort_count">
              <span>
                Показать на странице
              </span>
              <select name="" id=""  class="sort_count_select">
                <option value="">9</option>
                <option value="">25</option>
                <option value="">50</option>
                <option value="">100</option>
              </select>
            </div>             -->
          </div>
          <div class="catalog_list_items">
            <CatalogProductCart v-for="product_item in products_items" :key="product_item?.id" :product_item="product_item" :compare-category="sub_category?.category_info"></CatalogProductCart>
            <!-- <CatalogProductCart></CatalogProductCart>
            <CatalogProductCart></CatalogProductCart>
            <CatalogProductCart></CatalogProductCart>
            <CatalogProductCart></CatalogProductCart>
            <CatalogProductCart></CatalogProductCart>
            <CatalogProductCart></CatalogProductCart>
            <CatalogProductCart></CatalogProductCart> -->
          </div>

          <button class="showAllProductsItems" v-if="nextPageUrl" @click="loadProducts" :disabled="loading_products">
            {{ loading_products ? 'Загрузка...' : 'Показать ещё' }}
          </button>
        </div>
      </div>


    </div>



    
        <section class="content" style="margin: auto auto 50px auto;margin: 75px auto 50px auto;">
      <div class="help_items_layer">
        <div class="help_items_list_layer">
          <div class="help_items_list">
            <div class="help_title">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="5" fill="#CE2E41"/>
              <g clip-path="url(#clip0_354_23534)">
              <path fill-rule="evenodd" clip-rule="evenodd" d="M8.58682 18.1433C8.23554 18.1433 7.95756 17.8428 8.00607 17.4949C8.69171 12.5763 12.5847 8.68469 17.5039 8.00108C17.8517 7.95275 18.1521 8.23069 18.1521 8.58187V9.38333C18.1521 9.88248 18.5567 10.2871 19.0559 10.2871C19.555 10.2871 19.9596 9.88248 19.9596 9.38333V8.58256C19.9596 8.23128 20.2601 7.95329 20.608 8.0018C26.0327 8.75825 30.2081 13.416 30.2081 19.049C30.2081 19.1035 30.2078 19.1579 30.2069 19.2122C30.2007 19.6501 29.7212 19.8995 29.3172 19.73C28.4466 19.3648 27.4905 19.1629 26.4873 19.1629C22.4445 19.1629 19.1673 22.4401 19.1673 26.4829C19.1673 27.4861 19.3691 28.4423 19.7344 29.3129C19.9038 29.7168 19.6546 30.1963 19.2166 30.2026C19.1624 30.2034 19.1079 30.2038 19.0534 30.2038C13.4188 30.2038 8.7599 26.026 8.00548 20.5991C7.95713 20.2512 8.23509 19.9508 8.58627 19.9508H9.39212C9.89127 19.9508 10.2959 19.5462 10.2959 19.0471C10.2959 18.5479 9.89127 18.1433 9.39212 18.1433H8.58682ZM19.9578 14.5612C19.9578 14.0621 19.5532 13.6574 19.0541 13.6574C18.5549 13.6574 18.1503 14.0621 18.1503 14.5612V18.7024C18.1503 18.8684 18.0816 19.0271 17.9606 19.1408L15.6711 21.2917C15.3073 21.6335 15.2895 22.2054 15.6312 22.5692C15.973 22.933 16.545 22.9508 16.9087 22.6091L19.4829 20.1908C19.786 19.9061 19.9578 19.5088 19.9578 19.0929V14.5612Z" fill="white"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M26.4874 31.9955C29.5318 31.9955 31.9999 29.5276 31.9999 26.483C31.9999 23.4386 29.5318 20.9707 26.4874 20.9707C23.443 20.9707 20.975 23.4386 20.975 26.483C20.975 29.5276 23.443 31.9955 26.4874 31.9955ZM29.4173 25.7283C29.735 25.3433 29.6801 24.7736 29.2951 24.456C28.91 24.1385 28.3403 24.1932 28.0228 24.5783L26.6123 26.2887C26.3935 26.5543 25.9967 26.5824 25.7426 26.3504L25.265 25.9145C24.8963 25.578 24.3247 25.6041 23.9882 25.9728C23.6517 26.3414 23.6779 26.9131 24.0465 27.2496L25.283 28.3781C25.8607 28.9054 26.8222 28.8754 27.3446 28.242L29.4173 25.7283Z" fill="white"/>
              </g>
              <defs>
              <clipPath id="clip0_354_23534">
              <rect width="24" height="24" fill="white" transform="translate(8 8)"/>
              </clipPath>
              </defs>
              </svg>
              <span>Трудности с поиском товаров?
                Экономьте время</span>
            </div>

              <ul>
                <li>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.8906 5.85938C12.1368 5.85938 11.5234 5.24605 11.5234 4.49219V0H4.53125C3.3466 0 2.38281 0.963789 2.38281 2.14844V17.8516C2.38281 19.0362 3.3466 20 4.53125 20H15.4688C16.6534 20 17.6172 19.0362 17.6172 17.8516V5.85938H12.8906ZM5.58594 14.0625H8.42656C8.75016 14.0625 9.0125 14.3248 9.0125 14.6484C9.0125 14.972 8.75016 15.2344 8.42656 15.2344H5.58594C5.26234 15.2344 5 14.972 5 14.6484C5 14.3248 5.26234 14.0625 5.58594 14.0625ZM5 11.5234C5 11.1998 5.26234 10.9375 5.58594 10.9375H14.1797C14.5033 10.9375 14.7656 11.1998 14.7656 11.5234C14.7656 11.847 14.5033 12.1094 14.1797 12.1094H5.58594C5.26234 12.1094 5 11.847 5 11.5234ZM14.1797 7.8125C14.5033 7.8125 14.7656 8.07484 14.7656 8.39844C14.7656 8.72203 14.5033 8.98438 14.1797 8.98438H5.58594C5.26234 8.98438 5 8.72203 5 8.39844C5 8.07484 5.26234 7.8125 5.58594 7.8125H14.1797Z" fill="#CE2E41"/>
                  <path d="M12.6953 4.49234C12.6953 4.60004 12.7829 4.68766 12.8906 4.68766H17.356C17.2488 4.48977 17.1109 4.30801 16.9453 4.15125L13.1788 0.587891C13.0326 0.449609 12.8698 0.334258 12.6954 0.243164V4.49234H12.6953Z" fill="#CE2E41"/>
                  </svg>

                  Загрузите список нужных товаров;</li>
                <li>
                  
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_371_17327)">
                  <path d="M8.82812 18.7891C9.79894 18.7891 10.5859 18.0021 10.5859 17.0312C10.5859 16.0604 9.79894 15.2734 8.82812 15.2734C7.85731 15.2734 7.07031 16.0604 7.07031 17.0312C7.07031 18.0021 7.85731 18.7891 8.82812 18.7891Z" fill="#CE2E41"/>
                  <path d="M14.7264 18.7891C15.6973 18.7891 16.4843 18.0021 16.4843 17.0312C16.4843 16.0604 15.6973 15.2734 14.7264 15.2734C13.7556 15.2734 12.9686 16.0604 12.9686 17.0312C12.9686 18.0021 13.7556 18.7891 14.7264 18.7891Z" fill="#CE2E41"/>
                  <path d="M0.585934 2.38284H3.0294L5.85821 12.2856L5.63633 12.7294C5.05212 13.8966 5.9002 15.2734 7.20875 15.2734H17.0702C17.3941 15.2734 17.6561 15.0113 17.6561 14.6875C17.6561 14.3636 17.3941 14.1015 17.0702 14.1015H7.20875C6.77363 14.1015 6.48926 13.6434 6.68461 13.2535L6.84656 12.9297H17.0702C17.3317 12.9297 17.5617 12.7563 17.6338 12.5045L19.9776 4.30143C20.0279 4.12463 19.9925 3.93463 19.882 3.7876C19.771 3.64112 19.5977 3.55471 19.414 3.55471H4.5829L4.03474 1.63609C3.96263 1.38433 3.73263 1.21094 3.47111 1.21094H0.585934C0.262069 1.21094 0 1.47301 0 1.79687C0 2.12074 0.262069 2.38284 0.585934 2.38284Z" fill="#CE2E41"/>
                  </g>
                  <defs>
                  <clipPath id="clip0_371_17327">
                  <rect width="20" height="20" fill="white"/>
                  </clipPath>
                  </defs>
                  </svg>

                  Менеджер сформирует заказ по оптовым ценам.</li>
              </ul>
              <button class="button" @click="price_list=true" style="gap: 10px;">
                Отправить список
                <svg width="8" height="8" style="max-height: 8px!IMPORTANT;" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 10.59L4.58 6L0 1.41L1.41 0L7.41 6L1.41 12L0 10.59Z" fill="white"/>
                </svg>
              </button>
          </div>

          <div class="help_items_list">
            <div class="help_title">
              <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="40" height="40" rx="5" fill="#CE2E41"/>
              <g clip-path="url(#clip0_354_23548)">
              <path d="M26.7202 9.27734H19.3514C18.885 9.27734 18.4371 9.46302 18.1071 9.793L8.51544 19.3829C7.82819 20.0701 7.82819 21.1842 8.51544 21.8723L15.8843 29.2412C16.5715 29.9284 17.6856 29.9284 18.3728 29.2412L27.9645 19.6513C28.2945 19.3204 28.4801 18.8725 28.4801 18.4052V11.0373C28.4801 10.0649 27.6926 9.27734 26.7202 9.27734ZM23.6403 15.4371C22.9117 15.4371 22.3204 14.8458 22.3204 14.1172C22.3204 13.3885 22.9117 12.7972 23.6403 12.7972C24.3689 12.7972 24.9603 13.3885 24.9603 14.1172C24.9603 14.8458 24.3689 15.4371 23.6403 15.4371Z" fill="white"/>
              <path d="M30.2401 11.0371L30.2392 19.2287C30.2392 19.6344 30.0781 20.0242 29.7904 20.3111L20.0439 30.0576L20.1935 30.2072C20.8807 30.8944 21.9948 30.8944 22.682 30.2072L31.4835 21.4075C31.8143 21.0775 32 20.6296 32 20.1632V12.797C32 11.8247 31.2124 11.0371 30.2401 11.0371Z" fill="white"/>
              </g>
              <defs>
              <clipPath id="clip0_354_23548">
              <rect width="24" height="24" fill="white" transform="translate(8 8)"/>
              </clipPath>
              </defs>
              </svg>
              <span>Оптовые цены 
                напрямую с заводов</span>

            </div>

              <ul>
                <li>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_371_17289)">
                  <path d="M12.5 3.6042V3.5992L16.2425 5.27545L20 3.8667L10 0.116699L0 3.8667L10 7.6167L13.7425 6.21295L10 4.67045V4.6667L12.5 3.6042Z" fill="#CE2E41"/>
                  <path d="M0 5.1167V16.3667L9.375 19.8829V8.63295L0 5.1167ZM5 16.4079L2.5 15.4704V14.1367L5 15.0742V16.4079Z" fill="#CE2E41"/>
                  <path d="M16.25 6.52295V9.6542L13.75 10.5917V7.46045L10.625 8.63295V19.8829L20 16.3667V5.1167L16.25 6.52295Z" fill="#CE2E41"/>
                  </g>
                  <defs>
                  <clipPath id="clip0_371_17289">
                  <rect width="20" height="20" fill="white"/>
                  </clipPath>
                  </defs>
                  </svg>


                  2000+ ходовых товаров готовых к отгрузке</li>
                <li>
                  
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.2821 5.89744V4.8718C12.2821 4.73026 12.1672 4.61538 12.0256 4.61538H5.87179C5.73026 4.61538 5.61538 4.73026 5.61538 4.8718V5.89744C5.61538 6.03897 5.73026 6.15385 5.87179 6.15385H12.0256C12.1672 6.15385 12.2821 6.03897 12.2821 5.89744Z" fill="#CE2E41"/>
                  <path d="M14.0769 20C17.3292 20 19.9744 17.3549 19.9744 14.1026C19.9744 10.8503 17.3292 8.20513 14.0769 8.20513C10.8246 8.20513 8.17949 10.8503 8.17949 14.1026C8.17949 17.3549 10.8246 20 14.0769 20Z" fill="#CE2E41"/>
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M16.8974 7.22051V2.82051C16.8974 1.26154 15.6359 0 14.0769 0H3.82051C2.26154 0 1 1.26154 1 2.82051V16.1538C1 17.7128 2.26154 18.9744 3.82051 18.9744H8.47692C7.3282 17.6718 6.64103 15.9692 6.64103 14.1026C6.64103 11.3641 8.11795 8.97436 10.3333 7.69231H5.87179C4.88718 7.69231 4.07692 6.88205 4.07692 5.89744V4.8718C4.07692 3.88718 4.88718 3.07692 5.87179 3.07692H12.0256C13.0103 3.07692 13.8205 3.88718 13.8205 4.8718V5.89744C13.8205 6.18462 13.7487 6.45128 13.6256 6.68718C13.7692 6.66667 13.9231 6.66667 14.0769 6.66667C15.0718 6.66667 16.0256 6.86154 16.8974 7.22051ZM4.07692 10C4.07692 10.4205 4.42564 10.7692 4.84615 10.7692H6.89744C7.31795 10.7692 7.66667 10.4205 7.66667 10C7.66667 9.57949 7.31795 9.23077 6.89744 9.23077H4.84615C4.42564 9.23077 4.07692 9.57949 4.07692 10ZM5.87179 12.3077C6.29231 12.3077 6.64103 12.6564 6.64103 13.0769C6.64103 13.4974 6.29231 13.8462 5.87179 13.8462H4.84615C4.42564 13.8462 4.07692 13.4974 4.07692 13.0769C4.07692 12.6564 4.42564 12.3077 4.84615 12.3077H5.87179Z" fill="#CE2E41"/>
                  <path d="M14.84 15.14H14.17V15.65H15.91V15.95H14.17V17.75H12.52V15.95H11.5V15.65H12.52V15.14H11.5V13.69H12.52V11H14.84C15.6467 11 16.25 11.1833 16.65 11.55C17.0567 11.9167 17.26 12.4233 17.26 13.07C17.26 13.7167 17.0567 14.2233 16.65 14.59C16.25 14.9567 15.6467 15.14 14.84 15.14ZM14.17 12.45V13.69H14.75C15.0033 13.69 15.1933 13.6433 15.32 13.55C15.4467 13.4567 15.51 13.2967 15.51 13.07C15.51 12.8433 15.4467 12.6833 15.32 12.59C15.1933 12.4967 15.0033 12.45 14.75 12.45H14.17Z" fill="white"/>
                  </svg>

                  Больше объем — ниже цена</li>

                  <li>
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_371_17269)">
                    <path d="M12.8352 2.35303H0.647907C0.288638 2.35303 0.00646973 2.6352 0.00646973 2.99446V10.6917C0.00646973 11.0444 0.288638 11.3331 0.647907 11.3331H12.8352C13.188 11.3331 13.4766 11.0444 13.4766 10.6917V2.99446C13.4766 2.6352 13.1881 2.35303 12.8352 2.35303Z" fill="#CE2E41"/>
                    <path d="M0 14.5403C0 14.893 0.288647 15.1818 0.641437 15.1818H1.33419C1.60359 13.8411 2.70686 12.7892 4.07954 12.616H0.647851C0.41687 12.616 0.205324 12.5775 0 12.5005V14.5403Z" fill="#CE2E41"/>
                    <path d="M18.5632 15.1821H19.3586C19.7114 15.1821 20 14.8934 20 14.5407V8.92168C20 7.91456 17.5433 5.56055 16.1964 5.56055H14.7596V10.692C14.7596 11.7503 13.8936 12.6164 12.8353 12.6164H4.91339C6.28613 12.7895 7.3894 13.8414 7.65874 15.1821H12.2386C12.5337 13.7068 13.8358 12.5843 15.4009 12.5843C16.9596 12.5842 18.2682 13.7067 18.5632 15.1821ZM15.8114 7.13842C19.0956 6.97806 18.961 10.3713 18.961 10.3713H15.8114V7.13842Z" fill="#CE2E41"/>
                    <path d="M15.3984 17.7439C16.4682 17.7439 17.3355 16.8766 17.3355 15.8068C17.3355 14.7369 16.4682 13.8696 15.3984 13.8696C14.3285 13.8696 13.4612 14.7369 13.4612 15.8068C13.4612 16.8766 14.3285 17.7439 15.3984 17.7439Z" fill="#CE2E41"/>
                    <path d="M4.4939 17.7439C5.56375 17.7439 6.43104 16.8766 6.43104 15.8068C6.43104 14.7369 5.56375 13.8696 4.4939 13.8696C3.42405 13.8696 2.55676 14.7369 2.55676 15.8068C2.55676 16.8766 3.42405 17.7439 4.4939 17.7439Z" fill="#CE2E41"/>
                    </g>
                    <defs>
                    <clipPath id="clip0_371_17269">
                    <rect width="20" height="20" fill="white"/>
                    </clipPath>
                    </defs>
                    </svg>



                  Доставка по России любых объемов</li>
                <li>
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_371_17277)">
                  <path d="M15.1466 17.2969V18.2163H13.9747V17.2969H12.8602V19.9986H16.236V17.2969H15.1466Z" fill="#CE2E41"/>
                  <path d="M3.76489 10.7456H16.236V12.0927H3.76489V10.7456Z" fill="#CE2E41"/>
                  <path d="M10.599 13.2646V14.1841H9.42709V13.2646H8.31256V16.1251H11.6883V13.2646H10.599Z" fill="#CE2E41"/>
                  <path d="M3.76489 8.34375H16.236V9.57356H3.76489V8.34375Z" fill="#CE2E41"/>
                  <path d="M15.1466 14.1841H13.9747V13.2646H12.8602V16.1251H16.236V13.2646H15.1466V14.1841Z" fill="#CE2E41"/>
                  <path d="M20 3.98818L10 0.000976562L0 3.98818V19.9986H2.59302V7.17194H17.4078V19.9986H20V3.98818ZM12.9301 5.54776H7.06987V4.37588H12.9301V5.54776Z" fill="#CE2E41"/>
                  <path d="M10.599 17.2969V18.2163H9.42709V17.2969H8.31256V19.9986H11.6883V17.2969H10.599Z" fill="#CE2E41"/>
                  <path d="M6.0513 17.2969V18.2163H4.87942V17.2969H3.76489V19.9986H7.14067V17.2969H6.0513Z" fill="#CE2E41"/>
                  <path d="M7.14067 13.2646H6.0513V14.1841H4.87942V13.2646H3.76489V16.1251H7.14067V13.2646Z" fill="#CE2E41"/>
                  </g>
                  <defs>
                  <clipPath id="clip0_371_17277">
                  <rect width="20" height="20" fill="white"/>
                  </clipPath>
                  </defs>
                  </svg>


                  Склад в Чехове 2000м2</li>
                  <li>
                  
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clip-path="url(#clip0_371_17311)">
                    <path d="M16.6926 10.8296C16.6446 10.8053 16.5965 10.7933 16.548 10.7933C16.4436 10.7933 16.3517 10.8333 16.2715 10.9136L15.5018 11.6832C15.4298 11.7555 15.3937 11.8435 15.3937 11.9479V15.0023C15.3937 15.5316 15.2057 15.9844 14.8286 16.3614C14.4518 16.7382 13.9987 16.9266 13.4696 16.9266H3.4636C2.93437 16.9266 2.48133 16.7382 2.10454 16.3614C1.72767 15.9844 1.53934 15.5317 1.53934 15.0023V4.99659C1.53934 4.46744 1.72767 4.01445 2.10454 3.63754C2.48133 3.26071 2.93437 3.07233 3.4636 3.07233H13.4696C13.6461 3.07233 13.8264 3.09638 14.0108 3.14453C14.0589 3.16045 14.095 3.16858 14.1188 3.16858C14.2231 3.16858 14.3154 3.12861 14.3955 3.04845L14.9848 2.45915C15.0809 2.36307 15.1172 2.24672 15.0929 2.11054C15.0688 1.98223 14.9966 1.88998 14.8763 1.83392C14.4437 1.63375 13.9744 1.5332 13.4693 1.5332H3.4636C2.50951 1.5332 1.69368 1.87196 1.01617 2.54946C0.338752 3.22705 0 4.04276 0 4.99689V15.0029C0 15.9568 0.338752 16.7726 1.01622 17.4501C1.69372 18.1278 2.50956 18.4666 3.46364 18.4666H13.4696C14.4235 18.4666 15.2394 18.1278 15.9169 17.4501C16.5945 16.7726 16.9335 15.9569 16.9335 15.0029V11.1783C16.9335 11.01 16.8529 10.8938 16.6926 10.8296Z" fill="#CE2E41"/>
                    <path d="M19.7114 3.92656L18.3884 2.60353C18.1959 2.41115 17.9673 2.31494 17.7026 2.31494C17.4383 2.31494 17.2095 2.41115 17.0173 2.60353L9.23605 10.3847L6.0733 7.22171C5.88084 7.02921 5.65228 6.93313 5.38779 6.93313C5.12326 6.93313 4.89478 7.02921 4.70228 7.22171L3.37941 8.54458C3.18699 8.737 3.0907 8.96556 3.0907 9.23022C3.0907 9.49475 3.18699 9.72322 3.37941 9.91573L8.55071 15.087C8.74317 15.2796 8.97173 15.3756 9.23622 15.3756C9.50071 15.3756 9.72923 15.2796 9.92173 15.087L19.7113 5.29754C19.9036 5.10516 20 4.87656 20 4.61203C20 4.3475 19.9038 4.11894 19.7114 3.92656Z" fill="#CE2E41"/>
                    </g>
                    <defs>
                    <clipPath id="clip0_371_17311">
                    <rect width="20" height="20" fill="white"/>
                    </clipPath>
                    </defs>
                    </svg>


                  Подбираем комплексно под объект</li>
              </ul>
          </div>
        </div>

        <div class="help_items_contancts">
          <div class="help_title">
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="40" height="40" rx="5" fill="#CE2E41"/>
            <path d="M24.5463 21C25.2963 21 25.9563 20.59 26.2963 19.97L29.8763 13.48C30.2463 12.82 29.7663 12 29.0063 12H14.2063L13.2663 10H9.99628V12H11.9963L15.5963 19.59L14.2463 22.03C13.5163 23.37 14.4763 25 15.9963 25H27.9963V23H15.9963L17.0963 21H24.5463ZM15.1563 14H27.3063L24.5463 19H17.5263L15.1563 14ZM15.9963 26C14.8963 26 14.0063 26.9 14.0063 28C14.0063 29.1 14.8963 30 15.9963 30C17.0963 30 17.9963 29.1 17.9963 28C17.9963 26.9 17.0963 26 15.9963 26ZM25.9963 26C24.8963 26 24.0063 26.9 24.0063 28C24.0063 29.1 24.8963 30 25.9963 30C27.0963 30 27.9963 29.1 27.9963 28C27.9963 26.9 27.0963 26 25.9963 26Z" fill="white"/>
            </svg>
            <div>
              <span>Нет времени ждать?</span>
              <p>Закажите в 1 клик</p>
            </div>
          </div>
          <div class="help_contacts_links">
            <NuxtLink to="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow">
            
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#2CD44A"/>
<path d="M15.256 7.11865H15.2522C11.0468 7.11865 7.62695 10.5394 7.62695 14.7458C7.62695 16.4142 8.16467 17.9606 9.07897 19.2162L8.12844 22.0497L11.0601 21.1125C12.2661 21.9115 13.7048 22.3729 15.256 22.3729C19.4614 22.3729 22.8812 18.9512 22.8812 14.7458C22.8812 10.5404 19.4614 7.11865 15.256 7.11865ZM19.694 17.8891C19.51 18.4087 18.7797 18.8396 18.1972 18.9655C17.7987 19.0503 17.2781 19.118 15.5258 18.3915C13.2844 17.4629 11.8409 15.1853 11.7284 15.0375C11.6207 14.8897 10.8227 13.8315 10.8227 12.737C10.8227 11.6425 11.3785 11.1095 11.6026 10.8807C11.7866 10.6929 12.0907 10.6071 12.3825 10.6071C12.4768 10.6071 12.5617 10.6119 12.638 10.6157C12.862 10.6252 12.9745 10.6386 13.1223 10.9923C13.3063 11.4356 13.7544 12.5301 13.8078 12.6426C13.8621 12.7551 13.9165 12.9076 13.8402 13.0554C13.7687 13.208 13.7058 13.2756 13.5933 13.4053C13.4808 13.535 13.374 13.6341 13.2615 13.7733C13.1585 13.8944 13.0422 14.0241 13.1719 14.2481C13.3015 14.4674 13.7496 15.1986 14.4094 15.7859C15.2607 16.5439 15.951 16.786 16.1979 16.889C16.3819 16.9653 16.6012 16.9471 16.7356 16.8041C16.9063 16.6201 17.117 16.3151 17.3315 16.0147C17.4841 15.7993 17.6766 15.7726 17.8788 15.8488C18.0847 15.9203 19.1744 16.459 19.3985 16.5706C19.6225 16.6831 19.7703 16.7365 19.8246 16.8308C19.878 16.9252 19.878 17.3685 19.694 17.8891Z" fill="white"/>
            </svg>
            Заказ через WhatsApp</NuxtLink>
          <NuxtLink to="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="30" height="30" rx="5" fill="#2AABEE"/>
            <path fill-rule="evenodd" clip-rule="evenodd" d="M6.78971 14.8414C11.1625 12.9363 14.0784 11.6803 15.5374 11.0734C19.703 9.34081 20.5686 9.03983 21.1328 9.02989C21.2569 9.02771 21.5343 9.05846 21.7141 9.20429C21.8658 9.32742 21.9076 9.49376 21.9275 9.6105C21.9475 9.72725 21.9724 9.9932 21.9526 10.201C21.7269 12.5729 20.7501 18.3287 20.2532 20.9852C20.0429 22.1093 19.6289 22.4862 19.2281 22.5231C18.357 22.6033 17.6955 21.9474 16.8519 21.3944C15.5317 20.529 14.7858 19.9903 13.5044 19.1458C12.0234 18.1698 12.9834 17.6335 13.8274 16.7568C14.0483 16.5274 17.8863 13.0365 17.9606 12.7198C17.9699 12.6802 17.9785 12.5326 17.8908 12.4546C17.8031 12.3766 17.6736 12.4033 17.5802 12.4245C17.4478 12.4546 15.3388 13.8485 11.2531 16.6065C10.6545 17.0175 10.1123 17.2178 9.62646 17.2073C9.09088 17.1958 8.06064 16.9045 7.29477 16.6556C6.35539 16.3502 5.6088 16.1888 5.67381 15.6702C5.70767 15.4001 6.07964 15.1238 6.78971 14.8414Z" fill="white"/>
            </svg>
            Заказ через Telegram</NuxtLink>
          <NuxtLink to="mailto:info@gk-polus.ru">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="30" height="30" rx="5" fill="#CE2E41"/>
            <path d="M21.6667 8.3335H8.33332C7.41666 8.3335 6.67499 9.0835 6.67499 10.0002L6.66666 20.0002C6.66666 20.9168 7.41666 21.6668 8.33332 21.6668H21.6667C22.5833 21.6668 23.3333 20.9168 23.3333 20.0002V10.0002C23.3333 9.0835 22.5833 8.3335 21.6667 8.3335ZM21.6667 11.6668L15 15.8335L8.33332 11.6668V10.0002L15 14.1668L21.6667 10.0002V11.6668Z" fill="white"/>
            </svg>
            <a href="mailto:info@gk-polus.ru">
            info@gk-polus.ru
            </a>
          </NuxtLink>
          </div>

        </div>
      </div>
    </section>

    <IndexBetstConditions></IndexBetstConditions>
    <!-- <IndexBetstConditions></IndexBetstConditions> -->
    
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
const auth_store = useAuthStore();
const {auth_user_type, ticket_tender, selection, wholesale_prices, opt_price, get_opt, price_list, cost_analysis, user_number, accessToken, refreshToken, isAuthenticated, login, cartItemCount, local_cart, auth_form} = storeToRefs(auth_store);
import { categoryMetaDescription, loadCatalogLevel, readNuxtPayload } from '~/utils/catalogPage';
const route = useRoute();
const slug = computed(() => {
  const value = route.params.sub_category
  return Array.isArray(value) ? String(value[0] || '') : String(value || '')
})

const catalog = ref<any>(null);
const error = ref(null);
const pending = ref(true);
const sub_category = computed(() => catalog.value)
const categoryMeta = computed(() => categoryMetaDescription(catalog.value))
const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://gk-polus.ru').replace(/\/$/, '')
const categorySlug = computed(() => {
  const value = route.params.category
  return Array.isArray(value) ? String(value[0] || '') : String(value || '')
})
useHead(() => ({
  link: [{ rel: 'canonical', href: `${siteUrl}/catalog/${categorySlug.value}/${slug.value}` }],
}))

const { data: catalogPage, error: catalogPageError } = await useAsyncData(
  () => `catalog-subcategory-${slug.value}`,
  () => loadCatalogLevel('subcategory', slug.value),
  { watch: [slug], getCachedData: readNuxtPayload },
)

if (catalogPageError.value && !catalogPage.value) {
  const status = Number(catalogPageError.value?.statusCode || catalogPageError.value?.status || 0)
  throw createError({
    statusCode: status === 404 ? 404 : 502,
    statusMessage: status === 404 ? 'Категория не найдена' : 'Не удалось загрузить категорию',
    fatal: true,
  })
}
function ShowFilter() {
  FilterActive.value = !FilterActive.value;
}
const FilterActive = ref(false);

const {
  selectedFilters,
  filters,
  products_items,
  products_items_errors,
  products_items_pending,
  loading_products,
  nextPageUrl,
  active_asc,
  active_desc,
  minPrice,
  maxPrice,
  maxRange,
  fetchProducts,
  fetchFilters,
  applyCatalogResult,
  handleCheckboxChange,
  onSaleOnly,
  toggleOnSale,
  loadProducts,
  sortProducts,
  updateRange,
  updatePriceInputs,
  progressStyle,
} = useCatalogFilter({
  level: 'subcategory',
  slug,
  catalog,
  pending,
  debounceMs: 800,
});

const { data: catalog_list, error: catalog_list_error, pending: catalog_pending } = useFetch(apiConfig.categories);

watch(catalogPage, (page) => {
  applyCatalogResult(page)
}, { immediate: true })

onMounted(() => {
  fetchFilters()
});

// Пример данных для чекбоксов
const type_of_brick = ref([
  { name: 'Керамический кирпич', checked: false },
  { name: 'Силикатный кирпич', checked: false },
  { name: 'Огнеупорный кирпич', checked: false },
  { name: 'Гиперпрессованный кирпич', checked: false },
])

// Пример данных для чекбоксов
const strength = ref([
  { name: 'М100', checked: false },
  { name: 'М150', checked: false },
  { name: 'М200', checked: false },
  { name: 'M250', checked: false },
])

// Пример данных для чекбоксов
const color = ref([
  { name: 'белый', checked: false },
  { name: 'белый', checked: false },
  { name: 'белый', checked: false },
  { name: 'белый', checked: false },
])


// Пример данных для чекбоксов
const surface = ref([
  { name: 'гладкая', checked: false },
  { name: 'рифленая', checked: false },
])


// Пример данных для чекбоксов
const manufacturer = ref([
  { name: 'Технониколь', checked: false },
  { name: 'Технониколь', checked: false },
  { name: 'Технониколь', checked: false },
  { name: 'Технониколь', checked: false },
  { name: 'Технониколь', checked: false },
  { name: 'Технониколь', checked: false },
])


import { ref, computed } from 'vue'

const categories = ref([
  'Полнотелые кирпичи',
  'Кирпичи для кладки',
  'Кирпичи для фасадов',
  'Кирпичи для печей',
  'Кирпичи для ландшафта',
  'Кирпичи для облицовки',
  'Кирпичи специального назначения',
])

const showAll = ref(false)

const displayedCategories = computed(() => {
  return showAll.value ? catalog_list.value : catalog_list.value?.slice(0, 4)
})

const toggleCategories = () => {
  showAll.value = !showAll.value
}

const showAllSubcategories = ref(false)

const toggleSubcategories = () => {
  showAllSubcategories.value = !showAllSubcategories.value
}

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
.help_items_contancts{
  background-color: #272727;
  padding: 40px 40px 40px 40px;
  border-radius: 5px;
  width: 424px;

  && span{
    color: #FFFFFF;
    font-weight: 700;
    font-size: 25px;
    margin: 0px 0px 15px 0px;
    display: flex;
  }

  && p{
    font-size: 15px;
    color: #FFFFFF;
    margin: 0px 0px 15px 0px;
  }

  && a{
    background-color: #FFFFFF;
    padding: 10px 10px 10px 10px;
    border-radius: 5px;
    display: flex;
    width: 100%;
    margin: 10px 0px 0px 0px;
    align-items: center;
  }

  && a svg{
    margin: 0px 10px 0px 0px;
  }
}
.help_title{
  
  && svg{
    margin: 0px 0px 15px 0px;
  }
}
.help_items_layer{
  display: flex;
  justify-content: space-between;
  gap: 15px;
}
.help_items_list_layer{
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 40px 40px 40px 40px;
  display: flex;
  justify-content: space-between;
}
.help_items_list{
  width: 45%;

  && span{
    font-size: 25px;
    font-weight: 700;
    margin: 0px 0px 20px 0px;
    display: flex;
  }

  && li{
    margin: 15px 0px 0px 0px;
    align-items: flex-start;
  }

  && svg{
    min-width: 19px;
    min-height: 19px;
    position: relative;
    top: 0px;
  }
}

.help_items_list_layer button{
  margin: 50px 0px 0px 0px;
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

.showAllSubcategories {
    background-color: #CE2E411A;
    width: 100%;
    max-width: max-content;
    padding: 0px 15px;
    border-radius: 5px;
    justify-content: center;
    align-items: center;
    height: 50px;
    font-weight: 500;
    font-size: 15px!IMPORTANT;
    display: none;
    margin-top: 10px;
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
  .showAllSubcategories{
    display: flex;
    margin: 20px 0 0 0;
    max-width: 100%;
    width: 100%;
  }
  .help_contacts_links{
    display: flex;
    gap: 10px;
    font-size: 15px;
    
    && a{
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
      width: 100%;
    }
    && a svg{
      min-width: 20px;
      min-height: 20px;
    }
  }
  .help_items_list_layer{
    padding: 20px 20px 20px 20px;
  }
  .help_items_contancts{
    padding: 20px 20px 20px 20px;
  }
  .help_title{
    flex-direction: row;
    display: flex;
    align-items: center;
    margin: 0px 0px 15px 0px;

    && div{
      margin: 0 0 0 0;
      padding: 0 0 0 0;
      list-style: 0;
      height: max-content;
    }

    && svg{
      min-width: 40px;
      min-height: 40px;
      margin: 0px 15px 0px 0px;
    }

    && span{
      font-size: 18px;
      margin: 0px 0px 0px 0px;
    }

    && p{
      margin: 0 0 0 0;
    }
  }
  .help_items_layer{
    flex-direction: column;
  }
  .help_items_contancts{
    width: 100%;
  }
  .scope_application_layout a:nth-child(n+7) {
    display: none;
  }
  .select_category_layer{
    && a:nth-child(n+5) {
      display: none;
    }

    &.expanded a:nth-child(n+5) {
      display: flex;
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
  .help_items_list_layer{
    flex-direction: column;
  }
  .help_contacts_links{
    flex-direction: column;
    gap: 10px;
    margin: 0px 0px 0px 0px;

    && a{
      margin: 0px 0px 0px 0px;
    }
  }
  .help_items_list{
    width: 100%;
    margin: 0px 0px 20px 0px;
  }
  
  .help_items_list_layer button{
    margin: 15px 0px 15px 0px;
    max-width: max-content;
    padding: 25px 25px 25px 25px;
  }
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

.showAllSubcategories {
    background-color: #CE2E411A;
    width: 100%;
    max-width: max-content;
    padding: 0px 15px;
    border-radius: 5px;
    justify-content: center;
    align-items: center;
    height: 50px;
    font-weight: 500;
    font-size: 15px!IMPORTANT;
    display: none;
    margin-top: 10px;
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
  .showAllSubcategories{
    display: flex;
    margin: 20px 0 0 0;
    max-width: 100%;
    width: 100%;
  }
  .scope_application_layout a:nth-child(n+7) {
    display: none;
  }
  .select_category_layer{
    && a:nth-child(n+5) {
      display: none;
    }

    &.expanded a:nth-child(n+5) {
      display: flex;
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