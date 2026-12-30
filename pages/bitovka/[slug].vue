
<template>
  <div class="no-select">
      <Head>
        <Title>ГК ПОЛЮС | {{ product_item?.name }}</Title>
        <Meta name="description" :content="product_item?.name" />
      </Head>
    <nav class="content" style="padding: 0px 0px 0px 0px;width: 100%;width: calc(100% - 29px);display: flex;align-items: center;">
            
        <svg style="    height: max-content;
    width: 30px;min-width: 30px;max-width: 30px;
    border: 2px solid #000000;
    border-radius: 50px;padding: 4px;
    margin: 0px 20px 0px 0px;cursor: pointer;"   @click="goBack" fill="#000000" width="64px" height="64px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g data-name="Layer 2"> <g data-name="arrow-ios-back"> <rect width="24" height="24" transform="rotate(90 12 12)" opacity="0"></rect> <path d="M13.83 19a1 1 0 0 1-.78-.37l-4.83-6a1 1 0 0 1 0-1.27l5-6a1 1 0 0 1 1.54 1.28L10.29 12l4.32 5.36a1 1 0 0 1-.78 1.64z"></path> </g> </g> </g></svg>
    <ol class="breadcrumb">
      <li>
        <NuxtLink to="/">Главная</NuxtLink>
        
      </li>



            <!-- <li>
        <NuxtLink to="/catalog">Каталог</NuxtLink>
        
      </li> -->
      <li><NuxtLink to="/bitovki">Бытовки</NuxtLink></li>
      <li>
        <span>{{ product_item?.name }}</span>
      </li>
    </ol>
  </nav>
    <section class="content item_title" v-if="!pinding">
      <h1>
        <div style="display: flex;align-items: center;">
          
<!--       
        <svg style="    height: max-content;
    width: 30px;min-width: 30px;max-width: 30px;
    border: 2px solid #000000;
    border-radius: 50px;padding: 4px;
    margin: 5px 20px 0px 0px;cursor: pointer;" @click="router.back()" fill="#000000" width="64px" height="64px" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><g id="SVGRepo_bgCarrier" stroke-width="0"></g><g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g><g id="SVGRepo_iconCarrier"> <g data-name="Layer 2"> <g data-name="arrow-ios-back"> <rect width="24" height="24" transform="rotate(90 12 12)" opacity="0"></rect> <path d="M13.83 19a1 1 0 0 1-.78-.37l-4.83-6a1 1 0 0 1 0-1.27l5-6a1 1 0 0 1 1.54 1.28L10.29 12l4.32 5.36a1 1 0 0 1-.78 1.64z"></path> </g> </g> </g></svg> -->

        {{product_item?.name}}
  </div>

        <div class="item_nav_info">
          <div class="item_article" style="display: flex;flex-direction: column;gap: 9px;">
          <!-- Артикул товара:  -->
            Артикул:
          <span>
        {{product_item?.article}}
          </span>
    
        </div>    

        <button class="items_social" style="display: flex;flex-direction: column;gap: 7px;justify-content: flex-start;align-items: flex-start;">
        <!-- <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M15 13.4335C14.3667 13.4335 13.8 13.6835 13.3667 14.0752L7.425 10.6169C7.46667 10.4252 7.5 10.2335 7.5 10.0335C7.5 9.83353 7.46667 9.64186 7.425 9.45019L13.3 6.0252C13.75 6.44186 14.3417 6.70019 15 6.70019C16.3833 6.70019 17.5 5.58353 17.5 4.2002C17.5 2.81686 16.3833 1.7002 15 1.7002C13.6167 1.7002 12.5 2.81686 12.5 4.2002C12.5 4.4002 12.5333 4.59186 12.575 4.78353L6.7 8.20853C6.25 7.79186 5.65833 7.53353 5 7.53353C3.61667 7.53353 2.5 8.65019 2.5 10.0335C2.5 11.4169 3.61667 12.5335 5 12.5335C5.65833 12.5335 6.25 12.2752 6.7 11.8585L12.6333 15.3252C12.5917 15.5002 12.5667 15.6835 12.5667 15.8669C12.5667 17.2085 13.6583 18.3002 15 18.3002C16.3417 18.3002 17.4333 17.2085 17.4333 15.8669C17.4333 14.5252 16.3417 13.4335 15 13.4335Z" fill="#CE2E41"/>
        </svg> -->

        <!-- Поделится в соц. сетях  -->
        Поделиться
        <div style="display: flex;gap: 9px;">
        <NuxtLink target="_blank" rel="noopener noreferrer nofollow" :to="`https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent('Посмотри это!')}`">

  
          <svg data-v-35616072="" width="20" height="20" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect data-v-35616072="" width="30" height="30" rx="5" fill="#2AABEE"></rect><path data-v-35616072="" fill-rule="evenodd" clip-rule="evenodd" d="M6.78977 14.8414C11.1626 12.9363 14.0785 11.6803 15.5374 11.0734C19.7031 9.34081 20.5687 9.03983 21.1329 9.02989C21.257 9.02771 21.5344 9.05846 21.7141 9.20429C21.8659 9.32742 21.9076 9.49376 21.9276 9.6105C21.9476 9.72725 21.9725 9.9932 21.9527 10.201C21.7269 12.5729 20.7502 18.3287 20.2533 20.9852C20.043 22.1093 19.629 22.4862 19.2281 22.5231C18.3571 22.6033 17.6956 21.9474 16.8519 21.3944C15.5317 20.529 14.7859 19.9903 13.5044 19.1458C12.0235 18.1698 12.9835 17.6335 13.8275 16.7568C14.0484 16.5274 17.8864 13.0365 17.9607 12.7198C17.9699 12.6802 17.9786 12.5326 17.8909 12.4546C17.8032 12.3766 17.6737 12.4033 17.5803 12.4245C17.4479 12.4546 15.3389 13.8485 11.2532 16.6065C10.6546 17.0175 10.1123 17.2178 9.62652 17.2073C9.09094 17.1958 8.0607 16.9045 7.29483 16.6556C6.35545 16.3502 5.60886 16.1888 5.67387 15.6702C5.70773 15.4001 6.0797 15.1238 6.78977 14.8414Z" fill="white"></path></svg>

        </NuxtLink>
        <NuxtLink target="_blank" rel="noopener noreferrer nofollow" :to="`https://api.whatsapp.com/send?text=${encodeURIComponent(currentUrl)}`">

          <svg data-v-35616072="" width="20" height="20" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect data-v-35616072="" width="30" height="30" rx="5" fill="#2CD44A"></rect><path data-v-35616072="" d="M15.256 7.11865H15.2522C11.0468 7.11865 7.62695 10.5394 7.62695 14.7458C7.62695 16.4142 8.16467 17.9606 9.07897 19.2162L8.12844 22.0497L11.0601 21.1125C12.2661 21.9115 13.7048 22.3729 15.256 22.3729C19.4614 22.3729 22.8812 18.9512 22.8812 14.7458C22.8812 10.5404 19.4614 7.11865 15.256 7.11865ZM19.694 17.8891C19.51 18.4087 18.7797 18.8396 18.1972 18.9655C17.7987 19.0503 17.2781 19.118 15.5258 18.3915C13.2844 17.4629 11.8409 15.1853 11.7284 15.0375C11.6207 14.8897 10.8227 13.8315 10.8227 12.737C10.8227 11.6425 11.3785 11.1095 11.6026 10.8807C11.7866 10.6929 12.0907 10.6071 12.3825 10.6071C12.4768 10.6071 12.5617 10.6119 12.638 10.6157C12.862 10.6252 12.9745 10.6386 13.1223 10.9923C13.3063 11.4356 13.7544 12.5301 13.8078 12.6426C13.8621 12.7551 13.9165 12.9076 13.8402 13.0554C13.7687 13.208 13.7058 13.2756 13.5933 13.4053C13.4808 13.535 13.374 13.6341 13.2615 13.7733C13.1585 13.8944 13.0422 14.0241 13.1719 14.2481C13.3015 14.4674 13.7496 15.1986 14.4094 15.7859C15.2607 16.5439 15.951 16.786 16.1979 16.889C16.3819 16.9653 16.6012 16.9471 16.7356 16.8041C16.9063 16.6201 17.117 16.3151 17.3315 16.0147C17.4841 15.7993 17.6766 15.7726 17.8788 15.8488C18.0847 15.9203 19.1744 16.459 19.3985 16.5706C19.6225 16.6831 19.7703 16.7365 19.8246 16.8308C19.878 16.9252 19.878 17.3685 19.694 17.8891Z" fill="white"></path></svg>

        </NuxtLink>
        </div>
      </button>
        </div>
      </h1>
    </section>
    
    <div class="content item_content_layout_page" v-if="!pending">







      <div class="bitovka_content">
        <div class="bytovka_left">
          <div class="item_galery w-full max-h-[600px]">
            <!-- ===== DESKTOP (вертикальные превью слева) ===== -->
            <div class="relative hidden md:flex w-full aspect-[4/4]">
              <!-- Thumbnails слева -->
              <SfScrollable
                ref="thumbsRef"
                class="items-center w-[100px] [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]"
                direction="vertical"
                :active-index="activeIndex"
                :previous-disabled="activeIndex === 0"
                :next-disabled="activeIndex === product_item?.images.length - 1"
                buttons-placement="floating"
              >
                <button
                  v-for="(imageThumbSrc, index) in product_item?.images"
                  :key="`thumb-${index}`"
                  type="button"
                  :aria-current="activeIndex === index"
                  :class="`md:w-[78px] relative shrink-0 pb-1 mx-2 -mb-2 border-b-4 snap-start cursor-pointer ${
                    activeIndex === index ? 'border-primary-700' : 'border-transparent'
                  }`"
                  @mouseover="activeIndex = index"
                  @focus="activeIndex = index"
                >
                  <img
                    class="border border-neutral-200"
                    width="78"
                    height="78"
                    :src="imageThumbSrc?.image"
                    :alt="imageThumbSrc?.name"
                    :title="imageThumbSrc?.name"
                  />
                </button>
              </SfScrollable>

              <!-- Большое изображение -->
              <SfScrollable
                class="w-full h-full [&::-webkit-scrollbar]:hidden"
                :active-index="activeIndex"
                direction="vertical"
                wrapper-class="h-full m-auto"
                is-active-index-centered
                buttons-placement="none"
                :drag="{ containerWidth: true }"
                @on-drag-end="onDragged"
              >
                <div
                  v-for="(imageSrc, index) in product_item?.images"
                  :key="`big-${index}`"
                  class="flex justify-center h-full basis-full shrink-0 grow snap-center"
                >
                  <img
                    :aria-hidden="activeIndex !== index"
                    class="object-cover w-auto h-full"
                    :src="imageSrc?.image"
                    :alt="imageSrc?.name"
                    :title="imageSrc?.name"
                  />
                </div>
              </SfScrollable>
            </div>

            <!-- ===== MOBILE (превью снизу, горизонтальный свайп) ===== -->
            <div class="relative flex flex-col md:hidden w-full aspect-[4/4]">
              <!-- Большое изображение -->
              <SfScrollable
                class="w-full h-full [&::-webkit-scrollbar]:hidden"
                :active-index="activeIndex"
                direction="horizontal"
                wrapper-class="h-full m-auto"
                is-active-index-centered
                buttons-placement="none"
                :drag="{ containerWidth: true }"
                @on-drag-end="onDragged"
              >
                <div
                  v-for="(imageSrc, index) in product_item?.images"
                  :key="`big-mobile-${index}`"
                  class="flex justify-center h-full basis-full shrink-0 grow snap-center"
                >
                  <img
                    :aria-hidden="activeIndex !== index"
                    class="object-cover w-auto h-full"
                    :src="imageSrc?.image"
                    :alt="imageSrc?.name"
                    :title="imageSrc?.name"
                  />
                </div>
              </SfScrollable>

              <!-- Превью снизу 
              <SfScrollable
                class="flex w-full mt-2 [&::-webkit-scrollbar]:hidden"
                direction="horizontal"
                :active-index="activeIndex"
                buttons-placement="none"
              >
                <button
                  v-for="(imageThumbSrc, index) in product_item?.images"
                  :key="`thumb-mobile-${index}`"
                  type="button"
                  :aria-current="activeIndex === index"
                  :class="`w-[60px] h-[60px] shrink-0 mx-1 border-b-2 snap-start ${
                    activeIndex === index ? 'border-primary-700' : 'border-transparent'
                  }`"
                  @click="activeIndex = index"
                >
                  <img
                    class="border border-neutral-200 object-cover w-full h-full"
                    :src="imageThumbSrc?.image"
                    :alt="imageThumbSrc?.name"
                  />
                </button>
              </SfScrollable>-->
            </div>
          </div>   
          

                <div class="item_offer_layout">
        <div class="price_layout">

      
          <div class="item_price"><div class="price" style="font-size: 25px!IMPORTANT;font-weight: 700;color: #CE2E41!IMPORTANT;">
             <span style="font-size: 25px!IMPORTANT;font-weight: 700;color: #CE2E41!IMPORTANT;">
              <!-- {{total_price}} руб. -->
              <!-- {{ displayedPrice }} руб. -->
              {{formatPrice(displayedPrice)}} руб.
            </span>
            </div><span style="text-decoration: line-through;"> 
              
              <!-- {{price}} руб. -->
            {{formatPrice(price)}} руб.
            </span>
          </div>

          <!-- Кнопки -->
          <div class="price-buttons">
            <!-- Всегда -->
            <div
              class="item_price_dymanic_yes"
              :class="{ active: selectedKey === 'base' }"
              @click="selectBase"
            >
              Цена за штуку
            </div>

            <!-- Динамические  -->
            <!-- recommendations -->
             <!-- {{product_item?.prices}} -->
            <div
              v-for="p in altPrices"
              :key="p?.id"
              class="item_price_dymanic_yes"
              :class="{ active: selectedKey === p?.id }"
              @click="selectAlt(p)"
            >
              {{ p?.name }}
            </div>
          </div>
            </div>
            
            <p style="margin: 0px 0px 20px 0px;color: #777777;">Цена обновляется при изменении конфигурации</p>

          <div class="item_pay_action">

            <div class="inline-flex flex-col items-center item_price_input">
                <div class="item_count">
                  <span @click="decrement" style="cursor: pointer;">
                    <!-- - -->

<svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M2.5 10L17.5 10" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>


                  </span>
                    <input class="br-5 jc-c df tc-c no-select" type="number" :value="count" disabled>
                  <span @click="increment" style="cursor: pointer;">
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 1.5V16.5" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M1.5 9L16.5 9" stroke="#CE2E41" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                    
                    <!-- + -->
                  </span>
                </div>
            <!-- <div class="flex border border-neutral-300 rounded-md">
              <SfButton
                variant="tertiary"
                :disabled="count <= min"
                square
                class="rounded-r-none"
                :aria-controls="inputId"
                aria-label="Decrease value"
                @click="dec()"
              >
                <SfIconRemove />
              </SfButton>
              <input
                :id="inputId"
                v-model="count"
                type="number"
                class="appearance-none mx-2 w-8 text-center bg-transparent font-medium [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-inner-spin-button]:display-none [&::-webkit-inner-spin-button]:m-0 [&::-webkit-outer-spin-button]:display-none [&::-webkit-outer-spin-button]:m-0 [-moz-appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none disabled:placeholder-disabled-900 focus-visible:outline focus-visible:outline-offset focus-visible:rounded-sm"
                :min="min"
                :max="max"
                @input="handleOnChange"
              />
              <SfButton
                variant="tertiary"
                :disabled="count >= max"
                square
                class="rounded-l-none"
                :aria-controls="inputId"
                aria-label="Increase value"
                @click="inc()"
              >
                <SfIconAdd />
              </SfButton>
            </div> -->
            </div>

            <!-- <input class="br-5 jc-c df tc-c" type="number" value="1"> -->
            <!-- @click="add_to_cart_item" -->
          <button type="button" class="button no-select" style="background-color: #31AF47;height: 50px;" data-v-33c21f61=""  v-if="!productExists && !load_add_to_cart">
            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-33c21f61=""><path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white" data-v-33c21f61=""></path>
            </svg>
            Оставить заявку
          </button>


          <button type="button" class="button no-select" data-v-33c21f61="" v-if="load_add_to_cart">
             <img src="~/assets/img/90-ring-with-bg.svg" alt="" style="width: 20px;height: 20px;position: relative;top: 0px;">
          </button>

          <button type="button" class="button no-select" data-v-33c21f61="" @click="navigateTo('/cart')" v-if="productExists && !load_add_to_cart">
            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-33c21f61=""><path d="M17.0461 13C17.7961 13 18.4561 12.59 18.7961 11.97L22.3761 5.48C22.7461 4.82 22.2661 4 21.5061 4H6.70609L5.76609 2H2.49609V4H4.49609L8.09609 11.59L6.74609 14.03C6.01609 15.37 6.97609 17 8.49609 17H20.4961V15H8.49609L9.59609 13H17.0461ZM7.65609 6H19.8061L17.0461 11H10.0261L7.65609 6ZM8.49609 18C7.39609 18 6.50609 18.9 6.50609 20C6.50609 21.1 7.39609 22 8.49609 22C9.59609 22 10.4961 21.1 10.4961 20C10.4961 18.9 9.59609 18 8.49609 18ZM18.4961 18C17.3961 18 16.5061 18.9 16.5061 20C16.5061 21.1 17.3961 22 18.4961 22C19.5961 22 20.4961 21.1 20.4961 20C20.4961 18.9 19.5961 18 18.4961 18Z" fill="white" data-v-33c21f61=""></path>
            </svg>
            <!-- Убрать из корзины  @click="removeFromCartGo" -->
            Перейти в корзину
          </button>

          <!-- <button type="button" class="button bc-grey" data-v-33c21f61="">
            Быстрый заказ
          </button> -->
          </div>
          


          <p style="font-size: 14px;color: #272727;margin: 20px 0px 0px 0px;">После заказа менеджер свяжется для подтверждения</p>


          <!-- weqwedqwdasd -->
        </div>
          

                <div class="item_info_layer">
          <div class="item_info">
            <div class="item_info_layer_contacts">
                <div class="item_info_layer_contacts_links">   
                  <span>
                  Нашли дешевле? Сделаем скидку
                </span>
                <div class="item_social_number">
<svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M3.62 7.79C5.06 10.62 7.38 12.93 10.21 14.38L12.41 12.18C12.68 11.91 13.08 11.82 13.43 11.94C14.55 12.31 15.76 12.51 17 12.51C17.55 12.51 18 12.96 18 13.51V17C18 17.55 17.55 18 17 18C7.61 18 0 10.39 0 1C0 0.45 0.45 0 1 0H4.5C5.05 0 5.5 0.45 5.5 1C5.5 2.25 5.7 3.45 6.07 4.57C6.18 4.92 6.1 5.31 5.82 5.59L3.62 7.79Z" fill="#31AF47"/>
</svg>

                <number>
                  <NuxtLink to="tel:+${contacts?.phone}" @click="window.location.href = `tel:+${contacts?.phone}`;">
                    {{ contacts?.phone }}
                  </NuxtLink>
                </number>
              <NuxtLink to="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow">
                <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="30" height="30" rx="5" fill="#2AABEE"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M6.78977 14.8414C11.1626 12.9363 14.0785 11.6803 15.5374 11.0734C19.7031 9.34081 20.5687 9.03983 21.1329 9.02989C21.257 9.02771 21.5344 9.05846 21.7141 9.20429C21.8659 9.32742 21.9076 9.49376 21.9276 9.6105C21.9476 9.72725 21.9725 9.9932 21.9527 10.201C21.7269 12.5729 20.7502 18.3287 20.2533 20.9852C20.043 22.1093 19.629 22.4862 19.2281 22.5231C18.3571 22.6033 17.6956 21.9474 16.8519 21.3944C15.5317 20.529 14.7859 19.9903 13.5044 19.1458C12.0235 18.1698 12.9835 17.6335 13.8275 16.7568C14.0484 16.5274 17.8864 13.0365 17.9607 12.7198C17.9699 12.6802 17.9786 12.5326 17.8909 12.4546C17.8032 12.3766 17.6737 12.4033 17.5803 12.4245C17.4479 12.4546 15.3389 13.8485 11.2532 16.6065C10.6546 17.0175 10.1123 17.2178 9.62652 17.2073C9.09094 17.1958 8.0607 16.9045 7.29483 16.6556C6.35545 16.3502 5.60886 16.1888 5.67387 15.6702C5.70773 15.4001 6.0797 15.1238 6.78977 14.8414Z" fill="white"/>
              </svg>
            </NuxtLink>
              <NuxtLink to="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow">             
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="30" height="30" rx="5" fill="#2CD44A"/>
              <path d="M15.256 7.11865H15.2522C11.0468 7.11865 7.62695 10.5394 7.62695 14.7458C7.62695 16.4142 8.16467 17.9606 9.07897 19.2162L8.12844 22.0497L11.0601 21.1125C12.2661 21.9115 13.7048 22.3729 15.256 22.3729C19.4614 22.3729 22.8812 18.9512 22.8812 14.7458C22.8812 10.5404 19.4614 7.11865 15.256 7.11865ZM19.694 17.8891C19.51 18.4087 18.7797 18.8396 18.1972 18.9655C17.7987 19.0503 17.2781 19.118 15.5258 18.3915C13.2844 17.4629 11.8409 15.1853 11.7284 15.0375C11.6207 14.8897 10.8227 13.8315 10.8227 12.737C10.8227 11.6425 11.3785 11.1095 11.6026 10.8807C11.7866 10.6929 12.0907 10.6071 12.3825 10.6071C12.4768 10.6071 12.5617 10.6119 12.638 10.6157C12.862 10.6252 12.9745 10.6386 13.1223 10.9923C13.3063 11.4356 13.7544 12.5301 13.8078 12.6426C13.8621 12.7551 13.9165 12.9076 13.8402 13.0554C13.7687 13.208 13.7058 13.2756 13.5933 13.4053C13.4808 13.535 13.374 13.6341 13.2615 13.7733C13.1585 13.8944 13.0422 14.0241 13.1719 14.2481C13.3015 14.4674 13.7496 15.1986 14.4094 15.7859C15.2607 16.5439 15.951 16.786 16.1979 16.889C16.3819 16.9653 16.6012 16.9471 16.7356 16.8041C16.9063 16.6201 17.117 16.3151 17.3315 16.0147C17.4841 15.7993 17.6766 15.7726 17.8788 15.8488C18.0847 15.9203 19.1744 16.459 19.3985 16.5706C19.6225 16.6831 19.7703 16.7365 19.8246 16.8308C19.878 16.9252 19.878 17.3685 19.694 17.8891Z" fill="white"/>
              </svg>
            </NuxtLink> 
          </div>
                </div>            
                <!-- <div class="GiveAll">
                  <span>Нужен большой объем?</span>
                  <button @click="get_opt=true">Получить КП со сметой</button>
                </div>             -->
            </div>

            
            


            
             
              <!-- <div class="item_color_list">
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
              </div> -->
              <!-- <div class="delivery_layout">
            <div class="delivery_all">
              <span>Доставка</span>
              <ul>
                <li>
                  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.25 2H11.5V0.5H10V2H4V0.5H2.5V2H1.75C0.9175 2 0.2575 2.675 0.2575 3.5L0.25 14C0.25 14.825 0.9175 15.5 1.75 15.5H12.25C13.075 15.5 13.75 14.825 13.75 14V3.5C13.75 2.675 13.075 2 12.25 2ZM12.25 14H1.75V6.5H12.25V14ZM4.75 9.5H3.25V8H4.75V9.5ZM7.75 9.5H6.25V8H7.75V9.5ZM10.75 9.5H9.25V8H10.75V9.5ZM4.75 12.5H3.25V11H4.75V12.5ZM7.75 12.5H6.25V11H7.75V12.5ZM10.75 12.5H9.25V11H10.75V12.5Z" fill="#CE2E41"/>
                  </svg>


                  Москва и область: 1-2 дня</li>
                <li>
                  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12.25 2H11.5V0.5H10V2H4V0.5H2.5V2H1.75C0.9175 2 0.2575 2.675 0.2575 3.5L0.25 14C0.25 14.825 0.9175 15.5 1.75 15.5H12.25C13.075 15.5 13.75 14.825 13.75 14V3.5C13.75 2.675 13.075 2 12.25 2ZM12.25 14H1.75V6.5H12.25V14ZM4.75 9.5H3.25V8H4.75V9.5ZM7.75 9.5H6.25V8H7.75V9.5ZM10.75 9.5H9.25V8H10.75V9.5ZM4.75 12.5H3.25V11H4.75V12.5ZM7.75 12.5H6.25V11H7.75V12.5ZM10.75 12.5H9.25V11H10.75V12.5Z" fill="#CE2E41"/>
                  </svg>

                  Другие города: 3-7 дней</li>
              </ul>
            </div>
            <div class="self_delivery">
              <span>Самовывоз</span>
              <ul>
                <li>
                  <svg width="12" height="16" viewBox="0 0 12 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M6 0.5C3.0975 0.5 0.75 2.8475 0.75 5.75C0.75 9.6875 6 15.5 6 15.5C6 15.5 11.25 9.6875 11.25 5.75C11.25 2.8475 8.9025 0.5 6 0.5ZM6 7.625C4.965 7.625 4.125 6.785 4.125 5.75C4.125 4.715 4.965 3.875 6 3.875C7.035 3.875 7.875 4.715 7.875 5.75C7.875 6.785 7.035 7.625 6 7.625Z" fill="#CE2E41"/>
                  </svg>

                  со склада: Чехов, ул. Первая 1</li>
              </ul>
            </div>
              </div> -->
              </div>
          <!-- <div class="item_payment_info">
            <div class="payment_info br-5 df fd-c">
              <ul>
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <g clip-path="url(#clip0_101_10095)">
                  <path d="M11.7879 11.1653C12.0576 9.90622 13.2267 9.00692 14.5757 9.00692H17.0938V6.30897C17.0938 5.76938 16.7341 5.40967 16.1945 5.40967H0.906138C0.366548 5.40967 0.00683594 5.76938 0.00683594 6.30897V17.1008C0.00683594 17.6404 0.366548 18.0001 0.906138 18.0001H16.1945C16.7341 18.0001 17.0938 17.6404 17.0938 17.1008V14.4028H14.3959C12.7771 14.4028 11.4281 12.874 11.7879 11.1653Z" fill="#CE2E41"/>
                  <path d="M14.3959 10.8052C13.8563 10.8052 13.4966 11.1649 13.4966 11.7045C13.4966 12.2441 13.8563 12.6038 14.3959 12.6038H17.9931V10.8052H14.3959V10.8052Z" fill="#CE2E41"/>
                  <path d="M14.3961 0.912985C14.3961 0.283477 13.8565 -0.0762776 13.227 0.0136822L1.80566 3.61093H14.3961V0.912985Z" fill="#CE2E41"/>
                  </g>
                  <defs>
                  <clipPath id="clip0_101_10095">
                  <rect width="18" height="18" fill="white"/>
                  </clipPath>
                  </defs>
                  </svg>
                  <span>                  <title_pay_info>Любая оплата:</title_pay_info> наличка, расчетный счет, возврат НДС</span>

                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16.5553 4.63318C16.5338 4.15964 16.5338 3.70762 16.5338 3.25561C16.5338 2.88969 16.254 2.60987 15.888 2.60987C13.1975 2.60987 11.1526 1.83498 9.45216 0.177578C9.19387 -0.0591928 8.80642 -0.0591928 8.54813 0.177578C6.84768 1.83498 4.80283 2.60987 2.11225 2.60987C1.74633 2.60987 1.46651 2.88969 1.46651 3.25561C1.46651 3.70762 1.46651 4.15964 1.44499 4.63318C1.35889 9.15336 1.22974 15.3525 8.7849 17.957L9.00014 18L9.21539 17.957C16.749 15.3525 16.6414 9.17489 16.5553 4.63318ZM8.48355 10.8969C8.3544 11.0045 8.20373 11.0691 8.03153 11.0691H8.01001C7.83781 11.0691 7.66561 10.983 7.55799 10.8538L5.5562 8.63677L6.52481 7.77578L8.09611 9.51928L11.5831 6.20448L12.4656 7.15157L8.48355 10.8969Z" fill="#CE2E41"/>
                  </svg>
<span>                  <title_pay_info>Без посредников</title_pay_info>  Официальная продукция от дилера напрямую с заводов с документами качества</span>

                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M7 6V2L0 9L7 16V11.9C12 11.9 15.5 13.5 18 17C17 12 14 7 7 6Z" fill="#CE2E41"/>
                  </svg>
<span>                  <title_pay_info>Возврат неиспользуемых остатков</title_pay_info> без лишних вопросов</span>

                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.25 3H13.5V1.5H12V3H6V1.5H4.5V3H3.75C2.9175 3 2.2575 3.675 2.2575 4.5L2.25 15C2.25 15.825 2.9175 16.5 3.75 16.5H14.25C15.075 16.5 15.75 15.825 15.75 15V4.5C15.75 3.675 15.075 3 14.25 3ZM14.25 15H3.75V7.5H14.25V15ZM6.75 10.5H5.25V9H6.75V10.5ZM9.75 10.5H8.25V9H9.75V10.5ZM12.75 10.5H11.25V9H12.75V10.5ZM6.75 13.5H5.25V12H6.75V13.5ZM9.75 13.5H8.25V12H9.75V13.5ZM12.75 13.5H11.25V12H12.75V13.5Z" fill="#CE2E41"/>
                  </svg>
<span>                  <title_pay_info>Покупка в рассрочку</title_pay_info> для частных лиц. 
  
  
  
  
  
  
  
  
  
  
  
  
  

</span>

                </li>
              </ul>
            </div>
          </div> -->
  <!-- <NuxtLink to="">Подробнее</NuxtLink> -->
        </div>
        </div>
      <div class="bitovka_right">

        <div class="item_attributes_layer">
            <div class="item_complect">
              <button :class="{'active': tab_complectations}" @click="select_complect('tab_complectations')">Выбор комплектации</button>
              <button :class="{'active': tab_characteristics}" @click="select_complect('tab_characteristics')">Все характеристики</button>
              <button :class="{'active': tab_options}" @click="select_complect('tab_options')">Доп опции</button>
            </div>
            <div class="item_tab" v-show="tab_complectations">

            <h2>Измените комплектацию под себя</h2>











    <div v-for="(values, prop) in params" :key="prop" class="property-group">
      <h3>{{ prop }}</h3>
      <div class="buttons">
        <!-- <button
          v-for="value in values"
          :key="value"
          :class="{ active: currentSelection[prop] === value, disabled: !isAvailable(prop, value) }"
          :disabled="!isAvailable(prop, value)"
          @click="select(prop, value)"
        >
          {{ value }}
        </button> -->

        <button
  v-for="value in values"
  :key="value"
  :class="{
    active: currentSelection[prop] === value,
    disabled: !isAvailable(prop, value),
    invalid: existsInGroup(prop, value) && !isAvailable(prop, value)
  }"
  :title="!isAvailable(prop, value) ? 'Нет в таком сочетании' : ''"
  @click="select(prop, value)"
>
  {{ value }}
</button>


      </div>
    </div>







            <div
              class="attributes"
              v-for="attribute in product_item?.groups?.[0]?.group_attributes"
              :key="attribute?.id"
            >
              <h2>{{ attribute?.dynamic_parameter?.name }}</h2>
              <ul>
                <li class="attribute"           v-for="item in (groupCharacteristicMap[attribute.dynamic_parameter?.name] || [])"
                    :key="item.productId + '-' + item.value"
                    style="margin-right: 6px;"            :class="{ 'attribute--active': hasCurrentProductAttribute(attribute.dynamic_parameter?.name, item?.value, item?.unit) }">
                  <span

                  >
                    <NuxtLink
                      :to="`/product/${item?.slug}`"

                    >
                      {{ item?.value }} {{ item?.unit }}
                    </NuxtLink>
                  </span>
                </li>
              </ul>
            </div>
            <h2>В базовой комплектации все необходимое</h2>
            <div class="layer_complictation_info">
              <ul>
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#31AF47"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

Кровля из оцинкованного профлиста
                </li>
                <li><svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#31AF47"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>
Полы из прочной обрезной доски 25см
</li>
<li>
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#31AF47"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

Обшивка оцинкованным листом С8
</li>
              </ul>
              <ul>
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#31AF47"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>
Утепление минеральной ватой и обработка антисептиком
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#31AF47"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>
Усиленный каркас, швеллер 120x50, окрашен грунтом-эмалью
                </li>
                <li>
                  <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#31AF47"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

Деревянная дверь (снаружи обшита оцинкованным листом)
                </li>
              </ul>
            </div>

            </div>
            <div class="item_tab" v-show="tab_characteristics">

            
                        
                        <div class="item_short_characteristics" style="margin: 20px 0px 20px 0px;">
                          <span>Характеристики</span>
                          <dl>
                            <template v-for="(item, index) in product_item?.properties" :key="index">
                              <dd><b style="font-weight: 500;">{{item.property?.name}}</b></dd>
                              <dt>{{item?.value}} {{item.info?.name}}</dt>                  
                            </template>
                            <!-- <dt>Размер</dt>
                            <dd>200*80*46</dd>
                            <dt>Тип</dt>
                            <dd>Керамический</dd>
                            <dt>Вид</dt>
                            <dd>Полнотелый</dd>
                            <dt>Марка плотности</dt>
                            <dd>D500</dd>
                            <dt>Производитель</dt>
                            <dd>Липковский завод</dd> -->
                          </dl>
                          <!-- <button @click="scroll_characteristics">Все характеристики</button> -->
                        </div>

            </div>
            <div class="item_tab" v-shop="tab_options"></div>


        </div>


  <section class="why-section">
    <div class="container">

      <div class="why-grid">

        <!-- Карточка -->
        <div class="why-card">
          <div class="icon">
            <img src="~/assets/img/icons/shield.svg" alt="shield">
          </div>
          <div>
            <h3>Выполняем нестандартные заказы без наценки</h3>
            <p>без наценки</p>
          </div>
        </div>

        <div class="why-card">
          <div class="icon">
            <img src="~/assets/img/icons/screw.svg" alt="screw">
          </div>
          <div>
            <h3>Собираем на участке</h3>
            <p>даже в самых труднодоступных местах</p>
          </div>
        </div>

        <div class="why-card">
          <div class="icon">
            <img src="~/assets/img/icons/wallet.svg" alt="wallet">
          </div>
          <div>
            <h3>Любая оплата</h3>
            <p>наличка, расчетный счет, рассрочка, возврат НДС</p>
          </div>
        </div>

      </div>

    </div>
  </section>
      </div>
      </div>

          <section class="request-banner">
    <div class="container">

      <div class="banner-content">

        <!-- Левая часть -->
        <div class="banner-text">
          <h2>Нужна бытовка под индивидуальные требования?</h2>

          <p class="banner-sub">
            <span class="check">✔</span>
            Оставьте заявку, свяжемся в течение 30 минут и рассчитаем стоимость
          </p>
        </div>

        <!-- Правая часть -->
        <button class="banner-btn">
          Отправить заявку
          <span class="arrow">➜</span>
        </button>

      </div>

    </div>
  </section>

            <CatalogStandardModules />



      <div class="bitovka_page_layer">



        
      </div>
      

      <div class="item_layout">
      <div class="item_layout_content">


  
      </div>
    </div>

    </div>

            <img src="~/assets/img/spiner_site.gif" alt="" v-else="pending" style="display: flex;margin: 250px auto 250px auto;width: 150px;height: 150px;object-fit: contain;">

  </div>

  <div class="ProductLayerSettings">

    
    <div class="content">
                <Tabs value="0">
    <TabList>
        <Tab value="0">Описание и характеристики</Tab>
        <Tab value="1" v-if="product_item?.documents?.length > 0">Документы</Tab>
        <Tab value="2">Доставка и оплата</Tab>
        <!-- <Tab value="3" @click="navigateTo('/why')">Как купить</Tab> -->
        <!-- <Tab value="3" @click="scrollToWhy">Как купить</Tab> -->
                <div class="item_help"  @click="scrollToWhy" style="    height: 50px;
    border-radius: 5px;
    padding: 20px 20px 20px 20px ! IMPORTANT;
    display: flex;
    align-items: center;
    font-weight: 700!IMPORTANT;
    margin: 0px 10px 0px 0px ! IMPORTANT;
    background-color: #F0F0F0 ! IMPORTANT;
    border: none ! IMPORTANT;font-weight: 700;cursor: pointer;    background-color: #F0F0F0 ! IMPORTANT;">Как купить</div>
        <div class="item_help" @click.stop.prevent="price_list=true" style="    height: 50px;
    border-radius: 5px;
    padding: 20px 20px 20px 20px ! IMPORTANT;
    display: flex;
    align-items: center;
    font-weight: 700!IMPORTANT;
    margin: 0px 10px 0px 0px ! IMPORTANT;
    background-color: #F0F0F0 ! IMPORTANT;
    border: none ! IMPORTANT;font-weight: 700;cursor: pointer;    background-color: #F0F0F0 ! IMPORTANT;">Помощь в подборе</div>
    </TabList>
    <TabPanels>
        <TabPanel value="0">
            <p class="m-0 tabs_content">
              <div class="tab_content">
                      <div class="product_description" v-if="product_item?.content">
        <h2>Описание</h2>
        <div class="vhtml" v-html="product_item?.description"></div>
        <EditorJsRenderer :content="product_item?.content" />
      </div>
      <div class="product_characteristics" id="product_characteristics">
        <h2>Характеристики</h2>
                  <div class="product_characteristic" v-for="(item, index) in product_item?.dynamic_parameter_values" :key="index">
                    <dd>{{item?.dynamic_parameter?.name}}</dd>
                    <dt>{{item?.value}} {{item?.info?.name}}</dt>                  
                  </div>
      </div>

      
      <div class="documents_layer" v-if="product_item?.documents?.length > 0">
        <h2>Документы</h2>
        <ul>
          <li v-for="document in product_item?.documents">
            <NuxtLink :to="document?.file" target="_blank" rel="noopener noreferrer">
              <button class="priceButton">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-f20a5b68=""><path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41" data-v-f20a5b68=""></path></svg>
                {{document?.name}}</button>
            </NuxtLink>
          </li>
        </ul>
      </div>
      <!-- <div class="why_pay" id="why_pay">
        <h2>Как купить</h2>
        <p>Оформить заказ на нашем сайте можно следующими способами</p>
        <ul>
          <li>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#CE2E41"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

            позвонив по телефону 8 800 567 56 67</li>
          <li>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#CE2E41"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

            нажать на кнопку "в корзину", добавив товар в корзину</li>
          <li>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#CE2E41"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

            оставить заявку через форму быстрой покупки, воспользовавшись кнопкой "Быстрый заказ"</li>
          <li>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#CE2E41"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

            написать консультанту в онлайн-чат.</li>
        </ul>
      </div> -->
              </div>
              <!-- <div class="tab_ads">
                <div class="tab_ad">
                  <span>Нужен большой объем?</span>
                  <h2>Поможем сэкономить</h2>
                  <p>
                    <svg width="16" height="19" viewBox="0 0 16 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 1.5C3.584 1.5 0 5.084 0 9.5C0 13.916 3.584 17.5 8 17.5C12.416 17.5 16 13.916 16 9.5C16 5.084 12.416 1.5 8 1.5ZM6.4 13.5L2.4 9.5L3.528 8.372L6.4 11.236L12.472 5.164L13.6 6.3L6.4 13.5Z" fill="#CE2E41"/>
<path d="M6.4 13.5L2.4 9.5L3.528 8.372L6.4 11.236L12.472 5.164L13.6 6.3L6.4 13.5Z" fill="white"/>
</svg>

                    Подберем подходящий товар и рассчитаем стоимость по оптовой цене
                  </p>
                  <button class="button" @click="get_opt=true">Получить оптовую цену</button>
                </div>
              </div> -->



            </p>
        </TabPanel>
        <TabPanel value="1">
            <p class="m-0 tabs_content">
            <div class="tab_content documents_layer" v-if="product_item?.documents">
              <h2>Документы</h2>
              <ul>
                <li v-for="document in product_item?.documents">
                  <NuxtLink :to="document?.file" target="_blank" rel="noopener noreferrer">
                    <button class="priceButton">
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-f20a5b68=""><path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2ZM11.5 9.5C11.5 10.33 10.83 11 10 11H9V13H7.5V7H10C10.83 7 11.5 7.67 11.5 8.5V9.5ZM16.5 11.5C16.5 12.33 15.83 13 15 13H12.5V7H15C15.83 7 16.5 7.67 16.5 8.5V11.5ZM20.5 8.5H19V9.5H20.5V11H19V13H17.5V7H20.5V8.5ZM9 9.5H10V8.5H9V9.5ZM4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6ZM14 11.5H15V8.5H14V11.5Z" fill="#CE2E41" data-v-f20a5b68=""></path></svg>
                      {{document?.name}}</button>
                  </NuxtLink>
                </li>
              </ul>
            </div>
                          <div class="tab_ads">
                <div class="tab_ad">
                  <span>Нужен большой объем?</span>
                  <h2>Поможем сэкономить</h2>
                  <p>
                    <svg width="16" height="19" viewBox="0 0 16 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 1.5C3.584 1.5 0 5.084 0 9.5C0 13.916 3.584 17.5 8 17.5C12.416 17.5 16 13.916 16 9.5C16 5.084 12.416 1.5 8 1.5ZM6.4 13.5L2.4 9.5L3.528 8.372L6.4 11.236L12.472 5.164L13.6 6.3L6.4 13.5Z" fill="#CE2E41"/>
<path d="M6.4 13.5L2.4 9.5L3.528 8.372L6.4 11.236L12.472 5.164L13.6 6.3L6.4 13.5Z" fill="white"/>
</svg>

                    Подберем подходящий товар и рассчитаем стоимость по оптовой цене
                  </p>
                  <button class="button" @click="get_opt=true">Получить оптовую цену</button>
                </div>
              </div>
            </p>
        </TabPanel>
            <TabPanel value="2">
            <p class="m-0 tabs_content">
    <section class="content delivery_text br-5">
              <span class="big_h2">Сроки</span>
        <ul>
          <li>
            <div>Москва</div>
            <div>
              <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.25 3.5H13.5V2H12V3.5H6V2H4.5V3.5H3.75C2.9175 3.5 2.2575 4.175 2.2575 5L2.25 15.5C2.25 16.325 2.9175 17 3.75 17H14.25C15.075 17 15.75 16.325 15.75 15.5V5C15.75 4.175 15.075 3.5 14.25 3.5ZM14.25 15.5H3.75V8H14.25V15.5ZM6.75 11H5.25V9.5H6.75V11ZM9.75 11H8.25V9.5H9.75V11ZM12.75 11H11.25V9.5H12.75V11ZM6.75 14H5.25V12.5H6.75V14ZM9.75 14H8.25V12.5H9.75V14ZM12.75 14H11.25V12.5H12.75V14Z" fill="#CE2E41"/>
              </svg>

              до 2 дней</div>
          </li>
          <li>
            <div>Московская область</div>
            <div>
              <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.25 1.5H11.5V0H10V1.5H4V0H2.5V1.5H1.75C0.9175 1.5 0.2575 2.175 0.2575 3L0.25 13.5C0.25 14.325 0.9175 15 1.75 15H12.25C13.075 15 13.75 14.325 13.75 13.5V3C13.75 2.175 13.075 1.5 12.25 1.5ZM12.25 13.5H1.75V6H12.25V13.5ZM4.75 9H3.25V7.5H4.75V9ZM7.75 9H6.25V7.5H7.75V9ZM10.75 9H9.25V7.5H10.75V9ZM4.75 12H3.25V10.5H4.75V12ZM7.75 12H6.25V10.5H7.75V12ZM10.75 12H9.25V10.5H10.75V12Z" fill="#CE2E41"/>
              </svg>

              до 2 дней</div>
          </li>
          <li>
            <div>Тульская область</div>
            <div>
              <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.25 3.5H13.5V2H12V3.5H6V2H4.5V3.5H3.75C2.9175 3.5 2.2575 4.175 2.2575 5L2.25 15.5C2.25 16.325 2.9175 17 3.75 17H14.25C15.075 17 15.75 16.325 15.75 15.5V5C15.75 4.175 15.075 3.5 14.25 3.5ZM14.25 15.5H3.75V8H14.25V15.5ZM6.75 11H5.25V9.5H6.75V11ZM9.75 11H8.25V9.5H9.75V11ZM12.75 11H11.25V9.5H12.75V11ZM6.75 14H5.25V12.5H6.75V14ZM9.75 14H8.25V12.5H9.75V14ZM12.75 14H11.25V12.5H12.75V14Z" fill="#CE2E41"/>
              </svg>

              до 2 дней</div>
          </li>
          <li>
            <div>Рязанская область</div>
            <div>
              <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.25 1.5H11.5V0H10V1.5H4V0H2.5V1.5H1.75C0.9175 1.5 0.2575 2.175 0.2575 3L0.25 13.5C0.25 14.325 0.9175 15 1.75 15H12.25C13.075 15 13.75 14.325 13.75 13.5V3C13.75 2.175 13.075 1.5 12.25 1.5ZM12.25 13.5H1.75V6H12.25V13.5ZM4.75 9H3.25V7.5H4.75V9ZM7.75 9H6.25V7.5H7.75V9ZM10.75 9H9.25V7.5H10.75V9ZM4.75 12H3.25V10.5H4.75V12ZM7.75 12H6.25V10.5H7.75V12ZM10.75 12H9.25V10.5H10.75V12Z" fill="#CE2E41"/>
              </svg>


              до 2 дней</div>
          </li>
          <li>
            <div>Калужская область</div>
            <div>
              
              
              <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.25 3.5H13.5V2H12V3.5H6V2H4.5V3.5H3.75C2.9175 3.5 2.2575 4.175 2.2575 5L2.25 15.5C2.25 16.325 2.9175 17 3.75 17H14.25C15.075 17 15.75 16.325 15.75 15.5V5C15.75 4.175 15.075 3.5 14.25 3.5ZM14.25 15.5H3.75V8H14.25V15.5ZM6.75 11H5.25V9.5H6.75V11ZM9.75 11H8.25V9.5H9.75V11ZM12.75 11H11.25V9.5H12.75V11ZM6.75 14H5.25V12.5H6.75V14ZM9.75 14H8.25V12.5H9.75V14ZM12.75 14H11.25V12.5H12.75V14Z" fill="#CE2E41"/>
              </svg>

              до 2 дней</div>
          </li>
          <li>
            <div>Тверская область</div>
            <div>
              <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12.25 1.5H11.5V0H10V1.5H4V0H2.5V1.5H1.75C0.9175 1.5 0.2575 2.175 0.2575 3L0.25 13.5C0.25 14.325 0.9175 15 1.75 15H12.25C13.075 15 13.75 14.325 13.75 13.5V3C13.75 2.175 13.075 1.5 12.25 1.5ZM12.25 13.5H1.75V6H12.25V13.5ZM4.75 9H3.25V7.5H4.75V9ZM7.75 9H6.25V7.5H7.75V9ZM10.75 9H9.25V7.5H10.75V9ZM4.75 12H3.25V10.5H4.75V12ZM7.75 12H6.25V10.5H7.75V12ZM10.75 12H9.25V10.5H10.75V12Z" fill="#CE2E41"/>
              </svg>


              до 2 дней</div>
          </li>
          <li>
            <div>Любые другие города</div>
            <div>
              <svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14.25 3.5H13.5V2H12V3.5H6V2H4.5V3.5H3.75C2.9175 3.5 2.2575 4.175 2.2575 5L2.25 15.5C2.25 16.325 2.9175 17 3.75 17H14.25C15.075 17 15.75 16.325 15.75 15.5V5C15.75 4.175 15.075 3.5 14.25 3.5ZM14.25 15.5H3.75V8H14.25V15.5ZM6.75 11H5.25V9.5H6.75V11ZM9.75 11H8.25V9.5H9.75V11ZM12.75 11H11.25V9.5H12.75V11ZM6.75 14H5.25V12.5H6.75V14ZM9.75 14H8.25V12.5H9.75V14ZM12.75 14H11.25V12.5H12.75V14Z" fill="#CE2E41"/>
              </svg>

              по согласованию</div>
          </li>
        </ul>
                <span>Срочная доставка</span>
        <p class="df">
          <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 0.5C3.584 0.5 0 4.084 0 8.5C0 12.916 3.584 16.5 8 16.5C12.416 16.5 16 12.916 16 8.5C16 4.084 12.416 0.5 8 0.5ZM6.4 12.5L2.4 8.5L3.528 7.372L6.4 10.236L12.472 4.164L13.6 5.3L6.4 12.5Z" fill="#CE2E41"/>
            <path d="M6.4 12.5L2.4 8.5L3.528 7.372L6.4 10.236L12.472 4.164L13.6 5.3L6.4 12.5Z" fill="white"/>
          </svg>

          Возможна по согласованию</p>

                  <span class="big_h2">Самовывоз</span>
        <p>Самовывоз заказа рекомендуем сделать после подтверждения его наличия оператором.
При получении товара рекомендуется проверять его по количеству и качеству.
Для юридических лиц: отгрузка товара производится при наличии удостоверения личности и оригинала доверенности на получение ТМЦ, либо уполномоченным лицом Заказчика с печатью.</p>
<p>
  Отгрузка товара осуществляется в рабочее время склада: ежедневно с 09:00 до 20:00.
</p>
<p>
  Если при получении товар не соответствует заявленному количеству или качеству, Вы можете оформить возврат товара, и Вам будут возвращены денежные средства в полном объеме.
</p>
<p>

После подписания товарно-сопроводительных документов, претензии по количеству не принимается.
Срок хранения резерва – 3 дня с момента оплаты.
</p>

        <span>Адрес склада самовывоза</span>
        <p class="df">
          <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8 0.5C3.584 0.5 0 4.084 0 8.5C0 12.916 3.584 16.5 8 16.5C12.416 16.5 16 12.916 16 8.5C16 4.084 12.416 0.5 8 0.5ZM6.4 12.5L2.4 8.5L3.528 7.372L6.4 10.236L12.472 4.164L13.6 5.3L6.4 12.5Z" fill="#CE2E41"/>
            <path d="M6.4 12.5L2.4 8.5L3.528 7.372L6.4 10.236L12.472 4.164L13.6 5.3L6.4 12.5Z" fill="white"/>
          </svg>

          ул. Ленинская Слобода, 19, 4 этаж, офис 4047 (БЦ Омега Плаза)</p>

    </section>
                  <div class="tab_ads">
                <div class="tab_ad">
                  <span>Нужен большой объем?</span>
                  <h2>Поможем сэкономить</h2>
                  <p>
                    <svg width="16" height="19" viewBox="0 0 16 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 1.5C3.584 1.5 0 5.084 0 9.5C0 13.916 3.584 17.5 8 17.5C12.416 17.5 16 13.916 16 9.5C16 5.084 12.416 1.5 8 1.5ZM6.4 13.5L2.4 9.5L3.528 8.372L6.4 11.236L12.472 5.164L13.6 6.3L6.4 13.5Z" fill="#CE2E41"/>
<path d="M6.4 13.5L2.4 9.5L3.528 8.372L6.4 11.236L12.472 5.164L13.6 6.3L6.4 13.5Z" fill="white"/>
</svg>

                    Подберем подходящий товар и рассчитаем стоимость по оптовой цене
                  </p>
                  <button class="button" @click="get_opt=true">Получить оптовую цену</button>
                </div>
              </div>
            </p>
        </TabPanel>
        <TabPanel value="3">
            <p class="m-0">

            </p>
        </TabPanel>
                <TabPanel value="4">
            <p class="m-0">

            </p>
        </TabPanel>
    </TabPanels>
      </Tabs>


      <div class="why_pay" id="why_pay">
        <h2>Как купить</h2>
        <p>Оформить заказ на нашем сайте можно следующими способами</p>
        <ul>
          <li>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#CE2E41"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

            позвонив по телефону 8 800 567 56 67</li>
          <li>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#CE2E41"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

            нажать на кнопку "в корзину", добавив товар в корзину</li>
          <li>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#CE2E41"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

            оставить заявку через форму быстрой покупки, воспользовавшись кнопкой "Быстрый заказ"</li>
          <li>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0C4.032 0 0 4.032 0 9C0 13.968 4.032 18 9 18C13.968 18 18 13.968 18 9C18 4.032 13.968 0 9 0ZM7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="#CE2E41"/>
<path d="M7.2 13.5L2.7 9L3.969 7.731L7.2 10.953L14.031 4.122L15.3 5.4L7.2 13.5Z" fill="white"/>
</svg>

            написать консультанту в онлайн-чат.</li>
        </ul>
      </div>
      

    </div>
  </div>

      <div class="you-plan-form-layer p-60 br-5 df jc-sb">
        <ul>
          <li class="li-title">
            Делаете ремонт для себя? <br> Вы застройщик, снабженец или прораб?
          </li>
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="0.00488281" width="20" height="20" rx="10" fill="#CE2E41"/>
            <path d="M11.346 5.55488V15.0049H9.204V7.58488H8.672V5.55488H11.346Z" fill="white"/>
            </svg>
            
            Подберем материал под проект и смету</li>
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="0.00488281" width="20" height="20" rx="10" fill="#CE2E41"/>
            <path d="M7.018 15.0049V13.3389L10.196 10.1889C10.6253 9.75955 10.9287 9.40488 11.106 9.12488C11.2833 8.83555 11.372 8.55555 11.372 8.28488C11.372 7.96755 11.2787 7.72488 11.092 7.55688C10.9053 7.37955 10.6393 7.29088 10.294 7.29088C9.47267 7.29088 9.062 7.70622 9.062 8.53688H6.92C6.92 7.52888 7.21867 6.74488 7.816 6.18488C8.42267 5.62488 9.26733 5.34488 10.35 5.34488C11.358 5.34488 12.1467 5.59222 12.716 6.08688C13.2853 6.58155 13.57 7.26288 13.57 8.13088C13.57 8.67222 13.4393 9.17622 13.178 9.64288C12.926 10.1095 12.492 10.6322 11.876 11.2109L9.832 13.1569L13.598 13.1289V15.0049H7.018Z" fill="white"/>
            </svg>

            Приедем на объект для оценки и просчета</li>
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="0.00488281" width="20" height="20" rx="10" fill="#CE2E41"/>
            <path d="M10.196 5.34488C11.2413 5.34488 12.044 5.55955 12.604 5.98888C13.1733 6.41822 13.458 7.03422 13.458 7.83688C13.458 8.38755 13.3087 8.84955 13.01 9.22288C12.7207 9.58688 12.31 9.82955 11.778 9.95088V9.97888C12.4127 10.0815 12.898 10.3335 13.234 10.7349C13.5793 11.1269 13.752 11.6495 13.752 12.3029C13.752 13.2175 13.444 13.9315 12.828 14.4449C12.212 14.9582 11.3533 15.2149 10.252 15.2149C9.09467 15.2149 8.208 14.9489 7.592 14.4169C6.976 13.8849 6.668 13.1195 6.668 12.1209H8.88C8.936 12.8862 9.398 13.2689 10.266 13.2689C11.1247 13.2689 11.554 12.8722 11.554 12.0789C11.554 11.6589 11.4093 11.3649 11.12 11.1969C10.84 11.0289 10.3547 10.9449 9.664 10.9449H9.342V9.34888H9.664C10.1867 9.34888 10.5647 9.26022 10.798 9.08288C11.0407 8.90555 11.162 8.62555 11.162 8.24288C11.162 7.60822 10.812 7.29088 10.112 7.29088C9.76667 7.29088 9.496 7.37488 9.3 7.54288C9.104 7.71088 9.00133 7.93955 8.992 8.22888H6.822C6.83133 7.31422 7.12533 6.60488 7.704 6.10088C8.292 5.59688 9.12267 5.34488 10.196 5.34488Z" fill="white"/>
            </svg>

            Заключим договор поставки с фиксацией цены и сроков</li>
          <li style="font-size: 14px;align-items: center;">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.99 0.00488281C4.47 0.00488281 0 4.48488 0 10.0049C0 15.5249 4.47 20.0049 9.99 20.0049C15.52 20.0049 20 15.5249 20 10.0049C20 4.48488 15.52 0.00488281 9.99 0.00488281ZM13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="#CE2E41"/>
            <path d="M13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="white"/>
            </svg>

            Свяжемся в течение  15 минут</li>
        </ul>
        <form action="" @submit.prevent="NewTicket">
        <input type="text" placeholder="Ваш телефон *" required v-model="phone">
                <input
          type="file"
          id="fileUpload"
          multiple
          @change="handleFiles"
          ref="fileInput"
          style="display: none"
        />
        <ul v-if="selectedFiles.length > 0">
  <li v-for="(file, index) in selectedFiles" :key="index">
    {{ file.name }} ({{ (file.size / 1024).toFixed(1) }} KB)
    <button type="button" @click="removeFile(index)">
    	&#10060;
      <!-- Удалить -->
    </button>
  </li>
</ul>
        <button class="br-5" style="padding: 15px 15px 15px 15px;color: #FFFFFF;font-size: 12px;background-color: #3C3C3C;display: flex;align-items: center;height: 34px;" @click="$refs.fileInput.click()" type="button">

          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6.1743 2.88017L10.9178 7.62368C11.8294 8.53526 11.8294 10.0119 10.9178 10.9235C10.0062 11.8351 8.52956 11.8351 7.61798 10.9235L2.46199 5.76753C1.89277 5.1983 1.89277 4.27435 2.46199 3.70513C3.03121 3.13591 3.95517 3.13591 4.52439 3.70513L8.85542 8.03616C9.08228 8.26302 9.08228 8.63425 8.85542 8.86112C8.62855 9.08798 8.25732 9.08798 8.03046 8.86112L4.11191 4.94257L3.49319 5.56129L7.41174 9.47984C7.98096 10.0491 8.90491 10.0491 9.47414 9.47984C10.0434 8.91061 10.0434 7.98666 9.47414 7.41744L5.14311 3.08641C4.23153 2.17483 2.75485 2.17483 1.84328 3.08641C0.931697 3.99799 0.931697 5.47467 1.84328 6.38624L6.99926 11.5422C8.2532 12.7962 10.2826 12.7962 11.5365 11.5422C12.7905 10.2883 12.7905 8.2589 11.5365 7.00496L6.79302 2.26145L6.1743 2.88017Z" fill="#CE2E41"/>
          </svg>

          Прикрепить документы (смету, реквизиты и пр.)

        </button>
        <button type="submit" class="button">Подобрать товары
          <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin: 0px 0px 0px 10px;">
          <path d="M0 10.5949L4.58 6.00488L0 1.41488L1.41 0.00488281L7.41 6.00488L1.41 12.0049L0 10.5949Z" fill="white"/>
          </svg>
        </button>
        <div class="form_contants">
          <span @click="window.location.href = 'tel:+74951590110';" style="font-size:20px;font-weight:500;width:max-content;min-width:max-content;display:flex;align-items:center;margin:0px 35px 0px 0px;"><svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin:0px 15px 0px 0px;"><path d="M4.12 7.79488C5.56 10.6249 7.88 12.9349 10.71 14.3849L12.91 12.1849C13.18 11.9149 13.58 11.8249 13.93 11.9449C15.05 12.3149 16.26 12.5149 17.5 12.5149C18.05 12.5149 18.5 12.9649 18.5 13.5149V17.0049C18.5 17.5549 18.05 18.0049 17.5 18.0049C8.11 18.0049 0.5 10.3949 0.5 1.00488C0.5 0.454883 0.95 0.00488281 1.5 0.00488281H5C5.55 0.00488281 6 0.454883 6 1.00488C6 2.25488 6.2 3.45488 6.57 4.57488C6.68 4.92488 6.6 5.31488 6.32 5.59488L4.12 7.79488Z" fill="#CE2E41"></path></svg> <a href="tel:+74951590110">8 495 159 01 10</a></span>
          <a href="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow"><svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.00488281" width="30" height="30" rx="5" fill="#2AABEE"></rect><path fill-rule="evenodd" clip-rule="evenodd" d="M7.28977 14.8466C11.6626 12.9414 14.5785 11.6854 16.0374 11.0786C20.2031 9.34592 21.0687 9.04494 21.6329 9.035C21.757 9.03282 22.0344 9.06357 22.2141 9.2094C22.3659 9.33253 22.4076 9.49887 22.4276 9.61562C22.4476 9.73236 22.4725 9.99831 22.4527 10.2061C22.2269 12.578 21.2502 18.3338 20.7533 20.9904C20.543 22.1144 20.129 22.4913 19.7281 22.5282C18.8571 22.6084 18.1956 21.9525 17.3519 21.3995C16.0317 20.5341 15.2859 19.9954 14.0044 19.1509C12.5235 18.175 13.4835 17.6386 14.3275 16.762C14.5484 16.5325 18.3864 13.0416 18.4607 12.7249C18.4699 12.6853 18.4786 12.5377 18.3909 12.4597C18.3032 12.3818 18.1737 12.4084 18.0803 12.4296C17.9479 12.4597 15.8389 13.8537 11.7532 16.6116C11.1546 17.0227 10.6123 17.2229 10.1265 17.2124C9.59094 17.2009 8.5607 16.9096 7.79483 16.6607C6.85545 16.3553 6.10886 16.1939 6.17387 15.6753C6.20773 15.4052 6.5797 15.1289 7.28977 14.8466Z" fill="white"></path></svg></a>
          <a href="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow"><svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.00488281" width="30" height="30" rx="5" fill="#2CD44A"></rect><path d="M15.756 7.12354H15.7522C11.5468 7.12354 8.12695 10.5443 8.12695 14.7507C8.12695 16.4191 8.66467 17.9655 9.57897 19.2211L8.62844 22.0546L11.5601 21.1174C12.7661 21.9163 14.2048 22.3778 15.756 22.3778C19.9614 22.3778 23.3812 18.9561 23.3812 14.7507C23.3812 10.5453 19.9614 7.12354 15.756 7.12354ZM20.194 17.894C20.01 18.4136 19.2797 18.8445 18.6972 18.9704C18.2987 19.0552 17.7781 19.1229 16.0258 18.3964C13.7844 17.4678 12.3409 15.1902 12.2284 15.0424C12.1207 14.8946 11.3227 13.8364 11.3227 12.7419C11.3227 11.6474 11.8785 11.1144 12.1026 10.8856C12.2866 10.6978 12.5907 10.612 12.8825 10.612C12.9768 10.612 13.0617 10.6168 13.138 10.6206C13.362 10.6301 13.4745 10.6435 13.6223 10.9972C13.8063 11.4405 14.2544 12.535 14.3078 12.6475C14.3621 12.76 14.4165 12.9125 14.3402 13.0603C14.2687 13.2128 14.2058 13.2805 14.0933 13.4102C13.9808 13.5398 13.874 13.639 13.7615 13.7782C13.6585 13.8993 13.5422 14.0289 13.6719 14.253C13.8015 14.4723 14.2496 15.2035 14.9094 15.7908C15.7607 16.5487 16.451 16.7909 16.6979 16.8939C16.8819 16.9701 17.1012 16.952 17.2356 16.809C17.4063 16.625 17.617 16.3199 17.8315 16.0196C17.9841 15.8042 18.1766 15.7775 18.3788 15.8537C18.5847 15.9252 19.6744 16.4639 19.8985 16.5754C20.1225 16.6879 20.2703 16.7413 20.3246 16.8357C20.378 16.9301 20.378 17.3734 20.194 17.894Z" fill="white"></path></svg></a></div>
      </form>
      </div>
<!--         
      <div class="you-plan-form-layer p-60 br-5 df jc-sb content">
        <ul>
          <li class="li-title">
            Делаете ремонт для себя? <br> Вы застройщик, снабженец или прораб?
          </li>
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="0.00488281" width="20" height="20" rx="10" fill="#CE2E41"/>
            <path d="M11.346 5.55488V15.0049H9.204V7.58488H8.672V5.55488H11.346Z" fill="white"/>
            </svg>
            
            Подберем материал под проект и смету</li>
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="0.00488281" width="20" height="20" rx="10" fill="#CE2E41"/>
            <path d="M7.018 15.0049V13.3389L10.196 10.1889C10.6253 9.75955 10.9287 9.40488 11.106 9.12488C11.2833 8.83555 11.372 8.55555 11.372 8.28488C11.372 7.96755 11.2787 7.72488 11.092 7.55688C10.9053 7.37955 10.6393 7.29088 10.294 7.29088C9.47267 7.29088 9.062 7.70622 9.062 8.53688H6.92C6.92 7.52888 7.21867 6.74488 7.816 6.18488C8.42267 5.62488 9.26733 5.34488 10.35 5.34488C11.358 5.34488 12.1467 5.59222 12.716 6.08688C13.2853 6.58155 13.57 7.26288 13.57 8.13088C13.57 8.67222 13.4393 9.17622 13.178 9.64288C12.926 10.1095 12.492 10.6322 11.876 11.2109L9.832 13.1569L13.598 13.1289V15.0049H7.018Z" fill="white"/>
            </svg>

            Приедем на объект для оценки и просчета</li>
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="0.00488281" width="20" height="20" rx="10" fill="#CE2E41"/>
            <path d="M10.196 5.34488C11.2413 5.34488 12.044 5.55955 12.604 5.98888C13.1733 6.41822 13.458 7.03422 13.458 7.83688C13.458 8.38755 13.3087 8.84955 13.01 9.22288C12.7207 9.58688 12.31 9.82955 11.778 9.95088V9.97888C12.4127 10.0815 12.898 10.3335 13.234 10.7349C13.5793 11.1269 13.752 11.6495 13.752 12.3029C13.752 13.2175 13.444 13.9315 12.828 14.4449C12.212 14.9582 11.3533 15.2149 10.252 15.2149C9.09467 15.2149 8.208 14.9489 7.592 14.4169C6.976 13.8849 6.668 13.1195 6.668 12.1209H8.88C8.936 12.8862 9.398 13.2689 10.266 13.2689C11.1247 13.2689 11.554 12.8722 11.554 12.0789C11.554 11.6589 11.4093 11.3649 11.12 11.1969C10.84 11.0289 10.3547 10.9449 9.664 10.9449H9.342V9.34888H9.664C10.1867 9.34888 10.5647 9.26022 10.798 9.08288C11.0407 8.90555 11.162 8.62555 11.162 8.24288C11.162 7.60822 10.812 7.29088 10.112 7.29088C9.76667 7.29088 9.496 7.37488 9.3 7.54288C9.104 7.71088 9.00133 7.93955 8.992 8.22888H6.822C6.83133 7.31422 7.12533 6.60488 7.704 6.10088C8.292 5.59688 9.12267 5.34488 10.196 5.34488Z" fill="white"/>
            </svg>

            Заключим договор поставки с фиксацией цены и сроков</li>
          <li style="font-size: 14px;align-items: center;">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.99 0.00488281C4.47 0.00488281 0 4.48488 0 10.0049C0 15.5249 4.47 20.0049 9.99 20.0049C15.52 20.0049 20 15.5249 20 10.0049C20 4.48488 15.52 0.00488281 9.99 0.00488281ZM13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="#CE2E41"/>
            <path d="M13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="white"/>
            </svg>

            Свяжемся в течение  15 минут</li>
        </ul>
        <form action="">
        <input type="text" placeholder="Ваш телефон *">
        <button class="br-5" style="padding: 15px 15px 15px 15px;color: #FFFFFF;font-size: 12px;background-color: #3C3C3C;display: flex;align-items: center;height: 34px;">

          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M6.1743 2.88017L10.9178 7.62368C11.8294 8.53526 11.8294 10.0119 10.9178 10.9235C10.0062 11.8351 8.52956 11.8351 7.61798 10.9235L2.46199 5.76753C1.89277 5.1983 1.89277 4.27435 2.46199 3.70513C3.03121 3.13591 3.95517 3.13591 4.52439 3.70513L8.85542 8.03616C9.08228 8.26302 9.08228 8.63425 8.85542 8.86112C8.62855 9.08798 8.25732 9.08798 8.03046 8.86112L4.11191 4.94257L3.49319 5.56129L7.41174 9.47984C7.98096 10.0491 8.90491 10.0491 9.47414 9.47984C10.0434 8.91061 10.0434 7.98666 9.47414 7.41744L5.14311 3.08641C4.23153 2.17483 2.75485 2.17483 1.84328 3.08641C0.931697 3.99799 0.931697 5.47467 1.84328 6.38624L6.99926 11.5422C8.2532 12.7962 10.2826 12.7962 11.5365 11.5422C12.7905 10.2883 12.7905 8.2589 11.5365 7.00496L6.79302 2.26145L6.1743 2.88017Z" fill="#CE2E41"/>
          </svg>

          Прикрепить документы (смету, реквизиты и пр.)

        </button>
        <button type="submit" class="button">Подобрать товары
          <svg width="8" height="12" viewBox="0 0 8 12" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin: 0px 0px 0px 10px;">
          <path d="M0 10.5949L4.58 6.00488L0 1.41488L1.41 0.00488281L7.41 6.00488L1.41 12.0049L0 10.5949Z" fill="white"/>
          </svg>
        </button>
        <div class="form_contants">
          <span style="font-size:20px;font-weight:500;width:max-content;min-width:max-content;display:flex;align-items:center;margin:0px 35px 0px 0px;"><svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin:0px 15px 0px 0px;"><path d="M4.12 7.79488C5.56 10.6249 7.88 12.9349 10.71 14.3849L12.91 12.1849C13.18 11.9149 13.58 11.8249 13.93 11.9449C15.05 12.3149 16.26 12.5149 17.5 12.5149C18.05 12.5149 18.5 12.9649 18.5 13.5149V17.0049C18.5 17.5549 18.05 18.0049 17.5 18.0049C8.11 18.0049 0.5 10.3949 0.5 1.00488C0.5 0.454883 0.95 0.00488281 1.5 0.00488281H5C5.55 0.00488281 6 0.454883 6 1.00488C6 2.25488 6.2 3.45488 6.57 4.57488C6.68 4.92488 6.6 5.31488 6.32 5.59488L4.12 7.79488Z" fill="#CE2E41"></path></svg> 8 495 159 01 10</span><a><svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.00488281" width="30" height="30" rx="5" fill="#2AABEE"></rect><path fill-rule="evenodd" clip-rule="evenodd" d="M7.28977 14.8466C11.6626 12.9414 14.5785 11.6854 16.0374 11.0786C20.2031 9.34592 21.0687 9.04494 21.6329 9.035C21.757 9.03282 22.0344 9.06357 22.2141 9.2094C22.3659 9.33253 22.4076 9.49887 22.4276 9.61562C22.4476 9.73236 22.4725 9.99831 22.4527 10.2061C22.2269 12.578 21.2502 18.3338 20.7533 20.9904C20.543 22.1144 20.129 22.4913 19.7281 22.5282C18.8571 22.6084 18.1956 21.9525 17.3519 21.3995C16.0317 20.5341 15.2859 19.9954 14.0044 19.1509C12.5235 18.175 13.4835 17.6386 14.3275 16.762C14.5484 16.5325 18.3864 13.0416 18.4607 12.7249C18.4699 12.6853 18.4786 12.5377 18.3909 12.4597C18.3032 12.3818 18.1737 12.4084 18.0803 12.4296C17.9479 12.4597 15.8389 13.8537 11.7532 16.6116C11.1546 17.0227 10.6123 17.2229 10.1265 17.2124C9.59094 17.2009 8.5607 16.9096 7.79483 16.6607C6.85545 16.3553 6.10886 16.1939 6.17387 15.6753C6.20773 15.4052 6.5797 15.1289 7.28977 14.8466Z" fill="white"></path></svg></a><a><svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.00488281" width="30" height="30" rx="5" fill="#2CD44A"></rect><path d="M15.756 7.12354H15.7522C11.5468 7.12354 8.12695 10.5443 8.12695 14.7507C8.12695 16.4191 8.66467 17.9655 9.57897 19.2211L8.62844 22.0546L11.5601 21.1174C12.7661 21.9163 14.2048 22.3778 15.756 22.3778C19.9614 22.3778 23.3812 18.9561 23.3812 14.7507C23.3812 10.5453 19.9614 7.12354 15.756 7.12354ZM20.194 17.894C20.01 18.4136 19.2797 18.8445 18.6972 18.9704C18.2987 19.0552 17.7781 19.1229 16.0258 18.3964C13.7844 17.4678 12.3409 15.1902 12.2284 15.0424C12.1207 14.8946 11.3227 13.8364 11.3227 12.7419C11.3227 11.6474 11.8785 11.1144 12.1026 10.8856C12.2866 10.6978 12.5907 10.612 12.8825 10.612C12.9768 10.612 13.0617 10.6168 13.138 10.6206C13.362 10.6301 13.4745 10.6435 13.6223 10.9972C13.8063 11.4405 14.2544 12.535 14.3078 12.6475C14.3621 12.76 14.4165 12.9125 14.3402 13.0603C14.2687 13.2128 14.2058 13.2805 14.0933 13.4102C13.9808 13.5398 13.874 13.639 13.7615 13.7782C13.6585 13.8993 13.5422 14.0289 13.6719 14.253C13.8015 14.4723 14.2496 15.2035 14.9094 15.7908C15.7607 16.5487 16.451 16.7909 16.6979 16.8939C16.8819 16.9701 17.1012 16.952 17.2356 16.809C17.4063 16.625 17.617 16.3199 17.8315 16.0196C17.9841 15.8042 18.1766 15.7775 18.3788 15.8537C18.5847 15.9252 19.6744 16.4639 19.8985 16.5754C20.1225 16.6879 20.2703 16.7413 20.3246 16.8357C20.378 16.9301 20.378 17.3734 20.194 17.894Z" fill="white"></path></svg></a></div>
      </form>
      </div> -->


<!--      <LazyIndexProductRelevant :catalog="relevant_items" :viewed_products="viewedProducts" :product_id="product_item?.id"></LazyIndexProductRelevant>-->  
        


  <!-- <LazyIndexGiveLead></LazyIndexGiveLead> -->
</template>
<script lang="ts" setup>


const tab_complectations = ref(true)
const tab_characteristics = ref(false)
const tab_options = ref(false)

function select_complect(name){
  if(name == 'tab_complectations'){
    tab_complectations.value = true
    tab_characteristics.value = false
    tab_options.value = false
  } if(name == 'tab_characteristics'){
    tab_complectations.value = false
    tab_characteristics.value = true
    tab_options.value = false
  } if(name == 'tab_options'){
    tab_complectations.value = false
    tab_characteristics.value = false
    tab_options.value = true
  }
}
//@ts-ignore
//@ts-nocheck
const catalog = ref([]);
// const error = ref(null);
// const pending = ref(true);

import axios from 'axios';
import { authAxios } from "@/composables/authAxiosSettings";
const newAxios = authAxios();
import { useAuthStore } from '@/stores/auth';
const store = useAuthStore();
const {cartItemCount, local_cart, isAuthenticated, accessToken, get_opt, price_list, load_add_to_cart, contacts} = storeToRefs(store);

async function removeFromCartGo(){
  store.removeFromCart(productId?.value);
}





// import axios from 'axios'
import { apiConfig } from '~/api/api';
// const route = useRoute();
const phone = ref()
const requestKey = createRequestKey()
const selectedFiles = ref<File[]>([])

function handleFiles(event: Event) {
  const input = event.target as HTMLInputElement
  if (input.files) {
    const newFiles = Array.from(input.files)

    // Фильтруем, чтобы не было дубликатов по имени + размеру
    const existing = selectedFiles.value.map(f => f.name + f.size)
    const uniqueFiles = newFiles.filter(
      f => !existing.includes(f.name + f.size)
    )

    selectedFiles.value.push(...uniqueFiles)
    //console.log('📎 Все файлы:', selectedFiles.value)
  }
}

function removeFile(index: number) {
  selectedFiles.value.splice(index, 1)
}
async function NewTicket(){
  if (missingRequired([phone.value]) || invalidPhone(phone.value)) {
    alert('Укажите телефон: не меньше 10 цифр, без букв')
    return
  }
  if (!beginTicketSubmit()) return
  try {
    
    const formData = new FormData()
    formData.append('phone', phone.value)
    // formData.append('email', email.value)
    formData.append('page', window.location.href)
    formData.append('ticket_name', 'Подберем материал под проект и смету')
    formData.append('communication_method', 'Телефон')
    formData.append('request_key', requestKey)
    selectedFiles.value.forEach((file) => {
      formData.append('files', file) // или 'files[]', зависит от backend'а
    })
    
    const response = await axios.post(apiConfig.tickets_all, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    if (response.data && response.status === 200 || response.status === 201){
      navigateTo('/pay-finish')
    }
  } catch(error){
    alert(error)
  } finally {
    endTicketSubmit()
  }
}

// import { computed } from 'vue';

// const getGroupedProducts = (attribute) => {
//   const attrName = attribute?.dynamic_parameter?.name;
//   const products = product_item?.groups?.[0]?.products || [];
//   const valuesMap = {};

//   products.forEach(product => {
//     if (!product?.attributes) return;
//     product.attributes.forEach(attr => {
//       if (attr?.dynamic_parameter === attrName) {
//         const value = attr.value;
//         const info = attr.info;
//         if (!valuesMap[value]) valuesMap[value] = [];
//         valuesMap[value].push({
//           product,
//           info,
//           value,
//         });
//       }
//     });
//   });

//   return valuesMap;
// };

// function getProductsWithAttribute(attribute) {
//   const products = product_item?.groups?.[0]?.products || [];

//   // собираем массив { product, infoName }
//   return products
//     .map(product => {
//       const attr = product.attributes?.find(
//         a => a.dynamic_parameter === attribute.dynamic_parameter.name
//       );
//       if (!attr) return null;

//       return {
//         product,
//         infoName: attr.info?.name || attr.value || ""
//       };
//     })
//     .filter(Boolean); // убираем null
// }

// function getUnitForAttribute(product, attribute) {
//   const attr = product.attributes.find(
//     a => a.dynamic_parameter === attribute.dynamic_parameter.name
//   );
//   if (!attr) return "";
//   return attr.info?.name || attr.unit || attr.value;
// }

// function getUniqueProducts(attribute) {
//   const products = product_item?.groups?.[0]?.products || [];
//   const seen = new Set();
//   const result = [];
//   for (const product of products) {
//     if (!product.attributes) continue;
//     const found = product.attributes.find(attr =>
//       attr.dynamic_parameter === attribute.dynamic_parameter.name &&
//       attr.value == attribute.value
//     );
//     if (found) {
//       // Ключ для уникальности — id товара + значение характеристики
//       const key = found.value + '_' + attribute.dynamic_parameter.name;
//       if (!seen.has(key)) {
//         seen.add(key);
//         result.push(product);
//       }
//     }
//   }
//   return result;
// }
const router = useRouter();
const total_price = ref()
const price = ref();
const discount = ref();
const route = useRoute();
const slug = route.params.slug;
// const {data: product_item, error, pending} = useFetch(`${apiConfig.product_item}/${slug}`);


const viewedProducts = ref([]);
function getViewedFromStorage() {
  try {
    return JSON.parse(localStorage.getItem('recentlyViewed')) || [];
  } catch {
    return [];
  }
}
function saveViewedToStorage(viewed) {
  // Сохраняем только id и slug, чтобы избежать циклических ссылок
  const simpleViewed = viewed.map(item => ({
    id: item.id,
    slug: item.slug
  }));
  localStorage.setItem('recentlyViewed', JSON.stringify(simpleViewed));
}
async function updateAndLoadViewed(productId, productSlug) {
  // 1. Получаем текущий список из localStorage
  let viewed = getViewedFromStorage();
  
  // 2. Убираем дубликаты
  viewed = viewed.filter(item => item.id !== (productId?.value ?? productId));
  
  // 3. Добавляем текущий товар в начало
  viewed.unshift({
    id: productId?.value ?? productId,
    slug: productSlug?.value ?? productSlug
  });
  
  // 4. Ограничиваем список до 10
  viewed = viewed.slice(0, 10);
  
  // 5. Сохраняем в localStorage
  saveViewedToStorage(viewed);
  
  // 6. Загружаем товары
  await loadViewedProducts(viewed);
}
async function loadViewedProducts(viewedList) {
  const ids = viewedList.map(v => v.id).filter(Boolean);
  
  if (!ids.length) {
    viewedProducts.value = [];
    return;
  }
  
  try {
    const response = await axios.post(`${apiConfig.products}by-ids/`, { ids: ids });
    const data = response.data; // Получаем массив из ответа
    // Сохраняем порядок товаров как в ids
    const map = new Map(data.map(p => [p.id, p]));
    viewedProducts.value = ids.map(id => map.get(id)).filter(Boolean);
  } catch (err) {
    //console.error('Ошибка при загрузке просмотренных товаров', err);
  }
}




const SWITCH_PROPS = ['размер', 'Внутренняя отделка', 'Внешняя отделка', 'Окно']

const product_item = ref(null);
const error = ref(null);
const pending = ref(true);
const discountAmount = ref();
const currentSelection = reactive<Record<string, any>>({})
const item_count = computed(() => product_item.value?.quantity); 
const productId = ref(null);

// // Функция для проверки, находится ли продукт в корзине
const isProductInCart = () => {
  //console.log(`Айди продукта ${productId.value}`);
  return local_cart.value.some(item => item?.id === productId.value);
};
// Используем computed для реактивного отслеживания
const productExists = computed(() => isProductInCart());
// Функция для получения количества товара в корзине
const getProductQuantityInCart = (productId) => {
  const cartItem = local_cart.value.find(item => item?.id === productId);
  return cartItem ? cartItem.quantity : 0; // Если товар найден, возвращаем его количество, иначе 0
};
// Определяем количество товара
const productQuantity = computed(() => {
  if (!productId.value) return 1; // Если productId не установлен, возвращаем 1
  return productExists.value ? getProductQuantityInCart(productId.value) : 1;
});




const booth = ref([])
// Сбор уникальных значений для кнопок

// --- Вычисляемые параметры для кнопок ---
// const params = computed(() => {
//   const result: Record<string, Set<any>> = {}
//   const booths = booth.value.group?.[0]?.booths || []

//   booths.forEach(b => {
//     b.properties.forEach(prop => {
//       const [key, value] = Object.entries(prop)[0]
//       if (!result[key]) result[key] = new Set()
//       result[key].add(value)
//     })
//   })

//   const finalResult: Record<string, any[]> = {}
//   for (const key in result) finalResult[key] = [...result[key]]
//   return finalResult
// })



const params = computed(() => {
  const result: Record<string, Set<any>> = {}
  const booths = booth.value.group?.[0]?.booths || []

  SWITCH_PROPS.forEach(p => result[p] = new Set())

  booths.forEach(b => {
    b.properties.forEach(prop => {
      const [key, value] = Object.entries(prop)[0]
      if (SWITCH_PROPS.includes(key)) {
        result[key].add(value)
      }
    })
  })

  return Object.fromEntries(
    Object.entries(result).map(([k, v]) => [k, [...v]])
  )
})

// --- Инициализация currentSelection при загрузке данных ---
// watch(booth, (newVal) => {
//   if (newVal?.properties) {
//     newVal.properties.forEach(prop => {
//       const [key, value] = Object.entries(prop)[0]
//       currentSelection[key] = value
//     })
//   }
// })

watch(booth, (newVal) => {
  if (!newVal?.properties) return

  newVal.properties.forEach(prop => {
    const [key, value] = Object.entries(prop)[0]
    if (SWITCH_PROPS.includes(key)) {
      currentSelection[key] = value
    }
  })
})

// --- Проверка доступности комбинации ---
// function isAvailable(propName: string, value: any) {
//   const tempSelection = { ...currentSelection, [propName]: value }
//   const booths = booth.value.group?.[0]?.booths || []

//   return booths.some(b =>
//     Object.entries(tempSelection).every(([k, v]) =>
//       b.properties.some(p => p[k] === v)
//     )
//   )
// }

// function isAvailable(propName: string, value: any) {
//   const booths = booth.value.group?.[0]?.booths || []

//   return booths.some(b => {
//     return Object.entries(currentSelection).every(([k, v]) => {
//       // ❗ пропускаем проверяемое свойство
//       if (k === propName) return true

//       // если у бытовки нет такого свойства — НЕ ЛОМАЕМ КОМБИНАЦИЮ
//       return b.properties.some(p => p[k] === v)
//     }) && b.properties.some(p => p[propName] === value)
//   })
// }


function existsInGroup(propName: string, value: any) {
  const booths = booth.value.group?.[0]?.booths || []

  return booths.some(b => {
    const props = Object.fromEntries(
      b.properties.map(p => Object.entries(p)[0])
    )
    return props[propName] === value
  })
}

function isAvailable(propName: string, value: any) {
  const booths = booth.value.group?.[0]?.booths || []

  return booths.some(b => {
    const props = Object.fromEntries(
      b.properties.map(p => Object.entries(p)[0])
    )

    return SWITCH_PROPS.every(k => {
      if (k === propName) return props[k] === value
      return currentSelection[k] == null || props[k] === currentSelection[k]
    })
  })
}


// function isAvailable(propName: string, value: any) {
//   // Строгая типизация, не даёт переход к товару нарушающему шаблон характеристик
//   const booths = booth.value.group?.[0]?.booths || []

//   return booths.some(b => {
//     const props = Object.fromEntries(
//       b.properties.map(p => Object.entries(p)[0])
//     )

//     return SWITCH_PROPS.every(k => {
//       if (k === propName) return props[k] === value
//       return currentSelection[k] == null || props[k] === currentSelection[k]
//     })
//   })
// }



// function select(propName: string, value: any) {
//   currentSelection[propName] = value

//   const booths = booth.value.group?.[0]?.booths || []

//   const next = booths.find(b =>
//     Object.entries(currentSelection).every(([k, v]) =>
//       b.properties.some(p => p[k] === v)
//     )
//   )

//   if (next && next.slug !== booth.value.slug) {
//     navigateTo(`/bitovka/${next.slug}`)
//   }
// }

function findBoothBySelection(selection: Record<string, any>) {
  const booths = booth.value.group?.[0]?.booths || []

  return booths.find(b => {
    const props = Object.fromEntries(
      b.properties.map(p => Object.entries(p)[0])
    )

    return SWITCH_PROPS.every(k =>
      selection[k] == null || props[k] === selection[k]
    )
  })
}

function select(propName: string, value: any) {
  if (!existsInGroup(propName, value)) return

  const nextSelection = {
    ...currentSelection,
    [propName]: value
  }

  // 1. Пытаемся найти валидную комбинацию
  let next = findBoothBySelection(nextSelection)

  // 2. Если комбинация невалидна — ищем booth ТОЛЬКО по выбранному свойству
  if (!next) {
    const booths = booth.value.group?.[0]?.booths || []

    next = booths.find(b => {
      const props = Object.fromEntries(
        b.properties.map(p => Object.entries(p)[0])
      )
      return props[propName] === value
    })
  }

  if (next && next.slug !== booth.value.slug) {
    navigateTo(`/bitovka/${next.slug}`)
  }
}


// function select(propName: string, value: any) {
//   currentSelection[propName] = value
//   const booths = booth.value.group?.[0]?.booths || []

//   const next = booths.find(b => {
//     const props = Object.fromEntries(
//       b.properties.map(p => Object.entries(p)[0])
//     )

//     return SWITCH_PROPS.every(k =>
//       currentSelection[k] == null || props[k] === currentSelection[k]
//     )
//   })

//   if (next && next.slug !== booth.value.slug) {
//     navigateTo(`/bitovka/${next.slug}`)
//   }
// }


// --- Выбор параметра и переход на карточку ---
// function select(propName: string, value: any) {
//   currentSelection[propName] = value
//   const booths = booth.value.group?.[0]?.booths || []

//   const next = booths.find(b =>
//     Object.entries(currentSelection).every(([k, v]) =>
//       b.properties.some(p => p[k] === v)
//     )
//   )

//   if (next) {
//     navigateTo(`/bitovka/${next.slug}`)
//   }
// }




// Используем ref для реактивного отслеживания количества
const count = ref(productQuantity.value);
const product_name = ref('asdasda')
watch(productQuantity, (newQuantity) => {
  count.value = newQuantity;
});
// // Используем ref для реактивного отслеживания количества
// const count = ref(productQuantity.value);

  const fetchProductItem = async () => {
    // pending.value = true; // Устанавливаем флаг загрузки
    try {
      const response = await axios.get(`${apiConfig.get_booth}${slug}`);
      product_item.value = response.data; // Присваиваем данные продукту//
      booth.value = response.data
      productId.value = response.data.id;
      // Проверяем, есть ли цена и скидка
      price.value = Math.round(product_item?.value?.price);
      discount.value = Math.round(product_item?.value?.discount);
      product_name.value = response.data.name;
      //console.log(response.data.name);
      // alert(product_item.value.category[0].slug)
      // fetchCatalog(product_item.value.category[0].slug);
      // slug = product_item.value.category[0].slug
  


      if (price.value && discount.value) {
          const discountAmount = Math.round((price.value * discount.value) / 100); // Сумма скидки
          total_price.value = Math.round(price.value - discountAmount); // Итоговая цена
      } else {
          total_price.value = Math.round(price.value); // Если скидки нет, итоговая цена равна цене
      };
    } catch (err) {
      error.value = err; // Обрабатываем ошибку
      //console.error('Ошибка при загрузке продукта:', err);
    } finally {
      pending.value = false; // Сбрасываем флаг загрузки
            updateAndLoadViewed(productId.value, slug)

    }
  };


const relevant_items = ref([])

async function get_relevation_items_item(){
  try{
    const response = await axios.post(apiConfig.relevant_products, {
      slug: slug,
    })

    if(response.data){
      relevant_items.value = response.data
    }
  } catch(error){

  }
}

// const viewed_products = ref([])

async function get_viewed_products_item(){
  try{
    const response = await axios.post(apiConfig.viewed_products, {
      slug: slug,
    })

    if(response.data){
      viewed_products.value = response.data
    }
  } catch(error){

  }
}


// Ключ выбранной цены — 'base' по умолчанию
const selectedKey = ref('base')

// Оставляем только цены > 0
const altPrices = computed(() =>
  (product_item.value?.prices || []).filter(p => Number(p?.price) > 0)
)

// Отображаемая цена
// const total_price = ref(1234) // пример базовой цены
const displayedPrice = computed(() => {
  if (selectedKey.value === 'base') {
    return total_price.value ?? 0
  }
  const p = altPrices.value.find(x => x.id === selectedKey.value)
  return p?.price ?? (total_price.value ?? 0)
})

// Выборы
function selectBase() {
  selectedKey.value = 'base'
}
function selectAlt(p) {
  selectedKey.value = p.id
}

// При смене товара сбрасываем выбор
watch(() => product_item.value?.id, () => {
  selectedKey.value = 'base'
})

// // Ключ выбранной цены — 'base' по умолчанию
// const selectedKey = ref('base')

// // Оставляем только цены > 0
// const altPrices = computed(() =>
//   // (product_item?.prices || []).filter(p => Number(p?.price) > 0)
//   (product_item.value?.prices || []).filter(...)
// )

// // Отображаемая цена
// const displayedPrice = computed(() => {
//   if (selectedKey.value === 'base') {
//     return total_price.value ?? 0
//   }
//   const p = altPrices.value.find(x => x.id === selectedKey.value)
//   return p?.price ?? (total_price.value ?? 0)
// })

// // Выборы
// function selectBase() {
//   selectedKey.value = 'base'
// }
// function selectAlt(p) {
//   selectedKey.value = p.id
// }

// // При смене товара сбрасываем выбор
// watch(() => product_item?.id, () => {
//   selectedKey.value = 'base'
// })

const currentUrl = ref('');
onMounted(async () => {
  currentUrl.value = window.location.href
  fetchProductItem(); // Вызываем функцию при монтировании компонента
  get_relevation_items_item();
  // get_viewed_products_item();

  
})

const scrollToWhy = () => {
  const el = document.getElementById('why_pay')
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' })
  }
}
const normalize = (s = '') =>
  String(s || '')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.,]$/g, '') // убирает точку/запятую в конце

// функция, которая проверяет: есть ли у текущего товара характеристика paramName со значением value и unit
const hasCurrentProductAttribute = (paramName, value, unit) => {
  const p = product_item?.value
  if (!p) return false

  const nameNorm = normalize(paramName)
  const valueNorm = normalize(value)
  const unitNorm = normalize(unit || '')

  return (p.dynamic_parameter_values || []).some(dp => {
    const dpName = normalize(dp.dynamic_parameter?.name || dp.dynamic_parameter || '')
    if (dpName !== nameNorm) return false

    const dpValue = normalize(dp.value)
    if (dpValue !== valueNorm) return false

    // если unit передали — проверяем, иначе считаем совпадение по name+value достаточным
    if (unitNorm) {
      const dpUnit = normalize(dp.info?.name || dp.unit || '')
      return dpUnit === unitNorm
    }
    return true
  })
}

// product_item у тебя уже заполняется в fetchProductItem()
// допустим product_item — ref, как у тебя
// const product_item = ref(null)

// const normalize = (str = '') => {
//   return String(str || '')
//     .replace(/\u00A0/g, ' ')              // NBSP -> space
//     .replace(/[\u200B-\u200D\uFEFF]/g, '')// zero-width
//     .trim()
//     .toLowerCase()
//     .replace(/\s+/g, ' ')                 // collapse spaces
//     .replace(/[.,]$/g, '')                // strip trailing dot/comma
// }

// Мапа: ключ = точное отображаемое имя dynamic_parameter (как в group_attributes),
// значение = array уникальных объектов { value, unit, slug, productId, productName }
const groupCharacteristicMap = computed(() => {
  if (!product_item?.value) return {};

  const map = {};
  const groups = product_item.value.groups || [];
  if (groups.length === 0) return map;

  // Если хочешь работать с конкретной группой: используем первую (как у тебя)
  const group = groups[0];

  // Пройдём по каждой мини-характеристике, берём её имя (как надо отображать)
  (group.group_attributes || []).forEach(groupAttr => {
    const displayName = groupAttr?.dynamic_parameter?.name || groupAttr?.dynamic_parameter || '';
    const keyNorm = normalize(displayName);
    // массив результатов и Set для уникальности
    const list = [];
    const seen = new Set();

    // значение в groupAttr может фильтровать (если задано)
    const filterValueNorm = (groupAttr?.value) ? normalize(groupAttr.value) : null;

    (group.products || []).forEach(product => {
      (product.attributes || []).forEach(prodAttr => {
        // совпадение по имени характеристики (без учёта регистра/пробелов)
        if (normalize(prodAttr.dynamic_parameter) !== keyNorm) return;

        // если в группе указано конкретное значение — фильтруем по нему
        if (filterValueNorm && normalize(prodAttr.value) !== filterValueNorm) return;

        const valNorm = normalize(prodAttr.value);
        const unitNorm = normalize(prodAttr.info?.name || prodAttr.unit || '');

        // ключ уникальности: value + unit (нормализованные)
        const uniqKey = `${valNorm}||${unitNorm}`;
        if (seen.has(uniqKey)) return;
        seen.add(uniqKey);

        // пушим оригинальные display-значения (чтобы сохранить регистр/формат)
        list.push({
          value: prodAttr.value,
          unit: prodAttr.info?.name || prodAttr.unit || '',
          slug: product.slug,
          productId: product.id,
          productName: product.name
        });
      });
    });

    // сохраняем результат под отображаемым именем (чтобы шаблон мог искать по attribute.dynamic_parameter.name)
    map[displayName] = list;
  });

  // debug: распечатать в консоль, если нужно
  // console.log('groupCharacteristicMap', map);

  return map;
});

definePageMeta({
  layout: 'page',
  title: product_name.value,
  breadcrumbs: [
  {
    title: product_name.value,
    url: '/product'
  },
    {
    title: 'Подкатегория',
    url: '/product/'
  }
  ],
  breadcrumbsTitle: product_name.value,
  breadcrumbsDescription: 'Описание подкатегории'
})

// Используем watch для отслеживания изменений в local_cart
watch(local_cart, (newCart) => {
  if (productExists.value) {
    const productInCart = newCart.find(item => item.id === productId);
    if (productInCart) {
      count.value = productInCart.quantity; // Обновляем count
    } else {
      count.value = 1; // Если продукт не найден в корзине, сбрасываем count
      //console.log('Продукт не найден в корзине')
    }
  } else {
    count.value = 1; // Если продукт не в корзине, сбрасываем count
    //console.log('Продукт не найден в корзине')
  }
}, { deep: true }); // Убедимся, что отслеживаются изменения в массиве




// Проверяем, есть ли цена и скидка
if (price && discount) {
  discountAmount.value = (price * discount) / 100; // Сумма скидки
    total_price.value = Math.round(price - discountAmount.value); // Итоговая цена
} else {
    total_price.value = Math.round(price); // Если скидки нет, итоговая цена равна цене
}



async function updateCartInLocalServer() {
  const productId = product_item?.value?.id;

              try {
            const response = await newAxios.post('carts/add/', {
                id: productId,
                quantity: count.value
            });

            //console.log('Данные на обновление корзины отправлены')

            if (response.data) {
                        // local_cart.value = response.data.items.map(cartItem => {
                        // const { id, quantity, info } = cartItem; // Извлекаем id, quantity и info
                        //         return {
                        //             id,
                        //             quantity,
                        //             // image: `${window.location.origin}${info.image}`,
                        //             ...info // Распаковываем все поля из info
                        //             };
                        //    });      
                //console.log(`Данные корзины с сервера${response.data.items}`)                
            };
            
            } catch (error){
                //console.error("Ошибка при обновлении корзины", error);
            }
}

function updateCartInLocalStorage() {
  const cartKey = 'cart'; // Ключ для localStorage
  const cart = store.local_cart;
  // Предположим, что у нас есть идентификатор продукта, который мы хотим обновить
  // const productId = productId.value;/* наш ID продукта */
  

   // Находим продукт в корзине
  const productInCart = cart.find(item => item.id === productId.value);

  if (productInCart) {
    productInCart.quantity = Math.round(count.value); // Обновляем количество
  } else {
    // Если продукта нет в корзине, можно добавить его с количеством
    cart.push({id: productId.value, quantity: count.value});
  }
  // Сохраняем обновленную корзину обратно в localStorage
  localStorage.setItem(cartKey, JSON.stringify(cart));
}

function increment() {
  count.value++;
  store.incrementItemCount(productId.value);
  if(productExists.value){
    if (!accessToken.value && !isAuthenticated.value){
      updateCartInLocalStorage();
    } else {
      updateCartInLocalServer();
    }    
  }  
}
function decrement() {
  if (count.value < 2) {
    return
  }
  else{
    count.value--;
    // Пример вызова функции
    store.decrementItemCount(productId.value);
    
      if(productExists.value){
      // Обновление корзины в localStorage
      if (!accessToken.value && !isAuthenticated.value){
      updateCartInLocalStorage();
          } else {
      updateCartInLocalServer();
    }
      }

  }
}

const add_to_cart_item = () => {
  load_add_to_cart.value = true
  const count_item = count.value
  store.addToCart(product_item.value, count_item);
}

const product = ref({
    id: 4,
    title: 'asdasdas',
    colors: ['зеленый', 'голубой', 'серый', 'белый'],
    image: '/item_color.png'
  });








import { ref } from 'vue';
import {
  SfScrollable,
  SfButton,
  SfIconChevronLeft,
  SfIconChevronRight,
  type SfScrollableOnDragEndData,
} from '@storefront-ui/vue';
import { unrefElement, useIntersectionObserver } from '@vueuse/core';
import { watch, type ComponentPublicInstance } from 'vue';


import { clamp } from '@storefront-ui/shared';
import { useCounter } from '@vueuse/core';
import { SfIconAdd, SfIconRemove, useId } from '@storefront-ui/vue';
import { apiConfig } from '~/api/api';

const min = ref(1);
const max = ref(999);
const inputId = useId();
// const { count, inc, dec, set } = useCounter(1, { min: min.value, max: max.value });
import { LazyIndexProductRelevant } from '#components';

import { routerKey } from 'vue-router';
// function handleOnChange(event: Event) {
//   const currentValue = (event.target as HTMLInputElement)?.value;
//   const nextValue = parseFloat(currentValue);
//   set(clamp(nextValue, min.value, max.value));
// }


const withBase = (filepath: string) => `https://storage.googleapis.com/sfui_docs_artifacts_bucket_public/production/gallery/${filepath}`;

const images = [
  { imageSrc: withBase('gallery_1.png'), imageThumbSrc: withBase('gallery_1_thumb.png'), alt: 'backpack1' },
  { imageSrc: withBase('gallery_2.png'), imageThumbSrc: withBase('gallery_2_thumb.png'), alt: 'backpack2' },
  { imageSrc: withBase('gallery_3.png'), imageThumbSrc: withBase('gallery_3_thumb.png'), alt: 'backpack3' },
  { imageSrc: withBase('gallery_4.png'), imageThumbSrc: withBase('gallery_4_thumb.png'), alt: 'backpack4' },
  { imageSrc: withBase('gallery_5.png'), imageThumbSrc: withBase('gallery_5_thumb.png'), alt: 'backpack5' },
  { imageSrc: withBase('gallery_6.png'), imageThumbSrc: withBase('gallery_6_thumb.png'), alt: 'backpack6' },
  { imageSrc: withBase('gallery_7.png'), imageThumbSrc: withBase('gallery_7_thumb.png'), alt: 'backpack7' },
  { imageSrc: withBase('gallery_8.png'), imageThumbSrc: withBase('gallery_8_thumb.png'), alt: 'backpack8' },
  { imageSrc: withBase('gallery_9.png'), imageThumbSrc: withBase('gallery_9_thumb.png'), alt: 'backpack9' },
  { imageSrc: withBase('gallery_10.png'), imageThumbSrc: withBase('gallery_10_thumb.png'), alt: 'backpack10' },
  { imageSrc: withBase('gallery_11.png'), imageThumbSrc: withBase('gallery_11_thumb.png'), alt: 'backpack11' },
];
const thumbsRef = ref<HTMLElement>();
const firstThumbRef = ref<HTMLButtonElement>();
const lastThumbRef = ref<HTMLButtonElement>();
const firstThumbVisible = ref(false);
const lastThumbVisible = ref(false);
const activeIndex = ref(0);

watch(
  thumbsRef,
  (thumbsRef) => {
    if (thumbsRef) {
      useIntersectionObserver(
        firstThumbRef,
        ([{ isIntersecting }]) => {
          firstThumbVisible.value = isIntersecting;
        },
        {
          root: unrefElement(thumbsRef),
          rootMargin: '0px',
          threshold: 1,
        },
      );
    }
  },
  { immediate: true },
);

watch(
  thumbsRef,
  (thumbsRef) => {
    if (thumbsRef) {
      useIntersectionObserver(
        lastThumbRef,
        ([{ isIntersecting }]) => {
          lastThumbVisible.value = isIntersecting;
        },
        {
          root: unrefElement(thumbsRef),
          rootMargin: '0px',
          threshold: 1,
        },
      );
    }
  },
  { immediate: true },
);

const onDragged = (event: SfScrollableOnDragEndData) => {
  if (event.swipeRight && activeIndex.value > 0) {
    activeIndex.value -= 1;
  } else if (event.swipeLeft && activeIndex.value < images.length - 1) {
    activeIndex.value += 1;
  }
};

const assignRef = (el: Element | ComponentPublicInstance | null, index: number) => {
  if (!el) return;
  if (index === images.length - 1) {
    lastThumbRef.value = el as HTMLButtonElement;
  } else if (index === 0) {
    firstThumbRef.value = el as HTMLButtonElement;
  }
};



const selectedColor = ref(null);
onMounted(() => {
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
  } else {
    alert('Пожалуйста, выберите цвет перед покупкой.');
  }
};


// const router = useRouter()

const goBack = () => {
  router.go(-1)
  // подождать чуть, пока произойдёт навигация
  setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 100)
}







</script>

<style scoped>
.item_tab{
  h2{
    font-size: 25px;
    font-weight: 500;
    margin: 0px 0px 20px 0px;
  }
}
.property-group{
  h3{
    font-size: 14px;
    font-weight: 400;
  }
}
.buttons {
  display: flex;
  gap: 0.5rem;
  margin-bottom: 1rem;
}
button.active {
  background-color: #007bff;background-color: #000000;
  color: white;
  padding: 10px 10px 10px 10px;
    border-radius: 5px;
    display: flex;
    align-items: center;
}
button{
  background-color: #F0F0F0;
  padding: 10px 10px 10px 10px;
  border-radius: 5px;
  display: flex;
  align-items: center;
    text-align: center;
  align-items: center;
  justify-content: center;
}



button.disabled {
  opacity: 0.4;
}

button.invalid {
  cursor: pointer;
}

button.disabled:hover {
  opacity: 0.6;
}


.layer_complictation_info{
  display: flex;
  gap: 20px;
  flex-wrap: wrap;

  ul{
    display: flex;
    flex-direction: column;
    gap: 10px;
    font-size: 14px;
  }
}
.bitovka_content{
  display: flex;
  width: 100%;
  justify-content: space-between;
  margin: 0 auto;
  gap: 20px;
}
.bytovka_left{
  width: max-content;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.bitovka_right{
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 20px;
}
.item_complect{
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0px 0px 20px 0px;
  overflow-y: auto;

  button{
    height: 50px;
    margin: 0px 10px 0px 0px;
    padding: 10px 20px 10px 20px;
    border-radius: 5px;
    background-color: #F0F0F0;
    font-size: 15px;
    font-weight: 500;
    color: #272727;
    border: none;
    cursor: pointer;
    width: 100%;
    min-width: max-content;
  }
  button:hover{
    background-color: #272727;
    color: #FFFFFF;
  }
  button.active{
    background-color: #FEF127;
  }button.active:hover{
    color: #272727;
  }
}
.bitovka_page_layer{
  display: flex;
  gap: 20px;
  flex-wrap: nowrap;
  width: 100%;

  

  .item_attributes_layer{
    width: 100%;
    padding:20px 20px 20px 20px;
    background-color: #FFFFFF!IMPORTANT;
    border-radius: 5px;

    h2{
      font-size: 25px;
      font-weight: 600;
      margin: 0px 0px 10px 0px;
      width: 100%;
    }
  }

  .attributes{
    h2{
      font-size: 14px;
      font-weight: 400;
    }
  }
}
.attributes{
  margin: 20px 0px 0px 0px;
  border-bottom: 1px solid #00000010;
  padding: 0px 0px 20px 0px;
}
.attributes h2{
  font-size: 14px;
  font-weight: 400;
  margin: 0px 0px 10px 0px;
}
.attributes ul{
  display: flex;
  width: 100%;
  flex-wrap: wrap;
  gap: 10px;
}
.attribute{
  display: flex;
  align-items: center;
  justify-content: center;
  width: 25%;
  background-color: #272727;background-color: #F0F0F0;
  color: #FFFFFF; color: #272727;
  height: 50px;
  border-radius: 5px;
  width: max-content;
  padding: 0px 20px 0px 20px;
  font-size: 15px;
  font-weight: 500;
}
.attribute--active{
  background-color: #272727;
  color: #FFFFFF;
}
.delivery_text.delivery_text span {
    font-size: 25px;
    font-weight: 500;
    margin: 20px 0px 0px 0px;
    display: flex;
}
.delivery_text.delivery_text ul {
    margin: 20px 0px 0px 0px;
    display: flex;
    flex-direction: column;
    gap: 10px;
}
.delivery_text.delivery_text ul div {
    width: 100%;
    max-width: 250px;
    width: 200px;
    display: flex;
    align-items: center;
}
.delivery_text.delivery_text ul div svg {
    min-width: 18px;
    min-height: 18px;
    max-width: 18px;
    max-height: 18px;
    width: 18px;
    height: 18px;
}
.delivery_text.delivery_text p {
    margin: 20px 0px 0px 0px;
    display: flex;
    gap: 10px;
}
.price_layout{
  display: flex;
  align-items: flex-start;
  gap: 20px;
  justify-content: flex-start;
  flex-wrap: wrap;
}
.tabs_content{
  display: flex;
  justify-content: space-between;
}
.tab_content{
width: 100%;
}
.items_social{
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0px 0px 0px 0px;
  cursor: default;
}.items_social svg{
  margin: 0!IMPORTANT;
  padding: 0!IMPORTANT;
}
.tab_ads{
  display: flex;
  flex-direction: column;
  height: max-content;
  width: 424px;
  padding: 20px 20px 20px 20px;
  border-radius: 5px;
  background-color:#272727;
  color: #ffffff;

  p{
    display: flex;
    gap: 10px;
    margin: 20px 0px 20px 0px;

    svg{
      min-width: 20px;
      min-height: 20px;
    }
  }
  h2{
    font-size: 25px;
    font-weight: ;
  }
}
.you-plan-form-layer{
  background-color: #272727;
  color: #FFFFFF;
  margin: 125px auto 125px auto;
  max-width: 1320px;
  width: calc(100% - 40px);
  
  && li{
    display: flex;
    align-items: flex-start;
    font-size: 18px;
    margin: 15px 0px 0px 0px;
  }

  && svg{
    margin: 0px 10px 0px 0px;
  }

}
.product_characteristic{
  margin: 0px 0px 10px 0px;
}
.li-title{
  font-size: 35px!IMPORTANT;
  font-weight: 700;
  margin: 0px 0px 20px 0px;
}

form{
  width: 90%;
  max-width: 450px;

  input{
    width: 100%;
    font-size: 15px;
    height: 50px;
    border-radius: 5px;
    padding: 0px 15px 0px 15px;
  }

  button{
    margin: 10px 0px 0px 0px;
  }
}

.form_contants {
    display: flex;
    width: -moz-max-content;
    width: max-content;
    margin: 25px auto auto auto;
}
.product_characteristics{
  max-width: 100%!IMPORTANT;
  flex-direction: column;

  div{
    width: 100%;
    display: flex;
  }
}
.product_characteristics dd {
    flex: 1; /* Все элементы будут одинаковой ширины */
    min-width: 0; /* Это обеспечит правильное поведение в случае переполнения */
}


@media (max-width: 979px){
  .plan-info.plan-info h2{
    font-size: 25px;
  }
  .plan-silder{
    max-width: 379px;
  }
  .plan-info span{
    font-size: 18px!IMPORTANT;
  }
  .plan-info.plan-info p{
    font-size: 14px;
  }
  .you-plans{
    padding: 50px 0px 50px 0px;
  }

  .you-plan-form-layer.you-plan-form-layer li{
    font-size: 14px;
  }

  .li-title{
    font-size: 20px!IMPORTANT;
    margin: 0px 20px 0px 0px!IMPORTANT;
  }
  
  .you-plan-form-layer{
    padding: 30px 30px 30px 30px;
  }
  .slider_info{
    margin: 0px 0px 50px 0px;
  }  
}
.priceButton{
    margin: 10px auto 0px auto;
    width: 100%;
    min-width: -moz-max-content;
    min-width: max-content;
    display: flex;
    align-items: center;
    border-radius: 5px;
    height: 50px;
    background-color: #CE2E411A;
    padding: 10px 20px 10px 20px;
}
.price_button{
  margin: 10px auto 0px auto;
    width: 100%;
    min-width: -moz-max-content;
    min-width: max-content;
    display: flex;
    align-items: center;
    border-radius: 5px;
    height: 50px;
    background-color: #CE2E411A;
    padding: 10px 10px 10px 10px;
}
/* h2{
  font-size: 25px;
}
.vhtml{
  h2{
    font-size: 25px;
    font-weight: 500;
  }
}
  li::after{
    content: "-";
    width: 50px;
    height: 2px;
  }
  



  li::before{
    content: "-";
  }

  ul{
        list-style: circle!IMPORTANT;
  } */


.documents_layer{
  h2{
    font-size: 35px;
    font-weight: 700;
    margin: 0px 0px 20px 0px;
  }
  margin: 0px 0px 40px 0px;
}



.item_short_characteristics{
  padding: 0px 0px 20px 0px;
  border-bottom: 1px solid #f0f0f0;
  border: none;
  margin: 0px 0px 20px 0px;

  && span{
    font-size: 25px;
    font-weight: 700;
    margin: 0px 0px 10px 0px;
    display: flex;
  }
  && dl{
    display: flex;
    flex-wrap: wrap;
    font-size: 16px;
  }
  && dt{
    width: 50%;
    margin: 0px 0px 5px 0px;
    font-weight: 500;
  }
  && dd{
    width: 50%;
    margin: 0px 0px 5px 0px;
  }
  && button{
    color: #CE2E41;
    margin: 10px 0px 0px 0px;
    font-size: 16px;
  }
}


  .product_characteristics{
    margin: 0px 0px 40px 0px;
    /* display: flex;
    flex-wrap: wrap;
    gap: 10px;
    width: 100%;
    width: max-content;
    max-width: 400px; */
    h2{
      font-size: 25px;
      font-weight: 500;
      width: 100%;
      margin: 0px 0px 20px 0px;
    }
    dd{
      width: 50%;
      font-weight: 500;
      min-width: 200px;
      text-transform: capitalize;
    }
    dt{
      width: 49%;
      width: max-content;
      font-weight: 400;
      text-transform:inherit;
    }

      && dl{
    display: flex;
    flex-wrap: wrap;
    font-size: 13px;
  }
  && dt{
    width: 50%;
    margin: 0px 0px 5px 0px;
    font-weight: 500;
    font-weight: 400;
            text-overflow: ellipsis;
    overflow: hidden;
    word-break: break-all;
  }
  && dd{
    width: 50%;
    margin: 0px 0px 5px 0px;

  }
  }
.product_description{
  h2{
    font-size: 35px;
    font-weight: 700;
    padding: 0px 0px 40px 0px;
  }
  li{
    list-style:disc!IMPORTANT;
  }
}
.why_pay{
  display: flex;
  flex-direction: column;
  gap: 20px;
  margin: 40px 0px 0px 0px;

  h2{
    font-size: 35px;
    font-weight: 700
  }
  p{
    font-size: 25px;
    font-weight: 500;
  }

  ul{
    display: flex;
    flex-direction: column;
    gap: 10px;

    li {
      font-size: 15px;
    }
    
    svg{
      min-width: 18px;
      min-height: 18px;
    }
  }
}
.ProductLayerSettings{
  background-color: #FFFFFF;
  width: 100%;
  margin: px auto 125px auto;
  padding: 40px 0px 40px 0px;
}
.object-cover{object-fit: contain;}
.item_count{
  display: flex;
  justify-content: space-between;
  font-size: 20px;
  font-weight: 700;
  width: 100px;
  align-items: center;
  gap: 10px;
  /* border: 1px solid #f0f0f0; */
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
.item_content_layout_page{
  display: flex;
  flex-wrap: wrap;
  gap: 20px;
  flex: 1;
  align-items: flex-start;
  justify-content: flex-end;
}
/* 
.item_content_layout_page > :nth-child(2){
  max-width: calc(100% - 444px)!IMPORTANT;
}
.item_content_layout_page > :nth-child(3){
  max-width: calc(100% - 444px)!IMPORTANT;
  float: right;
  position: relative; 
  margin: -290px 0px 0px 0px;
  margin: -275px 0px 40px 0px;
  width: 100%;
}*/
.delivery_layout{
  display: flex;
  gap: 20px;

  && span{
    font-size: 18px;
    font-weight: 700;
    margin: 0px 0px 10px 0px;
    display: flex;
  }

  && li{
    display: flex;
    align-items: flex-start;
    margin: 0px 0px 5px 0px;
  }
  
  && svg{
    min-width: 18px;
    min-height: 18px;
    position: relative;
    top: 4px;
  }
}
.item_short_characteristics{
  padding: 0px 0px 20px 0px;
  border-bottom: 1px solid #f0f0f0;
  margin: 0px 0px 20px 0px;
  display: flex;
  flex-direction: column;
  border: none;
  margin: 0;
  gap: 10px;

  && span{
    font-size: 25px;
    font-weight: 700;
    margin: 0px 0px 10px 0px;
    display: flex;
  }
  && dl{
    display: flex;
    flex-wrap: wrap;
    font-size: 16px;
    font-weight: 400;
  }
  && dt{
    width: 50%;
    margin: 0px 0px 15px 0px;
    font-weight: 400;
  }
  && dd{
    width: 50%;
    margin: 0px 0px 15px 0px;
  }
  && button{
    color: #CE2E41;
    margin: 10px 0px 0px 0px;
    font-size: 16px;
  }
}
.item_color_list{
  display: flex;
  gap: 10px;
  width: 100%;
  padding: 20px 0px 20px 0px;
  flex-direction: column;
  border-bottom: 1px solid #f0f0f0;
  margin: 0px 0px 20px 0px;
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

.item_info_layer{
  display: flex;
  gap: 20px;
  justify-content: space-between;
  flex-direction: column;
}
.payment_info{
  background-color: #FFFFFF;
  padding: 20px 20px 20px 20px;
  gap: 10px;
  display: flex;
  && ul{
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  && li{
    display: flex;
    align-items: flex-start;
    font-size: 14px;
    color: #777777;
  }
  && svg{
    min-width: 18px;
    min-height: 18px;
    top: 0px;
    position: relative;
  }
  && a{
    color: #CE2E41;
  }
  && title_pay_info{
    display: inline;
    color: #272727;
  }
}
.item_payment_info{
  width: 100%;
  max-width: 312px;
}


.item_pay_action{
  display: flex;
  gap: 10px;
  align-items: stretch;

  && input{
    font-size: 15px;
    max-width: max-content;
  }
  
  && button{
    max-width: 100%;
    padding: 0px 25px 0px 25px;
  }
}

.item_pay_action .fill-current{
  color: #CE2E41;
}

.item_price{
  margin: 0px 0px 15px 0px;

  .price{
    font-size: 25px;
    color: #CE2E41;
    font-weight: 700;
  }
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


.GiveAll{
  min-width: max-content;
  && button{
    background-color: #CE2E411A;
    width: 100%;
    max-width: 215px;
    border-radius: 5px;
    display: flex;
    justify-content: center;
    align-items: center;
    height: auto;
    font-weight: 700;
    font-size: 15px;
    padding: 10px 25px 10px 25px;
    color: #CE2E41;
  }

  && span{
    margin: 0px 0px 10px 0px;
    display: flex;
    width: 100%;
  }
}
.item_info{
  background-color: #FFFFFF;
  padding: 20px 20px 20px 20px;
  border-radius: 5px;
  width: 100%;
}
.item_info_layer_contacts{
  display: flex;
  flex-direction: row;
  width: 100%;
  justify-content: space-between;
  flex: 1;
  gap: 20px;
  /* padding: 0px 0px 20px 0px;
  border-bottom: 1px solid #F0F0F0; */

  && svg{
    margin: 0px 10px 0px 0px;
  }

  && span{
    margin: 0px 0px 15px 0px;
    font-size: 15px;
  }
}
.item_info_layer_contacts_links{
  display: flex;
  align-items: center;
  flex-direction: column;
  
  && number{
    margin: 0px 20px 0px 0px;
  }
}
.item_offer_layout{
  padding: 25px 25px 25px 25px;
  background-color: #FFFFFF;
  border-radius: 5px;
  width: 100%;
  max-height: max-content;
}
.item_layout_content{
  display: flex;
  width: 100%;
  flex-direction: column;
  gap: 20px;
}



.item_layout{
  display: flex;
  justify-content: space-between;
  gap: 24px;
  margin: auto auto 50px auto;
}
.item_galery{
  width: 424px;
  padding: 15px 15px 15px 0px;
  background-color: #FFFFFF;
  border-radius: 5px;
  min-width: 424px;
  max-height: max-content;
  overflow: hidden;
}
.item_title{
  margin: 25px auto 20px auto;
  width: 100%;
  width: calc(100% - 40px);
  display: flex;


  && h1{
    display: flex;
    font-size: 32px;
    font-weight: 700;
    justify-content: space-between;justify-content: space-between;
    flex-direction: row;
    width: 100%;
  }
}

.item_article{
  font-size: 14px;
  font-weight: 400;
}

.item_nav_info{display: flex;align-items: center;gap: 25px;min-width: 290px;min-width: max-content;gap: 40px;}
.item_nav_info button{font-size: 14px;font-weight: 400;display: flex;align-items: center;}
.item_nav_info button svg{
  margin: 0px 15px 0px 0px;
}


@media (max-width: 1200px){
  .item_info_layer_contacts{
    flex-direction: column;
  }
  .item_info_layer_contacts_links{
    align-items: flex-start;
  }
  .item_social_number{
    min-width: max-content;
  }
}

@media (max-width: 999px){

  .you-plan-form-layer{
    margin: 40px auto 40px auto;
  }
.item_pay_action{
  flex-wrap: wrap;
}
.item_pay_action button{
  max-width: 50%!IMPORTANT;
  width: 100%;
}
.item_pay_action button:last-child{
  width: 100%;
  max-width: 100%!IMPORTANT;
}
.item_content_layout_page > :nth-child(3){
  max-width: calc(100%)!IMPORTANT;
  float: right;
  /* position: relative; */
  margin: 0px 0px 0px 0px;
}
.item_offer_layout{
  height: auto;
  max-height: 100%;
  justify-content: space-between;
  display: flex;
  flex-direction: column;
  
  && .item_price_input{
    width: 100%;
    max-width: 100%;
    padding: 11px 0px 11px 0px;
  }
  && button{
    width: 100%!IMPORTANT;
    max-width: 100%!IMPORTANT;
  }

  /* && button:last-child{
    width: 100%!IMPORTANT;
    max-width: 100%!IMPORTANT;
  } */
}
.item_content_layout_page{
  align-items: stretch;
}
.item_galery{
  min-width: 348px!IMPORTANT;
  min-height: 348px!IMPORTANT;
  width: 348px;
  width: calc(50% - 10px);
  width: 100%;
  max-width: 348px!IMPORTANT;
}
/* .item_content_layout_page > :nth-child(2) {
    max-width: calc(100% - 370px) ! IMPORTANT;
    width: calc(50% - 10px);
    max-width: auto!IMPORTANT;
} */


.item_offer_layout{
    width: calc(50% - 10px)!IMPORTANT;
    max-width: 100%!IMPORTANT;
    width: 100%!IMPORTANT;
}
.item_info{
  width: calc(50% - 10px);
  width: 100%;
}
.item_payment_info{
  max-width: 100%;
  width: calc(50% - 10px);
}

.item_title{
  && h1{
    flex-direction: column;
    gap: 10px;
  }
}
.item_layout{
  margin: 0px 0px 40px 0px!IMPORTANT;
}
}


@media (max-width: 768px){
  .bitovka_content{
    flex-direction: column;
  }
  .bytovka_left{
    width: 100%;
  }
  .item_galery{
    max-height: 348px!IMPORTANT;
    max-width: 100%!IMPORTANT;

    img{
      max-height: 300px;
    }
  }
}

@media (max-width: 679px){
  .item_content_layout_page{
    width: 100%;
    max-width: 100%;
    flex-direction: column;
  }
  .item_galery{
    width: 100%;
    max-width: 100%;
    min-width: 95%!IMPORTANT;
  }
  .item_layout_content{
    width: 95%;
    margin: 0 auto;
  }
  .item_offer_layout{
    width: 100%!IMPORTANT;
    max-width: 100%!IMPORTANT;
  }
  .item_content_layout_page{
    width: 100%!IMPORTANT;
    max-width: 100%!IMPORTANT;
  }
  .item_content_layout_page > :nth-child(2) {
    max-width: 95%!IMPORTANT;
    margin: 0 auto;
  }
  .item_info_layer{
    flex-direction: column;
  }
  .item_payment_info{
    width: 100%;
    max-width: 100%;
    margin: 0px 0px 40px 0px;
  }
  .delivery_layout{
    flex-direction: column;
  }
  .item_title.item_title h1{
    font-size: 20px;
  }
  .max-h-\[600px\] {
      max-height: 320px;
  }
  .item_galery{
    width: 95%;
    margin: 0 auto;
  }
  .item_layout{
    width: 100%!IMPORTANT;
    margin: 0 auto!IMPORTANT;
  }
  .you-plan-form-layer{
    flex-direction: column;
    margin: 40px auto 40px auto;

    form{
      width: 100%;
      margin: 20px 0px 0px 0px;
    }
  }
  .tabs_content{
    flex-direction: column;
  }
  .item_info{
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

.item_help{
  min-width: max-content;
}
.price-main {
  font-weight: bold;
  font-size: 1.2rem;
  margin-bottom: 8px;
  z-index: 99999;
}

.price-buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  z-index: 99999;
  align-items: center;
  font-size: 13px;
  margin: 10px 0px 20px 0px;
  margin: 4px 0px 20px 0px;
  font-weight: 500;
}

.item_price_dymanic_yes {
  padding: 4px 8px;
  background-color: #F0F0F0;
  cursor: pointer;
  border-radius: 4px;
  z-index: 99999;
  font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.item_price_dymanic_yes.active {
  background-color: #272727;
  width: max-content;
  color: #FFFFFF;
  pointer-events: none!IMPORTANT;
  cursor: default!IMPORTANT;
}

.item_price_dymanic_yes:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

.reset-btn {
  background: #f4f4f4;
  font-size: 0.9rem;
    z-index: 99999;
      font-size: 13px;
  display: flex;
  align-items: center;
  justify-content: center;
    padding: 4px 8px;
  background-color: #F0F0F0;
  cursor: pointer;
  border-radius: 4px;
}







.breadcrumb {
    list-style: none;
    padding: 0;
    display: flex;
    flex-wrap: nowrap;
    overflow: hidden;
    overflow-x: auto;
    /* padding: 0px 0px 4px 0px; */
}@media (max-width: 768px){
.breadcrumb {
    list-style: none;
    padding: 0;
    display: flex;
    flex-wrap: nowrap;
    overflow: hidden;
    overflow-x: auto;
    padding: 0px 0px 4px 0px;
}
.tab_ads{
  width: 100%;
}
}
.breadcrumb li {
    margin-right: 10px;
    min-width: max-content;
}

.breadcrumb::-webkit-scrollbar {
  width: 2px!IMPORTANT; /* ширина скроллбара */
  background: #ce2e41;
    height: 2px;
}

.breadcrumb::-webkit-scrollbar-thumb {
  background: #ce2e41; /* цвет ползунка */
  border-radius: 4px;
  height: 2px;
}

.breadcrumb::-webkit-scrollbar-track {
  background: #f5f5f5; /* цвет фона трека */
    height: 2px;  height: 2px;
}
  .item_attributes_layer{
    width: 100%;
    padding:20px 20px 20px 20px;
    background-color: #FFFFFF!IMPORTANT;
    border-radius: 5px;
  }

  .catalog-section-custom{
  max-width: 100%!IMPORTANT;
}


.why-section {
  background: #f2f2f2;
  padding: 0px 0;

  && .container {
  max-width: 1280px;
  padding: 0 0 0 0;
  margin: 0 auto;
}
}



.why-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
}

.why-card {
  display: flex;
  gap: 16px;
  background: #ffffff;
  padding: 28px;
  border-radius: 15px;
  box-shadow: 0 2px 6px rgba(0,0,0,0.04);
  align-items: flex-start;
}

.icon img {
  width: 40px;
  height: 40px;
  display: block;
  min-width: 40px;
  min-height: 40px;
}

h3 {
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 6px;
}

p {
  font-size: 16px;
  margin: 0;
  color: #444;
}

/* Адаптив */
@media (max-width: 992px) {
  .why-grid {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .why-grid {
    grid-template-columns: 1fr;
  }
}


.request-banner {
  background: #2d2d2d; /* тёмно-серый/почти чёрный */
  padding: 40px 40px;
  margin: 40px 0;
  border-radius: 10px;
  width: 100%;


  && .container {
  max-width: 1280px;
  margin: 0 auto;
  padding: 0 0 0 0;
}
}



.banner-content {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 40px;
}

.banner-text h2 {
  color: #fff;
  font-size: 34px;
  font-weight: 800;
  margin: 0 0 16px;
}

.banner-sub {
  color: #fff;
  font-size: 18px;
  display: flex;
  align-items: center;
  gap: 10px;
  margin: 0;
}

.check {
  color: #28c53a;
  font-size: 22px;
  line-height: 1;
}

.banner-btn {
  background: #ffe500;
  color: #000;
  font-size: 18px;
  font-weight: 600;
  border: none;
  padding: 16px 28px;
  border-radius: 10px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 10px;
  transition: 0.25s ease;
}

.banner-btn:hover {
  background: #ffdf00;
}

.arrow {
  font-size: 20px;
  font-weight: 700;
}

/* Адаптив */
@media (max-width: 900px) {
  .banner-content {
    flex-direction: column;
    text-align: center;
  }
}
</style>