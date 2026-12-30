<template>
  <div class="popularCategoriesLayer">
    <div class="content popularCategories">
      <component :is="heading">{{ title }}</component>

      <div class="popularCategoriesCarouselShell">
        <div
          ref="trackRef"
          class="popularCategoriesCarousel__track"
          @scroll="updateScrollState"
        >
          <NuxtLink
            v-for="category in categories"
            :key="category?.id"
            :to="`/catalog/${category?.slug}/`"
            class="popularCategoryCard"
          >
            <span class="popularCategoryCard__title">{{ category?.name }}</span>
            <img
              v-if="category?.image"
              class="popularCategoryCard__image"
              :src="category.image"
              :alt="category?.name"
            >
            <img
              v-else
              class="popularCategoryCard__image"
              src="~/assets/img/cart.png"
              :alt="category?.name"
            >
          </NuxtLink>
        </div>

        <button
          type="button"
          class="popularCategoriesCarousel__nav popularCategoriesCarousel__nav--prev"
          aria-label="Предыдущие категории"
          :disabled="!canScrollPrev"
          @click="scrollCarousel(-1)"
        >
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.5 1.5L2 8L8.5 14.5" stroke="#272727" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <button
          type="button"
          class="popularCategoriesCarousel__nav popularCategoriesCarousel__nav--next"
          aria-label="Следующие категории"
          :disabled="!canScrollNext"
          @click="scrollCarousel(1)"
        >
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.5 1.5L8 8L1.5 14.5" stroke="#272727" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>

      <!-- Старый дизайн (закомментирован — может понадобиться)
      <div class="categoryList">
        <CatalogCategory
          v-for="category in categories"
          :key="category?.id"
          :category_id="category?.id"
          :title="`${category?.name}`"
          :sub_categories="category?.subcategories"
          :slug="category?.slug"
          :category="category"
        />
      </div>
      -->
    </div>
  </div>
</template>

<script lang="ts" setup>
const props = defineProps({
  heading: {
    type: String,
    default: 'h2',
  },
  title: {
    type: String,
    default: 'Популярные категории',
  },
  categories: {
    type: Array,
    default: () => [],
  },
})

const trackRef = ref<HTMLElement | null>(null)
const canScrollPrev = ref(false)
const canScrollNext = ref(false)

const updateScrollState = () => {
  const el = trackRef.value
  if (!el) {
    canScrollPrev.value = false
    canScrollNext.value = false
    return
  }
  const maxScroll = el.scrollWidth - el.clientWidth
  canScrollPrev.value = el.scrollLeft > 4
  canScrollNext.value = el.scrollLeft < maxScroll - 4
}

const scrollCarousel = (direction: number) => {
  const el = trackRef.value
  if (!el) return
  const firstCard = el.querySelector('.popularCategoryCard') as HTMLElement | null
  const gap = 18
  const step = (firstCard?.offsetWidth ?? 200) + gap
  el.scrollBy({ left: direction * step * 2, behavior: 'smooth' })
}

onMounted(() => {
  nextTick(() => {
    updateScrollState()
    window.addEventListener('resize', updateScrollState)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateScrollState)
})

watch(
  () => props.categories,
  () => nextTick(updateScrollState),
  { deep: true },
)
</script>

<style>
/* популярные категории — новый дизайн */
.popularCategoriesLayer {
  width: 100%;
  margin: 50px auto 0px auto;
  overflow: visible;
}

.popularCategories {
  display: block;
  overflow: visible;
}

.popularCategories h1,
.popularCategories h2 {
  font-size: 27px;
  font-weight: 700;
  margin: 0 0 30px 0;
}

/* оболочка = ширина .content; стрелки вне потока, не сдвигают карточки */
.popularCategoriesCarouselShell {
  position: relative;
  --popular-categories-nav-size: 44px;
  overflow: visible;
}

.popularCategoriesCarousel__nav {
  position: absolute;
  top: 50%;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--popular-categories-nav-size);
  height: var(--popular-categories-nav-size);
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: box-shadow 0.2s, opacity 0.2s;
  pointer-events: auto;
}

/* центр кнопки на краю карточки, половина — за пределами блока */
.popularCategoriesCarousel__nav--prev {
  left: 0;
  transform: translate(-50%, -50%);
}

.popularCategoriesCarousel__nav--next {
  right: 0;
  transform: translate(50%, -50%);
}

.popularCategoriesCarousel__nav:hover:not(:disabled) {
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.14);
}

.popularCategoriesCarousel__nav:disabled {
  opacity: 0.35;
  cursor: default;
  pointer-events: none;
}

.popularCategoriesCarousel__track {
  width: 100%;
  display: flex;
  gap: 18px;
  overflow-x: auto;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding: 4px 0;
}

.popularCategoriesCarousel__track::-webkit-scrollbar {
  display: none;
}

.popularCategoryCard {
  flex: 0 0 200px;
  width: 200px;
  height: 220px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  padding: 20px;
  border-radius: 20px;
  background: #FFFFFF;
  text-decoration: none;
  color: inherit;
  overflow: hidden;
  transition: background-color 0.2s;
}

.popularCategoryCard:hover {
  background: #e8ebef;
}

.popularCategoryCard__title {
  font-size: 16px;
  font-weight: 700;
  line-height: 1.25;
  color: #272727;
  text-align: left;
}

.popularCategoryCard__image {
  align-self: center;
  width: 100%;
  max-height: 120px;
  object-fit: contain;
  object-position: bottom center;
  margin-top: auto;
}

/* Старые стили списка категорий (закомментированы)
.categoryList {
  width: 100%;
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}
.popularCategories {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
}
*/

@media (max-width: 979px) {
  .popularCategoriesLayer {
    margin: 50px 0 0 0;
  }

  .popularCategories h2 {
    font-size: 25px;
  }

  .popularCategoryCard {
    flex: 0 0 180px;
    width: 180px;
    height: 200px;
    padding: 16px;
  }

  .popularCategoryCard__title {
    font-size: 15px;
  }
}

@media (max-width: 679px) {
  .popularCategories h2 {
    margin: 0 0 20px 0;
  }

  .popularCategoriesCarouselShell {
    --popular-categories-nav-size: 36px;
  }

  .popularCategoryCard {
    flex: 0 0 160px;
    width: 160px;
    height: 180px;
    padding: 14px;
    border-radius: 16px;
  }

  .popularCategoryCard__title {
    font-size: 14px;
  }

  .popularCategoryCard__image {
    max-height: 90px;
  }

  /*
  .categoryList {
    flex-direction: column;
    margin: 0 0 40px 0;
  }
  */
}

@media (max-width: 1200px) {
  .index-tab {
    min-width: 32% !important;
  }
}

@media (max-width: 979px) {
  .Advantage.Advantage span {
    font-size: 18px;
  }
  .Advantage.Advantage p {
    font-size: 14px;
  }
  .indexSalesLayout {
    margin: 50px 0 0 0;
  }
  .indexBannerLayout {
    height: max-content;
    padding: 50px 0 100px 0;
  }
  .indexBannerTitle.indexBannerTitle h1 {
    font-size: 25px !important;
  }
  .indexBannerTitle.indexBannerTitle p {
    font-size: 18px !important;
  }

  .hitsLayer {
    margin: 0 0 50px 0;
    padding: 50px 0;
  }
  .hitsTitles.hitsTitles span {
    font-size: 25px;
  }
  .p-tab {
    font-size: 15px;
  }
  .index-tab {
    min-width: 40% !important;
  }
  .betst_сonditions_title {
    font-size: 25px;
    margin: 0 0 15px 0;
  }
  .betst_сonditions_info {
    flex-direction: column;
    width: 100%;
    justify-content: flex-start;
    align-items: flex-start;
  }
  .betst_сonditions_card_navigation {
    flex-direction: column;
  }
  .betst_сonditions_card_info.betst_сonditions_card_info span {
    font-size: 20px !important;
  }
  .betst_сonditions_card_navigation {
    margin: 15px 0 0 0;
  }
  .betst_сonditions_card_navigation.betst_сonditions_card_navigation button {
    margin: 0 0 15px 0;
  }
  .betst_сonditions_card_navigation.betst_сonditions_card_navigation span {
    font-size: 13px;
  }
  .small_price_title {
    font-size: 25px;
  }
  .small_price_info_card_title {
    font-size: 20px;
  }
  .small_price.small_price img {
    right: -15%;
  }
  .help_materials_layer {
    margin: 50px 0 0 0;
    padding: 50px 0 50px 0;
  }

  .help_materials_info.help_materials_info span {
    font-size: 25px;
    margin: 0 0 0 0;
  }
  .help_materials {
    flex-direction: column;
  }
  .help_materials_info {
    width: 100%;
    max-width: 100%;
    margin: 0 0 20px 0;
  }

  .help_materials_info_img {
    display: flex;
    justify-content: space-between;
    gap: 0%;
  }

  .small_price {
    padding: 30px 30px 30px 30px;
  }
  .small_price_title {
    margin: 0 0 30px 0;
  }

  .small_price_info_card.small_price_info_card p {
    margin: 0 0 20px 0;
  }
}

@media (max-width: 768px) {
  .indexBannerTitle.indexBannerTitle h1 {
    font-size: 25px !important;
  }
  .indexBannerTitle.indexBannerTitle p {
    font-size: 18px !important;
  }

  .indexBannerLayout {
    height: max-content;
    padding: 50px 0 100px 0;
  }
}

@media (max-width: 679px) {
  .small_price_info_card {
    width: 100%;
  }
  .indexAdvantages {
    flex-direction: column;flex-direction: row;overflow: auto;
  }
  .Advantage {
    margin: 12px 0 0 0;
    width: 100%;
    max-width: 100%;
    align-items: flex-start;
  }

  .indexBannerDesc {
    flex-direction: column;
    align-items: flex-start;
  }

  .priceButton {
    display: none !important;
  }
  .minimumPay {
    display: none !important;
  }

  .index-tab {
    min-width: 90% !important;
  }

  .betst_сonditions_content {
    flex-direction: column;
  }
  .betst_сonditions_content.betst_сonditions_content img {
    width: 100%;
    margin: 12px 0 0 0;
  }

  .betst_сonditions_card_layer {
    flex-direction: column;
  }

  .betst_сonditions_card {
    width: 100%;
    max-width: 100%;
    margin: 12px 0 0 0;
  }

  .small_price_info {
    flex-direction: column;
  }

  .small_price_info_card {
    margin: 20px 0 0 0;
  }

  .small_price.small_price img {
    right: -25%;
    height: 100%;
    width: 100%;
    max-width: 100%;
    max-height: 100%;
    object-fit: cover;
  }

  .help_materials_info_img {
    flex-direction: column;
  }

  .help_materials.help_materials img {
    margin: 12px 0 0 0;
    width: 100% !important;
    max-width: 100% !important;
  }
  .indexBannerDesc.indexBannerDesc span {
    width: 100%;
    align-items: flex-start;
    display: flex;
  }
  .indexBannerTitle.indexBannerTitle p {
    margin: 20px 0 20px 0;
  }
  .indexBannerDesc {
    gap: 10px;
  }
  .hitsTitles.hitsTitles span {
    font-size: 20px;
  }
}

@media (max-width: 1024px) {
  .popularCategoriesCarousel__nav--prev {
    left: 4px;
    transform: translate(0, -50%);
  }

  .popularCategoriesCarousel__nav--next {
    right: 4px;
    transform: translate(0, -50%);
  }
}
</style>
