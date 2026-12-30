<template>

    <CatalogCartRecommendationsModal
      v-if="auth_store.showRecommendationsModal"
      :product="auth_store.addedProductForModal"
      :recommendations="auth_store.recommendationsForModal"
      @close="auth_store.closeRecommendationsModal"
    />

    <Modal v-model="ticket_tender">
     <LazyTicketsTender />
    </Modal>
    <Modal v-model="selection">
     <LazyTicketsSelection />
    </Modal>
    <Modal v-model="wholesale_prices">
     <LazyTicketsWhosales/>
    </Modal>
    <Modal v-model="opt_price">
     <LazyTicketsOptPrice />
    </Modal>
    <Modal v-model="favorable_conditions">
     <LazyTicketsFC />
    </Modal>
    <Modal v-model="get_opt">
     <LazyTicketsGetOpt />
    </Modal>
    <Modal v-model="price_list">
     <LazyTicketsPriceList />
    </Modal>
    <Modal v-model="cost_analysis">
      <LazyTicketsCostAnalysis />
    </Modal>
    <Modal v-model="callback">
      <LazyTicketsCallback />
    </Modal>     
  <!-- <div> -->
    <header>
      <!-- <button @click="toogle_auth_form"style="z-index: 9;position: fixed;right: 25px;top: 15px;">X</button> -->
      <nav>
        <AuthForm ref="AuthFormLogin"></AuthForm>
        <MobileMenu ref="mobileMenuRef" @update:open="mobileMenuOpen = $event" @open-partner-card="openPartnerCard"></MobileMenu>

      <!-- hover: @mouseenter="openAllItemsMenu" -->
      <div
        class="items_all_layer_index"
        :class="{'active': allItemsButtonOpen, 'is-menu-pinned': navUserMenuPinned}"
        :style="navUserMenuPinned ? { '--pinned-nav-height': `${navUserMenuHeight}px` } : undefined"
      >
        <div class="content items_all br-5" style="width:100%;max-width:100%;" @click="handleCatalogAreaClick">
          <div class="nav_pc_device">
            <div class="navig">
              <div class="categories">
                <ul class="main-categories">
                  <li v-if="menuCategories?.length > 0"
                    v-for="(category, index) in menuCategories"
                    :key="category?.id || category?.slug || index"
                    @mouseenter="onCategoryHover(index, category, $event)"
                  >
                    <button if="" :class="{ active: activeIndex === index }"><NuxtLink :to="`/catalog/${category?.slug}/`">{{ category?.name }}</NuxtLink></button>
                  </li>
                </ul>
              </div>
              <div class="subcategory-display" v-if="activeIndex !== -1 && getActiveCategory()" @mouseenter="clearHideTimeout" @mouseleave="startHideSubmenu">
                
                <div
                    class="subcategory_group"
                    v-for="(subcategory, subIndex) in getActiveCategory()?.subcategories"
                    :key="subcategory?.id || subcategory?.slug || subIndex">
                    <h2
                      class="subcategory_group_title"
                      @mouseenter="onMenuTargetHover('subcategory', subcategory, $event)"
                    >
                      <NuxtLink :to="`/catalog/${getActiveCategory()?.slug}/${subcategory?.slug}/`">
                        <span class="menu_cat_name">{{ subcategory?.name }}</span>
                        <span
                          v-if="subcategory?.products_count"
                          class="menu_cat_count"
                          aria-label="Количество товаров"
                        >{{ subcategory.products_count }}</span>
                      </NuxtLink>
                    </h2>
                  <ul class="subsubcategory_list">
                    <li
                      v-for="subsub in subcategory?.sub_subcategories"
                      :key="subsub?.id || subsub?.slug"
                      @mouseenter="onMenuTargetHover('sub_subcategory', subsub, $event)"
                    >
                      <NuxtLink  :to="`/catalog/${getActiveCategory()?.slug}/${subcategory?.slug}/${subsub?.slug}/`">
                        <span class="menu_cat_name">{{ subsub?.name }}</span>
                        <span
                          v-if="subsub?.products_count"
                          class="menu_cat_count"
                          aria-label="Количество товаров"
                        >{{ subsub.products_count }}</span>
                      </NuxtLink>
                    </li>
                  </ul>
                </div>
              </div>
              <div class="menu_products_preview" v-if="showMenuProductsPreview" :style="{ top: `${menuPreviewTop}px`, left: `${menuPreviewLeft}px` }" @click.stop>
                <div class="menu_products_preview_head">
                  <h3>{{ activeMenuTarget?.name }}</h3>
                  <div class="menu_products_preview_actions">
                    <span v-if="menuProductsLoading">Загрузка...</span>
                    <button type="button" class="menu_products_close" aria-label="Закрыть окно товаров" @click.stop="closeMenuProductsPreview">
                      ×
                    </button>
                  </div>
                </div>
                <div class="menu_products_brand_filter" v-if="availableMenuBrands.length > 0 && !menuProductsLoading">
                  <button
                    class="menu_products_brand_button"
                    type="button"
                    :aria-expanded="menuBrandDropdownOpen"
                    @click.stop="toggleMenuBrandDropdown"
                  >
                    Бренд: {{ selectedMenuBrand || 'Все бренды' }}
                  </button>
                  <ul class="menu_products_brand_dropdown" v-if="menuBrandDropdownOpen" @click.stop>
                    <li>
                      <button
                        type="button"
                        :class="{ active: !selectedMenuBrand }"
                        @click.stop="selectMenuBrand('')"
                      >
                        Все бренды
                      </button>
                    </li>
                    <li v-for="brand in availableMenuBrands" :key="brand">
                      <button
                        type="button"
                        :class="{ active: selectedMenuBrand === brand }"
                        @click.stop="selectMenuBrand(brand)"
                      >
                        {{ brand }}
                      </button>
                    </li>
                  </ul>
                </div>
                <div class="menu_products_loader" v-if="menuProductsLoading">
                  <span></span>
                </div>
                <ul class="menu_products_list" v-else @mouseleave="handleMenuProductListLeave">
                  <li
                    v-for="product in filteredMenuProducts"
                    :key="product?.id"
                    @mouseenter="handleMenuProductHover(product, $event)"
                  >
                    <NuxtLink :to="`/product/${product?.slug}/`" @click="allItemsButtonOpen = false">
                      <img :src="getMenuProductImage(product)" :alt="product?.name">
                      <span>{{ product?.name }}</span>
                    </NuxtLink>
                  </li>
                </ul>
                <div class="menu_product_hover_card" v-if="hoveredMenuProduct" :style="{ top: `${menuProductHoverTop}px`, left: menuProductHoverLeft }" @mouseenter="cancelMenuProductHoverClose" @mouseleave="clearHoveredMenuProduct">
                  <p class="menu_product_hover_title">{{ hoveredMenuProductDetail?.name || hoveredMenuProduct?.name }}</p>
                  <div class="menu_product_hover_loader" v-if="menuProductDetailsLoading">
                    Загружаем характеристики...
                  </div>
                  <ul class="menu_product_hover_props" v-else-if="hoveredMenuProductCharacteristics.length > 0">
                    <li v-for="(item, idx) in hoveredMenuProductCharacteristics" :key="`${item.name}-${idx}`">
                      <span>{{ item.name }}</span>
                      <b>{{ item.value }}</b>
                    </li>
                  </ul>
                  <div class="menu_product_hover_buttons">
                    <NuxtLink
                      class="menu_product_hover_more"
                      :to="`/product/${(hoveredMenuProductDetail?.slug || hoveredMenuProduct?.slug)}/`"
                      @click="allItemsButtonOpen = false"
                    >
                      Подробнее
                    </NuxtLink>
                    <button
                      type="button"
                      class="menu_product_hover_btn cart"
                      :class="{ in_cart: hoveredProductInCart }"
                      @click.stop="addHoveredProductToCart"
                    >
                      {{ hoveredProductInCart ? 'В корзине' : 'В корзину' }}
                    </button>
                    <button
                      type="button"
                      class="menu_product_hover_btn favorite"
                      :disabled="hoverFavoriteLoading"
                      @click.stop="toggleHoveredProductFavorite"
                    >
                      {{ hoveredMenuProductIsFavorite ? 'Убрать из избранного' : 'В избранное' }}
                    </button>
                  </div>
                </div>
                <NuxtLink class="menu_products_all" :to="activeMenuTargetLink" @click="allItemsButtonOpen = false">
                  Смотреть все
                </NuxtLink>
              </div>
            </div>
          </div>
          <!-- <div class="nav_pc">
            <navig>
              <ul class="main-categories">
                <li v-for="(category, index) in categories" :key="index">
                  <button @click.prevent="toggleSubmenu(index)">{{ category.name }}</button>
                </li>
              </ul>
              <div class="sub_cut">
                <ul v-if="activeIndex !== -1">
                  <li v-for="(subcategory, subIndex) in categories[activeIndex].subcategories" :key="subIndex">
                    <NuxtLink :to="subcategory.link">{{ subcategory.name }}</NuxtLink>
                    <ul v-if="subcategory.subcategories">
                      <li v-for="(subSubcategory, subSubIndex) in subcategory.subcategories" :key="subSubIndex">
                        <NuxtLink :to="subSubcategory.link">{{ subSubcategory.name }}</NuxtLink>
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
            </navig>
          </div> -->
        </div>
      </div>

      <div class="sideMenuAlert">
        <img src="~/assets/img/top_header.jpg" alt="">
        <div class="top_alert_bg"></div>
        <span>Цены и наличие материалов уточняйте у менеджеров.</span>
        
      </div>
      <div class="sideMenuLayout" :class="{ 'is-more-open': sideMenuMoreOpen, 'is-user-menu-pinned': navUserMenuPinned }">
        <div class="content sideMenu">
          <ul class="meeting-top-links">
            <li style="margin-bottom: 0px;"><NuxtLink to="/otzivi/">Отзывы</NuxtLink></li>
            <li style="margin-bottom: 0px;"><NuxtLink to="/blog/">Блог</NuxtLink></li>
            <li style="margin-bottom: 0px;"><NuxtLink to="/news/">Новости</NuxtLink></li>
            <li style="margin-bottom: 0px;"><NuxtLink to="/pay/">Оплата</NuxtLink></li>
            <li style="margin-bottom: 0px;"><NuxtLink to="/delivery/">Доставка</NuxtLink></li>
          </ul>
          <div class="sideMenuInfo">
            <NuxtLink to="" @click="price_list=true">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9 1.5C4.86 1.5 1.5 4.86 1.5 9C1.5 13.14 4.86 16.5 9 16.5C13.14 16.5 16.5 13.14 16.5 9C16.5 4.86 13.14 1.5 9 1.5ZM9.75 14.25H8.25V12.75H9.75V14.25ZM11.3025 8.4375L10.6275 9.1275C10.0875 9.675 9.75 10.125 9.75 11.25H8.25V10.875C8.25 10.05 8.5875 9.3 9.1275 8.7525L10.0575 7.8075C10.335 7.5375 10.5 7.1625 10.5 6.75C10.5 5.925 9.825 5.25 9 5.25C8.175 5.25 7.5 5.925 7.5 6.75H6C6 5.0925 7.3425 3.75 9 3.75C10.6575 3.75 12 5.0925 12 6.75C12 7.41 11.73 8.01 11.3025 8.4375Z" fill="#CE2E41"/>
              </svg>
              Помощь в подборе
            </NuxtLink>
            <span style="display: flex;gap: 0px;align-items: center;">

              <div class="phone_info" style="display: flex;gap: 0px;flex-wrap: wrap;max-width: 150px;min-width: 154px;">
                <svg style="position: relative;top: 0px;" width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4.965 8.0925C6.045 10.215 7.785 11.9475 9.9075 13.035L11.5575 11.385C11.76 11.1825 12.06 11.115 12.3225 11.205C13.1625 11.4825 14.07 11.6325 15 11.6325C15.4125 11.6325 15.75 11.97 15.75 12.3825V15C15.75 15.4125 15.4125 15.75 15 15.75C7.9575 15.75 2.25 10.0425 2.25 3C2.25 2.5875 2.5875 2.25 3 2.25H5.625C6.0375 2.25 6.375 2.5875 6.375 3C6.375 3.9375 6.525 4.8375 6.8025 5.6775C6.885 5.94 6.825 6.2325 6.615 6.4425L4.965 8.0925Z" fill="#CE2E41"/>
              </svg>
            
            <a :href="`tel:${authStore?.contacts?.phone || '+74951590110'}`" style="color: #000000;text-decoration: none;text-transform: none;">{{authStore?.contacts?.phone}}</a>
            <div class="workScheduleWrap">
              <span class="workScheduleTrigger">
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-35616072=""><path d="M9 1.5C4.86 1.5 1.5 4.86 1.5 9C1.5 13.14 4.86 16.5 9 16.5C13.14 16.5 16.5 13.14 16.5 9C16.5 4.86 13.14 1.5 9 1.5ZM9.75 14.25H8.25V12.75H9.75V14.25ZM11.3025 8.4375L10.6275 9.1275C10.0875 9.675 9.75 10.125 9.75 11.25H8.25V10.875C8.25 10.05 8.5875 9.3 9.1275 8.7525L10.0575 7.8075C10.335 7.5375 10.5 7.1625 10.5 6.75C10.5 5.925 9.825 5.25 9 5.25C8.175 5.25 7.5 5.925 7.5 6.75H6C6 5.0925 7.3425 3.75 9 3.75C10.6575 3.75 12 5.0925 12 6.75C12 7.41 11.73 8.01 11.3025 8.4375Z" fill="currentColor" data-v-35616072=""></path></svg>
                График работы</span>
              <div class="workScheduleDropdown">
                <p class="workScheduleDropdown__title">График работы</p>
                <p class="workScheduleDropdown__hours">Пн-Пт: с 9:00 до 18:00</p>
                <p
                  v-if="authStore?.contacts?.delivery_address"
                  class="workScheduleDropdown__address"
                >
                  <span class="workScheduleDropdown__label">Адрес самовывоза</span>
                  {{ authStore.contacts.delivery_address }}
                </p>
                <p
                  v-if="authStore?.contacts?.address_office"
                  class="workScheduleDropdown__address"
                >
                  <span class="workScheduleDropdown__label">Адрес офиса</span>
                  {{ authStore.contacts.address_office }}
                </p>
                <a
                  v-if="authStore?.contacts?.phone"
                  class="workScheduleDropdown__link"
                  :href="`tel:${authStore.contacts.phone}`"
                >
                  {{ authStore.contacts.phone }}
                </a>
                <a
                  v-if="authStore?.contacts?.email"
                  class="workScheduleDropdown__link workScheduleDropdown__link_email"
                  :href="`mailto:${authStore.contacts.email}`"
                >
                  {{ authStore.contacts.email }}
                </a>
              </div>
            </div>
          </div>
          </span>

            <div class="sideMenuInfoActions">
              <button
                type="button"
                class="header-callback-btn"
                @click="callback = true"
              >
                <svg width="16" height="16" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                  <path d="M4.965 8.0925C6.045 10.215 7.785 11.9475 9.9075 13.035L11.5575 11.385C11.76 11.1825 12.06 11.115 12.3225 11.205C13.1625 11.4825 14.07 11.6325 15 11.6325C15.4125 11.6325 15.75 11.97 15.75 12.3825V15C15.75 15.4125 15.4125 15.75 15 15.75C7.9575 15.75 2.25 10.0425 2.25 3C2.25 2.5875 2.5875 2.25 3 2.25H5.625C6.0375 2.25 6.375 2.5875 6.375 3C6.375 3.9375 6.525 4.8375 6.8025 5.6775C6.885 5.94 6.825 6.2325 6.615 6.4425L4.965 8.0925Z" fill="currentColor"/>
                </svg>
                Заказать звонок
              </button>

              <div class="sideMenuInfoSocial">
                <NuxtLink :to="authStore?.contacts?.telegram" target="_blank" rel="noopener noreferrer nofollow">
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="30" height="30" rx="15" fill="#2AABEE"/>
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M6.78977 14.8414C11.1626 12.9363 14.0785 11.6803 15.5374 11.0734C19.7031 9.34081 20.5687 9.03983 21.1329 9.02989C21.257 9.02771 21.5344 9.05846 21.7141 9.20429C21.8659 9.32742 21.9076 9.49376 21.9276 9.6105C21.9476 9.72725 21.9725 9.9932 21.9527 10.201C21.7269 12.5729 20.7502 18.3287 20.2533 20.9852C20.043 22.1093 19.629 22.4862 19.2281 22.5231C18.3571 22.6033 17.6956 21.9474 16.8519 21.3944C15.5317 20.529 14.7859 19.9903 13.5044 19.1458C12.0235 18.1698 12.9835 17.6335 13.8275 16.7568C14.0484 16.5274 17.8864 13.0365 17.9607 12.7198C17.9699 12.6802 17.9786 12.5326 17.8909 12.4546C17.8032 12.3766 17.6737 12.4033 17.5803 12.4245C17.4479 12.4546 15.3389 13.8485 11.2532 16.6065C10.6546 17.0175 10.1123 17.2178 9.62652 17.2073C9.09094 17.1958 8.0607 16.9045 7.29483 16.6556C6.35545 16.3502 5.60886 16.1888 5.67387 15.6702C5.70773 15.4001 6.0797 15.1238 6.78977 14.8414Z" fill="white"/>
                </svg>
                </NuxtLink>
                <NuxtLink :to="authStore?.contacts?.whatsapp" target="_blank" rel="noopener noreferrer nofollow">
                  <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect width="30" height="30" rx="15" fill="#2CD44A"/>
                <path d="M15.256 7.11865H15.2522C11.0468 7.11865 7.62695 10.5394 7.62695 14.7458C7.62695 16.4142 8.16467 17.9606 9.07897 19.2162L8.12844 22.0497L11.0601 21.1125C12.2661 21.9115 13.7048 22.3729 15.256 22.3729C19.4614 22.3729 22.8812 18.9512 22.8812 14.7458C22.8812 10.5404 19.4614 7.11865 15.256 7.11865ZM19.694 17.8891C19.51 18.4087 18.7797 18.8396 18.1972 18.9655C17.7987 19.0503 17.2781 19.118 15.5258 18.3915C13.2844 17.4629 11.8409 15.1853 11.7284 15.0375C11.6207 14.8897 10.8227 13.8315 10.8227 12.737C10.8227 11.6425 11.3785 11.1095 11.6026 10.8807C11.7866 10.6929 12.0907 10.6071 12.3825 10.6071C12.4768 10.6071 12.5617 10.6119 12.638 10.6157C12.862 10.6252 12.9745 10.6386 13.1223 10.9923C13.3063 11.4356 13.7544 12.5301 13.8078 12.6426C13.8621 12.7551 13.9165 12.9076 13.8402 13.0554C13.7687 13.208 13.7058 13.2756 13.5933 13.4053C13.4808 13.535 13.374 13.6341 13.2615 13.7733C13.1585 13.8944 13.0422 14.0241 13.1719 14.2481C13.3015 14.4674 13.7496 15.1986 14.4094 15.7859C15.2607 16.5439 15.951 16.786 16.1979 16.889C16.3819 16.9653 16.6012 16.9471 16.7356 16.8041C16.9063 16.6201 17.117 16.3151 17.3315 16.0147C17.4841 15.7993 17.6766 15.7726 17.8788 15.8488C18.0847 15.9203 19.1744 16.459 19.3985 16.5706C19.6225 16.6831 19.7703 16.7365 19.8246 16.8308C19.878 16.9252 19.878 17.3685 19.694 17.8891Z" fill="white"/>
                </svg>
                </NuxtLink>
                <NuxtLink :to="authStore?.contacts?.max" target="_blank" rel="noopener noreferrer nofollow" aria-label="MAX">
                  <MaxIcon />
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
        
        <div
          class="navUserMenuLayoutWrapper"
          :style="navUserMenuPinned ? { height: `${navUserMenuHeight}px` } : undefined"
        >
        <div
          ref="navUserMenuLayoutRef"
          class="navUserMenuLayout"
          :class="{ 'is-pinned': navUserMenuPinned }"
        >
          <div class="content navUserMenu">
            <div class="logo">
              <NuxtLink to="/"><img src="~/assets/img/logo.svg" alt="гк полюс логотип"></NuxtLink>
            </div>

            <ProductSearch ref="search_ref"></ProductSearch>

            <button class="priceButton" type="button" aria-label="Оптовый прайс-лист" @click="navigateTo('/pricelist')">
              <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M10 0H2C0.9 0 0.0100002 0.9 0.0100002 2L0 18C0 19.1 0.89 20 1.99 20H14C15.1 20 16 19.1 16 18V6L10 0ZM14 18H2V2H9V7H14V18Z" fill="#CE2E41"/>
              </svg>
              <span class="priceButton__full">Оптовый прайс-лист</span>
              <span class="priceButton__short">Прайс</span>
            </button>

           <!--  <div class="minimumPay">
              <span>30 000 ₽</span>
              <span>20 000 ₽</span>
              <p>Минимальный заказ</p>
            </div> -->
            
            <NuxtLink to="/compare/" class="incomparisonButton">
              <div class="incomparisonIcon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8 16V11M12 16V8M16 16V14M12 4H6C4.89543 4 4 4.89543 4 6V18C4 19.1046 4.89543 20 6 20H18C19.1046 20 20 19.1046 20 18V12" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/><path d="M19 2V5M19 8V5M19 5H22M19 5H16" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"/></svg>
                <span v-if="compareCount > 0">{{ compareCount }}</span>
              </div>
              <p>Сравнение</p>
            </NuxtLink>

            <NuxtLink to="/favorits/" class="favorits">
              <div class="favoritIcon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M4.45067 13.9082L11.4033 20.4395C11.6428 20.6644 11.7625 20.7769 11.9037 20.8046C11.9673 20.8171 12.0327 20.8171 12.0963 20.8046C12.2375 20.7769 12.3572 20.6644 12.5967 20.4395L19.5493 13.9082C21.5055 12.0706 21.743 9.0466 20.0978 6.92607L19.7885 6.52734C17.8203 3.99058 13.8696 4.41601 12.4867 7.31365C12.2913 7.72296 11.7087 7.72296 11.5133 7.31365C10.1304 4.41601 6.17972 3.99058 4.21154 6.52735L3.90219 6.92607C2.25695 9.0466 2.4945 12.0706 4.45067 13.9082Z" stroke="currentColor" stroke-width="2"/>
</svg>

<span v-if="favoritesCount > 0">{{ favoritesCount }}</span>
              </div>
              <p>Избранное</p>
            </NuxtLink>

            <div v-click-outside="() => NavCart = false" class="navCart" :class="{'active': NavCart}" @click="ToogleNavCart" v-if="local_cart?.length > 0">
              <div class="cartIcon">
                <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.5461 11.5C15.2961 11.5 15.9561 11.09 16.2961 10.47L19.8761 3.98C20.2461 3.32 19.7661 2.5 19.0061 2.5H4.20609L3.26609 0.5H-0.00390625V2.5H1.99609L5.59609 10.09L4.24609 12.53C3.51609 13.87 4.47609 15.5 5.99609 15.5H17.9961V13.5H5.99609L7.09609 11.5H14.5461ZM5.15609 4.5H17.3061L14.5461 9.5H7.52609L5.15609 4.5ZM5.99609 16.5C4.89609 16.5 4.00609 17.4 4.00609 18.5C4.00609 19.6 4.89609 20.5 5.99609 20.5C7.09609 20.5 7.99609 19.6 7.99609 18.5C7.99609 17.4 7.09609 16.5 5.99609 16.5ZM15.9961 16.5C14.8961 16.5 14.0061 17.4 14.0061 18.5C14.0061 19.6 14.8961 20.5 15.9961 20.5C17.0961 20.5 17.9961 19.6 17.9961 18.5C17.9961 17.4 17.0961 16.5 15.9961 16.5Z" fill="#272727"/>
                </svg>
                <span v-if="cartItemCount > 0">{{ cartItemCount }}</span>

              </div>
              <p>Корзина</p>
              <div class="nav_cart_items_info" :class="{'active': NavCart}">
                <ul>
                  <li v-for="cart_item in local_cart" :key="cart_item?.id">
                    <img v-if="isAuthenticated" :src="`${base_url}${cart_item?.image}`" :alt="cart_item?.name">
                    <img v-else :src="cart_item?.image" :alt="cart_item?.name">
                    <!-- {{cart_item?.name}} -->
                    {{ cart_item?.name.length > 20 ? cart_item.name.slice(0, 50) + '...' : cart_item?.name }}
                    <span>Кол-во: {{cart_item?.quantity}}</span>
                  </li>
                </ul>
                <NuxtLink to="/cart">
                  <button class="button">
                    Перейти в корзину
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 10.59L7.58 6L3 1.41L4.41 0L10.41 6L4.41 12L3 10.59Z" fill="white"/>
                    </svg>
                  </button>
                </NuxtLink>
              </div>
            </div>        
            <div class="navCart" :class="{'active': NavCart}" v-else>  
              <NuxtLink to="/cart/" style="display: flex;flex-direction: column;align-items: center;justify-content: space-between;height: 43px;">
              <!-- @click="ToogleNavCart" -->
              <div class="cartIcon">
                <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M14.5461 11.5C15.2961 11.5 15.9561 11.09 16.2961 10.47L19.8761 3.98C20.2461 3.32 19.7661 2.5 19.0061 2.5H4.20609L3.26609 0.5H-0.00390625V2.5H1.99609L5.59609 10.09L4.24609 12.53C3.51609 13.87 4.47609 15.5 5.99609 15.5H17.9961V13.5H5.99609L7.09609 11.5H14.5461ZM5.15609 4.5H17.3061L14.5461 9.5H7.52609L5.15609 4.5ZM5.99609 16.5C4.89609 16.5 4.00609 17.4 4.00609 18.5C4.00609 19.6 4.89609 20.5 5.99609 20.5C7.09609 20.5 7.99609 19.6 7.99609 18.5C7.99609 17.4 7.09609 16.5 5.99609 16.5ZM15.9961 16.5C14.8961 16.5 14.0061 17.4 14.0061 18.5C14.0061 19.6 14.8961 20.5 15.9961 20.5C17.0961 20.5 17.9961 19.6 17.9961 18.5C17.9961 17.4 17.0961 16.5 15.9961 16.5Z" fill="currentColor"/>
                </svg>
                <span v-if="cartItemCount > 0">{{ cartItemCount }}</span>
              </div>
              <p>Корзина</p>
              </NuxtLink>
              <div class="nav_cart_items_info" :class="{'active': NavCart}">
                <ul>
                  <li v-for="(cart_item, index) in local_cart" :key="index">
                    <img :src="`${base_url}/${cart_item.info.image}`" :alt="cart_item?.name">
                    {{cart_item?.info?.name}}
                    <span>{{cart_item?.quantity}}</span>
                  </li>
                  <!-- <li>
                    <img src="~/assets/img/product_image.svg" alt="">
                    Кирпич полнотелый рядовой М-150, красный.....
                    <span>Кол-во:  1</span>
                  </li>
                  <li>
                    <img src="~/assets/img/product_image.svg" alt="">
                    Кирпич полнотелый рядовой М-150, красный.....
                    <span>Кол-во:  1</span>
                  </li>
                  <li>
                    <img src="~/assets/img/product_image.svg" alt="">
                    Кирпич полнотелый рядовой М-150, красный.....
                    <span>Кол-во:  1</span>
                  </li> -->
                </ul>
                <NuxtLink to="/cart">
                  <button class="button">
                    Перейти в корзину
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M3 10.59L7.58 6L3 1.41L4.41 0L10.41 6L4.41 12L3 10.59Z" fill="white"/>
                    </svg>
                  </button>
                </NuxtLink>
              </div>
            </div>
            <div v-if="isAuthenticated" class="navLogin" @click="ProfileMenu" v-click-outside="() => profile_menu = false">
              <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 2.4C9.16 2.4 10.1 3.34 10.1 4.5C10.1 5.66 9.16 6.6 8 6.6C6.84 6.6 5.9 5.66 5.9 4.5C5.9 3.34 6.84 2.4 8 2.4ZM8 11.4C10.97 11.4 14.1 12.86 14.1 13.5V14.6H1.9V13.5C1.9 12.86 5.03 11.4 8 11.4ZM8 0.5C5.79 0.5 4 2.29 4 4.5C4 6.71 5.79 8.5 8 8.5C10.21 8.5 12 6.71 12 4.5C12 2.29 10.21 0.5 8 0.5ZM8 9.5C5.33 9.5 0 10.84 0 13.5V16.5H16V13.5C16 10.84 10.67 9.5 8 9.5Z" fill="#272727"/>
              </svg>
              <p>Профиль</p>
              <div class="profile_menu" :class="{'active': profile_menu}">
                <ul>
                  <li>
                    <NuxtLink to="/profile/orders">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M2 5C2 3.89543 2.89543 3 4 3H20C21.1046 3 22 3.89543 22 5V8.5C22 9.05228 21.5523 9.5 21 9.5H3C2.44772 9.5 2 9.05228 2 8.5V5ZM20 5H4V7.5H20V5Z" fill="#CE2E41"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M2.89844 8.5C2.89844 7.94772 3.34615 7.5 3.89844 7.5H20.0984C20.6507 7.5 21.0984 7.94772 21.0984 8.5V19.2C21.0984 20.3046 20.203 21.2 19.0984 21.2H4.89844C3.79387 21.2 2.89844 20.3046 2.89844 19.2V8.5ZM4.89844 9.5V19.2H19.0984V9.5H4.89844Z" fill="#CE2E41"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M9.19922 13C9.19922 12.4477 9.64693 12 10.1992 12H13.7992C14.3515 12 14.7992 12.4477 14.7992 13C14.7992 13.5523 14.3515 14 13.7992 14H10.1992C9.64693 14 9.19922 13.5523 9.19922 13Z" fill="#CE2E41"/>
                    </svg>

                      Заказы
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="/profile">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M11.9979 9.61572C10.6809 9.61572 9.61328 10.6834 9.61328 12.0003C9.61328 13.3173 10.6809 14.385 11.9979 14.385C13.3149 14.385 14.3825 13.3173 14.3825 12.0003C14.3825 10.6834 13.3149 9.61572 11.9979 9.61572ZM7.61328 12.0003C7.61328 9.57878 9.57634 7.61572 11.9979 7.61572C14.4195 7.61572 16.3825 9.57878 16.3825 12.0003C16.3825 14.4219 14.4195 16.385 11.9979 16.385C9.57634 16.385 7.61328 14.4219 7.61328 12.0003Z" fill="#CE2E41"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M9.42633 3.34907C10.5912 1.40513 13.4081 1.40513 14.573 3.34907L14.7889 3.70941C15.0154 4.0873 15.4625 4.27249 15.8898 4.1654L16.2973 4.06329C18.4956 3.5124 20.4874 5.50427 19.9365 7.70255L19.8344 8.11002C19.7273 8.53736 19.9125 8.98444 20.2904 9.21089L20.6508 9.42681C22.5947 10.5917 22.5947 13.4086 20.6508 14.5735L20.2904 14.7894C19.9125 15.0159 19.7273 15.463 19.8344 15.8903L19.9365 16.2978C20.4874 18.496 18.4956 20.4879 16.2973 19.937L15.8898 19.8349C15.4625 19.7278 15.0154 19.913 14.7889 20.2909L14.573 20.6512C13.4081 22.5952 10.5912 22.5952 9.42633 20.6512L9.2104 20.2909C8.98395 19.913 8.53687 19.7278 8.10954 19.8349L7.70206 19.937C5.50379 20.4879 3.51192 18.496 4.0628 16.2978L4.16491 15.8903C4.272 15.463 4.08682 15.0159 3.70892 14.7894L3.34859 14.5735C1.40464 13.4086 1.40464 10.5917 3.34859 9.42681L3.70892 9.21089C4.08682 8.98444 4.272 8.53736 4.16491 8.11002L4.0628 7.70255C3.51192 5.50428 5.50379 3.5124 7.70206 4.06329L8.10954 4.1654C8.53687 4.27249 8.98395 4.0873 9.2104 3.70941L9.42633 3.34907ZM12.8575 4.3771C12.4692 3.72912 11.5302 3.72912 11.1419 4.3771L10.926 4.73743C10.2466 5.87113 8.90538 6.42668 7.62337 6.10541L7.2159 6.0033C6.48314 5.81967 5.81918 6.48363 6.00281 7.21639L6.10492 7.62386C6.42619 8.90587 5.87064 10.2471 4.73694 10.9265L4.37661 11.1424C3.72863 11.5307 3.72863 12.4696 4.37661 12.8579L4.73695 13.0739C5.87064 13.7532 6.42619 15.0944 6.10492 16.3765L6.00281 16.7839C5.81918 17.5167 6.48314 18.1807 7.2159 17.997L7.62337 17.8949C8.90539 17.5736 10.2466 18.1292 10.926 19.2629L11.1419 19.6232C11.5302 20.2712 12.4692 20.2712 12.8575 19.6232L13.0734 19.2629C13.7527 18.1292 15.094 17.5736 16.376 17.8949L16.7834 17.997C17.5162 18.1807 18.1802 17.5167 17.9965 16.7839L17.8944 16.3765C17.5732 15.0944 18.1287 13.7532 19.2624 13.0739L19.6227 12.8579C20.2707 12.4696 20.2707 11.5307 19.6227 11.1424L19.2624 10.9265C18.1287 10.2471 17.5732 8.90587 17.8944 7.62386L17.9965 7.21639C18.1802 6.48363 17.5162 5.81967 16.7834 6.0033L16.376 6.10541C15.094 6.42668 13.7527 5.87112 13.0734 4.73743L12.8575 4.3771Z" fill="#CE2E41"/>
                    </svg>

                    Настройка профиля
                  </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="" @click="logout">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 8L15.59 9.41L17.17 11H9V13H17.17L15.59 14.58L17 16L21 12L17 8ZM5 5H12V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H12V19H5V5Z" fill="#CE2E41"/>
                    </svg>

                    Выход
                  </NuxtLink>
                  </li>
                </ul>
              </div>
            </div>
            <div v-else class="navLogin" @click="AuthFormFunction">
              <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 2.4C9.16 2.4 10.1 3.34 10.1 4.5C10.1 5.66 9.16 6.6 8 6.6C6.84 6.6 5.9 5.66 5.9 4.5C5.9 3.34 6.84 2.4 8 2.4ZM8 11.4C10.97 11.4 14.1 12.86 14.1 13.5V14.6H1.9V13.5C1.9 12.86 5.03 11.4 8 11.4ZM8 0.5C5.79 0.5 4 2.29 4 4.5C4 6.71 5.79 8.5 8 8.5C10.21 8.5 12 6.71 12 4.5C12 2.29 10.21 0.5 8 0.5ZM8 9.5C5.33 9.5 0 10.84 0 13.5V16.5H16V13.5C16 10.84 10.67 9.5 8 9.5Z" fill="currentColor"/>
              </svg>
              <p>Войти</p>
            </div>

            <button
              type="button"
              class="button mobile_nav"
              :class="{ 'is-open': mobileMenuOpen }"
              :aria-expanded="mobileMenuOpen"
              :aria-label="mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'"
              @click="toggleMenu"
            >
              <svg v-if="!mobileMenuOpen" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
              <svg v-else viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m6 6 12 12M18 6 6 18"/>
              </svg>
            </button>
          </div>        
        </div>
        </div>
        <div class="navMenuLayout">       
            <div class="content navMenu">
              <button
                type="button"
                class="meeting-menu-pill"
                :class="{ active: allItemsButtonOpen }"
                :aria-expanded="allItemsButtonOpen"
                aria-haspopup="dialog"
                @click="allItemsButton"
              >
                <svg class="meeting-menu-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z"/></svg>
                {{ allItemsButtonOpen ? 'Закрыть' : 'Каталог' }}
              </button>
              <details class="meeting-dropdown" @toggle="onMeetingToggle">
                <summary>
                  Услуги
                  <svg class="meeting-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
                </summary>
                <div class="meeting-submenu">
                  <NuxtLink class="meeting-subitem" to="/count/">Расчет материалов</NuxtLink>
                  <NuxtLink class="meeting-subitem" to="/csco/">Комплексное снабжение</NuxtLink>
                </div>
              </details>
              <details class="meeting-dropdown" @toggle="onMeetingToggle">
                <summary>
                  О компании
                  <svg class="meeting-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
                </summary>
                <div class="meeting-submenu">
                  <NuxtLink class="meeting-subitem" to="/about/">О нас</NuxtLink>
                  <NuxtLink class="meeting-subitem" to="/about/#mission">Цели и миссия</NuxtLink>
                  <NuxtLink class="meeting-subitem meeting-subitem-dobro" to="/dobropolus/">
                    ДОБРОПОЛЮС
                    <img class="dobro-sign14" src="/dobro-sign.svg" alt="" width="24" height="21" aria-hidden="true">
                  </NuxtLink>
                  <NuxtLink class="meeting-subitem" to="/contacts/">Контакты</NuxtLink>
                  <a
                    class="meeting-subitem"
                    href="#card-view"
                    aria-haspopup="dialog"
                    @click.prevent="openPartnerCard"
                  >Реквизиты</a>
                  <NuxtLink class="meeting-subitem" to="/achievements/">Достижения</NuxtLink>
                </div>
              </details>
              <NuxtLink class="meeting-nav-link" to="/brands/">Партнёры</NuxtLink>
              <details class="meeting-dropdown" @toggle="onMeetingToggle">
                <summary>
                  Сотрудничество
                  <svg class="meeting-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
                </summary>
                <div class="meeting-submenu">
                  <NuxtLink class="meeting-subitem" to="/partner/#agent">Агентам</NuxtLink>
                  <NuxtLink class="meeting-subitem" to="/partner/#supplier">Поставщикам</NuxtLink>
                  <NuxtLink class="meeting-subitem" to="/partner/#manufacturer">Производителям</NuxtLink>
                </div>
              </details>
              <NuxtLink class="meeting-nav-link" to="/vacancies/">Вакансии</NuxtLink>
              <details class="meeting-dropdown ai22" @toggle="onMeetingToggle">
                <summary aria-label="AI-калькулятор">
                  <span class="badge22">AI</span>
                  <span>Калькулятор</span>
                  <i class="down22" aria-hidden="true"></i>
                </summary>
                <div class="panel22">
                  <NuxtLink class="all22" to="/kalkulyatory/">Все калькуляторы <b>18</b></NuxtLink>
                  <div class="grid22">
                    <section>
                      <h4>Дома и бытовки</h4>
                      <NuxtLink to="/kalkulyatory/bytovka/"><img class="hPic" src="/calculators/calc-0.svg" alt="" width="40" height="38"><span>Бытовка</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/karkasnyy-dom/"><img class="hPic" src="/calculators/calc-1.svg" alt="" width="40" height="38"><span>Каркасный дом</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/derevyannyy-dom/"><img class="hPic" src="/calculators/calc-2.svg" alt="" width="40" height="38"><span>Деревянный дом</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/dom-iz-clt-paneley/"><img class="hPic" src="/calculators/calc-3.svg" alt="" width="40" height="38"><span>Дом из CLT-панелей</span></NuxtLink>
                    </section>
                    <section>
                      <h4>Здания и фасады</h4>
                      <NuxtLink to="/kalkulyatory/ploskaya-krovlya/"><img class="hPic" src="/calculators/calc-4.svg" alt="" width="40" height="38"><span>Плоская кровля</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/skatnaya-krovlya-mkd-i-promyshlennyh-zdaniy/"><img class="hPic" src="/calculators/calc-5.svg" alt="" width="40" height="38"><span>Кровля МКД и цехов</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/ventiliruemyy-fasad/"><img class="hPic" src="/calculators/calc-6.svg" alt="" width="40" height="38"><span>Вентфасад</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/mokryy-fasad/"><img class="hPic" src="/calculators/calc-7.svg" alt="" width="40" height="38"><span>Мокрый фасад</span></NuxtLink>
                    </section>
                    <section>
                      <h4>Древесина и обшивка</h4>
                      <NuxtLink to="/kalkulyatory/pilomaterialy/"><img class="hPic" src="/calculators/calc-8.svg" alt="" width="40" height="38"><span>Пиломатериалы</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/vagonka/"><img class="hPic" src="/calculators/calc-9.svg" alt="" width="40" height="38"><span>Вагонка</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/fanera/"><img class="hPic" src="/calculators/calc-10.svg" alt="" width="40" height="38"><span>Фанера</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/osb/"><img class="hPic" src="/calculators/calc-11.svg" alt="" width="40" height="38"><span>ОСБ (OSB)</span></NuxtLink>
                    </section>
                    <section>
                      <h4>Утепление и защита</h4>
                      <NuxtLink to="/kalkulyatory/uteplitel/"><img class="hPic" src="/calculators/calc-12.svg" alt="" width="40" height="38"><span>Утеплитель</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/xps/"><img class="hPic" src="/calculators/calc-13.svg" alt="" width="40" height="38"><span>Плиты XPS</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/plenki-i-membrany/"><img class="hPic" src="/calculators/calc-14.svg" alt="" width="40" height="38"><span>Плёнки и мембраны</span></NuxtLink>
                    </section>
                    <section>
                      <h4>Кровля, крепёж и двери</h4>
                      <NuxtLink to="/kalkulyatory/krovlya/"><img class="hPic" src="/calculators/calc-15.svg" alt="" width="40" height="38"><span>Скатная кровля</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/krepezh/"><img class="hPic" src="/calculators/calc-16.svg" alt="" width="40" height="38"><span>Крепёж</span></NuxtLink>
                      <NuxtLink to="/kalkulyatory/protivopozharnye-dveri/"><img class="hPic" src="/calculators/calc-17.svg" alt="" width="40" height="38"><span>Противопожарные двери</span></NuxtLink>
                    </section>
                  </div>
                </div>
              </details>
              <NuxtLink class="meeting-nav-link" to="/sales/">Акции</NuxtLink>
            </div>
          </div>
      </div>
      <div class="device_nav" ref="deviceNavRef" aria-label="Быстрая навигация">
          <NuxtLink to="/" @click="onBottomNav('site')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m3 11 9-8 9 8M5 10v11h5v-7h4v7h5V10"/></svg>
            <span>Главная</span>
          </NuxtLink>
          <button type="button" class="SearchButton" @click="onBottomNav('search')">
            <svg class="SearchButton" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="10.5" cy="10.5" r="6.5"/><path d="m16 16 4 4"/></svg>
            <span>Поиск</span>
          </button>
          <button type="button" @click="onBottomNav('catalog')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
            <span>Каталог</span>
          </button>
          <NuxtLink to="/cart/" @click="onBottomNav('cart')">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 4h2l2 12h12l2-8H6"/><circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/></svg>
            <span>Корзина</span>
          </NuxtLink>
        </div>
    </nav>
    <div class="profile_menu2" :class="{'active': profile_menu}">
                <ul>
                  <li>
                    <NuxtLink to="/profile/orders" @click="ProfileMenu">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M2 5C2 3.89543 2.89543 3 4 3H20C21.1046 3 22 3.89543 22 5V8.5C22 9.05228 21.5523 9.5 21 9.5H3C2.44772 9.5 2 9.05228 2 8.5V5ZM20 5H4V7.5H20V5Z" fill="#CE2E41"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M2.89844 8.5C2.89844 7.94772 3.34615 7.5 3.89844 7.5H20.0984C20.6507 7.5 21.0984 7.94772 21.0984 8.5V19.2C21.0984 20.3046 20.203 21.2 19.0984 21.2H4.89844C3.79387 21.2 2.89844 20.3046 2.89844 19.2V8.5ZM4.89844 9.5V19.2H19.0984V9.5H4.89844Z" fill="#CE2E41"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M9.19922 13C9.19922 12.4477 9.64693 12 10.1992 12H13.7992C14.3515 12 14.7992 12.4477 14.7992 13C14.7992 13.5523 14.3515 14 13.7992 14H10.1992C9.64693 14 9.19922 13.5523 9.19922 13Z" fill="#CE2E41"/>
                    </svg>

                      Заказы
                    </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="/profile" @click="ProfileMenu">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M11.9979 9.61572C10.6809 9.61572 9.61328 10.6834 9.61328 12.0003C9.61328 13.3173 10.6809 14.385 11.9979 14.385C13.3149 14.385 14.3825 13.3173 14.3825 12.0003C14.3825 10.6834 13.3149 9.61572 11.9979 9.61572ZM7.61328 12.0003C7.61328 9.57878 9.57634 7.61572 11.9979 7.61572C14.4195 7.61572 16.3825 9.57878 16.3825 12.0003C16.3825 14.4219 14.4195 16.385 11.9979 16.385C9.57634 16.385 7.61328 14.4219 7.61328 12.0003Z" fill="#CE2E41"/>
                      <path fill-rule="evenodd" clip-rule="evenodd" d="M9.42633 3.34907C10.5912 1.40513 13.4081 1.40513 14.573 3.34907L14.7889 3.70941C15.0154 4.0873 15.4625 4.27249 15.8898 4.1654L16.2973 4.06329C18.4956 3.5124 20.4874 5.50427 19.9365 7.70255L19.8344 8.11002C19.7273 8.53736 19.9125 8.98444 20.2904 9.21089L20.6508 9.42681C22.5947 10.5917 22.5947 13.4086 20.6508 14.5735L20.2904 14.7894C19.9125 15.0159 19.7273 15.463 19.8344 15.8903L19.9365 16.2978C20.4874 18.496 18.4956 20.4879 16.2973 19.937L15.8898 19.8349C15.4625 19.7278 15.0154 19.913 14.7889 20.2909L14.573 20.6512C13.4081 22.5952 10.5912 22.5952 9.42633 20.6512L9.2104 20.2909C8.98395 19.913 8.53687 19.7278 8.10954 19.8349L7.70206 19.937C5.50379 20.4879 3.51192 18.496 4.0628 16.2978L4.16491 15.8903C4.272 15.463 4.08682 15.0159 3.70892 14.7894L3.34859 14.5735C1.40464 13.4086 1.40464 10.5917 3.34859 9.42681L3.70892 9.21089C4.08682 8.98444 4.272 8.53736 4.16491 8.11002L4.0628 7.70255C3.51192 5.50428 5.50379 3.5124 7.70206 4.06329L8.10954 4.1654C8.53687 4.27249 8.98395 4.0873 9.2104 3.70941L9.42633 3.34907ZM12.8575 4.3771C12.4692 3.72912 11.5302 3.72912 11.1419 4.3771L10.926 4.73743C10.2466 5.87113 8.90538 6.42668 7.62337 6.10541L7.2159 6.0033C6.48314 5.81967 5.81918 6.48363 6.00281 7.21639L6.10492 7.62386C6.42619 8.90587 5.87064 10.2471 4.73694 10.9265L4.37661 11.1424C3.72863 11.5307 3.72863 12.4696 4.37661 12.8579L4.73695 13.0739C5.87064 13.7532 6.42619 15.0944 6.10492 16.3765L6.00281 16.7839C5.81918 17.5167 6.48314 18.1807 7.2159 17.997L7.62337 17.8949C8.90539 17.5736 10.2466 18.1292 10.926 19.2629L11.1419 19.6232C11.5302 20.2712 12.4692 20.2712 12.8575 19.6232L13.0734 19.2629C13.7527 18.1292 15.094 17.5736 16.376 17.8949L16.7834 17.997C17.5162 18.1807 18.1802 17.5167 17.9965 16.7839L17.8944 16.3765C17.5732 15.0944 18.1287 13.7532 19.2624 13.0739L19.6227 12.8579C20.2707 12.4696 20.2707 11.5307 19.6227 11.1424L19.2624 10.9265C18.1287 10.2471 17.5732 8.90587 17.8944 7.62386L17.9965 7.21639C18.1802 6.48363 17.5162 5.81967 16.7834 6.0033L16.376 6.10541C15.094 6.42668 13.7527 5.87112 13.0734 4.73743L12.8575 4.3771Z" fill="#CE2E41"/>
                    </svg>

                    Настройка профиля
                  </NuxtLink>
                  </li>
                  <li>
                    <NuxtLink to="" @click="logout">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M17 8L15.59 9.41L17.17 11H9V13H17.17L15.59 14.58L17 16L21 12L17 8ZM5 5H12V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H12V19H5V5Z" fill="#CE2E41"/>
                    </svg>

                    Выход
                  </NuxtLink>
                  </li>
                </ul>
    </div>
    <TwoCatalog :categories="categories" ref="two_catalog_ref"></TwoCatalog>
    <div v-if="compareMessage" class="compare-toast">{{ compareMessage }}</div>
  </header>
  <PartnerCardModal v-model="partnerCardOpen" />
  <!-- </div> -->
</template>

<script lang="ts" setup>
const auth_store = useAuthStore();
const compareStore = useCompareStore();
const { count: compareCount, message: compareMessage } = storeToRefs(compareStore);
const {auth_user_type, ticket_tender, selection, wholesale_prices, opt_price, favorable_conditions, get_opt, price_list, cost_analysis, callback, user_number, accessToken, refreshToken, isAuthenticated, login, cartItemCount, local_cart, auth_form, mobile_catalog, mobile_search, favoritesCount} = storeToRefs(auth_store);
const authStore = useAuthStore();
const AuthFormFunction = () => {
      authStore.toggleAuthForm(); // Вызываем функцию для изменения состояния alert(authStore.auth_form); // Выводим текущее состояние
    };
import {base_url} from '@/api/api';
import productPlaceholder from '~/assets/img/product_image.svg';

const props = defineProps({
  categories: {}
});

// const {data: categories_links, error, pending} = useFetch(apiConfig.categories);
import { computed, nextTick, onMounted, onUnmounted, ref } from 'vue'
import {useAuth} from '@/composables/auth';
const {logout} = useAuth();
const AuthFormLogin = ref(null);




// const AuthFormFunction = () => {
//   if (AuthFormLogin.value) {
//     AuthFormLogin.value.AuthForm(); // Вызов функции дочернего компонента
//   };
// }




// import { VMaskDirective } from 'vue-the-mask';
const phone = ref('');
const setDefault = () => {
  if (!phone.value) {
    phone.value = '+7 ';
  }
};
// Регистрация директивы маски
// defineExpose({ VMaskDirective });

const user_type = ref(false)
const send_code = ref(false)
const email = ref('')
const phone_number = ref('')
const password = ref('')
const message = ref('')
const code = ref('')
const message2 = ref('')
const auth = async () => {
  try {
    const response = await useFetch('http://127.0.0.1:8000/api/register/', {
      method: 'POST',
      body: {
        // email: email.value,
        phone: phone_number.value,
        // password: password.value,
      },
    });
    if (response.error.value) {
      // message.value = response.error.value.data.error || 'Ошибка регистрации';
    } else {
      send_code.value = true
      // message.value = response.data.value.message;






    }
  } catch (error) {
    // message.value = 'Ошибка регистрации';
  }
}
const verifyCode = async () => {
  try {
    const response = await useFetch('http://127.0.0.1:8000/api/verify-code/', {
      method: 'POST',
      body: {
        code: code.value,
      },
    });
    if (response.error.value) {
      message2.value = response.error.value.data.error || 'Ошибка подтверждения кода';
    } else {
      message2.value = response.data.value.message;
    }
  } catch (error) {
    message2.value = 'Ошибка подтверждения кода';
  }
}

const form_reg = ref(false)
// const auth_form = ref(false)
const form_fl = ref(true)
const form_ul = ref(false)


function toogle_form_regu(){
  form_reg.value = true
  form_ul.value = false
  form_fl.value = false
}

// function toogle_auth_form(){
//   auth_form.value = !auth_form.value
// }
function toogle_form_fl(){
  if (form_fl.value == true){
    return
  } else {
    form_fl.value = true
    form_ul.value = false
    form_reg.value = false
  }
}

function toogle_form_ul(){
  if (form_ul.value == true){
    return
  } else {
    form_fl.value = false
    form_ul.value = true
    form_reg.value = false
  }
}

const NavCart = ref(false)
function ToogleNavCart(){
  NavCart.value = !NavCart.value
}

const profile_menu = ref(false)
function ProfileMenu(){
  profile_menu.value = !profile_menu.value
}
const mobileMenuRef = ref(null);
const mobileMenuOpen = ref(false);

const navUserMenuLayoutRef = ref<HTMLElement | null>(null)
const navUserMenuPinned = ref(false)
const navUserMenuHeight = ref(0)
const DESKTOP_STICKY_MIN_WIDTH = 980
let navUserMenuStickyStart = 0

function measureNavUserMenuStickyStart() {
  if (!import.meta.client || !navUserMenuLayoutRef.value) return

  navUserMenuPinned.value = false

  nextTick(() => {
    const el = navUserMenuLayoutRef.value
    if (!el) return

    navUserMenuHeight.value = el.offsetHeight
    navUserMenuStickyStart = el.getBoundingClientRect().top + window.scrollY
    updateNavUserMenuPinned()
  })
}

function updateNavUserMenuPinned() {
  if (!import.meta.client) return

  if (window.innerWidth < DESKTOP_STICKY_MIN_WIDTH) {
    navUserMenuPinned.value = false
    return
  }

  navUserMenuPinned.value = window.scrollY >= navUserMenuStickyStart
}

onMounted(() => {
  measureNavUserMenuStickyStart()
  window.addEventListener('scroll', updateNavUserMenuPinned, { passive: true })
  window.addEventListener('resize', measureNavUserMenuStickyStart, { passive: true })
  compareStore.ensureLoaded()
})

onUnmounted(() => {
  if (!import.meta.client) return
  window.removeEventListener('scroll', updateNavUserMenuPinned)
  window.removeEventListener('resize', measureNavUserMenuStickyStart)
})

function toggleMenu() {
  authStore?.toogle_mobile('site');
  mobileMenuRef.value?.toogleMobileMenu?.();
}

function closeMobileMenu() {
  mobileMenuRef.value?.closeMobileMenu?.();
  mobileMenuOpen.value = false;
}

function onBottomNav(src: string) {
  closeMobileMenu();
  authStore?.toogle_mobile(src);
}

const allItemsButtonOpen = ref(false)
const sideMenuMoreOpen = ref(false)
const activeMenuTarget = ref<any>(null)
const activeMenuTargetLink = ref('/catalog/')
const menuProducts = ref<any[]>([])
const menuProductsLoading = ref(false)
const menuProductsCache = ref<Record<string, any[]>>({})
const selectedMenuBrand = ref('')
const menuBrandDropdownOpen = ref(false)
const menuPreviewTop = ref(10)
const menuPreviewLeft = ref(520)
const hoveredMenuProduct = ref<any>(null)
const hoveredMenuProductDetail = ref<any>(null)
const menuProductDetailsLoading = ref(false)
const menuProductDetailsCache = ref<Record<string, any>>({})
const menuProductHoverTop = ref(120)
const menuProductHoverLeft = ref('calc(100% - 6px)')
const hoveredMenuProductIsFavorite = ref(false)
const hoverFavoriteLoading = ref(false)
let menuProductHoverCloseTimer: ReturnType<typeof setTimeout> | null = null
let menuProductsHoverTimer: ReturnType<typeof setTimeout> | null = null
const menuProductsHoverDelayMs = 1200
let menuProductsRequestId = 0

const getProductBrandName = (product: any) => {
  const rawName = product?.brand?.name
  return typeof rawName === 'string' ? rawName.trim() : ''
}

const availableMenuBrands = computed(() => {
  const brands = menuProducts.value
    .map((product: any) => getProductBrandName(product))
    .filter((brand: string) => !!brand)
  return Array.from(new Set(brands)).sort((a, b) => a.localeCompare(b, 'ru'))
})

const filteredMenuProducts = computed(() => {
  if (!selectedMenuBrand.value) {
    return menuProducts.value
  }
  return menuProducts.value.filter((product: any) => getProductBrandName(product) === selectedMenuBrand.value)
})

const showMenuProductsPreview = computed(() => {
  return !!activeMenuTarget.value && (menuProductsLoading.value || filteredMenuProducts.value.length > 0)
})

const hoveredMenuProductCharacteristics = computed(() => {
  const values = hoveredMenuProductDetail.value?.dynamic_parameter_values
  const prepared = Array.isArray(values) ? values : []
  return prepared
    .filter((item: any) => item?.dynamic_parameter?.name && (item?.value || item?.parameter_value || item?.info?.name))
    .slice(0, 7)
    .map((item: any) => {
      const rawValue = item?.value || item?.parameter_value || ''
      const unitValue = item?.info?.name || item?.unit || ''
      const unit = unitValue ? ` ${unitValue}` : ''
      return {
        name: item?.dynamic_parameter?.name || '',
        value: `${rawValue}${unit}`.trim(),
      }
    })
})

const toggleMenuBrandDropdown = () => {
  menuBrandDropdownOpen.value = !menuBrandDropdownOpen.value
}

const selectMenuBrand = (brand: string) => {
  selectedMenuBrand.value = brand
  menuBrandDropdownOpen.value = false
}

const clearHoveredMenuProduct = () => {
  if (menuProductHoverCloseTimer) {
    clearTimeout(menuProductHoverCloseTimer)
    menuProductHoverCloseTimer = null
  }
  hoveredMenuProduct.value = null
  hoveredMenuProductDetail.value = null
  menuProductDetailsLoading.value = false
  hoveredMenuProductIsFavorite.value = false
  hoverFavoriteLoading.value = false
}

const cancelMenuProductHoverClose = () => {
  if (menuProductHoverCloseTimer) {
    clearTimeout(menuProductHoverCloseTimer)
    menuProductHoverCloseTimer = null
  }
}

const handleMenuProductListLeave = (event: MouseEvent) => {
  const related = event.relatedTarget
  const relatedElement = related instanceof Element ? related : null
  if (relatedElement?.closest('.menu_product_hover_card')) {
    cancelMenuProductHoverClose()
    return
  }
  cancelMenuProductHoverClose()
  menuProductHoverCloseTimer = setTimeout(() => {
    clearHoveredMenuProduct()
  }, 120)
}

const clearMenuProductsHoverTimer = () => {
  if (menuProductsHoverTimer) {
    clearTimeout(menuProductsHoverTimer)
    menuProductsHoverTimer = null
  }
}

const resetMenuProductsPreviewForDelay = () => {
  activeMenuTarget.value = null
  menuProducts.value = []
  menuProductsLoading.value = false
  selectedMenuBrand.value = ''
  menuBrandDropdownOpen.value = false
  clearHoveredMenuProduct()
}

const getHoveredProductForActions = () => {
  return hoveredMenuProductDetail.value || hoveredMenuProduct.value
}

const addHoveredProductToCart = async () => {
  const product = getHoveredProductForActions()
  if (!product?.id) {
    return
  }
  await authStore.addToCart(product, 1, true)
}

const hoveredProductInCart = computed(() => {
  const product = getHoveredProductForActions()
  const productId = product?.id
  if (!productId || !Array.isArray(local_cart.value)) {
    return false
  }
  return local_cart.value.some((item: any) => item?.id === productId)
})

const fetchHoveredFavoriteStatus = async (productId: number | string) => {
  if (!isAuthenticated.value || !accessToken.value) {
    hoveredMenuProductIsFavorite.value = false
    return
  }
  try {
    const { data } = await newAxios.get('favorites/check/', {
      params: { product_id: productId },
    })
    hoveredMenuProductIsFavorite.value = !!data?.in_favorites
  } catch (error) {
    hoveredMenuProductIsFavorite.value = false
  }
}

const toggleHoveredProductFavorite = async () => {
  const product = getHoveredProductForActions()
  const productId = product?.id
  if (!productId) {
    return
  }
  if (!isAuthenticated.value || !accessToken.value) {
    authStore.toggleAuthForm()
    return
  }
  if (hoverFavoriteLoading.value) {
    return
  }
  hoverFavoriteLoading.value = true
  try {
    if (hoveredMenuProductIsFavorite.value) {
      await newAxios.delete('favorites/remove/', {
        data: { product_id: productId },
      })
      hoveredMenuProductIsFavorite.value = false
    } else {
      await newAxios.post('favorites/', { product_id: productId })
      hoveredMenuProductIsFavorite.value = true
    }
    await authStore.refreshFavoritesCount()
  } catch (error) {
    await fetchHoveredFavoriteStatus(productId)
  } finally {
    hoverFavoriteLoading.value = false
  }
}

const handleMenuProductHover = async (product: any, event?: MouseEvent) => {
  if (!product?.slug) {
    return
  }
  cancelMenuProductHoverClose()
  const listItem = event?.currentTarget as HTMLElement | null
  const previewLayer = document.querySelector('.menu_products_preview') as HTMLElement | null
  if (listItem && previewLayer) {
    const itemRect = listItem.getBoundingClientRect()
    const layerRect = previewLayer.getBoundingClientRect()
    const modalRect = (document.querySelector('.items_all') as HTMLElement | null)?.getBoundingClientRect()
    const estimatedCardHeight = 250
    const estimatedCardWidth = 300
    const gap = -6
    const desiredTop = itemRect.top - layerRect.top
    const maxTop = Math.max(12, layerRect.height - estimatedCardHeight - 12)
    menuProductHoverTop.value = Math.min(Math.max(desiredTop, 78), maxTop)
    if (modalRect) {
      const roomOnRight = modalRect.right - layerRect.right
      const roomOnLeft = layerRect.left - modalRect.left
      const shouldPlaceLeft = roomOnRight < estimatedCardWidth + gap && roomOnLeft >= estimatedCardWidth + gap
      menuProductHoverLeft.value = shouldPlaceLeft ? `-${estimatedCardWidth - gap}px` : `calc(100% + ${gap}px)`
    }
  }
  hoveredMenuProduct.value = product
  hoveredMenuProductIsFavorite.value = false
  fetchHoveredFavoriteStatus(product.id)
  const cacheKey = product.slug
  if (menuProductDetailsCache.value[cacheKey]) {
    hoveredMenuProductDetail.value = menuProductDetailsCache.value[cacheKey]
    menuProductDetailsLoading.value = false
    return
  }

  menuProductDetailsLoading.value = true
  try {
    const detail = await $fetch<any>(`${apiConfig.product_ditails}${product.slug}`)
    menuProductDetailsCache.value[cacheKey] = detail
    if (hoveredMenuProduct.value?.slug === product.slug) {
      hoveredMenuProductDetail.value = detail
    }
  } catch (error) {
    if (hoveredMenuProduct.value?.slug === product.slug) {
      hoveredMenuProductDetail.value = null
    }
  } finally {
    if (hoveredMenuProduct.value?.slug === product.slug) {
      menuProductDetailsLoading.value = false
    }
  }
}

const closeMenuProductsPreview = () => {
  clearMenuProductsHoverTimer()
  activeMenuTarget.value = null
  menuProducts.value = []
  selectedMenuBrand.value = ''
  menuBrandDropdownOpen.value = false
  clearHoveredMenuProduct()
}

const handleCatalogAreaClick = (event: MouseEvent) => {
  const target = event.target
  const element = target instanceof Element ? target : null
  if (!element) {
    return
  }
  const clickInsideInteractiveArea = !!element.closest('.categories, .subcategory-display, .menu_products_preview, .allItemsButton, .meeting-menu-pill')
  if (!clickInsideInteractiveArea) {
    closeMenuProductsPreview()
  }
}

const setMenuPreviewPosition = (event?: MouseEvent) => {
  const modal = document.querySelector('.items_all') as HTMLElement | null
  const target = event?.currentTarget as HTMLElement | null
  if (!modal || !event) {
    menuPreviewTop.value = 10
    menuPreviewLeft.value = 520
    return
  }

  const modalRect = modal.getBoundingClientRect()
  const targetRect = target?.getBoundingClientRect()
  const estimatedPreviewHeight = 500
  const estimatedPreviewWidth = 360
  const horizontalOffset = 14
  const verticalOffset = 12
  const desiredTop = targetRect
    ? targetRect.top - modalRect.top - 8
    : event.clientY - modalRect.top - verticalOffset
  const desiredLeft = targetRect
    ? targetRect.left - modalRect.left - estimatedPreviewWidth - horizontalOffset
    : event.clientX - modalRect.left - estimatedPreviewWidth - horizontalOffset
  const maxTop = Math.max(10, modalRect.height - estimatedPreviewHeight - 10)
  const maxLeft = Math.max(12, modalRect.width - estimatedPreviewWidth - 12)
  menuPreviewTop.value = Math.min(Math.max(desiredTop, 10), maxTop)
  menuPreviewLeft.value = Math.min(Math.max(desiredLeft, 12), maxLeft)
}

const onCategoryHover = (index: number, category: any, event: MouseEvent) => {
  activateSubmenu(index)
  setMenuPreviewPosition(event)
  clearMenuProductsHoverTimer()
  resetMenuProductsPreviewForDelay()
  menuProductsHoverTimer = setTimeout(() => {
    fetchMenuProducts('category', category)
  }, menuProductsHoverDelayMs)
}

const onMenuTargetHover = (level: string, item: any, event: MouseEvent) => {
  setMenuPreviewPosition(event)
  clearMenuProductsHoverTimer()
  resetMenuProductsPreviewForDelay()
  menuProductsHoverTimer = setTimeout(() => {
    fetchMenuProducts(level, item)
  }, menuProductsHoverDelayMs)
}

function closeMeetingDropdowns() {
  if (!import.meta.client) return
  document.querySelectorAll('header .meeting-dropdown').forEach((el) => {
    ;(el as HTMLDetailsElement).open = false
  })
}

const partnerCardOpen = ref(false)

function openPartnerCard() {
  closeMeetingDropdowns()
  partnerCardOpen.value = true
}

function onMeetingToggle(event: Event) {
  const current = event.target as HTMLDetailsElement
  if (!current?.open) return
  document.querySelectorAll('header .meeting-dropdown').forEach((el) => {
    if (el !== current) (el as HTMLDetailsElement).open = false
  })
  allItemsButtonOpen.value = false
}

const allItemsButton = function(){
  closeMeetingDropdowns()
  allItemsButtonOpen.value = !allItemsButtonOpen.value;
  if (allItemsButtonOpen.value && menuCategories.value.length > 0) {
    activateSubmenu(activeIndex.value >= 0 ? activeIndex.value : 0)
    closeMenuProductsPreview()
  }
}

// Открытие каталога по hover — временно отключено, оставлено для возможного возврата
// const openAllItemsMenu = () => {
//   allItemsButtonOpen.value = true
//   menuPreviewTop.value = 10
//   menuPreviewLeft.value = 520
//   const categoryItems = Array.isArray(categories.value) ? categories.value as any[] : []
//   if (categoryItems.length > 0) {
//     activateSubmenu(activeIndex.value >= 0 ? activeIndex.value : 0)
//     closeMenuProductsPreview()
//   }
// }

const getActiveCategory = () => {
  return menuCategories.value?.[activeIndex.value] || null
}

const getMenuTargetKey = (level: string, item: any) => {
  return `${level}:${item?.slug || item?.id || item?.name}`
}

const getMenuTargetLink = (level: string, item: any) => {
  const category = getActiveCategory()
  if (level === 'category') {
    return `/catalog/${item?.slug}/`
  }
  if (level === 'subcategory') {
    return `/catalog/${category?.slug}/${item?.slug}/`
  }
  return `/catalog/${category?.slug}/${findParentSubcategorySlug(item)}/${item?.slug}/`
}

const findParentSubcategorySlug = (subsub: any) => {
  const category = getActiveCategory()
  const parent = category?.subcategories?.find((subcategory: any) => {
    return subcategory?.sub_subcategories?.some((item: any) => item?.slug === subsub?.slug)
  })
  return parent?.slug || ''
}

const getMenuProductImage = (product: any) => {
  if (!product?.image) {
    return productPlaceholder
  }
  if (product.image.startsWith('http')) {
    return product.image
  }
  return `${base_url}${product.image}`
}

const fetchMenuProducts = async (level: string, item: any) => {
  if (!item?.slug) {
    return
  }

  activeMenuTarget.value = item
  activeMenuTargetLink.value = getMenuTargetLink(level, item)
  selectedMenuBrand.value = ''
  menuBrandDropdownOpen.value = false

  const cacheKey = getMenuTargetKey(level, item)
  if (menuProductsCache.value[cacheKey]) {
    menuProducts.value = menuProductsCache.value[cacheKey]
    menuProductsLoading.value = false
    return
  }

  const requestId = ++menuProductsRequestId
  menuProductsLoading.value = true
  menuProducts.value = []

  const query: Record<string, any> = {
    page_size: 15,
  }

  if (level === 'category') {
    query.category = item.slug
  } else if (level === 'subcategory') {
    query.subcategory = item.slug
  } else {
    query.sub_subcategory = item.slug
  }

  try {
    const response = await $fetch<any>(apiConfig.get_products, { query })
    const products = Array.isArray(response) ? response : (response?.results || [])
    if (requestId !== menuProductsRequestId) {
      return
    }
    menuProductsCache.value[cacheKey] = products.slice(0, 15)
    menuProducts.value = menuProductsCache.value[cacheKey]
  } catch (error) {
    if (requestId === menuProductsRequestId) {
      menuProducts.value = []
    }
  } finally {
    if (requestId === menuProductsRequestId) {
      menuProductsLoading.value = false
    }
  }
}


const handleClickOutside = (event: MouseEvent) => {
  const target = event.target
  const targetElement = target instanceof Element ? target : null
  const clickInsideCatalog = !!targetElement?.closest('.items_all_layer_index.active')
  const clickInsideProductsPreview = !!targetElement?.closest('.menu_products_preview')
  const clickOnCatalogButton = !!targetElement?.closest('.allItemsButton, .meeting-menu-pill')
  const clickInsideMeeting = !!targetElement?.closest('header .meeting-dropdown')

  if (!clickInsideCatalog && !clickInsideProductsPreview && !clickOnCatalogButton) {
    clearMenuProductsHoverTimer()
    allItemsButtonOpen.value = false
    menuBrandDropdownOpen.value = false
  }

  if (!clickInsideMeeting) {
    closeMeetingDropdowns()
  }
};

const handleMeetingKeydown = (event: KeyboardEvent) => {
  if (event.key !== 'Escape') return
  const openMenu = document.querySelector('header .meeting-dropdown[open]') as HTMLDetailsElement | null
  if (!openMenu) return
  closeMeetingDropdowns()
  openMenu.querySelector('summary')?.focus()
};
const router = useRouter();
// Закрываем меню при изменении маршрута
watch(() => router.currentRoute.value.path, () => {
  clearMenuProductsHoverTimer()
  allItemsButtonOpen.value = false;
  closeMeetingDropdowns()
});
const deviceNavRef = ref<HTMLElement | null>(null)

function syncDeviceNavToVisualViewport() {
  const nav = deviceNavRef.value
  const viewport = window.visualViewport
  if (!nav || !viewport) return
  const gap = Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop)
  nav.style.bottom = `${gap}px`
  nav.style.left = `${viewport.offsetLeft}px`
  nav.style.width = `${viewport.width}px`
  nav.style.right = 'auto'
}

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
  document.addEventListener('keydown', handleMeetingKeydown);
  syncDeviceNavToVisualViewport()
  window.visualViewport?.addEventListener('resize', syncDeviceNavToVisualViewport)
  window.visualViewport?.addEventListener('scroll', syncDeviceNavToVisualViewport)
  window.addEventListener('resize', syncDeviceNavToVisualViewport)
});
onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
  document.removeEventListener('keydown', handleMeetingKeydown);
  window.visualViewport?.removeEventListener('resize', syncDeviceNavToVisualViewport)
  window.visualViewport?.removeEventListener('scroll', syncDeviceNavToVisualViewport)
  window.removeEventListener('resize', syncDeviceNavToVisualViewport)
});



const {data: categories, pending: cat_new_pending, error: cat_new_error} = useFetch(apiConfig.categories);

const menuCategories = computed(() => {
  const categoryItems = Array.isArray(categories.value) ? categories.value as any[] : []
  return categoryItems
    .map((category) => ({
      ...category,
      subcategories: (category?.subcategories || []).filter(
        (subcategory: any) =>
          Array.isArray(subcategory?.sub_subcategories) && subcategory.sub_subcategories.length > 0
      ),
    }))
    .filter((category) => category.subcategories.length > 0)
})

const categories__new = ref([
  {
    name: 'Железобетонные арматурины',
    subcategories: [
      { name: 'Наша команда', link: '/' },
      { name: 'Миссия и видение', link: '/' },
    ],
  },
  {
    name: 'Цемент здесь',
    subcategories: [
      { name: 'Веб-дизайн', link: '/' },
      {
        name: 'Цифровой маркетинг',
        link: '/',
        subcategories: [
          { name: 'SEO', link: '/' },
          { name: 'Социальные сети', link: '/' },
          { name: 'Email-маркетинг', link: '/' },
        ],
      },
    ],
  },
  { name: 'Сваи дорожные', subcategories: [], link: '/' },
  {
    name: 'Железобетонные арматурины',
    subcategories: [
      { name: 'Наша команда', link: '/' },
      { name: 'Миссия и видение', link: '/' },
    ],
  },
  {
    name: 'Цемент здесь',
    subcategories: [
      { name: 'Веб-дизайн', link: '/' },
      {
        name: 'Цифровой маркетинг',
        link: '/',
        subcategories: [
          { name: 'SEO', link: '/' },
          { name: 'Социальные сети', link: '/' },
          { name: 'Email-маркетинг', link: '/' },
        ],
      },
    ],
  },
  {
    name: 'Железобетонные арматурины',
    subcategories: [
      { name: 'Наша команда', link: '/' },
      { name: 'Миссия и видение', link: '/' },
    ],
  },
  {
    name: 'Цемент здесь',
    subcategories: [
      { name: 'Веб-дизайн', link: '/' },
      {
        name: 'Цифровой маркетинг',
        link: '/',
        subcategories: [
          { name: 'SEO', link: '/' },
          { name: 'Социальные сети', link: '/' },
          { name: 'Email-маркетинг', link: '/' },
        ],
      },
    ],
  },
]);
const activeIndex = ref(0); // Изначально активна первая категория
function activateSubmenu(index) {
  activeIndex.value = index; // Активируем подкатегории для выбранной категории
}
function startHideSubmenu() {
  // Ничего не делаем, чтобы подкатегории не скрывались
}
function clearHideTimeout() {
  // Ничего не делаем, чтобы подкатегории не скрывались
}

import {useAuthStore} from '@/stores/auth';
import { storeToRefs } from 'pinia';
import { apiConfig } from '~/api/api';
import { authAxios } from "@/composables/authAxiosSettings";
const newAxios = authAxios();


// if (isAuthenticated.value){
//     auth_form.value = true
//   } else {
//     auth_form.value = false
//   }

const search_ref = ref(null);

function active_search(){
  search_ref.value?.active_search_layout_function();
}

const two_catalog_ref = ref(null)

function active_two_catalog(){
  two_catalog_ref.value?.two_catalog_activate_function();
}
</script>

<style scoped>
.auth_form{
  background-color: #27272740;
  width: 100%;
  height: 100dvh;
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 99999999;
  display: flex;
  align-items: center;
  justify-content: center;
  visibility: hidden;
  transition: visibility 0.5s;
  -webkit-transition: visibility 0.5s;
  -moz-transition: visibility 0.5s;
  flex-direction: column;
  opacity: 0;
  
  && form{
    /* background-color: #FFFFFF;
    border-radius:5px;
    padding: 40px 40px 40px 40px;
    max-width: 536px;
    width: 90%;
    
    
    
    box-shadow: 0px 0px;
    position: relative; */
    display: flex;
    gap: 20px;
    flex-direction: column;
    
    h1{
      font-size: 30px;
      font-weight: 700;
    }
    input{
      width: 100%;
      padding: 15px 25px 15px 25px;
      border-radius: 5px;
      border: 1px solid #E0E0E0;
      font-size: 16px;
      font-weight: 400;
      outline: none;
    }
    button{
      width: 1;
      padding: 15px 25px 15px 25px;
      border-radius: 5px;
      border: 1px solid #E0E0E0;
      font-size: 16px;
      font-weight: 400;
      gap: 9px;
      display: flex;
    }
    label{
      display: flex;
      align-items: flex-start;
      font-size: 12px;
      color: #959595;

      input{
        height: 15px;
        width: 15px;
        margin: 0px 9px 0px 0px;
      }
    }
  }
  && h1{
      font-size: 30px;
      font-weight: 700;
    }
}
.auth_form.active{visibility: visible;opacity: 9;}
.auth_social{
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.auth_social span{
  display: flex;
  gap: 9px;
  
  svg{cursor: pointer;}
}
.auth_form_layer{
  background-color: #FFFFFF;
  border-radius:25px;
  padding: 40px 40px 40px 40px;
  max-width: 536px;
  width: 90%;
  display: flex;
  flex-direction: column;
  gap: 15px;
  box-shadow: 0px 0px;
  position: relative;
  overflow-y: auto;
}

.auth_cl{
  position: absolute;
  right: 25px;
  top: 20px;
  font-size: 20px;
  cursor: pointer;
}
.auth_btns{
  width: 100%;
  display: flex;
  gap: 10px;

  && button{
    width: 100%;
    padding: 20px 25px 20px 25px;
    border-radius: 5px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    background-color: #F0F0F0;
  }
  && button.active{background-color: #272727;color: #FFFFFF;}
.auth_btns .auth_btns_active{
  background-color: #272727;
  }
}
.nav_cart_items_info{
  width: max-content;
  background-color: #FFFFFF;
  padding: 20px 20px 20px 20px;
  border-radius: 5px;
  z-index: 15;
  position: absolute;
  top: 50px;
  top: 20px;
  gap: 20px;
  right: 0;
  box-shadow: 0px 0px 20px 0px #27272720;
  visibility: hidden;
  transition: top 0.5s;
  -webkit-transition: top 0.5s;
  -moz-transition: top 0.5s;
  opacity: 0;
  width: 50vw;
  max-width: 479px;
  z-index: 120;
  z-index: 700;

  && ul{
    gap: 20px;
    display: flex;
    flex-direction: column;
    max-height: 400px;
    overflow: hidden;
    overflow-y: auto;
    padding: 0px 20px 0px 0px;
  }

  && li{
    display: flex;
    align-items: center;
    width: 100%;
    border-bottom: 1px solid #00000029;
    padding: 0px 0px 20px 0px;
  }
  
  && img{
    width: 49px;
    height: 49px;
    margin: 0px 20px 0px 0px;
  }
  && span{
    top: 0!IMPORTANT;
    position: relative!IMPORTANT;
    background-color: #FFFFFF!IMPORTANT;
    font-size: 15px!IMPORTANT;
    margin:0px 0px 0px 20px;
  }
  && button{
    margin: 20px 0px 0px 0px;
  }
}
.form_ul{
  && a{
    color: #CE2E41;
    text-decoration: underline;
  }
}
.nav_cart_items_info.active{
  top: 50px;
  visibility: visible;
  transition: top 0.5s;
  -webkit-transition: top 0.5s;
  -moz-transition: top 0.5s;
  opacity: 15;
}
.navLogin{
  position: relative;
  cursor: pointer;
  color: #979797;
}
.profile_menu{
  width: 100%;
  border-radius: 5px;
  background-color: #FFFFFF;
  padding: 20px 20px 20px 20px;
  position: absolute;
  right: 0;
  min-width: max-content;
  top: 50px;
  box-shadow: 0px 0px 20px 0px #2727271A;
  z-index: 9;
  visibility: hidden;
  opacity: 0;
  top: 40px;
  transition: top 0.5s;
  -webkit-transition: top 0.5s;
  -moz-transition: top 0.5s;

  && ul{
    display: flex;
    flex-direction: column;
    gap: 20px;
    /* box-shadow: 0px 0px 20px 0px #2727271A; */
  }
  && svg{
    min-width: 20px!IMPORTANT;
    min-height: 20px!IMPORTANT;
    width: 20px!IMPORTANT;
    height: 20px!IMPORTANT;
  }

  && a{
    width: 100%;
    display: flex;
    align-items: center;
  }
}
.profile_menu.active{
  visibility: visible;
  opacity: 15;
  top: 50px;
  transition: top 0.5s;
  -webkit-transition: top 0.5s;
  -moz-transition: top 0.5s;
}
.items_all_layer_index{
  visibility: hidden;
  position: fixed;
  transition: all 0s;
}
.items_all_layer_index.active{
  visibility: visible;
  position: absolute;
  left: 0;
  right: 0;
  top: 232px;
  padding: 0px 0px 0px 0px;
  z-index: 99;
  transition: all 0s;
  z-index: 9999;
}

.items_all_layer_index.active.is-menu-pinned{
  position: fixed;
  top: var(--pinned-nav-height, 80px);
}

.items_all_layer_index.active.is-menu-pinned .items_all{
  height: calc(100dvh - var(--pinned-nav-height, 80px));
}
.items_all{
  position: relative;
  background-color: #FFFFFF;
  padding: 15px 25px 15px 25px;
  box-shadow: 0px 20px 20px 0px #00000009;
  height: calc(100dvh - 230px);
  overflow: hidden;
}

.navig{
  display: none;
}

.active .navig {
  display: flex;
  align-items: flex-start;
  gap: 25px;
  height: 100%;
  overflow:hidden;
}
.categories {
  min-width: 200px; /* Ширина блока с основными категориями */
}

.main-categories {
  list-style: none;
  padding: 0;
  margin: 0;
}

.main-categories li {
  margin-bottom: 0px; /* Отступ между основными категориями */
  display: flex;
  align-items: flex-start;
}

navig button {
  display: block;
  width: 100%;
  padding: 10px;
  /* background-color: #1e4451; */
  /* color: #fff; */
  border: none;
  border-radius: 5px;
  cursor: pointer;
  text-align: left;
}

navig button:hover {
  /* background-color: #63b175; */
  color: #CE2E41;
}

navig button.active {
  /* background-color: #63b175; Цвет фона для активной категории */
  color: #CE2E41
}
.subcategory-display {
  margin-left: 20px;
  padding: 8px 0px 0px 25px;
  /* border: 1px solid #ccc; */
  /* border-radius: 5px; */
  /* background-color: #f9f9f9; */
  border: none;
  border-left: 1px solid #cecece;
  display: grid;
  grid-template-columns: repeat(3, minmax(190px, 1fr));
  align-content: flex-start;
  gap: 34px 54px;
  width: 100%;
  max-width: 62%;
  height: 100%;
  overflow-y: auto;
}
.subcategory_group{
  min-width: 0;
  break-inside: avoid;
}
.subcategory_group_title {
  margin: 0 0 12px;
  font-size: 18px;
  font-weight: 800;
  line-height: 1.2;
}
.subcategory_group_title a{
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  color: #272727;
  text-decoration: none;
}
.subcategory_group_title a:hover{
  color: #CE2E41;
}
.subcategory_group_title .menu_cat_count{
  font-size: 12px;
  font-weight: 600;
  line-height: 1;
  color: #B0B0B0;
  letter-spacing: 0.01em;
}
.subcategory_group_title a:hover .menu_cat_count{
  color: #D98A94;
}
.subsubcategory_list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.subsubcategory_list li {
  margin-bottom: 0;
}
.subsubcategory_list a{
  display: inline-flex;
  align-items: baseline;
  gap: 6px;
  color: #5F5F5F;
  text-decoration: none;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.25;
}
.subsubcategory_list a:hover{
  color: #CE2E41;
}
.subsubcategory_list .menu_cat_count{
  flex: 0 0 auto;
  font-size: 11px;
  font-weight: 500;
  line-height: 1;
  color: #B8B8B8;
  letter-spacing: 0.01em;
  transform: translateY(-0.5px);
}
.subsubcategory_list a:hover .menu_cat_count{
  color: #D98A94;
}
.menu_cat_name{
  min-width: 0;
}
.subcategory_group_title,
.subsubcategory_list li{
  cursor: pointer;
}
.menu_products_preview{
  width: 360px;
  min-width: 320px;
  position: absolute;
  z-index: 9999;
  padding: 10px 14px 14px 14px;
  border: 1px solid #E7E7E7;
  border-left: 1px solid #E0E0E0;
  border-radius: 10px;
  box-shadow: 0 12px 28px #0000001A;
  background-color: #FFFFFF;
  max-height: calc(100% - 20px);
  overflow: visible;
  animation: menuPreviewAppear 0.14s ease-out;
}
@keyframes menuPreviewAppear{
  from{
    opacity: 0;
    transform: translateY(8px);
  }
  to{
    opacity: 1;
    transform: translateY(0);
  }
}
.menu_products_preview_head{
  display: flex;
  justify-content: space-between;
  gap: 12px;
  align-items: flex-start;
  margin: 0 0 12px;
}
.menu_products_preview_actions{
  display: flex;
  align-items: center;
  gap: 8px;
}
.menu_products_preview_head h3{
  margin: 0;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.2;
}
.menu_products_preview_head span{
  color: #959595;
  font-size: 13px;
  white-space: nowrap;
}
.menu_products_close{
  border: none;
  background: transparent;
  color: #7F7F7F;
  font-size: 20px;
  line-height: 1;
  cursor: pointer;
  padding: 0;
}
.menu_products_close:hover{
  color: #CE2E41;
}
.menu_products_brand_filter{
  position: relative;
  margin-bottom: 12px;
}
.menu_products_brand_button{
  border: none;
  background: transparent;
  color: #666666;
  padding: 0;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
  text-decoration: underline;
  text-underline-offset: 2px;
}
.menu_products_brand_button:hover{
  color: #CE2E41;
}
.menu_products_brand_dropdown{
  position: absolute;
  left: 0;
  top: calc(100% + 8px);
  z-index: 30;
  list-style: none;
  margin: 0;
  padding: 8px 0;
  min-width: 200px;
  max-height: 240px;
  overflow-y: auto;
  background: #FFFFFF;
  border: 1px solid #E8E8E8;
  border-radius: 8px;
  box-shadow: 0 8px 20px #00000014;
}
.menu_products_brand_dropdown li{
  margin: 0;
}
.menu_products_brand_dropdown button{
  width: 100%;
  border: none;
  background: transparent;
  text-align: left;
  padding: 7px 12px;
  font-size: 13px;
  color: #2B2B2B;
  cursor: pointer;
}
.menu_products_brand_dropdown button:hover{
  background: #F7F7F7;
}
.menu_products_brand_dropdown button.active{
  color: #CE2E41;
  font-weight: 700;
}
.menu_products_loader{
  min-height: 190px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.menu_products_loader span{
  width: 34px;
  height: 34px;
  border-radius: 50%;
  border: 3px solid #F0F0F0;
  border-top-color: #CE2E41;
  animation: menuProductsSpin 0.85s linear infinite;
}
@keyframes menuProductsSpin{
  to{
    transform: rotate(360deg);
  }
}
.menu_products_empty{
  min-height: 160px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #959595;
  font-size: 14px;
}
.menu_products_list{
  list-style: none;
  padding: 0;
  margin: 0 0 10px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  max-height: 280px;
  overflow-y: auto;
}
.menu_products_list li a{
  display: grid;
  grid-template-columns: 46px 1fr;
  gap: 10px;
  align-items: center;
  padding: 7px;
  border-radius: 8px;
  color: #272727;
  text-decoration: none;
  transition: background-color 0.2s, color 0.2s;
}
.menu_products_list li a:hover{
  background-color: #F8F8F8;
  color: #CE2E41;
}
.menu_products_list img{
  width: 46px;
  height: 46px;
  object-fit: cover;
  border-radius: 6px;
  border: 1px solid #00000010;
}
.menu_products_list span{
  font-size: 13px;
  font-weight: 500;
  line-height: 1.25;
  display: -webkit-box;
  line-clamp: 2;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.menu_product_hover_card{
  position: absolute;
  width: 300px;
  max-width: 300px;
  z-index: 10000;
  border: 1px solid #ECECEC;
  border-radius: 8px;
  padding: 10px;
  background: #FCFCFC;
  box-shadow: 0 10px 22px #00000017;
  animation: menuHoverCardAppear 0.12s ease-out;
}
@keyframes menuHoverCardAppear{
  from{
    opacity: 0;
    transform: translateX(-8px);
  }
  to{
    opacity: 1;
    transform: translateX(0);
  }
}
.menu_product_hover_title{
  margin: 0 0 8px;
  font-size: 14px;
  font-weight: 700;
  line-height: 1.3;
}
.menu_product_hover_loader{
  font-size: 13px;
  color: #8A8A8A;
}
.menu_product_hover_props{
  list-style: none;
  margin: 0 0 10px;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 5px;
}
.menu_product_hover_props li{
  display: flex;
  justify-content: space-between;
  gap: 8px;
  font-size: 12px;
  color: #676767;
}
.menu_product_hover_props li span{
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.menu_product_hover_props li b{
  color: #2D2D2D;
  font-weight: 600;
  text-align: right;
}
.menu_product_hover_more{
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 6px;
  border: 1px solid #CE2E41;
  color: #CE2E41;
  text-decoration: none;
  padding: 8px 10px;
  font-size: 13px;
  font-weight: 700;
  white-space: nowrap;
}
.menu_product_hover_more:hover{
  background: #CE2E41;
  color: #FFFFFF;
}
.menu_product_hover_buttons{
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
  margin-top: 10px;
  align-items: stretch;
}
.menu_product_hover_btn{
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 12px;
  font-weight: 700;
  cursor: pointer;
  border: 1px solid #CE2E41;
  white-space: nowrap;
  text-align: center;
}
.menu_product_hover_btn.cart{
  background: #CE2E41;
  color: #FFFFFF;
}
.menu_product_hover_btn.cart.in_cart{
  background: #FFFFFF;
  border-color: #222222;
  color: #222222;
}
.menu_product_hover_btn.favorite{
  background: #FFFFFF;
  color: #CE2E41;
}
.menu_product_hover_btn:disabled{
  opacity: 0.6;
  cursor: not-allowed;
}
.menu_products_all{
  margin: 14px 0 0;
  width: 100%;
  padding: 12px 16px;
  border-radius: 8px;
  display: flex;
  justify-content: center;
  background-color: #CE2E41;
  color: #FFFFFF;
  text-decoration: none;
  font-weight: 700;
}











.mobile_nav{
  display: none!IMPORTANT;
  width: 50px;
  max-width: 50px;
  height: 50px;
  padding: 0;
  border: 0;
  border-radius: 50%;
  background-color: #CE2E41;
  color: #FFFFFF;
  justify-content: center;
  align-items: center;
}

.mobile_nav svg{
  display: block;
  width: 24px;
  height: 24px;
  margin: 0;
  padding: 0;
}
.sideMenuAlert{
  font-size: 14px;
  color: #FFFFFF;
  text-align: center;
  height: 42.5px;
  display: flex;
  align-items: center;
  background-color: #E46622;
  justify-content: center;
  background-color: #ce2e41;
  position: relative;
  

  img{
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    z-index: 1;
  }
  .top_alert_bg{
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    /* background-color: #000000; */
    background-color: #ce2e41;
    opacity: 0.9;
    z-index: 2;
  }
  span{
    z-index: 3;
    position: relative;
    font-size: 17px;
    font-weight: 700;
  }
}
.sideMenuLayout{
  background-color: #F0F0F0;
  background-color: #f5f5f5;
  position: relative;
  z-index: 2;
}
@media (min-width: 980px){
  .sideMenuLayout{
    z-index: 10040;
  }
}
.sideMenuLayout.is-user-menu-pinned{
  z-index: 10050;
}
.sideMenuLayout.is-more-open{
  z-index: 11000;
}
.sideMenu{
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px 18px;

  && ul{
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    max-width: 400px;
    font-size: 15px;
    color: #777777;
    flex: 1 1 auto;
    min-width: 0;
    gap: 4px;
  }    
}

.sideMenuMore{
  position: relative;
  height: 100%;
  display: flex;
  align-items: center;
}

.sideMenuMoreBtn{
  display: inline-flex;
  align-items: center;
  gap: 4px;
  border: 0;
  background: transparent;
  padding: 0;
  margin: 0;
  font: inherit;
  color: inherit;
  cursor: pointer;
  white-space: nowrap;
  height: 100%;
}

.sideMenuMoreBtn svg{
  flex: 0 0 auto;
}

.sideMenuMoreDropdown{
  position: absolute;
  top: 100%;
  left: 0;
  min-width: 160px;
  padding: 8px 0 0;
  z-index: 11001;
  display: flex;
  flex-direction: column;
}

.sideMenuMoreDropdownInner{
  background: #ffffff;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.08);
  padding: 8px 0;
  display: flex;
  flex-direction: column;
}

.sideMenuMoreDropdownInner a{
  display: block;
  padding: 10px 14px;
  color: #272727 !important;
  text-decoration: none;
  font-size: 14px;
  font-weight: 500;
  white-space: nowrap;
}

.sideMenuMoreDropdownInner a:hover{
  background: #f5f5f5;
  color: #ce2e41 !important;
}

.sideMenuInfo .header-callback-btn{
  flex: 0 0 auto;
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  gap: 8px;
  height: 34px;
  padding: 0 12px 0px 9px;
  border: 0;
  border-radius: 8px;
  background: #fff;
  color: #000 !important;
  -webkit-text-fill-color: currentColor;
  box-shadow: inset 0 0 0 2.5px #ce2e41;
  font-size: 14px;
  font-weight: 600;
  line-height: 1;
  white-space: nowrap;
  text-decoration: none;
  cursor: pointer;
  transition: background-color .17s ease, color .17s ease, transform 0.15s ease;
}

.sideMenuInfo .header-callback-btn:hover{
  background: #ce2e41;
  color: #fff !important;
  opacity: 1;
}

.sideMenuInfo .header-callback-btn:active{
  transform: scale(0.98);
}

.sideMenuInfo .header-callback-btn svg{
  flex: 0 0 auto;
  margin: 0 !important;
  color: inherit;
}

.sideMenuInfo{
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 14px;
  max-width: 620px;
  width: 100%;
  flex: 0 1 auto;
  min-width: 0;

  && span{
    font-size: 15px;
    color: #272727;
    font-weight: 700;
    align-items: center;
    display: flex;
    
    && svg{
      margin: 0px 10px 0px 0px;
    }
    svg{
      margin: 0px 10px 0px 0px;
    }
  }
  && a{
    color: #CE2E41;
    font-weight: 700;
    text-decoration: underline;
    font-size: 15px;
    align-items: center;
    display: flex;
    
    && svg{
      margin: 0px 10px 0px 0px;
    }
    svg{
      margin: 0px 10px 0px 0px;
    }
  }
}
.sideMenuInfoActions{
  display: flex;
  align-items: center;
  gap: 6px;
  flex: 0 0 auto;
}

.sideMenuInfoSocial{
  display: flex;
  align-items: center;
  gap: 6px;
}
.sideMenuInfoSocial a{
  display: flex;
  width: 34px;
  height: 34px;
  border-radius: 50%;
  overflow: hidden;
  text-decoration: none;
  margin: 0;
}
.sideMenuInfoSocial svg{
  width: 34px !important;
  height: 34px !important;
  margin: 0 !important;
  border-radius: 50%;
  display: block;
}

.workScheduleWrap{
  position: relative;
  display: inline-flex;
  margin-left: 30px;margin-left: 38px;

  &::after{
    content: '';
    position: absolute;
    top: 100%;
    right: 0;
    width: max(100%, 240px);
    height: 12px;
    pointer-events: none;
  }

  &:hover::after{
    pointer-events: auto;
  }
}

.workScheduleTrigger{
  font-size: 11px!important;
  font-weight: 400;
  color: #909090!important;
  text-decoration: underline;
  cursor: pointer;
  white-space: nowrap;
  gap: 5px;

  svg{
    margin: 0px 0px 0px 0px!IMPORTANT;
    padding: 0px 0px 0px 0px!IMPORTANT;
    height: 15px;width: 15px;
  }
}

.workScheduleDropdown{
  position: absolute;
  top: calc(100% + 4px);
  right: 0;
  min-width: 220px;
  padding: 14px 16px;
  border-radius: 5px;
  background-color: #FFFFFF;
  box-shadow: 0px 0px 20px 0px #2727271A;
  z-index: 1001;
  visibility: hidden;
  opacity: 0;
  transform: translateY(4px);
  transition: opacity 0.2s ease, transform 0.2s ease, visibility 0.2s ease;
  pointer-events: none;
}

.workScheduleWrap:hover .workScheduleDropdown{
  visibility: visible;
  opacity: 1;
  transform: translateY(0);
  pointer-events: auto;
}

.workScheduleDropdown__title{
  margin: 0 0 5px;
  font-size: 15px;
  font-weight: 700;
  color: #272727;
}

.workScheduleDropdown__hours{
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 400;
  color: #777777;
  line-height: 1.4;
}

.workScheduleDropdown__address{
  margin: 0 0 10px;
  font-size: 12px;
  font-weight: 400;
  color: #272727;
  line-height: 1.4;
}

.workScheduleDropdown__label{
  display: block;
  margin-bottom: 2px;
  font-size: 11px;
  font-weight: 700;
  color: #777777;
  text-transform: none;
}

.workScheduleDropdown__link{
  display: block;
  font-size: 13px;
  font-weight: 700;
  color: #CE2E41;
  text-decoration: none;
  line-height: 1.5;
}

.workScheduleDropdown__link:hover{
  text-decoration: underline;
}

.workScheduleDropdown__link_email{
  margin-top: 4px;
  font-weight: 500;
  word-break: break-all;
}


.incomparisonButton{
  display: flex;
  align-items: center;
  gap: 2px;
  flex-direction: column;
  cursor: pointer;
  min-width: 70px;
  color: #979797;
  text-decoration: none;
  p{
    font-size: 13px;
    font-weight: 400;
    color: #272727;
    color: #979797;
  }

  @media (max-width: 579px){
    display: none!IMPORTANT;
  }
}
.incomparisonIcon{
  position: relative;
  span{
    position: absolute;
    top: 0px;
    right: -12px;
    color: #FFFFFF;
    background-color: #CE2E41;
    border-radius: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    min-width: 18px;
    min-height: 18px;
    padding: 0 4px;
    font-size: 12px;
    line-height: 1;
  }
}
.incomparisonIcon svg{
  width: 100%;
  height: 100%;
  max-width: 25px;
  max-height: 25px;
  position: relative;
  top: 0px;
}
.compare-toast{
  position: fixed;
  left: 50%;
  bottom: 24px;
  transform: translateX(-50%);
  z-index: 80;
  background: #272727;
  color: #fff;
  border-radius: 8px;
  padding: 12px 16px;
  font-size: 14px;
  max-width: min(420px, calc(100% - 32px));
}


.favorits{
  display: flex;
  align-items: center;
  gap: 2px;
  flex-direction: column;
  cursor: pointer;
  text-decoration: none;
  color: #979797;
  min-width: 70px;
  p{
    font-size: 13px;
    font-weight: 400;
    color: #272727;
    color: #979797;
  }

  @media (max-width: 579px){
    display: none!IMPORTANT;
  }
}
.favoritIcon{
  /* width: 32px;
  height: 32px; */
  position: relative;
  span{
    position: absolute;
    top: 0;
    right: 0;
   
    color: #FFFFFF;
    border-radius: 50%;
    padding: 2px 5px;
    background-color: #FEF127; background-color: #CE2E41;
    border-radius: 100%;
    display: flex;
    justify-content: center;
    position: absolute;
    min-width: 18px;
    min-height: 18px;
    top: 0px;
    right: -10px;
    font-size: 13px;
    min-width: -moz-max-content;
    min-width: max-content;
    
  }
}
.favoritIcon svg{
  width: 100%;
  height: 100%;
  max-width: 25px;
  max-height: 25px;
  position: relative;
  top: -2px;
}
.favoritIcon svg path{
  /* fill: #272727; */
}
.favoritIcon svg path{
  /* fill: #272727; */
}




.navUserMenuLayout{
  background-color: #FFFFFF;
  border-bottom: 1px solid #F0F0F0;
}

.navUserMenuLayout.is-pinned{
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  box-shadow: 0 0px 0px rgba(39, 39, 39, 0.00);
}
.navUserMenu{
  height: 80px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 2%;
}
.logo{
  line-height: 0;
  min-width: 150px;
}
.allItemsButton{
  background-color: #CE2E41;
  border-radius: 25px;
  padding: 0px 20px 0px 20px;
  max-width: 152px;
  width: 100%;
  height: 50px;
  display: flex;
  align-items: center;
  color: #FFFFFF;
  justify-content: center;
  border: none;
  cursor: pointer;
  transition: background-color 0.2s ease, color 0.2s ease;
  white-space: nowrap;

  && svg{
    margin: 0px 10px 0px 0px;
    flex-shrink: 0;
  }
}

.allItemsButton.active{
  background-color: #272727;
  color: #FFFFFF;
}


.priceButton{
  background-color: #CE2E411A;
  width: 100%;
  max-width: 215px;
  border-radius: 25px;
  display: flex;
  justify-content: center;justify-content: flex-start;
  align-items: center;
  height: 50px;
  font-weight: 700;
  font-size: 15px;
  overflow: hidden;
  padding: 0px 10px 0px 20px;
  gap: 15px;
  
  && svg{
    flex-shrink: 0;
    margin: 0px 0px 0px 0px;
  }

  && span{
    min-width: 0;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    width: 95%;
    text-align: left;
  }

  .priceButton__short{
    display: none;
  }
}

@media (max-width: 1200px){
  .priceButton{
    width: auto;
    max-width: none;
    padding: 0px 16px 0px 16px;
    gap: 8px;
    flex: 0 0 auto;
  }

  .priceButton .priceButton__full{
    display: none;
  }

  .priceButton .priceButton__short{
    display: inline;
    width: auto;
    overflow: visible;
    text-overflow: unset;
  }
}


.minimumPay{
  height: 50px;
  border: 1px solid #F0F0F0;
  border-radius: 5px;
  width: 100%;
  max-width: 160px;
  display: flex;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  
  && span{
    font-size: 15px;
    font-weight: 700;
  }

  && p{
    font-size: 13px;
  }
}

.navCart{
  max-width: 50px;
  height: 43px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: space-between;
  position: relative;
  cursor: pointer;
  min-width: 70px;
  color: #979797;

  && p{
    font-size: 13px;
  }

  && span{
    background-color: #FFCF11;
    color: #161616;
    border-radius: 100%;
    display: flex;
    justify-content: center;
    position: absolute;
    min-width: 18px;
    min-height: 18px;
    top: 0px;
    right: 0px;
    min-width: max-content;
    padding: 2px 4px;
    font-size: 14px;
    font-weight: 500;
    top: 0px;
    right: 2px;
  }
}

.navLogin{
  width: 100%;
  max-width: 36px;
  height: 43px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  min-width: 70px;

  && p{
    font-size: 13px;
  }
}




.navMenuLayout{
  width: 100%;
  background-color: #e8eaec;
  border-bottom: 1px solid #dfe2e4;
  position: relative;
  /* Ниже выпадающих списков шапки (профиль 9, корзина 700, график 1001).
     Над контентом страницы меню держит z-index у .sideMenuLayout. */
  z-index: 1;
}

.navMenu{
  display: flex;
  justify-content: space-between;
  gap: 16px;
  height: 60px;
  align-items: center;
  overflow: visible;
  position: relative;

  && a{
    font-size: 15px;
    text-transform: uppercase;
    font-weight: 500;
  }
}

.meeting-nav-link,
.meeting-dropdown > summary{
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-height: 50px;
  padding: 0;
  color: #272727;
  font: 500 15px/1.2 "GT Eesti Pro Text", sans-serif;
  text-transform: uppercase;
  white-space: nowrap;
  text-decoration: none;
}

.meeting-dropdown{
  position: relative;
  flex: 0 0 auto;
}

.meeting-dropdown > summary{
  list-style: none;
  cursor: pointer;
}

.meeting-dropdown > summary::-webkit-details-marker{
  display: none;
}

.meeting-chevron{
  width: 14px;
  height: 14px;
  flex: none;
  fill: none;
  stroke: currentColor;
  stroke-width: 1.6;
  stroke-linecap: round;
  stroke-linejoin: round;
  transition: transform .15s;
}

.meeting-dropdown[open] > summary{
  color: #CE2E41;
}

.meeting-dropdown[open] > summary .meeting-chevron{
  transform: rotate(180deg);
}

.meeting-submenu{
  position: absolute;
  top: 100%;
  left: -18px;
  z-index: 10021;
  min-width: 236px;
  padding: 8px;
  background: #fff;
  border: 1px solid #E8E8E8;
  border-radius: 12px;
  box-shadow: 0 12px 32px #2727271a;
}

.meeting-submenu .meeting-subitem,
.navMenu .meeting-submenu a.meeting-subitem{
  display: flex;
  align-items: center;
  min-height: 42px;
  padding: 10px 12px;
  border-radius: 7px;
  font: 400 16px/1.3 "GT Eesti Pro Text", sans-serif;
  text-transform: none;
  color: #272727;
  white-space: nowrap;
  text-decoration: none;
  box-sizing: border-box;
}

.meeting-submenu a:hover,
.meeting-submenu a:focus-visible,
.navMenu .meeting-submenu a:hover,
.navMenu .meeting-submenu a:focus-visible{
  background: #F8E9EB;
  color: #CE2E41;
}

.meeting-subitem-dobro{
  justify-content: flex-start;
  gap: 11px;
}

.dobro-sign14{
  display: block;
  width: 24px;
  height: 21px;
  flex: none;
  margin-left: auto;
  object-fit: contain;
}

.meeting-nav-link:hover,
.meeting-dropdown > summary:hover{
  color: #CE2E41;
}

.meeting-dropdown > summary:focus-visible,
.meeting-nav-link:focus-visible{
  outline: 2px solid #CE2E41;
  outline-offset: 3px;
  border-radius: 4px;
}

.meeting-menu-pill{
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: 0 0 auto;
  isolation: isolate;
  position: relative;
  gap: 9px;
  width: 156px;
  height: 44px;
  min-height: 44px;
  padding: 0;
  box-sizing: border-box;
  border: 0;
  border-radius: 24px !important;
  overflow: hidden;
  box-shadow: inset 0 0 0 2.5px #111;
  background: transparent;
  color: #17191c;
  font: 500 17px/1.16 "GT Eesti Pro Text", sans-serif;
  text-transform: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background-color 180ms ease-in-out, color 180ms ease-in-out, box-shadow 180ms ease-in-out;
}

.meeting-menu-pill::before{
  content: "";
  position: absolute;
  inset: 2.5px;
  pointer-events: none;
  border-radius: 30px;
  background: url("/catalog-pill-pattern.svg") center / 100% 100% no-repeat;
  z-index: -1;
}

.meeting-menu-pill .meeting-menu-icon{
  display: block;
  width: 21px;
  height: 21px;
  flex: 0 0 21px;
  color: #ce2e41;
  position: relative;
  z-index: 1;
}

.meeting-menu-pill:hover,
.meeting-menu-pill.active{
  background: #147a55;
  box-shadow: inset 0 0 0 2.5px #147a55;
  color: #fff;
  opacity: 1;
}

.meeting-menu-pill:hover::before,
.meeting-menu-pill.active::before{
  opacity: 0;
}

.meeting-menu-pill:hover .meeting-menu-icon,
.meeting-menu-pill.active .meeting-menu-icon{
  color: #fff;
}

.meeting-menu-pill:focus-visible{
  outline: 2px solid #095cad;
  outline-offset: 1px;
}

.ai22 > summary{
  gap: 5px;
  white-space: nowrap;
}

.ai22 .badge22{
  background: #FFCF11;
  color: #161616;
  font: 800 13px/1 Arial, sans-serif;
  letter-spacing: -.4px;
  width: 23px;
  height: 23px;
  border-radius: 5px;
  display: inline-grid;
  place-items: center;
  flex: none;
}

.ai22 .down22{
  width: 7px;
  height: 7px;
  border: solid currentColor;
  border-width: 0 1.4px 1.4px 0;
  transform: rotate(45deg);
  margin: -4px 2px 0 4px;
}

.ai22[open] .down22{
  transform: rotate(225deg);
  margin-top: 4px;
}

.ai22{
  position: static;
}

.ai22 .panel22{
  box-sizing: border-box;
  position: absolute;
  top: 100%;
  right: 0;
  z-index: 10021;
  background: #fff;
  box-shadow: 0 20px 50px #161c2830;
  border: 1px solid #e4e6e8;
  border-radius: 16px;
  padding: 20px 23px 22px;
  width: min(1140px, 100%);
  max-height: min(67vh, 560px);
  overflow: auto;
  text-align: left;
  text-transform: none;
  color: #202329;
  font: 16px/1.2 "GT Eesti Pro Text", Arial, sans-serif;
}

.ai22 .grid22{
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 22px;
}

.ai22 .panel22 a{
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 12px;
  min-height: 44px;
  height: auto;
  padding: 5px 8px;
  border-radius: 12px;
  color: #25282a;
  font: 500 16px/1.18 "GT Eesti Pro Text", Arial, sans-serif;
  text-transform: none;
  letter-spacing: normal;
  white-space: normal;
  text-decoration: none;
}

.ai22 .panel22 img.hPic{
  display: block;
  width: 40px;
  height: 38px;
  flex: none;
  object-fit: contain;
}

.ai22 .panel22 a:hover,
.ai22 .panel22 a:focus-visible{
  background: #fff6d2;
  color: #111;
}

.ai22 .panel22 h4{
  margin: 11px 6px 5px;
  font: 500 14px/1.2 "GT Eesti Pro Text", sans-serif;
  color: #686b70;
  text-transform: none;
}

.ai22 .all22{
  border-bottom: 1px solid #e9e9eb;
  margin-bottom: 8px;
  border-radius: 0;
}

.ai22 .all22 b{
  background: #ffcf11;
  color: #111;
  padding: 4px 9px;
  border-radius: 18px;
  font: 600 14px Arial, sans-serif;
}

@media (min-width: 1200px){
  .ai22 .panel22{
    width: min(1320px, 100%);
    padding: 15px 20px 20px;
  }
  .ai22 .grid22{
    grid-template-columns: 1fr 1.05fr .92fr 1fr 1.1fr;
    gap: 12px;
  }
  .ai22 .panel22 a{
    font-size: 15px;
    gap: 8px;
  }
  .ai22 .panel22 img.hPic{
    width: 38px;
  }
}

.meeting-top-links{
  max-width: 520px !important;
}

@media (min-width: 980px){
  .navUserMenu{
    position: relative;
  }
  .navUserMenu .navSearchLayout{
    min-width: 0;
    flex: 1 1 343px;
    max-width: none;
  }
}

@media (min-width: 980px) and (max-width: 1230px){
  .navMenu{
    gap: 8px;
  }
  .meeting-nav-link,
  .meeting-dropdown > summary{
    font-size: 13px;
  }
  .meeting-menu-pill{
    width: 130px;
    font-size: 15px;
  }
}

.device_nav{
  display: none;
  z-index: 9;
  box-shadow: 0px 0px 49px 0px #00000029;
  z-index: 500;
  z-index: 999;
  z-index: 9000;
}

.profile_menu2{
  width: 100%;
  border-radius: 5px;
  background-color: #FFFFFF;
  padding: 20px 20px 20px 20px;
  position: absolute;
  right: 0;
  min-width: max-content;
  top: 50px;
  box-shadow: 0px 0px 20px 0px #2727271A;
  z-index: 9;
  visibility: hidden;
  opacity: 0;
  top: 40px;
  transition: top 0.5s;
  -webkit-transition: top 0.5s;
  -moz-transition: top 0.5s;

  && ul{
    display: flex;
    flex-direction: column;
    gap: 20px;
    /* box-shadow: 0px 0px 20px 0px #2727271A; */
  }
  && svg{
    min-width: 20px!IMPORTANT;
    min-height: 20px!IMPORTANT;
    width: 20px!IMPORTANT;
    height: 20px!IMPORTANT;
  }

  && a{
    width: 100%;
    display: flex;
    align-items: center;
  }
}


.nav_pc_device{
  max-width: 1320px;
  width: 100%;
  margin: 0 auto;
  height: 100%;
  overflow: hidden;
}

@media (max-width: 1280px){
  .sideMenu{
    && ul{
      max-width: 460px;
      font-size: 14px;
      gap: 6px;
    }
  }

  .sideMenuInfo .header-callback-btn{
    padding: 0 12px;
    height: 32px;
    font-size: 13px;
  }

  .sideMenuInfoSocial a,
  .sideMenuInfoSocial svg{
    width: 32px !important;
    height: 32px !important;
  }

  .sideMenuInfo{
    max-width: 520px;
    gap: 10px;
  }
}

@media (max-width: 1100px){
  .sideMenuInfo a span,
  .sideMenuInfo > a{
    font-size: 13px;
  }

  .workScheduleWrap{
    margin-left: 16px;
  }
}

@media (max-width: 979px){
  .device_nav{
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    position: fixed;
    bottom: 0px;
    right: 0;
    left: 0;
    background-color: #FFFFFF;
    width: auto;
    max-width: 100%;
    height: auto;
    min-height: 65px;
    padding: 6px 8px max(6px, env(safe-area-inset-bottom));
    box-sizing: border-box;
    border-top: 1px solid #E8E8E8;
    box-shadow: none;
    z-index: 9000;
  }

  .device_nav a,
  .device_nav button{
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    min-height: 48px;
    padding: 2px;
    border: 0;
    background: transparent;
    color: #272727;
    text-decoration: none;
    font-size: 12px;
    line-height: 1.2;
    width: 100%;
  }

  .device_nav svg{
    display: block;
    width: 23px!IMPORTANT;
    height: 23px!IMPORTANT;
    margin: 0!IMPORTANT;
    color: #CE2E41;
  }

  .sideMenuAlert{
    height: auto;
    min-height: 0;
    padding: 9px 16px;
    font-size: 13px;
    font-weight: 500;
    line-height: 1.35;
  }

  .sideMenuAlert img,
  .sideMenuAlert .top_alert_bg{
    display: none;
  }

  .navUserMenu{
    height: auto;
    min-height: 88px;
    padding: 16px 0;
    gap: 20px;
  }

  .logo{
    min-width: 0;
    max-width: calc(100% - 74px);
  }

  .logo img{
    display: block;
    width: 210px;
    height: auto;
    max-width: 100%;
    max-height: 58px;
    object-fit: contain;
  }

  .priceButton,
  .incomparisonButton,
  .favorits{
    display: none !important;
  }

  .mobile_nav{
    display: grid!IMPORTANT;
    place-items: center;
    width: 50px;
    height: 50px;
    max-width: 50px;
    flex: none;
  }

  .mobile_nav.is-open{
    visibility: hidden;
    pointer-events: none;
  }

  :global(body){
    padding-bottom: calc(65px + env(safe-area-inset-bottom));
  }
  .items_all_layer_index {}
  .items_all_layer_index.active{
    background-color: #FFFFFF;
    top:0px;
    height: 100dvh;
    z-index: 9;
  }
  .items_all{
    height: 100dvh;
    overflow-y: scroll;
  }
  .navMenu{
    display: none;
  }
  .mobile_nav{
    display: grid!IMPORTANT;
  }

  .sideMenu{
    display: none;
  }

  .header-callback-btn{
    display: none;
  }

  .allItemsButton{
    display: none;
  }
  
  .navSearchLayout{
    display: none;
  }

  .navCart{
    display: none;
  }
  
  .navLogin{
    display: none;
  }
  
  .sideMenuAlert{
    height: 30px;
  }
  .profile_menu2.active{
    display: flex;
    width: 100%;
    height: calc(100dvh - 60px);
    right: 0;left: 0;top: 0;
    visibility: visible;
    display: flex;
    opacity: 15;
    z-index: 9999;
    position: fixed;
  }
}

@media (max-width: 768px){
  .navMenuLayout{
    display: none;
  }

  .sideMenu{
    display: none;
  }

  .allItemsButton{
    display: none;
  }
  
  .navSearchLayout{
    display: none;
  }

  .navCart{
    display: none;
  }
  
  .navLogin{
    display: none;
  }
  
  .sideMenuAlert{
    height: 30px;
  }
}

@media (max-width: 679px){
  .sideMenuAlert {
        height: auto;
        padding: 5px 0px 5px 0px;padding: 5px 20px 5px 20px;
        font-size: 13px;
    }
}

@media (max-width: 479px){
  .auth_form.auth_form h1{
    font-size: 22px;
  }
.auth_btns.auth_btns button{
  font-size: 15px;
  padding: 9px 15px 9px 15px;
}
  .auth_btns{
    /* flex-direction: column; */
  }

  .auth_social{
    flex-direction: column;
    gap: 20px;
  }
  .auth_form_layer{
    overflow-y: auto;
  }
  .auth_form_layer{
    padding: 40px 20px 40px 20px;
  }
}
/* Общие стили */
.device-nav {
    padding-bottom: calc(env(safe-area-inset-bottom) + 25px); /* Используем новый синтаксис */
}

@supports not (padding-bottom: env(safe-area-inset-bottom)) { /* Проверка поддержки нового свойства */
    .device-nav {
        padding-bottom: 25px;
        height: max-content;
        padding-top: 10px;
        padding-bottom: constant(safe-area-inset-bottom); /* Фallback для старых устройств */
    }
}

/* Дополнительный запас безопасности */
@media only screen and (max-width: 768px) {
    .device-nav {
      padding-bottom: 25px;
        height: max-content;
        padding-top: 10px;
        padding-bottom: calc(env(safe-area-inset-bottom) + 25px);
    }
}
</style>