<template>
  <section v-if="slides.length || promoSlides.length" class="home-hero content" :class="{ 'home-hero--single': !slides.length || !promoSlides.length }" aria-label="Главный слайдер">
    <div
      v-if="slides.length"
      ref="offerRef"
      class="home-hero__offer"
      @pointerenter="onOfferPointerEnter"
      @pointerleave="onOfferPointerLeave"
      @focusin="scheduleOfferAutoplay"
      @focusout="onOfferFocusOut"
    >
      <div
        v-for="(slide, index) in slides"
        :key="slide.id || index"
        class="home-hero__slide"
        :class="{ 'home-hero__slide--cover': isCover(slide) }"
        :hidden="index !== current"
      >
        <img
          v-if="slideImage(slide)"
          class="home-hero__art"
          :src="slideImage(slide)"
          :alt="slide.title"
        >
        <h1>
          {{ slide.title }}
          <span v-if="slide.title_accent" class="home-hero__accent">{{ slide.title_accent }}</span>
        </h1>
        <p v-if="slide.text">{{ slide.text }}</p>
        <div v-if="visibleButtons(slide).length" class="home-hero__actions">
          <component
            :is="buttonTag(button.url)"
            v-for="(button, buttonIndex) in visibleButtons(slide)"
            :key="`${slide.id || index}-${buttonIndex}`"
            class="home-hero__btn"
            :class="button.color ? 'home-hero__btn--custom' : 'home-hero__btn--alt'"
            :style="buttonStyle(button)"
            v-bind="buttonAttrs(button.url)"
            @click="onButtonClick($event, button.url)"
          >
            {{ button.label }}
            <svg v-if="button.color && !String(button.label).includes('→')" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M4 12h16m-7-7 7 7-7 7" />
            </svg>
          </component>
        </div>
      </div>

      <div v-if="slides.length > 1" class="home-hero__turn">
        <button type="button" aria-label="Предыдущий большой баннер" @click="prev">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 8l-8 8 8 8" /></svg>
        </button>
        <span :aria-live="offerLive">{{ current + 1 }} / {{ slides.length }}</span>
        <button type="button" aria-label="Следующий большой баннер" @click="next">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8l8 8-8 8" /></svg>
        </button>
      </div>
    </div>

    <div v-if="promoSlides.length" class="home-hero__promo" :class="{ 'is-light': !isRed(promoSlides[promoIndex]) }" role="region" aria-label="Акции" aria-roledescription="карусель">
      <section
        v-for="(slide, index) in promoSlides"
        :key="slide.id || index"
        class="home-hero__promo-slide"
        :class="[isRed(slide) ? 'home-hero__promo-slide--hot' : 'home-hero__promo-slide--light', { 'home-hero__promo-slide--cover': isCover(slide) }]"
        :hidden="index !== promoIndex"
      >
        <img v-if="slideImage(slide)" :src="slideImage(slide)" :alt="[slide.title, slide.title_accent].filter(Boolean).join(' ')">
        <span v-else-if="slide.fallback_art === 'ticket'" class="home-hero__ticket" aria-hidden="true">%</span>
        <h2>{{ slide.title }}<span v-if="slide.title_accent">{{ slide.title_accent }}</span></h2>
        <p v-if="slide.text">{{ slide.text }}</p>
        <div v-if="visibleButtons(slide).length" class="home-hero__promo-actions">
          <component
            :is="buttonTag(button.url)"
            v-for="(button, buttonIndex) in visibleButtons(slide)"
            :key="`${slide.id || index}-${buttonIndex}`"
            :class="button.color ? 'home-hero__btn home-hero__btn--custom' : 'home-hero__terms'"
            :style="buttonStyle(button)"
            v-bind="buttonAttrs(button.url)"
            @click="onButtonClick($event, button.url)"
          >{{ button.label }}</component>
        </div>
      </section>
      <div v-if="promoSlides.length > 1" class="home-hero__promo-turn">
        <button type="button" aria-label="Предыдущий баннер" @click="prevPromo">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 8l-8 8 8 8" /></svg>
        </button>
        <span aria-live="polite">{{ promoIndex + 1 }} / {{ promoSlides.length }}</span>
        <button type="button" aria-label="Следующий баннер" @click="nextPromo">
          <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 8l8 8-8 8" /></svg>
        </button>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
import { apiConfig } from '~/api/api'
import { readNuxtPayload } from '~/utils/catalogPage'
import { useAuthStore } from '@/stores/auth'

type SlideButton = {
  label: string
  url: string
  color: string
}

type HomeSlide = {
  id?: number
  placement?: 'main' | 'promo'
  theme?: 'light' | 'red'
  image_fit?: 'side' | 'cover'
  title: string
  title_accent?: string
  text?: string
  image?: string | null
  fallback_art?: string
  buttons?: SlideButton[]
  btn1_label?: string
  btn1_url?: string
  btn1_visible?: boolean
  btn1_style?: 'primary' | 'alt'
  btn2_label?: string
  btn2_url?: string
  btn2_visible?: boolean
  btn2_style?: 'primary' | 'alt'
}

const BRAND_COLOR = '#cc1836'

const FALLBACK_SLIDES: HomeSlide[] = [
  {
    id: 1,
    title: 'Стройматериалы',
    title_accent: 'оптом с НДС',
    text: 'Пришлите смету. Рассчитаем стоимость материалов и доставки на объект.',
    fallback_art: 'depot',
    buttons: [
      { label: 'Рассчитать по смете', url: '#estimate', color: BRAND_COLOR },
      { label: 'Открыть каталог', url: '/catalog', color: '' },
    ],
  },
  {
    id: 2,
    title: 'Сколько нужно',
    title_accent: 'материалов?',
    text: 'Выберите один из 18 калькуляторов и составьте список закупки для своего объекта.',
    fallback_art: 'calculators',
    buttons: [
      { label: 'Все калькуляторы →', url: '/kalkulyatory/', color: BRAND_COLOR },
      { label: 'Каркасный дом', url: '/kalkulyatory/karkasnyy-dom/', color: '' },
    ],
  },
]

const FALLBACK_PROMO: HomeSlide[] = [
  {
    id: 1,
    theme: 'red',
    title: 'Скидка при регистрации',
    fallback_art: 'ticket',
    buttons: [{ label: 'Условия →', url: '/sales', color: '' }],
  },
  {
    id: 2,
    theme: 'light',
    title: 'Двери',
    title_accent: 'FERRONI',
    fallback_art: 'doors',
    buttons: [{ label: 'Смотреть →', url: '/catalog/dveri-i-okna/dveri/dveri-vhodnye-metallicheskie/', color: '' }],
  },
]

const ART_MAP: Record<string, string> = {
  depot: '/home/depot.svg',
  calculators: '/home/calculators.svg',
  doors: '/home/ferroni.png',
}

const store = useAuthStore()
const { cost_analysis, callback, selection } = storeToRefs(store)

// null означает, что API недоступен и нужно показать баннеры по умолчанию.
const { data } = await useAsyncData<HomeSlide[] | null>(
  'home-slides',
  async () => {
    try {
      const payload = await $fetch<any>(apiConfig.home_slides, {
        query: { is_published: true },
      })
      const results = Array.isArray(payload) ? payload : payload?.results
      if (!Array.isArray(results)) return null
      return results.filter((slide: HomeSlide) => slide?.title)
    } catch {
      return null
    }
  },
  { getCachedData: readNuxtPayload },
)

const slides = computed<HomeSlide[]>(() => {
  if (!data.value) return FALLBACK_SLIDES
  return data.value.filter(slide => slide.placement !== 'promo')
})

const promoSlides = computed<HomeSlide[]>(() => {
  // Старый API отдаёт только большие баннеры без поля placement.
  if (!data.value || data.value.some(slide => !slide.placement)) return FALLBACK_PROMO
  return data.value.filter(slide => slide.placement === 'promo')
})

const current = ref(0)
const promoIndex = ref(0)
const offerRef = ref<HTMLElement | null>(null)
const offerLive = ref<'polite' | 'off'>('polite')

const OFFER_AUTOPLAY_MS = 6000
let offerTimer: ReturnType<typeof setTimeout> | null = null
let offerObserver: IntersectionObserver | null = null
let offerHover = false
let offerInView = true

watch([slides, promoSlides], () => {
  current.value = 0
  promoIndex.value = 0
  offerLive.value = 'polite'
  nextTick(() => scheduleOfferAutoplay())
})

function slideImage(slide: HomeSlide) {
  if (slide.image) return slide.image
  return ART_MAP[slide.fallback_art || ''] || ''
}

function isCover(slide: HomeSlide) {
  return slide.image_fit === 'cover' && !!slide.image
}

function isRed(slide?: HomeSlide) {
  return slide?.theme === 'red'
}

function visibleButtons(slide: HomeSlide): SlideButton[] {
  if (Array.isArray(slide.buttons)) {
    return slide.buttons
      .filter(button => button?.label)
      .map(button => ({
        label: button.label,
        url: button.url || '',
        color: /^#[0-9a-f]{6}$/i.test(button.color || '') ? button.color : '',
      }))
  }
  const buttons: SlideButton[] = []
  if (slide.btn1_visible !== false && slide.btn1_label) {
    buttons.push({
      label: slide.btn1_label,
      url: slide.btn1_url || '',
      color: slide.btn1_style === 'alt' ? '' : BRAND_COLOR,
    })
  }
  if (slide.btn2_visible !== false && slide.btn2_label) {
    buttons.push({
      label: slide.btn2_label,
      url: slide.btn2_url || '',
      color: slide.btn2_style === 'primary' ? BRAND_COLOR : '',
    })
  }
  return buttons
}

function buttonStyle(button: SlideButton) {
  if (!button.color) return undefined
  const [r, g, b] = [1, 3, 5].map(i => parseInt(button.color.slice(i, i + 2), 16))
  const light = (r * 299 + g * 587 + b * 114) / 1000 > 160
  return { background: button.color, borderColor: button.color, color: light ? '#212227' : '#fff' }
}

function isActionUrl(url: string) {
  return ['#estimate', '#callback', '#selection', '#catalog'].includes(url)
}

function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url)
}

function isPlainLink(url: string) {
  return /^(tel:|mailto:|#)/i.test(url)
}

function buttonTag(url: string) {
  if (!url || isActionUrl(url)) return 'button'
  if (isExternalUrl(url) || isPlainLink(url)) return 'a'
  return resolveComponent('NuxtLink')
}

function buttonAttrs(url: string) {
  if (!url || isActionUrl(url)) return { type: 'button' }
  if (isExternalUrl(url)) return { href: url, target: '_blank', rel: 'noopener noreferrer' }
  if (isPlainLink(url)) return { href: url }
  return { to: url }
}

function onButtonClick(event: Event, url: string) {
  if (url === '#estimate') {
    event.preventDefault()
    cost_analysis.value = true
    return
  }
  if (url === '#callback') {
    event.preventDefault()
    callback.value = true
    return
  }
  if (url === '#selection') {
    event.preventDefault()
    selection.value = true
    return
  }
  if (url === '#catalog') {
    event.preventDefault()
    navigateTo('/catalog')
  }
}

function clearOfferTimer() {
  if (!offerTimer) return
  clearTimeout(offerTimer)
  offerTimer = null
}

function offerHasFocus() {
  const box = offerRef.value
  if (!box || !import.meta.client) return false
  return box.contains(document.activeElement)
}

function offerAutoplayPaused() {
  return !offerInView || document.hidden || offerHover || offerHasFocus()
}

function scheduleOfferAutoplay() {
  clearOfferTimer()
  if (!import.meta.client) return
  if (slides.value.length < 2) return
  if (offerAutoplayPaused()) return
  offerTimer = setTimeout(() => {
    offerTimer = null
    if (offerAutoplayPaused()) return
    moveOffer(1, true)
  }, OFFER_AUTOPLAY_MS)
}

function moveOffer(step: number, auto = false) {
  if (slides.value.length < 2) return
  offerLive.value = auto ? 'off' : 'polite'
  current.value = (current.value + step + slides.value.length) % slides.value.length
  scheduleOfferAutoplay()
}

function onOfferPointerEnter(event: PointerEvent) {
  if (event.pointerType !== 'mouse') return
  offerHover = true
  scheduleOfferAutoplay()
}

function onOfferPointerLeave() {
  offerHover = false
  scheduleOfferAutoplay()
}

function onOfferFocusOut() {
  if (!import.meta.client) return
  requestAnimationFrame(() => scheduleOfferAutoplay())
}

function prev() {
  moveOffer(-1)
}

function next() {
  moveOffer(1)
}

onMounted(() => {
  if (!import.meta.client) return
  document.addEventListener('visibilitychange', scheduleOfferAutoplay)
  if (offerRef.value) {
    offerObserver = new IntersectionObserver(([entry]) => {
      offerInView = !!entry?.isIntersecting
      scheduleOfferAutoplay()
    })
    offerObserver.observe(offerRef.value)
  }
  scheduleOfferAutoplay()
})

onUnmounted(() => {
  clearOfferTimer()
  if (!import.meta.client) return
  document.removeEventListener('visibilitychange', scheduleOfferAutoplay)
  offerObserver?.disconnect()
  offerObserver = null
})

function prevPromo() {
  promoIndex.value = (promoIndex.value - 1 + promoSlides.value.length) % promoSlides.value.length
}

function nextPromo() {
  promoIndex.value = (promoIndex.value + 1) % promoSlides.value.length
}
</script>

<style scoped>
.home-hero {
  display: grid;
  grid-template-columns: 2.16fr 1fr;
  gap: 16px;
  margin-top: 20px;
  color: #212227;
}

.home-hero.home-hero--single {
  grid-template-columns: 1fr;
}

.home-hero__offer,
.home-hero__promo {
  position: relative;
  overflow: hidden;
  background: #fff;
  border-radius: 17px;
}

.home-hero__offer {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 360px;
  padding: 30px 32px 19px;
  border: 1px solid #e7e7e7;
}

.home-hero__slide[hidden],
.home-hero__promo-slide[hidden] {
  display: none !important;
}

.home-hero h1 {
  position: relative;
  z-index: 1;
  max-width: 61%;
  margin: 0;
  min-height: 2.16em;
  font-size: clamp(34px, 3.15vw, 47px);
  line-height: 1.08;
  letter-spacing: -0.032em;
}

.home-hero__accent {
  display: block;
  color: #cc1836;
}

.home-hero__slide p {
  position: relative;
  z-index: 1;
  max-width: 54%;
  margin: 14px 0 22px;
  color: #595e65;
  font-size: 19px;
  line-height: 1.38;
}

.home-hero__art {
  position: absolute;
  right: -2.7%;
  bottom: 16%;
  width: 51%;
  height: 74%;
  object-fit: contain;
  object-position: right center;
  pointer-events: none;
  mask-image: linear-gradient(90deg, transparent 0, #000 13%, #000 90%, transparent 100%);
}

.home-hero__actions {
  position: relative;
  z-index: 1;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 14px;
}

.home-hero__btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 9px;
  min-height: 48px;
  padding: 13px 20px;
  border: 1px solid #cc1836;
  border-radius: 999px;
  background: #cc1836;
  color: #fff;
  font: inherit;
  font-weight: 500;
  line-height: 1.16;
  text-decoration: none;
  cursor: pointer;
}

.home-hero__btn:hover {
  background: #ad1230;
  color: #fff;
}

.home-hero__btn--alt {
  background: #fff;
  color: #cc1836;
  border-color: #edb3bc;
}

.home-hero__btn--alt:hover {
  background: #ffedf1;
  color: #cc1836;
}

.home-hero__btn--custom:hover {
  filter: brightness(0.88);
}

.home-hero__btn svg {
  flex: none;
  width: 21px;
  height: 21px;
}

.home-hero__slide:not(:has(p)) h1 {
  margin-bottom: 22px;
}

.home-hero__slide--cover .home-hero__art {
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  mask-image: none;
}

.home-hero__slide--cover::after,
.home-hero__promo-slide--cover::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(90deg, #fffffff2 0%, #ffffffd9 45%, #ffffff00 85%);
  pointer-events: none;
}

.home-hero__turn {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-top: 16px;
  font-size: 14px;
  font-weight: 500;
  z-index: 2;
}

.home-hero__turn button,
.home-hero__promo-turn button {
  display: grid;
  place-items: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  cursor: pointer;
}

.home-hero__turn button {
  border: 1px solid #ced1d5;
  background: #fff;
}

.home-hero__turn button:hover {
  background: #f4f4f4;
}

.home-hero__turn svg,
.home-hero__promo-turn svg {
  width: 18px;
  height: 18px;
}

.home-hero__promo {
  min-height: 360px;
  isolation: isolate;
}

.home-hero__promo-slide {
  position: absolute;
  inset: 0;
  display: block;
  padding: 28px 30px;
}

.home-hero__promo-slide h2 {
  max-width: 290px;
  margin: 0 0 20px;
  font-size: clamp(24px, 2.25vw, 35px);
  line-height: 1.08;
  letter-spacing: -0.032em;
}

.home-hero__promo-slide--hot {
  background: linear-gradient(126deg, #aa102b, #df2345);
  color: #fff;
}

.home-hero__promo-slide h2,
.home-hero__promo-slide p,
.home-hero__promo-actions {
  position: relative;
  z-index: 1;
}

.home-hero__promo-slide h2 span {
  display: block;
}

.home-hero__promo-slide p {
  max-width: 290px;
  margin: -6px 0 16px;
  font-size: 16px;
  line-height: 1.38;
}

.home-hero__promo-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 16px;
}

.home-hero__promo-actions .home-hero__btn {
  min-height: 40px;
  padding: 9px 18px;
}

.home-hero__terms {
  display: inline-flex;
  align-items: center;
  min-height: 36px;
  padding: 0;
  background: none;
  color: #fff;
  font: inherit;
  font-weight: 500;
  cursor: pointer;
}

.home-hero__ticket {
  position: absolute;
  right: -12px;
  bottom: 15px;
  display: grid;
  place-items: center;
  width: 45%;
  height: 44%;
  border-radius: 15px;
  background: linear-gradient(128deg, #fff, #fbd2d7);
  color: #bf1835;
  font-size: clamp(50px, 5.6vw, 86px);
  font-weight: 700;
  transform: rotate(-18deg);
  box-shadow: 0 12px 26px #6b091840;
}

.home-hero__ticket::after {
  content: '';
  position: absolute;
  inset: 8px;
  border: 1.5px dashed #d7435a80;
  border-radius: 12px;
}

.home-hero__promo-slide--light {
  background: #fff;
}

.home-hero__promo-slide img {
  position: absolute;
  top: 0;
  right: 0;
  width: 49%;
  height: 100%;
  object-fit: cover;
  object-position: 90% center;
  mask-image: linear-gradient(90deg, transparent, #000 22%);
}

.home-hero__promo-slide:has(> img) h2 {
  max-width: 60%;
  font-size: clamp(22px, 2vw, 34px);
}

.home-hero__promo-slide:has(> img) p {
  max-width: 58%;
}

.home-hero__promo-slide--cover img {
  width: 100%;
  object-position: center;
  mask-image: none;
}

.home-hero__promo-slide--hot.home-hero__promo-slide--cover::after {
  background: linear-gradient(90deg, #aa102bf2 0%, #aa102bcc 50%, #aa102b33 100%);
}

.home-hero__promo-slide--light h2 span,
.home-hero__promo-slide--light .home-hero__terms {
  color: #cc1836;
}

.home-hero__promo-slide--light p {
  color: #595e65;
}

.home-hero__promo-turn {
  position: absolute;
  left: 28px;
  bottom: 22px;
  display: flex;
  align-items: center;
  gap: 11px;
  color: #fff;
  z-index: 2;
}

.home-hero__promo.is-light .home-hero__promo-turn {
  color: #222;
}

.home-hero__promo-turn button {
  border: 1px solid #ffffffac;
  background: transparent;
  color: inherit;
}

.home-hero__promo.is-light .home-hero__promo-turn button {
  border-color: #bfc3c7;
}

.home-hero__promo-turn span {
  font-size: 14px;
  font-variant-numeric: tabular-nums;
}

@media (max-width: 1060px) {
  .home-hero {
    grid-template-columns: 1.75fr 1fr;
  }

  .home-hero h1 {
    font-size: 30px;
  }

  .home-hero__slide p {
    max-width: 60%;
    font-size: 16px;
  }
}

@media (max-width: 740px) {
  .home-hero {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 12px;
  }

  .home-hero__offer {
    min-height: 0;
    padding: 18px 18px 10px;
  }

  .home-hero h1,
  .home-hero__slide p {
    max-width: none;
  }

  .home-hero h1 {
    font-size: clamp(26px, 7vw, 34px);
  }

  .home-hero__slide p {
    margin: 10px 0 15px;
    font-size: 16px;
  }

  .home-hero__art {
    display: none;
  }

  .home-hero__actions .home-hero__btn {
    min-height: 42px;
    padding: 8px 12px;
    font-size: 14px;
  }

  .home-hero__turn {
    justify-content: center;
    margin-top: 11px;
  }

  .home-hero__slide--cover .home-hero__art {
    display: block;
  }

  .home-hero__slide--cover::after {
    background: #ffffffd9;
  }

  .home-hero__promo {
    display: grid;
    min-height: 163px;
  }

  .home-hero__promo-slide {
    position: relative;
    grid-area: 1 / 1;
    overflow: hidden;
  }

  .home-hero__promo:has(.home-hero__promo-turn) .home-hero__promo-slide {
    padding-bottom: 60px;
  }

  .home-hero__promo-slide p {
    margin: 4px 0 6px;
    font-size: 14px;
  }

  .home-hero__promo-slide {
    padding: 17px 19px;
  }

  .home-hero__promo-slide h2,
  .home-hero__promo-slide:has(> img) h2 {
    max-width: 68%;
    margin-bottom: 4px;
    font-size: 21px;
  }

  .home-hero__ticket {
    width: 34%;
    height: 76px;
    bottom: 22px;
    font-size: 49px;
  }
}
</style>
