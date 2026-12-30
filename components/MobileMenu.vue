<template>
  <Teleport to="body">
    <div
      v-if="menuOpen"
      class="pm-menu-panel"
      role="dialog"
      aria-modal="true"
      aria-label="Меню сайта"
    >
      <button
        type="button"
        class="pm-screen-close"
        aria-label="Закрыть меню"
        @click="closeMobileMenu"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="m6 6 12 12M18 6 6 18"/>
        </svg>
      </button>

      <nav class="pm-group pm-main-nav" aria-label="Основные разделы">
        <NuxtLink class="pm-nav-link" to="/catalog/" @click="closeMobileMenu">Товары</NuxtLink>

        <details class="pm-dropdown">
          <summary>
            Услуги
            <svg class="pm-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
          </summary>
          <div class="pm-submenu">
            <NuxtLink class="pm-subitem" to="/count/" @click="closeMobileMenu">Расчет материалов</NuxtLink>
            <NuxtLink class="pm-subitem" to="/csco/" @click="closeMobileMenu">Комплексное снабжение</NuxtLink>
          </div>
        </details>

        <details class="pm-dropdown">
          <summary>
            О компании
            <svg class="pm-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
          </summary>
          <div class="pm-submenu">
            <NuxtLink class="pm-subitem" to="/about/" @click="closeMobileMenu">О нас</NuxtLink>
            <NuxtLink class="pm-subitem" to="/about/#mission" @click="closeMobileMenu">Цели и миссия</NuxtLink>
            <NuxtLink class="pm-subitem pm-subitem-dobro" to="/dobropolus/" @click="closeMobileMenu">
              ДОБРОПОЛЮС
              <img class="dobro-sign14" src="/dobro-sign.svg" alt="" width="24" height="21" aria-hidden="true">
            </NuxtLink>
            <NuxtLink class="pm-subitem" to="/contacts/" @click="closeMobileMenu">Контакты</NuxtLink>
            <a
              class="pm-subitem"
              href="#card-view"
              aria-haspopup="dialog"
              @click.prevent="openPartnerCard"
            >Реквизиты</a>
            <NuxtLink class="pm-subitem" to="/achievements/" @click="closeMobileMenu">Достижения</NuxtLink>
          </div>
        </details>

        <NuxtLink class="pm-nav-link" to="/brands/" @click="closeMobileMenu">Партнёры</NuxtLink>

        <details class="pm-dropdown">
          <summary>
            Сотрудничество
            <svg class="pm-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="m4 6 4 4 4-4"/></svg>
          </summary>
          <div class="pm-submenu">
            <NuxtLink class="pm-subitem" to="/partner/#agent" @click="closeMobileMenu">Агентам</NuxtLink>
            <NuxtLink class="pm-subitem" to="/partner/#supplier" @click="closeMobileMenu">Поставщикам</NuxtLink>
            <NuxtLink class="pm-subitem" to="/partner/#manufacturer" @click="closeMobileMenu">Производителям</NuxtLink>
          </div>
        </details>

        <NuxtLink class="pm-nav-link" to="/vacancies/" @click="closeMobileMenu">Вакансии</NuxtLink>

        <details class="pm-dropdown pm-ai">
          <summary aria-label="AI-калькулятор">
            <span class="pm-ai-badge">AI</span>
            <span>Калькулятор</span>
            <i class="pm-ai-down" aria-hidden="true"></i>
          </summary>
          <div class="pm-ai-panel">
            <NuxtLink class="pm-ai-all" to="/kalkulyatory/" @click="closeMobileMenu">
              Все калькуляторы <b>18</b>
            </NuxtLink>
            <p class="pm-ai-group">Дома и бытовки</p>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/bytovka/" @click="closeMobileMenu">Бытовка</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/karkasnyy-dom/" @click="closeMobileMenu">Каркасный дом</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/derevyannyy-dom/" @click="closeMobileMenu">Деревянный дом</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/dom-iz-clt-paneley/" @click="closeMobileMenu">Дом из CLT-панелей</NuxtLink>
            <p class="pm-ai-group">Здания и фасады</p>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/ploskaya-krovlya/" @click="closeMobileMenu">Плоская кровля</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/skatnaya-krovlya-mkd-i-promyshlennyh-zdaniy/" @click="closeMobileMenu">Кровля МКД и цехов</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/ventiliruemyy-fasad/" @click="closeMobileMenu">Вентфасад</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/mokryy-fasad/" @click="closeMobileMenu">Мокрый фасад</NuxtLink>
            <p class="pm-ai-group">Древесина и обшивка</p>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/pilomaterialy/" @click="closeMobileMenu">Пиломатериалы</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/vagonka/" @click="closeMobileMenu">Вагонка</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/fanera/" @click="closeMobileMenu">Фанера</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/osb/" @click="closeMobileMenu">ОСБ (OSB)</NuxtLink>
            <p class="pm-ai-group">Утепление и защита</p>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/uteplitel/" @click="closeMobileMenu">Утеплитель</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/xps/" @click="closeMobileMenu">Плиты XPS</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/plenki-i-membrany/" @click="closeMobileMenu">Плёнки и мембраны</NuxtLink>
            <p class="pm-ai-group">Кровля, крепёж и двери</p>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/krovlya/" @click="closeMobileMenu">Скатная кровля</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/krepezh/" @click="closeMobileMenu">Крепёж</NuxtLink>
            <NuxtLink class="pm-ai-item" to="/kalkulyatory/protivopozharnye-dveri/" @click="closeMobileMenu">Противопожарные двери</NuxtLink>
          </div>
        </details>

        <NuxtLink class="pm-nav-link" to="/sales/" @click="closeMobileMenu">Акции</NuxtLink>
      </nav>

      <nav class="pm-group pm-info-nav" aria-label="Полезная информация">
        <NuxtLink class="pm-nav-link" to="/otzivi/" @click="closeMobileMenu">Отзывы</NuxtLink>
        <NuxtLink class="pm-nav-link" to="/blog/" @click="closeMobileMenu">Блог</NuxtLink>
        <NuxtLink class="pm-nav-link" to="/news/" @click="closeMobileMenu">Новости</NuxtLink>
        <NuxtLink class="pm-nav-link" to="/pay/" @click="closeMobileMenu">Оплата</NuxtLink>
        <NuxtLink class="pm-nav-link" to="/delivery/" @click="closeMobileMenu">Доставка</NuxtLink>
      </nav>

      <div class="pm-group">
        <NuxtLink class="pm-row" to="/pricelist/" @click="closeMobileMenu">
          <span>Оптовый прайс-лист</span>
        </NuxtLink>
      </div>

      <nav class="pm-group" aria-label="Личный кабинет и покупки">
        <NuxtLink class="pm-row" to="/compare/" @click="closeMobileMenu">
          <span>Сравнение<span v-if="compareCount"> ({{ compareCount }})</span></span>
        </NuxtLink>
        <NuxtLink class="pm-row" to="/favorits/" @click="closeMobileMenu">
          <span>Избранное<span v-if="favoritesCount"> ({{ favoritesCount }})</span></span>
        </NuxtLink>
        <NuxtLink class="pm-row" to="/cart/" @click="closeMobileMenu">
          <span>Корзина<span v-if="cartItemCount"> ({{ cartItemCount }})</span></span>
        </NuxtLink>
        <button
          v-if="!isAuthenticated"
          type="button"
          class="pm-row pm-row-btn"
          @click="openLogin"
        >
          <span>Войти</span>
        </button>
        <NuxtLink
          v-else
          class="pm-row"
          to="/profile/"
          @click="closeMobileMenu"
        >
          <span>Профиль</span>
        </NuxtLink>
      </nav>

      <div class="pm-group pm-contact-actions">
        <button type="button" class="pm-row pm-row-btn" @click="openHelp">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <circle cx="12" cy="12" r="9"/>
            <path d="M9.5 9.5a2.5 2.5 0 1 1 3.6 2.2c-.8.4-1.1.9-1.1 1.8M12 17h.01"/>
          </svg>
          <span>Помощь в подборе</span>
        </button>
        <button type="button" class="pm-row pm-row-btn" @click="openCallback">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6.5 4.5h3l1.2 3.2-1.8 1.2a12 12 0 0 0 5.2 5.2l1.2-1.8 3.2 1.2v3A15.5 15.5 0 0 1 6.5 4.5Z"/>
          </svg>
          <span>Заказать звонок</span>
        </button>
        <a class="pm-row" :href="phoneHref">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6.5 4.5h3l1.2 3.2-1.8 1.2a12 12 0 0 0 5.2 5.2l1.2-1.8 3.2 1.2v3A15.5 15.5 0 0 1 6.5 4.5Z"/>
          </svg>
          <span>{{ phoneLabel }}</span>
        </a>
        <details class="pm-hours">
          <summary>График работы <span aria-hidden="true">⌄</span></summary>
          <p>Пн–Пт: 9:00–18:00</p>
        </details>
        <div class="pm-socials">
          <a :href="telegramHref" aria-label="Telegram" target="_blank" rel="noopener noreferrer nofollow">
            <svg width="44" height="44" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="30" height="30" rx="10" fill="#2AABEE"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M6.78977 14.8414C11.1626 12.9363 14.0785 11.6803 15.5374 11.0734C19.7031 9.34081 20.5687 9.03983 21.1329 9.02989C21.257 9.02771 21.5344 9.05846 21.7141 9.20429C21.8659 9.32742 21.9076 9.49376 21.9276 9.6105C21.9476 9.72725 21.9725 9.9932 21.9527 10.201C21.7269 12.5729 20.7502 18.3287 20.2533 20.9852C20.043 22.1093 19.629 22.4862 19.2281 22.5231C18.3571 22.6033 17.6956 21.9474 16.8519 21.3944C15.5317 20.529 14.7859 19.9903 13.5044 19.1458C12.0235 18.1698 12.9835 17.6335 13.8275 16.7568C14.0484 16.5274 17.8864 13.0365 17.9607 12.7198C17.9699 12.6802 17.9786 12.5326 17.8909 12.4546C17.8032 12.3766 17.6737 12.4033 17.5803 12.4245C17.4479 12.4546 15.3389 13.8485 11.2532 16.6065C10.6546 17.0175 10.1123 17.2178 9.62652 17.2073C9.09094 17.1958 8.0607 16.9045 7.29483 16.6556C6.35545 16.3502 5.60886 16.1888 5.67387 15.6702C5.70773 15.4001 6.0797 15.1238 6.78977 14.8414Z" fill="white"/>
            </svg>
          </a>
          <a :href="whatsappHref" aria-label="WhatsApp" target="_blank" rel="noopener noreferrer nofollow">
            <svg width="44" height="44" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="30" height="30" rx="10" fill="#2CD44A"/>
              <path d="M15.256 7.11865H15.2522C11.0468 7.11865 7.62695 10.5394 7.62695 14.7458C7.62695 16.4142 8.16467 17.9606 9.07897 19.2162L8.12844 22.0497L11.0601 21.1125C12.2661 21.9115 13.7048 22.3729 15.256 22.3729C19.4614 22.3729 22.8812 18.9512 22.8812 14.7458C22.8812 10.5404 19.4614 7.11865 15.256 7.11865ZM19.694 17.8891C19.51 18.4087 18.7797 18.8396 18.1972 18.9655C17.7987 19.0503 17.2781 19.118 15.5258 18.3915C13.2844 17.4629 11.8409 15.1853 11.7284 15.0375C11.6207 14.8897 10.8227 13.8315 10.8227 12.737C10.8227 11.6425 11.3785 11.1095 11.6026 10.8807C11.7866 10.6929 12.0907 10.6071 12.3825 10.6071C12.4768 10.6071 12.5617 10.6119 12.638 10.6157C12.862 10.6252 12.9745 10.6386 13.1223 10.9923C13.3063 11.4356 13.7544 12.5301 13.8078 12.6426C13.8621 12.7551 13.9165 12.9076 13.8402 13.0554C13.7687 13.208 13.7058 13.2756 13.5933 13.4053C13.4808 13.535 13.374 13.6341 13.2615 13.7733C13.1585 13.8944 13.0422 14.0241 13.1719 14.2481C13.3015 14.4674 13.7496 15.1986 14.4094 15.7859C15.2607 16.5439 15.951 16.786 16.1979 16.889C16.3819 16.9653 16.6012 16.9471 16.7356 16.8041C16.9063 16.6201 17.117 16.3151 17.3315 16.0147C17.4841 15.7993 17.6766 15.7726 17.8788 15.8488C18.0847 15.9203 19.1744 16.459 19.3985 16.5706C19.6225 16.6831 19.7703 16.7365 19.8246 16.8308C19.878 16.9252 19.878 17.3685 19.694 17.8891Z" fill="white"/>
            </svg>
          </a>
          <a :href="maxHref" aria-label="MAX" target="_blank" rel="noopener noreferrer nofollow">
            <MaxIcon :radius="10" />
          </a>
        </div>
      </div>
    </div>
  </Teleport>
</template>

<script lang="ts" setup>
const authStore = useAuthStore()
const compareStore = useCompareStore()
const route = useRoute()
const { count: compareCount } = storeToRefs(compareStore)
const { price_list, callback, isAuthenticated, cartItemCount, favoritesCount } = storeToRefs(authStore)

const emit = defineEmits(['update:open', 'open-partner-card'])
const menuOpen = ref(false)

const phoneLabel = computed(() => authStore?.contacts?.phone || '+7 (495) 159-01-10')
const phoneHref = computed(() => `tel:${String(phoneLabel.value).replace(/[^\d+]/g, '')}`)
const telegramHref = computed(() => authStore?.contacts?.telegram || 'https://t.me/gk_polus')
const whatsappHref = computed(() => authStore?.contacts?.whatsapp || 'https://wa.me/79060590110')
const maxHref = computed(() => authStore?.contacts?.max || '')

function lockScroll(lock: boolean) {
  if (!import.meta.client) return
  document.documentElement.style.overflow = lock ? 'hidden' : ''
  document.body.style.overflow = lock ? 'hidden' : ''
}

function closeMobileMenu() {
  if (!menuOpen.value) return
  menuOpen.value = false
  emit('update:open', false)
  lockScroll(false)
}

function openPartnerCard() {
  closeMobileMenu()
  emit('open-partner-card')
}

function openMobileMenu() {
  menuOpen.value = true
  emit('update:open', true)
  lockScroll(true)
}

function toogleMobileMenu() {
  if (menuOpen.value) closeMobileMenu()
  else openMobileMenu()
}

function openHelp() {
  price_list.value = true
  closeMobileMenu()
}

function openCallback() {
  callback.value = true
  closeMobileMenu()
}

function openLogin() {
  closeMobileMenu()
  authStore.toggleAuthForm()
}

function onKeydown(event: KeyboardEvent) {
  if (event.key === 'Escape' && menuOpen.value) closeMobileMenu()
}

function onResize() {
  if (window.innerWidth > 979) closeMobileMenu()
}

watch(() => route.fullPath, () => closeMobileMenu())

onMounted(() => {
  window.addEventListener('keydown', onKeydown)
  window.addEventListener('resize', onResize)
})

onUnmounted(() => {
  window.removeEventListener('keydown', onKeydown)
  window.removeEventListener('resize', onResize)
  lockScroll(false)
})

defineExpose({
  toogleMobileMenu,
  closeMobileMenu,
  menuOpen,
})
</script>

<style scoped>
.pm-menu-panel {
  display: none;
}

@media (max-width: 979px) {
  .pm-menu-panel {
    display: block;
    position: fixed;
    inset: 0 0 calc(65px + env(safe-area-inset-bottom)) 0;
    z-index: 8900;
    box-sizing: border-box;
    padding: 64px 26px 26px;
    background: #fff;
    overflow-y: auto;
    overscroll-behavior: contain;
    -webkit-overflow-scrolling: touch;
    scrollbar-width: none;
  }

  .pm-menu-panel::-webkit-scrollbar {
    display: none;
  }

  .pm-screen-close {
    position: fixed;
    right: 16px;
    top: max(12px, env(safe-area-inset-top));
    display: grid;
    place-items: center;
    width: 44px;
    height: 44px;
    padding: 0;
    border: 0;
    background: #fff;
    color: #272727;
    z-index: 8910;
  }

  .pm-screen-close svg {
    width: 24px;
    height: 24px;
  }

  .pm-group {
    padding: 8px 0 12px;
    border-bottom: 1px solid #E8E8E8;
    margin: 0 0 6px;
  }

  .pm-group:last-child {
    border-bottom: 0;
  }

  .pm-nav-link,
  .pm-dropdown > summary {
    display: flex;
    align-items: center;
    min-height: 48px;
    padding: 10px 0;
    color: #272727;
    font-size: 18px;
    font-weight: 500;
    line-height: 1.35;
    text-decoration: none;
  }

  .pm-dropdown {
    display: block;
  }

  .pm-dropdown > summary {
    justify-content: space-between;
    gap: 7px;
    list-style: none;
    cursor: pointer;
  }

  .pm-dropdown > summary::-webkit-details-marker,
  .pm-hours > summary::-webkit-details-marker {
    display: none;
  }

  .pm-dropdown[open] > summary {
    color: #CE2E41;
  }

  .pm-chevron {
    width: 16px;
    height: 16px;
    flex: none;
    fill: none;
    stroke: currentColor;
    stroke-width: 1.6;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  .pm-dropdown[open] > summary .pm-chevron {
    transform: rotate(180deg);
  }

  .pm-submenu {
    margin: 0 0 8px;
    padding: 2px 0 2px 14px;
    border-left: 2px solid #F8E9EB;
  }

  .pm-subitem {
    display: flex;
    align-items: center;
    min-height: 42px;
    padding: 10px 0;
    color: #272727;
    font-size: 16px;
    line-height: 1.3;
    text-decoration: none;
  }

  .pm-subitem-dobro {
    gap: 11px;
  }

  .pm-subitem-dobro .dobro-sign14 {
    display: block;
    width: 24px;
    height: 21px;
    flex: none;
    margin-left: auto;
    object-fit: contain;
  }

  .pm-ai > summary {
    justify-content: flex-start;
    gap: 5px;
    white-space: nowrap;
  }

  .pm-ai-badge {
    background: #ffcf11;
    color: #161616;
    font: 800 13px/1 Arial, sans-serif;
    letter-spacing: -0.4px;
    width: 23px;
    height: 23px;
    border-radius: 5px;
    display: inline-grid;
    place-items: center;
    flex: none;
  }

  .pm-ai-down {
    width: 7px;
    height: 7px;
    border: solid currentColor;
    border-width: 0 1.4px 1.4px 0;
    transform: rotate(45deg);
    margin: -4px 2px 0 auto;
  }

  .pm-ai[open] .pm-ai-down {
    transform: rotate(225deg);
    margin-top: 4px;
  }

  .pm-ai-panel {
    padding: 6px 0 10px;
  }

  .pm-ai-all,
  .pm-ai-item {
    display: flex;
    align-items: center;
    min-height: 44px;
    padding: 10px 0;
    color: #272727;
    font-size: 16px;
    font-weight: 500;
    text-decoration: none;
  }

  .pm-ai-all {
    border-bottom: 1px solid #E9E9EB;
    margin-bottom: 4px;
    gap: 8px;
  }

  .pm-ai-all b {
    background: #ffcf11;
    color: #111;
    padding: 4px 9px;
    border-radius: 18px;
    font: 600 14px Arial, sans-serif;
  }

  .pm-ai-group {
    margin: 11px 0 4px;
    color: #686b70;
    font-size: 14px;
    font-weight: 500;
  }

  .pm-row,
  .pm-row-btn {
    display: flex;
    align-items: center;
    gap: 12px;
    width: 100%;
    min-height: 48px;
    box-sizing: border-box;
    padding: 10px 0;
    border: 0;
    background: transparent;
    color: #272727;
    text-align: left;
    text-decoration: none;
    font-size: 18px;
    font-weight: 400;
    line-height: 1.35;
  }

  .pm-row svg {
    display: block;
    width: 21px;
    height: 21px;
    flex: none;
    color: #CE2E41;
  }

  .pm-hours summary {
    display: flex;
    justify-content: space-between;
    align-items: center;
    min-height: 48px;
    padding: 10px 0;
    box-sizing: border-box;
    font-size: 18px;
    line-height: 1.35;
    list-style: none;
    cursor: pointer;
  }

  .pm-hours summary span {
    font-size: 20px;
  }

  .pm-hours[open] > summary > span {
    transform: rotate(180deg);
  }

  .pm-hours p {
    margin: 0 0 12px;
    font-size: 16px;
    color: #6F6F6F;
  }

  .pm-socials {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-top: 16px;
  }

  .pm-socials a,
  .pm-socials svg {
    width: 44px;
    height: 44px;
    border-radius: 10px;
    overflow: hidden;
  }
}

@media (max-width: 359px) {
  .pm-menu-panel {
    padding-left: 22px;
    padding-right: 22px;
  }

  .pm-row,
  .pm-nav-link,
  .pm-dropdown > summary,
  .pm-hours summary {
    font-size: 17px;
  }
}
</style>
