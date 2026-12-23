<template>
  <div class="content">
    <nav class="content" style="padding: 0px 0px 0px 0px;width: 100%;width: calc(100% - 29px);width: 100%;">
    <ol class="breadcrumb">
      <li>
        <NuxtLink to="/">Главная</NuxtLink>
        
      </li>
            <li>
        <NuxtLink to="/blog">Блог</NuxtLink>
        
      </li>
      <li>
        <span>{{ article?.title }}</span>
      </li>
    </ol>
  </nav>

    <div class="blog_layout">
      <div class="blog_sidebar">
        <div class="blog_categories">
          <h2>Категории блога</h2>
          <div class="blog_categories_layer_list">
            <div class="blog_category" v-for="category in articles_categories" :key="category?.id"><NuxtLink :to="`/blog/category/${category?.slug}`">{{category?.name}}</NuxtLink></div>
          </div>
        </div>
      </div>
      <div class="blog_content">
        <h1>{{ articleHeading }}</h1>
        <div class="blog_image">
          <div class="blog_time_and_type">
            <p>Время прочтения: <span>5 минут</span></p>
            <div class="blog_type">{{article?.article_category_info?.name}}</div>
          </div>
          <div class="time_social">

            Нет времени читать сейчас, сохраните
            <NuxtLink to="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#2AABEE"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M6.79173 14.8414C11.1645 12.9363 14.0804 11.6803 15.5394 11.0734C19.7051 9.34081 20.5706 9.03983 21.1348 9.02989C21.2589 9.02771 21.5364 9.05846 21.7161 9.20429C21.8678 9.32742 21.9096 9.49376 21.9296 9.6105C21.9495 9.72725 21.9744 9.9932 21.9546 10.201C21.7289 12.5729 20.7521 18.3287 20.2552 20.9852C20.0449 22.1093 19.6309 22.4862 19.2301 22.5231C18.359 22.6033 17.6976 21.9474 16.8539 21.3944C15.5337 20.529 14.7879 19.9903 13.5064 19.1458C12.0254 18.1698 12.9855 17.6335 13.8295 16.7568C14.0503 16.5274 17.8883 13.0365 17.9626 12.7198C17.9719 12.6802 17.9805 12.5326 17.8928 12.4546C17.8051 12.3766 17.6757 12.4033 17.5822 12.4245C17.4498 12.4546 15.3408 13.8485 11.2552 16.6065C10.6565 17.0175 10.1143 17.2178 9.62847 17.2073C9.09289 17.1958 8.06266 16.9045 7.29678 16.6556C6.35741 16.3502 5.61081 16.1888 5.67582 15.6702C5.70968 15.4001 6.08165 15.1238 6.79173 14.8414Z" fill="white"/>
</svg>
</NuxtLink>
            <NuxtLink to="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#2CD44A"/>
<path d="M15.254 7.11865H15.2502C11.0448 7.11865 7.625 10.5394 7.625 14.7458C7.625 16.4142 8.16271 17.9606 9.07701 19.2162L8.12648 22.0497L11.0582 21.1125C12.2642 21.9115 13.7029 22.3729 15.254 22.3729C19.4594 22.3729 22.8792 18.9512 22.8792 14.7458C22.8792 10.5404 19.4594 7.11865 15.254 7.11865ZM19.6921 17.8891C19.5081 18.4087 18.7778 18.8396 18.1952 18.9655C17.7967 19.0503 17.2762 19.118 15.5238 18.3915C13.2824 17.4629 11.839 15.1853 11.7265 15.0375C11.6188 14.8897 10.8208 13.8315 10.8208 12.737C10.8208 11.6425 11.3766 11.1095 11.6006 10.8807C11.7846 10.6929 12.0888 10.6071 12.3805 10.6071C12.4749 10.6071 12.5597 10.6119 12.636 10.6157C12.8601 10.6252 12.9726 10.6386 13.1203 10.9923C13.3043 11.4356 13.7524 12.5301 13.8058 12.6426C13.8602 12.7551 13.9145 12.9076 13.8382 13.0554C13.7667 13.208 13.7038 13.2756 13.5913 13.4053C13.4788 13.535 13.372 13.6341 13.2595 13.7733C13.1566 13.8944 13.0403 14.0241 13.1699 14.2481C13.2996 14.4674 13.7477 15.1986 14.4074 15.7859C15.2588 16.5439 15.949 16.786 16.196 16.889C16.38 16.9653 16.5993 16.9471 16.7337 16.8041C16.9043 16.6201 17.115 16.3151 17.3296 16.0147C17.4821 15.7993 17.6747 15.7726 17.8768 15.8488C18.0827 15.9203 19.1725 16.459 19.3965 16.5706C19.6206 16.6831 19.7683 16.7365 19.8227 16.8308C19.8761 16.9252 19.8761 17.3685 19.6921 17.8891Z" fill="white"/>
</svg>
</NuxtLink>
            <NuxtLink to="https://vk.com/" target="_blank" rel="noopener noreferrer nofollow"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#3794FF"/>
<path d="M15.9289 21.1251C9.77894 21.1251 6.27117 16.9472 6.125 9.99512H9.20558C9.30677 15.0977 11.5778 17.2591 13.3767 17.7048V9.99512H16.2774V14.3958C18.0538 14.2064 19.9199 12.2011 20.5495 9.99512H23.4503C22.9669 12.7136 20.9431 14.7189 19.504 15.5434C20.9431 16.2118 23.248 17.961 24.125 21.1251H20.9319C20.2461 19.0083 18.5373 17.3705 16.2774 17.1477V21.1251H15.9289Z" fill="white"/>
</svg>
</NuxtLink>

          </div>
          <img :src="article?.image" alt="">
        </div>
                  <div class="time_social_two">

            Нет времени читать сейчас, сохраните
            <NuxtLink to="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#2AABEE"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M6.79173 14.8414C11.1645 12.9363 14.0804 11.6803 15.5394 11.0734C19.7051 9.34081 20.5706 9.03983 21.1348 9.02989C21.2589 9.02771 21.5364 9.05846 21.7161 9.20429C21.8678 9.32742 21.9096 9.49376 21.9296 9.6105C21.9495 9.72725 21.9744 9.9932 21.9546 10.201C21.7289 12.5729 20.7521 18.3287 20.2552 20.9852C20.0449 22.1093 19.6309 22.4862 19.2301 22.5231C18.359 22.6033 17.6976 21.9474 16.8539 21.3944C15.5337 20.529 14.7879 19.9903 13.5064 19.1458C12.0254 18.1698 12.9855 17.6335 13.8295 16.7568C14.0503 16.5274 17.8883 13.0365 17.9626 12.7198C17.9719 12.6802 17.9805 12.5326 17.8928 12.4546C17.8051 12.3766 17.6757 12.4033 17.5822 12.4245C17.4498 12.4546 15.3408 13.8485 11.2552 16.6065C10.6565 17.0175 10.1143 17.2178 9.62847 17.2073C9.09289 17.1958 8.06266 16.9045 7.29678 16.6556C6.35741 16.3502 5.61081 16.1888 5.67582 15.6702C5.70968 15.4001 6.08165 15.1238 6.79173 14.8414Z" fill="white"/>
</svg>
</NuxtLink>
            <NuxtLink to="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#2CD44A"/>
<path d="M15.254 7.11865H15.2502C11.0448 7.11865 7.625 10.5394 7.625 14.7458C7.625 16.4142 8.16271 17.9606 9.07701 19.2162L8.12648 22.0497L11.0582 21.1125C12.2642 21.9115 13.7029 22.3729 15.254 22.3729C19.4594 22.3729 22.8792 18.9512 22.8792 14.7458C22.8792 10.5404 19.4594 7.11865 15.254 7.11865ZM19.6921 17.8891C19.5081 18.4087 18.7778 18.8396 18.1952 18.9655C17.7967 19.0503 17.2762 19.118 15.5238 18.3915C13.2824 17.4629 11.839 15.1853 11.7265 15.0375C11.6188 14.8897 10.8208 13.8315 10.8208 12.737C10.8208 11.6425 11.3766 11.1095 11.6006 10.8807C11.7846 10.6929 12.0888 10.6071 12.3805 10.6071C12.4749 10.6071 12.5597 10.6119 12.636 10.6157C12.8601 10.6252 12.9726 10.6386 13.1203 10.9923C13.3043 11.4356 13.7524 12.5301 13.8058 12.6426C13.8602 12.7551 13.9145 12.9076 13.8382 13.0554C13.7667 13.208 13.7038 13.2756 13.5913 13.4053C13.4788 13.535 13.372 13.6341 13.2595 13.7733C13.1566 13.8944 13.0403 14.0241 13.1699 14.2481C13.2996 14.4674 13.7477 15.1986 14.4074 15.7859C15.2588 16.5439 15.949 16.786 16.196 16.889C16.38 16.9653 16.5993 16.9471 16.7337 16.8041C16.9043 16.6201 17.115 16.3151 17.3296 16.0147C17.4821 15.7993 17.6747 15.7726 17.8768 15.8488C18.0827 15.9203 19.1725 16.459 19.3965 16.5706C19.6206 16.6831 19.7683 16.7365 19.8227 16.8308C19.8761 16.9252 19.8761 17.3685 19.6921 17.8891Z" fill="white"/>
</svg>
</NuxtLink>
            <NuxtLink to="https://vk.com/" target="_blank" rel="noopener noreferrer nofollow"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#3794FF"/>
<path d="M15.9289 21.1251C9.77894 21.1251 6.27117 16.9472 6.125 9.99512H9.20558C9.30677 15.0977 11.5778 17.2591 13.3767 17.7048V9.99512H16.2774V14.3958C18.0538 14.2064 19.9199 12.2011 20.5495 9.99512H23.4503C22.9669 12.7136 20.9431 14.7189 19.504 15.5434C20.9431 16.2118 23.248 17.961 24.125 21.1251H20.9319C20.2461 19.0083 18.5373 17.3705 16.2774 17.1477V21.1251H15.9289Z" fill="white"/>
</svg>
</NuxtLink>

          </div>
        <div class="blog_text">
          <EditorJsRenderer :content="article?.content" />
        </div>
        <div class="blog_tags">
          <h2>Теги</h2>
          <div class="shared_social">Поделитесь
                        <NuxtLink to="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#2AABEE"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M6.79173 14.8414C11.1645 12.9363 14.0804 11.6803 15.5394 11.0734C19.7051 9.34081 20.5706 9.03983 21.1348 9.02989C21.2589 9.02771 21.5364 9.05846 21.7161 9.20429C21.8678 9.32742 21.9096 9.49376 21.9296 9.6105C21.9495 9.72725 21.9744 9.9932 21.9546 10.201C21.7289 12.5729 20.7521 18.3287 20.2552 20.9852C20.0449 22.1093 19.6309 22.4862 19.2301 22.5231C18.359 22.6033 17.6976 21.9474 16.8539 21.3944C15.5337 20.529 14.7879 19.9903 13.5064 19.1458C12.0254 18.1698 12.9855 17.6335 13.8295 16.7568C14.0503 16.5274 17.8883 13.0365 17.9626 12.7198C17.9719 12.6802 17.9805 12.5326 17.8928 12.4546C17.8051 12.3766 17.6757 12.4033 17.5822 12.4245C17.4498 12.4546 15.3408 13.8485 11.2552 16.6065C10.6565 17.0175 10.1143 17.2178 9.62847 17.2073C9.09289 17.1958 8.06266 16.9045 7.29678 16.6556C6.35741 16.3502 5.61081 16.1888 5.67582 15.6702C5.70968 15.4001 6.08165 15.1238 6.79173 14.8414Z" fill="white"/>
</svg>
</NuxtLink>
            <NuxtLink to="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#2CD44A"/>
<path d="M15.254 7.11865H15.2502C11.0448 7.11865 7.625 10.5394 7.625 14.7458C7.625 16.4142 8.16271 17.9606 9.07701 19.2162L8.12648 22.0497L11.0582 21.1125C12.2642 21.9115 13.7029 22.3729 15.254 22.3729C19.4594 22.3729 22.8792 18.9512 22.8792 14.7458C22.8792 10.5404 19.4594 7.11865 15.254 7.11865ZM19.6921 17.8891C19.5081 18.4087 18.7778 18.8396 18.1952 18.9655C17.7967 19.0503 17.2762 19.118 15.5238 18.3915C13.2824 17.4629 11.839 15.1853 11.7265 15.0375C11.6188 14.8897 10.8208 13.8315 10.8208 12.737C10.8208 11.6425 11.3766 11.1095 11.6006 10.8807C11.7846 10.6929 12.0888 10.6071 12.3805 10.6071C12.4749 10.6071 12.5597 10.6119 12.636 10.6157C12.8601 10.6252 12.9726 10.6386 13.1203 10.9923C13.3043 11.4356 13.7524 12.5301 13.8058 12.6426C13.8602 12.7551 13.9145 12.9076 13.8382 13.0554C13.7667 13.208 13.7038 13.2756 13.5913 13.4053C13.4788 13.535 13.372 13.6341 13.2595 13.7733C13.1566 13.8944 13.0403 14.0241 13.1699 14.2481C13.2996 14.4674 13.7477 15.1986 14.4074 15.7859C15.2588 16.5439 15.949 16.786 16.196 16.889C16.38 16.9653 16.5993 16.9471 16.7337 16.8041C16.9043 16.6201 17.115 16.3151 17.3296 16.0147C17.4821 15.7993 17.6747 15.7726 17.8768 15.8488C18.0827 15.9203 19.1725 16.459 19.3965 16.5706C19.6206 16.6831 19.7683 16.7365 19.8227 16.8308C19.8761 16.9252 19.8761 17.3685 19.6921 17.8891Z" fill="white"/>
</svg>
</NuxtLink>
            <NuxtLink to="https://vk.com/" target="_blank" rel="noopener noreferrer nofollow"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#3794FF"/>
<path d="M15.9289 21.1251C9.77894 21.1251 6.27117 16.9472 6.125 9.99512H9.20558C9.30677 15.0977 11.5778 17.2591 13.3767 17.7048V9.99512H16.2774V14.3958C18.0538 14.2064 19.9199 12.2011 20.5495 9.99512H23.4503C22.9669 12.7136 20.9431 14.7189 19.504 15.5434C20.9431 16.2118 23.248 17.961 24.125 21.1251H20.9319C20.2461 19.0083 18.5373 17.3705 16.2774 17.1477V21.1251H15.9289Z" fill="white"/>
</svg>
</NuxtLink>
          </div>
        </div>
      </div>
    </div>
  </div>
  <IndexGiveLead></IndexGiveLead>
</template>

<script lang="ts" setup>
import { articleMetaDescription, loadArticlePage } from '~/utils/blogPage';
import { PAGE_SEO } from '~/utils/pageSeo';
import { absoluteMediaUrl } from '~/utils/productDetailPayload';
import { readNuxtPayload } from '~/utils/catalogPage';

const route = useRoute()
const slug = computed(() => {
  const value = route.params.slug
  return Array.isArray(value) ? String(value[0] || '') : String(value || '')
})

definePageMeta({
  layout: 'page'
})

const { data: articlePage, error: articleError } = await useAsyncData(
  () => `article-${slug.value}`,
  () => loadArticlePage(slug.value),
  { watch: [slug], getCachedData: readNuxtPayload },
)

if (articleError.value && !articlePage.value?.article) {
  const status = Number(articleError.value?.statusCode || articleError.value?.status || 0)
  throw createError({
    statusCode: status === 404 ? 404 : 502,
    statusMessage: status === 404 ? 'Статья не найдена' : 'Не удалось загрузить статью',
    fatal: true,
  })
}

const article = computed(() => articlePage.value?.article || null)
const articles_categories = computed(() => articlePage.value?.categories || [])
const listedSeo = computed(() => PAGE_SEO[`/blog/article/${slug.value}`])
const articleHeading = computed(() => listedSeo.value?.h1 || article.value?.title || '')

const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://gk-polus.ru').replace(/\/$/, '')
const canonicalUrl = computed(() => `${siteUrl}/blog/article/${slug.value}`)
const pageTitle = computed(() => {
  if (listedSeo.value?.title) return listedSeo.value.title
  if (article.value?.seo_title) return article.value.seo_title
  if (article.value?.title) return `ГК ПОЛЮС | ${article.value.title}`
  return 'ГК ПОЛЮС | Блог'
})
const pageDescription = computed(() => listedSeo.value?.description || articleMetaDescription(article.value))
const ogImage = computed(() => absoluteMediaUrl(article.value?.image) || `${siteUrl}/og-image.png`)

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogType: 'article',
  ogUrl: canonicalUrl,
  ogImage,
  ogImageSecureUrl: ogImage,
  ogImageAlt: pageTitle,
  twitterTitle: pageTitle,
  twitterDescription: pageDescription,
  twitterImage: ogImage,
})

const articleJsonLd = computed(() => {
  const current = article.value
  if (!current?.title) return ''
  const data: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: articleHeading.value || current.title,
    mainEntityOfPage: canonicalUrl.value,
    description: pageDescription.value,
  }
  if (ogImage.value) data.image = [ogImage.value]
  if (current.article_category_info?.name) data.articleSection = current.article_category_info.name
  return JSON.stringify(data).replace(/</g, '\\u003c')
})

useHead(() => ({
  link: [{ rel: 'canonical', href: canonicalUrl.value }],
  script: articleJsonLd.value
    ? [{ type: 'application/ld+json', innerHTML: articleJsonLd.value }]
    : [],
}))
</script>

<style scoped>
.blog_tags{
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
  justify-content: space-between;
  border-top: 2px solid #95959520;
  padding: 40px 0px 0px 0px;
}
.blog_tags h2{
  font-size: 20px;
  font-weight: 500;
}
.shared_social{
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 20px;
  font-weight: 500;
}
.blog_type{
  padding: 10px 10px 10px 10px;
  border-radius: 5px;
  background-color: #FFFFFF;
  color: #272727;
  font-size: 15px;
  font-weight: 500;
}
.blog_time_and_type{
  display: flex;
  width: 100%;
  justify-content: space-between;
  align-items: center;
  padding: 10px 10px 10px 10px;
  flex-wrap: wrap;
  gap: 10px;
  position: absolute;
}
.blog_time_and_type p{
  padding: 10px 10px 10px 10px;
  color: #959595;
  background-color: #272727;
  border-radius: 5px;
  font-size: 16px;
  font-weight: 400;
}
.blog_time_and_type span{
  color: #FFFFFF;
}
.time_social{
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 20px 20px 20px 20px;
  font-weight: 400;
  font-size: 20px;
  display: flex;
  gap: 10px;
  position: absolute;
  left: 10px;
  bottom: 10px;
  z-index: 20;
  align-items: center;
}
.time_social_two{
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 20px 20px 20px 20px;
  font-weight: 400;
  font-size: 20px;
  display: flex;
  gap: 10px;
  position: static;
  left: 10px;
  display: none;
  bottom: 10px;
  z-index: 20;
  align-items: center;
}
.blog_categories_layer_list{
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.blog_category{
  display: flex;
  background-color: #FFFFFF;
  padding: 20px 20px 20px 20px;
  border-radius: 5px;
  font-weight: 500;
  font-size: 15px;
  width: 100%;
  gap: 20px;
}
.blog_categories{
  display: flex;
  flex-direction: column;
}
.blog_layout{
  width: 100%;
  display: flex;
  justify-content: space-between;
  gap: 30px;
  margin: 20px auto 125px auto;
}
.blog_sidebar{
  position: sticky;
  width: 200px;
  min-width: 250px;
  height: max-content;
  display: flex;
  flex-direction: column;
  gap: 10px;
  top: 40px;
  margin: 50px auto;
}
.blog_sidebar h2{
  font-size: 20px;
  font-weight: 700;
  height: 40px;
}
.blog_content{
  width: 100%;
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 40px 40px 40px 40px;
  gap: 30px;
  display: flex;
  flex-direction: column;
}
.blog_content h1{
  font-size: 40px;
  font-weight: 700;
}
.blog_image{
  width: 100%;
  border-radius: 5px;
  overflow: hidden;
  position: relative;
  height: max-content;
  min-height: 200px;
  background-color: #95959520;
}
.blog_image img{
  width: 100%;
  height: 100%;
  object-fit: cover;
  max-height: 480px;
  z-index: 10;
  min-height: 200px;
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

@media (max-width: 768px){
  .blog_layout{
    flex-direction: column;
    margin: 0px auto 40px auto;
  }
  .blog_content{
    padding: 20px 20px 20px 20px;
    gap: 20px;
  }
  .blog_sidebar{
    margin: 0 auto;
    width: 100%;
    position: static;
  }
  .blog_categories_layer_list{
    overflow: hidden;
    overflow-y: auto;
    display: flex;
    flex-direction: row;
  }
  .blog_category{
    width: max-content;
    min-width: max-content;
  }
  .blog_content h1{
    font-size: 25px;
  }
  .blog_tags{
    padding: 20px 0px 0px 0px;
  }
  .time_social{
    font-size: 16px;
    display: none;
  }
  .time_social_two{
    font-size: 16px;
    display: flex;
    background-color: #F0F0F0;
  }
}
</style>