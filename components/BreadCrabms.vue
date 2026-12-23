<template>
  <div>
    <nav class="content" style="padding: 0px 0px 0px 0px;width: 100%;">
    <ol class="breadcrumb">
      <li v-for="(crumb, index) in breadcrumbs" :key="index">
        <NuxtLink v-if="crumb.link && index !== breadcrumbs.length - 1" :to="crumb.link">{{ crumb.text }}</NuxtLink>
        <span v-else>{{ crumb.text }}</span>
      </li>
    </ol>
  </nav>
  </div>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'

const route = useRoute()
const breadcrumbs = ref<{ text: string; link?: string }[]>([])

const crumbTitle = (matchedRoute: any) => {
  const meta = matchedRoute?.meta || {}
  return (
    meta.breadcrumbsTitle ||
    meta.title ||
    (Array.isArray(meta.breadcrumbs) && meta.breadcrumbs[meta.breadcrumbs.length - 1]?.title) ||
    matchedRoute?.name ||
    ''
  )
}

const generateBreadcrumbs = (currentRoute: typeof route) => {
  const meta = currentRoute.meta || {}

  if (Array.isArray(meta.breadcrumbs) && meta.breadcrumbs.length) {
    const crumbs = meta.breadcrumbs.map((item: any) => ({
      text: item.title || item.text || '',
      link: item.url || item.link || '',
    }))
    if (currentRoute.path !== '/') {
      crumbs.unshift({ text: 'Главная', link: '/' })
    }
    return crumbs
  }

  const crumbs = currentRoute.matched
    .filter((matchedRoute) => matchedRoute.path && matchedRoute.path !== '/')
    .map((matchedRoute) => ({
      text: String(crumbTitle(matchedRoute)),
      link: matchedRoute.path,
    }))

  if (currentRoute.path !== '/') {
    crumbs.unshift({
      text: 'Главная',
      link: '/',
    })
  }

  return crumbs
}

watch(
  () => [route.fullPath, route.meta?.title, route.meta?.breadcrumbsTitle],
  () => {
    breadcrumbs.value = generateBreadcrumbs(route)
  },
  { immediate: true },
)
</script>

<style scoped>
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
