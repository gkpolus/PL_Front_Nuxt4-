<template>
  <div style="max-width: 1320px;margin: 0 auto 125px auto;width: calc(100% - 40px);">
    <BreadCrabms style="margin: 0px 0px 20px 0px; margin: auto auto 20px auto;width: 100%;"></BreadCrabms>
    <BlogTitle :title="categorySeo.h1"></BlogTitle>
    <div class="description_and_search">
      <p>
        Будьте в курсе последних новостей и тенденций в мире строительства, получайте полезные советы. Читайте, узнавайте новое и воплощайте свои строительные идеи в жизнь!
      </p>
      <div class="blog_search">
        <input type="text" placeholder="Поиск по новостям" @input="news_search" v-model="search_query">
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.16406 16.6665C13.3062 16.6665 16.6641 13.3086 16.6641 9.1665C16.6641 5.02437 13.3062 1.6665 9.16406 1.6665C5.02193 1.6665 1.66406 5.02437 1.66406 9.1665C1.66406 13.3086 5.02193 16.6665 9.16406 16.6665Z" stroke="#272727" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M18.3333 18.3333L15 15" stroke="#272727" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

      </div>
    </div>
    
    <div class="blog_categories">
      <h2>Категории новостей</h2>
      <div class="blog_categories_layer_list">
        <div class="blog_category" v-for="category in news_categories" :key="category?.id"><NuxtLink :to="`/news/category/${category?.slug}`">{{category?.name}}</NuxtLink></div>
      </div>
    </div>

    <div class="blog_tags" v-if="news_tags.length > 0">
      <h2>Теги тем</h2>
      <div class="blog_tags_layer_list">
        <div class="blog_tag" v-for="tag in news_tags" :key="tag?.id"><NuxtLink :to="`/news/tags/${tag?.name}`">#{{tag?.name}}</NuxtLink></div>
      </div>
    </div>

    <div class="articles_layer">
      <div class="article" v-for="item in newsItems" :key="item?.id">
        <img :src="item?.image" alt="">
        <span>{{item?.news_category_info?.name}}</span>
        <p>{{item?.title}}</p>
        <NuxtLink :to="`/news/${item?.slug}`">Читать</NuxtLink>
      </div>
    </div>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'page',
  title: 'Новости'
})

import axios from 'axios'
import { apiConfig } from '~/api/api';
import { loadNewsList, pickNewsCard } from '~/utils/newsPage';
import { readNuxtPayload } from '~/utils/catalogPage';
import { PAGE_SEO } from '~/utils/pageSeo';

const route = useRoute()
const categorySlug = computed(() => {
  const value = route.params.name
  return Array.isArray(value) ? String(value[0] || '') : String(value || '')
})

const { data: newsPage } = await useAsyncData(
  () => `news-category-${categorySlug.value}`,
  () => loadNewsList({ news_category_slug: categorySlug.value }),
  { watch: [categorySlug], getCachedData: readNuxtPayload },
)

const newsItems = ref(newsPage.value?.items || [])
const news_categories = computed(() => newsPage.value?.categories || [])
const categorySeo = computed(() => {
  const listed = PAGE_SEO[`/news/category/${categorySlug.value}`]
  if (listed) return listed
  const name = news_categories.value.find((item) => item?.slug === categorySlug.value)?.name
  return {
    h1: name || 'Новости компании',
    title: name ? `${name} — Новости ГК «Полюс»` : 'Новости компании — полезные статьи от ГК «Полюс»',
    description: name
      ? `Статьи по теме «${name}» от ГК «Полюс»: советы по выбору и применению стройматериалов.`
      : 'Новости ГК «Полюс»: статьи о строительстве и ремонте.',
  }
})
const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://gk-polus.ru').replace(/\/$/, '')
useSeoMeta({
  title: computed(() => categorySeo.value.title),
  description: computed(() => categorySeo.value.description),
  ogTitle: computed(() => categorySeo.value.title),
  ogDescription: computed(() => categorySeo.value.description),
  ogUrl: computed(() => `${siteUrl}/news/category/${categorySlug.value}`),
  ogImage: `${siteUrl}/og-image.png`,
  twitterCard: 'summary_large_image',
  twitterTitle: computed(() => categorySeo.value.title),
  twitterDescription: computed(() => categorySeo.value.description),
  twitterImage: `${siteUrl}/og-image.png`,
})
useHead(() => ({
  link: [{ rel: 'canonical', href: `${siteUrl}/news/category/${categorySlug.value}` }],
}))
const news_tags = computed(() => newsPage.value?.tags || [])
const search_query = ref('')

async function news_search(){
  const params: Record<string, string> = {}
  if (search_query.value.trim()) {
    params.search = search_query.value.trim()
  }
  if (categorySlug.value) {
    params.news_category_slug = categorySlug.value
  }
  const response = await axios.get(apiConfig.news_items, { params })
  if (response.data){
    newsItems.value = (response.data.results || []).map(pickNewsCard).filter(Boolean)
  }
}
</script>

<style scoped>
.blog_tags_layer_list{
  display: flex;
  gap: 10px;
  margin: 0px 0px 40px 0px;
  flex-wrap: wrap;
}
.blog_tags{
  h2{
    font-size: 25px;
    font-weight: 700;
    margin: 20px auto 20px auto;
  }
}
.blog_tag{
  padding: 10px 10px 10px 10px;
  border-radius: 25px;
  background-color: #FFFFFF;
  font-weight: 13px;
  font-weight: 500;
  width: max-content;
}
.blog_categories_layer_list{
  display: flex;
  gap: 20px;
  overflow: hidden;
  overflow-x: auto;
}
.blog_category{
  font-size: 15px;
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 20px 20px 20px 20px;
  font-weight: 500;
  min-width: max-content;
}
.blog_categories{
  gap: 20px;
  display: flex;
  flex-direction: column;
  margin: 40px 0px 40px 0px;
  
  h2{
    font-size: 25px;
    font-weight: 700;
  }
}
.articles_layer {
  display: flex;
  flex-wrap: wrap;
  gap: 10px; /* Отступ между элементами */
}

.article {
  flex: 0 0 calc(33.333% - 7px); /* 3 колонки с учетом отступов */
  box-sizing: border-box;
  background-color: #FFFFFF;
  border-radius: 5px;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 0px 0px 20px 0px;
  img{
    max-height: 250px;
    height: 100%;
    width: 100%;
    object-fit: cover;
  }
  a{
    width: 100%;
    margin: 0 auto;
    padding: 0px 20px 0px 20px;
    color: #CE2E41;
    font-size: 15px;
    text-decoration: underline;
  }
  p{
    width: 100%;
    margin: 0 auto;
    padding: 0px 20px 0px 20px;
    font-size: 20px;
    font-weight: 500;
  }
  span{
    font-size: 13px;
    font-weight: 500;
    border-radius: 5px;
    background-color: #F0F0F0;
    width: max-content;
    padding: 10px 10px 10px 10px;
    margin: 0px 0px 0px 20px;
  }
}

.description_and_search{
  display: flex;
  justify-content: space-between;
  gap: 40px;
}

.description_and_search p{
  width: 60%;
  font-size: 18px;
}

.blog_search{
  position: relative;
  width: 40%;
  input{
    width: 100%;
    padding: 20px 50px 20px 20px;
    font-size: 15px;
    border-radius: 5px;
  }
  svg{
    position: absolute;
    right: 20px;
    top: 15px;
  }
}

@media (max-width: 679px){
  .blog_categories{
    margin: 20px 0px 20px 0px;
  }
  .description_and_search{
    flex-direction: column;
    gap: 10px;
    gap: 20px;
  }
  .blog_search{
    width: 100%;
  }
  .description_and_search p{
    width: 100%;
  }
  .article{
    flex: 0 0 calc(100%); 
  }
  .blog_tags_layer_list{
    margin: 0px 0 30px 0px;
  }
}
</style>