<template>
  <div class="promotionsFeedLayer">
    <div class="content promotionsFeed">


      <h2>Подборка наших выгодных предложений</h2>


      <div class="promotionsFeed__header">
        <div class="promotionsFeed__tabs" role="tablist">
          <button
            v-for="tab in tabs"
            :key="tab.id"
            type="button"
            role="tab"
            class="promotionsFeed__tab"
            :class="{ 'promotionsFeed__tab--active': activeTab === tab.id }"
            :aria-selected="activeTab === tab.id"
            @click="setActiveTab(tab.id)"
          >
            {{ tab.label }}
          </button>
        </div>

        <NuxtLink :to="allLink.to" class="promotionsFeed__allLink">
          {{ allLink.label }}
        </NuxtLink>
      </div>

      <div class="promotionsFeedCarouselShell">
        <div
          ref="trackRef"
          class="promotionsFeedCarousel__track"
          :style="trackStyle"
          @scroll="updateScrollState"
        >
          <template v-if="pending">
            <div
              v-for="n in 4"
              :key="`skeleton-${n}`"
              class="promotionsFeedCard promotionsFeedCard--skeleton"
            />
          </template>

          <template v-else-if="feedItems.length">
            <NuxtLink
              v-for="item in feedItems"
              :key="`${activeTab}-${item.id}`"
              :to="item.link"
              class="promotionsFeedCard"
            >
              <div class="promotionsFeedCard__imageWrap">
                <img
                  v-if="item.image"
                  class="promotionsFeedCard__image"
                  :src="item.image"
                  :alt="item.title"
                >
                <img
                  v-else
                  class="promotionsFeedCard__image"
                  src="~/assets/img/item.png"
                  :alt="item.title"
                >
              </div>
              <div class="promotionsFeedCard__body">
                <p class="promotionsFeedCard__text">{{ item.description }}</p>
                <time v-if="item.date" class="promotionsFeedCard__date">{{ item.date }}</time>
              </div>
            </NuxtLink>
          </template>

          <p v-else class="promotionsFeed__empty">Пока нет материалов в этом разделе</p>
        </div>

        <button
          type="button"
          class="promotionsFeedCarousel__nav promotionsFeedCarousel__nav--prev"
          aria-label="Назад"
          :disabled="!canScrollPrev"
          @click="scrollCarousel(-1)"
        >
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M8.5 1.5L2 8L8.5 14.5" stroke="#272727" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>

        <button
          type="button"
          class="promotionsFeedCarousel__nav promotionsFeedCarousel__nav--next"
          aria-label="Вперёд"
          :disabled="!canScrollNext"
          @click="scrollCarousel(1)"
        >
          <svg width="10" height="16" viewBox="0 0 10 16" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M1.5 1.5L8 8L1.5 14.5" stroke="#272727" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </button>
      </div>
    </div>
  </div>

  <!-- Старый дизайн (закомментирован — может понадобиться)
  <div class="betst_сonditions">
    ... wholesale cards, small_price block ...
  </div>
  -->
</template>

<script lang="ts" setup>
import { apiConfig } from '~/api/api'

type TabId = 'sales' | 'articles' | 'reviews'

type FeedItem = {
  id: number | string
  title: string
  description: string
  image: string | null
  date: string
  link: string
}

const tabs: { id: TabId; label: string }[] = [
  { id: 'sales', label: 'Наши акции' },
  { id: 'articles', label: 'Статьи' },
  { id: 'reviews', label: 'Обзоры' },
]

const activeTab = ref<TabId>('sales')
const trackRef = ref<HTMLElement | null>(null)
const canScrollPrev = ref(false)
const canScrollNext = ref(false)

const { data: sales, pending: salesPending } = useFetch(apiConfig.sales)
const { data: articlesCategories } = useFetch(apiConfig.articles_categories)

const reviewsCategorySlug = computed(() => {
  const list = Array.isArray(articlesCategories.value) ? articlesCategories.value : []
  const found = list.find((c: { name?: string; slug?: string }) =>
    /обзор/i.test(c.name || '') || c.slug === 'obzory' || c.slug === 'reviews',
  )
  return found?.slug || null
})

const articlesCategorySlug = computed(() => {
  const list = Array.isArray(articlesCategories.value) ? articlesCategories.value : []
  const found = list.find((c: { name?: string; slug?: string }) =>
    /стать/i.test(c.name || '') && !/обзор/i.test(c.name || ''),
  )
  return found?.slug || null
})

const articlesFetchUrl = computed(() => {
  const base = `${apiConfig.articles}?page_size=12`
  if (articlesCategorySlug.value) {
    return `${base}&article_category_slug=${articlesCategorySlug.value}`
  }
  return base
})

const reviewsFetchUrl = computed(() => {
  if (!reviewsCategorySlug.value) return undefined
  return `${apiConfig.articles}?page_size=12&article_category_slug=${reviewsCategorySlug.value}`
})

const { data: articlesResponse, pending: articlesPending } = useFetch(articlesFetchUrl, {
  watch: [articlesFetchUrl],
})

const { data: reviewsResponse, pending: reviewsPending } = useFetch(reviewsFetchUrl, {
  watch: [reviewsFetchUrl],
  immediate: true,
})

const formatCardDate = (value: string | null | undefined) => {
  if (!value) return ''
  const parsed = new Date(value)
  if (!Number.isNaN(parsed.getTime())) {
    return parsed.toLocaleDateString('ru-RU', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    })
  }
  return String(value)
}

const mapSales = (list: unknown[]): FeedItem[] => {
  return (list || []).map((sale: Record<string, unknown>) => ({
    id: sale.id as number,
    title: String(sale.title || ''),
    description: String(sale.short_description || sale.title || ''),
    image: (sale.image as string) || null,
    date: sale.this_promotion_is_always_valid
      ? 'действует всегда'
      : formatCardDate(sale.end_date as string) || formatCardDate(sale.start_date as string),
    link: `/sales/${sale.slug}/`,
  }))
}

const mapArticles = (list: unknown[]): FeedItem[] => {
  const reviewsSlug = reviewsCategorySlug.value
  return (list || [])
    .filter((article: Record<string, unknown>) => {
      if (activeTab.value !== 'articles' || !reviewsSlug) return true
      const cat = article.article_category_info as { slug?: string } | undefined
      return cat?.slug !== reviewsSlug
    })
    .map((article: Record<string, unknown>) => ({
      id: article.id as number,
      title: String(article.title || ''),
      description: String(article.seo_description || article.title || ''),
      image: (article.image as string) || null,
      date: formatCardDate(article.created_at as string),
      link: `/blog/article/${article.slug}/`,
    }))
}

const feedItems = computed<FeedItem[]>(() => {
  if (activeTab.value === 'sales') {
    const list = Array.isArray(sales.value) ? sales.value : []
    return mapSales(list)
  }
  if (activeTab.value === 'reviews') {
    const list = reviewsResponse.value?.results ?? []
    return mapArticles(list)
  }
  const list = articlesResponse.value?.results ?? []
  return mapArticles(list)
})

const pending = computed(() => {
  if (activeTab.value === 'sales') return salesPending.value
  if (activeTab.value === 'reviews') return reviewsPending.value
  return articlesPending.value
})

const viewportVisibleMax = ref(4)

const updateViewportVisibleMax = () => {
  if (typeof window === 'undefined') return
  if (window.innerWidth <= 679) viewportVisibleMax.value = 2
  else if (window.innerWidth <= 979) viewportVisibleMax.value = 3
  else viewportVisibleMax.value = 4
}

const visibleCardsCount = computed(() => {
  const count = pending.value ? viewportVisibleMax.value : feedItems.value.length
  return Math.min(Math.max(count, 1), viewportVisibleMax.value)
})

const trackStyle = computed(() => ({
  '--promotions-feed-visible': String(visibleCardsCount.value),
}))

const allLink = computed(() => {
  if (activeTab.value === 'sales') {
    return { to: '/sales', label: 'Все акции' }
  }
  if (activeTab.value === 'reviews' && reviewsCategorySlug.value) {
    return { to: `/blog/category/${reviewsCategorySlug.value}`, label: 'Все обзоры' }
  }
  if (activeTab.value === 'articles' && articlesCategorySlug.value) {
    return { to: `/blog/category/${articlesCategorySlug.value}`, label: 'Все статьи' }
  }
  return { to: '/blog', label: activeTab.value === 'reviews' ? 'Все обзоры' : 'Все статьи' }
})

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
  const firstCard = el.querySelector('.promotionsFeedCard') as HTMLElement | null
  const gap = 16
  const step = (firstCard?.offsetWidth ?? 280) + gap
  el.scrollBy({ left: direction * step * 2, behavior: 'smooth' })
}

const setActiveTab = (tabId: TabId) => {
  activeTab.value = tabId
  nextTick(() => {
    if (trackRef.value) trackRef.value.scrollLeft = 0
    updateScrollState()
  })
}

onMounted(() => {
  updateViewportVisibleMax()
  nextTick(() => {
    updateScrollState()
    window.addEventListener('resize', updateScrollState)
    window.addEventListener('resize', updateViewportVisibleMax)
  })
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateScrollState)
  window.removeEventListener('resize', updateViewportVisibleMax)
})

watch(feedItems, () => nextTick(updateScrollState), { deep: true })
watch(activeTab, () => nextTick(updateScrollState))
</script>

<style>
/* Акции / статьи / обзоры — новый дизайн */

h2{
  font-size: 27px;
    font-weight: 700;
    margin: 0 0 30px 0;
}

.promotionsFeedLayer {
  width: 100%;
  overflow: visible;
}

.promotionsFeed {
  display: block;
  overflow: visible;
  padding: 50px 0 0 0px;
}

.promotionsFeed__header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 24px;
}

.promotionsFeed__tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

.promotionsFeed__tab {
  padding: 12px 22px;
  border-radius: 90px;
  border: 1px solid transparent;
  background: #E7E7E7;
  color: #272727;
  font-size: 15px;
  font-weight: 500;
  cursor: pointer;
  transition: background-color 0.2s, border-color 0.2s;
}

.promotionsFeed__tab--active {
  background: #ffffff;
  border-color: #FFFFFF;
}

.promotionsFeed__allLink {
  flex-shrink: 0;
  padding: 12px 22px;
  border-radius: 20px;
  background: #ffffff;
  color: #272727;
  font-size: 15px;
  font-weight: 500;
  text-decoration: none;
  white-space: nowrap;
  transition: background-color 0.2s;
}

.promotionsFeed__allLink:hover {
  background: #000000;
  color: #ffffff;
}

.promotionsFeedCarouselShell {
  position: relative;
  --promotions-feed-nav-size: 44px;
  --promotions-feed-gap: 16px;
  --promotions-feed-visible: 4;
  overflow: visible;
}

.promotionsFeedCarousel__track {
  width: 100%;
  display: flex;
  gap: var(--promotions-feed-gap);
  overflow-x: auto;
  scroll-behavior: smooth;
  scrollbar-width: none;
  -ms-overflow-style: none;
  padding: 4px 0;
}

.promotionsFeedCarousel__track::-webkit-scrollbar {
  display: none;
}

.promotionsFeedCarousel__nav {
  position: absolute;
  top: 42%;
  z-index: 3;
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--promotions-feed-nav-size);
  height: var(--promotions-feed-nav-size);
  padding: 0;
  border: none;
  border-radius: 50%;
  background: #ffffff;
  box-shadow: 0 2px 14px rgba(0, 0, 0, 0.1);
  cursor: pointer;
  transition: box-shadow 0.2s, opacity 0.2s;
}

.promotionsFeedCarousel__nav--prev {
  left: 0;
  transform: translate(-50%, -50%);
}

.promotionsFeedCarousel__nav--next {
  right: 0;
  transform: translate(50%, -50%);
}

.promotionsFeedCarousel__nav:hover:not(:disabled) {
  box-shadow: 0 4px 18px rgba(0, 0, 0, 0.14);
}

.promotionsFeedCarousel__nav:disabled {
  opacity: 0.35;
  cursor: default;
  pointer-events: none;
}

.promotionsFeedCard {
  flex: 0 0 calc(
    (100% - (var(--promotions-feed-visible) - 1) * var(--promotions-feed-gap))
    / var(--promotions-feed-visible)
  );
  width: calc(
    (100% - (var(--promotions-feed-visible) - 1) * var(--promotions-feed-gap))
    / var(--promotions-feed-visible)
  );
  max-width: calc(
    (100% - (var(--promotions-feed-visible) - 1) * var(--promotions-feed-gap))
    / var(--promotions-feed-visible)
  );
  min-width: 0;
  display: flex;
  flex-direction: column;
  border-radius: 20px;
  overflow: hidden;
  background: #FFFFFF;
  text-decoration: none;
  color: inherit;
  transition: box-shadow 0.2s;
}

.promotionsFeedCard:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.08);
}

.promotionsFeedCard--skeleton {
  min-height: 340px;
  background: linear-gradient(90deg, #eceff3 25%, #f5f7fa 50%, #eceff3 75%);
  background-size: 200% 100%;
  animation: promotionsFeedShimmer 1.2s infinite;
}

@keyframes promotionsFeedShimmer {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}

.promotionsFeedCard__imageWrap {
  height: 180px;
  overflow: hidden;
  border-radius: 16px 16px 0 0;
  background: #e8ebef;
  border-radius: 0px 0px 20px 20px;
}

.promotionsFeedCard__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
}

.promotionsFeedCard__body {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  flex: 1;
  padding: 16px 18px 18px;
  min-height: 120px;
}

.promotionsFeedCard__text {
  margin: 0;
  font-size: 15px;
  font-weight: 500;
  line-height: 1.4;
  color: #272727;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

.promotionsFeedCard__date {
  margin-top: 12px;
  font-size: 13px;
  color: #8a8a8a;
}

.promotionsFeed__empty {
  margin: 24px 0;
  color: #8a8a8a;
  font-size: 15px;
}

@media (max-width: 979px) {
  .promotionsFeed {
    padding-top: 40px;
  }

  .promotionsFeed__header {
    flex-direction: column;flex-direction: row;
    align-items: flex-start;
  }

  .promotionsFeed__allLink {
    align-self: flex-end;
  }

  .promotionsFeedCard__imageWrap {
    height: 150px;
  }
}

@media (max-width: 679px) {
  .promotionsFeedCarouselShell {
    --promotions-feed-nav-size: 36px;
    --promotions-feed-gap: 12px;
  }

  .promotionsFeed__tab,
  .promotionsFeed__allLink {
    padding: 10px 16px;
    font-size: 14px;
  }

  .promotionsFeed__allLink {
    align-self: stretch;
    text-align: center;
  }
}

@media (max-width: 1024px) {
  .promotionsFeedCarousel__nav--prev {
    left: 4px;
    transform: translate(0, -50%);
  }

  .promotionsFeedCarousel__nav--next {
    right: 4px;
    transform: translate(0, -50%);
  }
}

/*
Старые стили betst_сonditions / small_price — закомментированы
.small_price { ... }
.betst_сonditions { ... }
*/
</style>
