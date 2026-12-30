<template>
  <!-- <button @click="brand_items">get brands</button> -->
  <!-- {{items}} -->
  <div class="content">
    <section>
      <Head>
      <Title>ГК ПОЛЮС | {{brand?.name}}</Title>
      <Meta name="description" content="" />
      </Head>
    <nav class="content" style="padding: 0px 0px 0px 0px;width: 100%;">
    <ol class="breadcrumb">
      <li>
        <NuxtLink to="/">Главная</NuxtLink>        
      </li>
      <li>
        <NuxtLink to="/brands">Бренды</NuxtLink>        
      </li>
      <li>
        <span>{{brand?.name}}</span>
      </li>
    </ol>
  </nav>
      <div class="page_title">
        <div>
          <h1>{{brand?.name}}</h1>
          <p>{{brand?.description}}</p>
        </div>
        <div class="brand">
          <img :src="brand?.image" :alt="brand?.name" :title="brand?.name">
        </div>
      </div>
    </section>
    <div class="brands_sections">
      <section v-for="group in sorted_items" :key="group?.category?.id">
      <div class="brand_items_layout">
        <h2>{{ group.category.name }}</h2>
        <div class="brand_items">
        <SfScrollable class="m-auto py-4 items-center w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]" buttons-placement="floating" drag>
      <template #previousButton="defaultProps">
      <SfButton
        v-bind="defaultProps"
        class="absolute z-10 left-4 bg-white bg-white hidden md:block item_preview"
       
        square
      >
      <!-- size="lg" -->
        <SfIconChevronLeft />
      </SfButton>
      </template>

          <LazyCatalogProductCart :product_item="item" v-for="item in group?.items" :key="item.id" style="max-width: 300px;min-width: 300px;">
            {{item}}
          </LazyCatalogProductCart>

      <template #nextButton="defaultProps">
      <SfButton
        v-bind="defaultProps"
        class="absolute z-10 bg-white right-4 md:block item_next"
        square
      >
        <SfIconChevronRight />
      </SfButton>
      </template>
        </SfScrollable>
        </div>
      </div>
    </section>
   
    <!-- <section>
      
      
      <div class="brand_items_layout">
        <h2>Кирпичи</h2>
        <div class="brand_items">
          <SfScrollable
      class="m-auto py-4 items-center w-full [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
      buttons-placement="floating"
      drag
    >
    <template #previousButton="defaultProps">
      <SfButton
        v-bind="defaultProps"
        class="absolute z-10 left-4 bg-white bg-white hidden md:block item_preview"
       
        square
      > -->
      <!-- size="lg" -->
        <!-- <SfIconChevronLeft />
      </SfButton>
    </template>
    <div v-for="{ id, name, price, img } in products" :key="id" class="index-tab" style="min-width: 24%;">

      <article>
      <div class="product-cart">
      <svg width="43" height="25" viewBox="0 0 43 25" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="43" height="25" rx="5" fill="#FEF127"/>
      <path d="M19.373 17H16.799L14.693 13.828L12.587 17H10.013L13.406 12.203L10.325 7.9H12.886L14.693 10.591L16.5 7.9H19.061L15.98 12.203L19.373 17ZM19.8529 17V10.994H21.8159V14.244H21.8419L24.3899 10.994H26.1189V17H24.1559V13.75H24.1299L21.5819 17H19.8529ZM32.5824 10.994V12.762H30.6714V17H28.7084V12.762H26.7974V10.994H32.5824Z" fill="#272727"/>
      </svg>

      <img src="~/assets/img/product_image.svg" alt="">
      <h2>Кирпич полнотелый рядовой М-150, красный</h2>
      <ul class="item_list_value_key">
        <li>
          <div class="item_key">Размер:</div>
          <div class="item_value">200*80*46</div>
        </li>
        <li>
          <div class="item_key">Тип:</div>
          <div class="item_value">керамический</div>
        </li>
        <li>
          <div class="item_key">Вид:</div>
          <div class="item_value">полнотелый</div>
        </li>
        <li>
          <div class="item_key">Марка плотности:</div>
          <div class="item_value">D500</div>
        </li>
        <li>
          <div class="item_key">Производитель:</div>
          <div class="item_value">Липковский завод</div>
        </li>
      </ul>

      <div class="item_actions" :class="{'active': mobileButton}">
        <div class="item_action">
          <div class="item_price">
          <span>
            24 000 руб.
          </span>
          <div class="price">
            15 000 руб.
          </div>
        </div>
        <button type="button" class="button" @click="toogleItemMobileButton">
          <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white"/>
          </svg> -->
          <!-- В корзину -->
        <!-- </button>
        <button class="mobile_item_button">
          <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white"/>
          </svg>
     В корзину
        </button>
        </div>
        <div class="item_color_list">
          <span>Цвета</span>
            <div class="iten_list_layout">
              <span                 
                v-for="color in product.colors"
                :key="color"
                :class="{ active: selectedColor === color }"
                :style="{ backgroundColor: color }"
                @click="selectColor(color)">                
                <img src="~/assets/img/item_color.png" alt="">
              </span>
            </div>
             

        </div>
        <div class="item_pay_action">

        <div class="item_count">
          <span @click="decrement">-</span>
            <input class="br-5 jc-c df tc-c" type="number" :value="count">
          <span @click="increment">+</span>
        </div>
        

        <button type="button" class="button" data-v-33c21f61="">
        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-33c21f61=""><path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white" data-v-33c21f61=""></path>
        </svg>-->
        <!-- В корзину -->
        <!-- </button>

        <button type="button" class="button bc-grey" data-v-33c21f61="">
        Быстрый заказ
        </button>
        </div>



        <div class="item_info_link">
          Нужно индивидуальное решение?
          <NuxtLink to="">
            Получить КП со сметой
          </NuxtLink>
        </div>
        <div class="cart_item_exit_button" @click="toogleItemMobileButton">X</div>
      </div>        
      </div>
      </article> -->

<!-- <CatalogProductCart></CatalogProductCart>-->

<!-- фывфывфы -->
<!-- 
    </div>
    <template #nextButton="defaultProps">
      <SfButton
        v-bind="defaultProps"
        class="absolute z-10 bg-white right-4 md:block item_next"
        square
      >
        <SfIconChevronRight />
      </SfButton>
    </template>
                  </SfScrollable>
        </div>
      </div>
    </section>
 -->

    <!-- <section>
      <div class="documents_lists">
        <div class="brand_items_layout">
          <h2>Документы</h2>
        </div>
          <div class="document">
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
          </div>
      </div>
    </section> -->



    </div>


  </div>
      <section class="content" style="width: calc(100% - 29px)!IMPORTANT;margin: 0px auto 40px auto">
      <h2 style="font-size: 30px;font-weight: 700;margin: 0px 0px 40px">Документы</h2>
      <div class="documents_lists">
        <div class="document" v-for="docs in grouped_documents" :key="docs?.id">
          <div class="ducument_title">
            <span>{{ docs?.category?.name }}</span>
            <button class="button" @click="downloadDocuments(docs)">Скачать документы</button>
          </div>
          <div class="button_list">
             <!-- download="docdoc?.document" -->
            <a :href="docdoc?.document" target="_blank" rel="noopener noreferrer" class="priceButton" v-for="docdoc in docs.documents">
   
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
 <IndexGiveLead></IndexGiveLead>

</template>

<script lang="ts" setup>
import {
  SfLink,
  SfButton,
  SfIconFavorite,
  SfIconChevronLeft,
  SfIconChevronRight,
  SfScrollable,
} from '@storefront-ui/vue';
import { API, apiConfig } from '~/api/api';

import axios from 'axios';
const router = useRoute();
const slug = router.params.slug;
const brand = ref();
const items = ref([]);

const FecthBrand = async function(){
  try{
    const response = await axios.get(`${apiConfig.brands}${slug}`)
    brand.value = response.data;
    brand_items()
  } catch(error){
    alert('Неполадки с сетью, перезагрузите страницу')
  }
}
const sorted_items = ref([])
const no_sorted_items = ref([])
async function brand_items() {
  try {
    const response = await axios.post(apiConfig.get_products, {
      brands: brand.value.name
    });

    if (response.data.results) {
      // 1. Группируем товары по категориям
      const groupedByCategory = response.data.results.reduce((acc, product) => {
        product.category.forEach(category => {
          if (!acc[category.id]) {
            acc[category.id] = {
              category,
              items: []
            };
          }

          acc[category.id].items.push({
            ...product,
            originalCategory: category
          });
        });
        return acc;
      }, {});

      // 2. Преобразуем в массив и сортируем
      sorted_items.value = Object.values(groupedByCategory)
        .sort((a, b) => a.category.name.localeCompare(b.category.name));
    }
      filter_documents();
  } catch (error) {
    console.error('Ошибка при загрузке товаров:', error);
    // Тут можно добавить уведомление для пользователя
  }
}


// async function brand_items(){
//   try{
//     const response = await axios.post(apiConfig.get_products, {
//       brands: brand.value.name
//     })
//     if (response.data){
//       items.value = response.data;
//     }
//   } catch(error){}
// }

// brand_items()


const products = Array.from(Array(10), (_, i) => ({
  id: i.toString(),
  name: 'Кирпич полнотелый рядовой М-150, красный',
  price: '$2,345.99',
  img: {
    src: 'https://storage.googleapis.com/sfui_docs_artifacts_bucket_public/production/sneakers.png',
    alt: 'White sneaker shoe',
  },
}));


const groupedItems = computed(() =>{
    const grouped = {};
      items.value.forEach(item => {
        const categoryIds = item.category; // получаем категории товара
        categoryIds.forEach(categoryId => {
          if (!grouped[categoryId]) {
            grouped[categoryId] = {
              name: `Название категории ${categoryId}`,
              products: []
            };
          }
          grouped[categoryId].products.push(item);
        });
      });
    return grouped;
});





//@ts-nocheck
const mobileButton = ref(false);

function toogleItemMobileButton(){
  mobileButton.value = !mobileButton.value;
}




const maxCount = ref(0);
const minCount = ref(0)
const count = ref(1);

function increment() {
  count.value++;
  // if (count.value < maxCount.value) {
  //   count.value++;
  // }
}

function decrement() {

  if (count.value < 2) {
    return
  }
  else{
    count.value--;
  }
}












//@ts-nocheck
const product = ref({
    id: 4,
    title: 'asdasdas',
    colors: ['зеленый', 'голубой', 'серый', 'белый'],
    image: '/item_color.png'
  })

const selectedColor = ref(null);

onMounted(async () => {
  await brand_items();
  FecthBrand();
  if (product.value.colors.length > 0) {
    selectedColor.value = product.value.colors[0]; // Устанавливаем первый цвет активным
  }

});
const selectColor = (color) => {
  selectedColor.value = color;
};
const buyProduct = () => {
  if (selectedColor.value) {
    //console.log('Выбранный цвет:', selectedColor.value);
    // Здесь вы можете отправить выбранный цвет на сервер
  } else {
    alert('Пожалуйста, выберите цвет перед покупкой.');
  }
};









const documents = ref([]);
const man = ref(null); // Инициализация как null
const cat = ref(null); // Инициализация как null
const mans = ref([]);
const cats = ref([]);
const filtered_documents = ref([]);
const grouped_documents = ref([]); // Для хранения сгруппированных документов
const get_documents = async () => {
  try {
    const res = await axios.get(apiConfig.documents);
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
      // Заполнение списка категорий без дубликатов
      const categories = documents.value.map(el => ({
        id: el.category.id,
        name: el.category.name
      }));
      cats.value = categories.filter((category, index, self) => 
        index === self.findIndex(c => c.id === category.id)
      );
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



const filter_documents = async () => {
  man.value = brand.value.id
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




.brands_sections section:first-child{
  position: static;
  /* top:125px; */
  margin: 125px auto auto auto;
}

.brands_sections section{
  position: static;
  top: 0px;
  /* top: -125px; */
  margin: 0px auto auto auto;
}
.brands_sections section:last-child{
  position: static;
  /* top: -125px; */
  position: static;
  /* margin-top: -340px; */
  /* margin-bottom: 90px; */
    margin: 0px auto auto auto;
}
.page_title{
  width: 100%;
  margin: 40px 0px 20px 0px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.page_title h1{
  font-size: 40px;
  font-weight: 700;
  margin: 0px 0px 10px 0px;
}
.page_title p{
  font-size: 20px;
  margin: 0px 0px 10px 0px;
}

.brand{
  padding: 20px 20px 20px 20px;
  background-color: #FFFFFF;
  border-radius: 5px;
  overflow: hidden;
}
.brand img{
  width: 100%;
  max-width: 264px;
  height: 100%;
  max-height: 45px;
  object-fit: cover;
}

.brand_items_layout{
  width: 100%;
  flex-direction: column;
  display: flex;
  margin: 0px 0px 0px 0px;
  position: relative;
}
.brand_items_layout h2{
  font-size: 27px;
  font-weight: 700;
  margin: 0px 0px 40px 0px;
  margin: 0px 0px 15px 0px;
  width: 100%;
  display: flex;
}






.product-cart{
  background-color: #FFFFFF;
}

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
  }

  && select{
    padding: 15px 15px 15px 15px;
    border-radius: 5px;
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
}
.document{
  background-color: #FFFFFF;
  padding: 20px 30px 20px 30px;
  border-radius: 5px;
  width: 49%;
  margin: 0px 0px 2% 0px;
  overflow: hidden;
}
.document .priceButton{
  margin: 10px auto 0px auto;
  width: 100%;
  min-width: max-content;
  display: flex;
  align-items: center;
  border-radius: 5px;
  height: 50px;
  background-color: #CE2E411A;

  svg{
    margin: 0px 10px 0px 0px;
  }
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

















.item_count{
  display: flex;
  justify-content: space-between;
  font-size: 20px;
  font-weight: 700;
  width: 100px;
  align-items: center;
  gap: 10px;
  border: 1px solid #f0f0f0;
  padding: 5px 10px 5px 10px;
  border-radius: 5px;
  && input{
    width: max-content;
    min-width: max-content;
    width: 35px;
    min-width: auto;
    padding: 0px;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    line-height: 0;
    position: relative;
    left: 9px;
    font-weight: 500;
    font-size: 20px;
  }
  && span{
    color: #CE2E41;
    font-weight: 700;
    z-index: 15;
  }
}
.item_pay_action{
  display: flex;
  gap: 10px;
  align-items: stretch;
  margin: 20px auto 20px auto;

  && input{
    font-size: 15px;
    max-width: max-content;
  }
  
  && button{
    max-width: max-content;
    padding: 0px 25px 0px 25px;
    display: flex!IMPORTANT;
  }
}

.item_pay_action .fill-current{
  color: #CE2E41;
}

.item_price{
  margin: 0px 0px 15px 0px;
}

.item_price_input{
  border: 1px solid #F0F0F0!IMPORTANT;
  align-items: center!IMPORTANT;
  display: flex!IMPORTANT;
  justify-content: center;
  border-radius: 5px;
}

.item_social_number{
  display: flex;
  align-items: center;
  min-width: max-content;
}
.item_info_link{
  && a{
    color: #CE2E41;
  }
}
/* .index-tab{
  position: relative;
} */
.item_color_list{
  display: flex;
  gap: 10px;
  width: 100%;
  padding: 0px 0px 0px 0px;
  flex-direction: column;
  border-bottom: 1px solid #f0f0f0;
  border-bottom: 1px solid #FFFFFF;
  margin: 0px 0px 0px 0px;
  visibility: hidden;
  display: none;

  && img{
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  && span{
    width: 25px;
    height: 25px;
    font-size: 14px;
    margin: 0;
  }
}

.mobile_item_button{
  display: none;
}

.iten_list_layout{
  display: flex;
  gap: 10px;
  width: 100%;
  padding: 0px 0px 0px 0px;
}
.iten_list_layout span{
  border-radius: 5px;
  cursor: pointer;
  padding: 2px;
}
.iten_list_layout span.active{
  outline: 2px solid #CE2E41;
}




/* article:hover{


} */

.item_layer{
  position: relative;
  width: 100%;
  min-height: 515px;
  height: max-content;
}
.item{
  background-color: #FFFFFF;
  height:515px;
  display: flex;
}
.item_layer:hover .item{
  position: absolute;
  height: max-content;
  width: 100%;
  top: 0;
  background-color: #FFFFFF;
}

@media (min-width: 979px){


  article{
    position: relative;
    width: 100%;
    min-height: 500px;
    height: max-content;
  }
  article:hover .product-cart{
    position: absolute;
    width: 100%;
    z-index: 115;
    background-color: #FFFFFF;
    box-shadow: 0px 0px 20px 0px #00000020;
    overflow: hidden;
    height: max-content;
  }

  .item_pay_action{
  display: none;
}

article:hover .item_pay_action{
  display: flex;
}

.product-cart:hover .item_color_list{
  visibility: visible;
  display: flex;
}

.product-cart:hover{
  && button{
    display: none;
  }
}
}

.product-cart{
  padding: 25px 25px 25px 25px;
  width: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  border: 1px solid #F0F0F0;
  border-radius: 1cqmax;
  position: relative;

  && button{
    width: max-content;
    padding: 15px;
    
    svg{
      margin: 0 auto;
    }
  }
}


.item_action{
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
}

.product-cart img{
  width: auto;
  height: 159px;
  object-fit: contain;
  margin: 0px 0px 20px 0px;
}

.product-cart svg{
  position: absolute;
  left: 15px;
  top: 15px;
}

.product-cart h2{
  font-size: 18px;
  font-weight: 500;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  line-clamp: 2;
  -webkit-box-orient: vertical;
  text-overflow: ellipsis;
  overflow: hidden;
  /* white-space: nowrap; */
  width: 100%;
  margin: 0px 0px 5px 0px;
}

dl{
  display: flex;
  width: 100%;

dd{
    width: 50%;
  }

dl{
    width: 50%;
  }
}

.cart_list dd{width: 50%;}
.cart_list dl{width: 50%;}
.item_list_value_key{
  display: flex;
  justify-content: space-between;
  flex-direction: column;
  margin: 0px 0px 20px 0px;
}
.item_list_value_key ul{
  display: flex;
  flex-direction: column;
}
.item_list_value_key li{
  width: 100%;
  display: flex;
  align-items: center;
}
.item_key{
  min-width: 50%!IMPORTANT;
  font-size: 13px;
  min-width: max-content;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.item_value{
  min-width: 50%!IMPORTANT;
  font-size: 13px;
  min-width: max-content;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

button{
  svg{
    position: static!IMPORTANT;
    top: 0px!IMPORTANT;
  }
}

.item_price{
  display: flex;
  margin: 0px 0px 20px 0px;
  flex-direction: column;
}

.item_price span{
  font-size: 15px;
  text-decoration: line-through;
}

.price{
  font-size: 25px;
  font-weight: 700;
  color: #CE2E41;
}


.product-cart .active{
  position: relative;
  width: 100%;
  z-index: 115;
  background-color: #FFFFFF;
  box-shadow: none
}

.cart_item_exit_button{
  display: none;
}

@media (max-width: 1320px){
  .item_pay_action{
    flex-wrap: wrap;
  }
}

@media (max-width: 979px){
  .brand_items_layout h2{
    margin: 0px 0px 0px 0px;
    padding: 0px 0px 0px 0px;
  }
  .brands_sections{
  
}

.brands_sections {
  && section{
    top: 50px;
    position: static;
    margin: 50px 0px 0px 0px;
  }
  && section:first-child{
  top: 50px;
  }
  && section:last-child{
    top: 50px;
    position: static;
  }
}
  .item_price button{
    display: flex!IMPORTANT;
  }
  /* .mobile_item_button{
    display: flex!IMPORTANT;
  } */

  .mobile_item_button{
    display: none!IMPORTANT;
  }
    /* article:hover{
    .product-cart{
    position: relative;
    width: 100%;
    z-index: 115;
    background-color: #FFFFFF;
    box-shadow: none
  }

  button{
      display: flex!IMPORTANT;
    }
    } */

    .product-cart:hover{
      && button{
        display: flex;
      }
    }
  .item_pay_action{
      display: none;
    }
  .item_info_link{
    display: none;
  }
  .item_actions.active{
  position: fixed;
  bottom: 60px;
  box-shadow:0px -15px 25px 0px #00000020!IMPORTANT;
  width: 100%;
  left: 0;
  right: 0;
  padding: 50px 20px 20px 20px;
  height: 70dvh;
  z-index: 9999;

  && button{display: none;}
  }
  .active .item_pay_action{
    display: flex;
  }
  .active .item_info_link{
    display: flex;
    flex-direction: column;
  }
 .active .item_color_list{
  visibility: visible;
  display: flex;
} 
.active .item_count.item_count input{left: 0px;}
}

.active .cart_item_exit_button{
  position: absolute;
  right: 25px;
  top: 25px;
  cursor: pointer;
  font-size: 25px;
  display: flex;
}







@media (min-width: 979px){
.item_preview{
  top: 35%;
  z-index: 999;
}
.item_next{
  top: 35%;
  z-index: 999;  
}
}


.item_preview{
  position: absolute;
  left: -1.0rem;
  color: #272727;
}
.item_next{
  position: absolute;
  right: -1.0rem;
  color: #272727;
}
.item_next:hover{
  background-color: #CE2E41;
  color: #FFFFFF;
}
.item_preview:hover{
  background-color: #CE2E41;
  color: #FFFFFF;
}

@media (max-width: 979px){
  .page_title{

  }
  .page_title h1{
    font-size: 25px!IMPORTANT;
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
  .brands_sections section:first-child{
    margin: 70px 0px 0px 0px;
  }
  .brands_sections section:last-child{
    margin: 40px 0px 40px 0px;
    .brand_items_layout{
      margin: 0px 0px 20px 0px;
    }
  }
  .document{
    width: 100%;
    padding: 20px 20px 20px 20px;
    flex-direction: column;
  }
  .ducument_title{
    flex-direction: column;
    align-items: flex-start;
    padding: 0px 0px 0px 0px;
    gap: 20px;
  }
  .page_title{
    flex-direction: column;
    justify-content: flex-start;
    align-items: flex-start;
  }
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
  .document .priceButton{
    display: flex!IMPORTANT;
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