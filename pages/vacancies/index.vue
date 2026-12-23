<template>
  <div class="vacancies-page">
    <BreadCrabms style="margin: 0 auto 20px auto; width: 100%;" />
    <h1>{{ listedSeo?.h1 || 'Вакансии' }}</h1>
    <p class="vacancies-lead">
      Присоединяйтесь к команде ГК «Полюс». Актуальные открытые позиции и условия работы.
    </p>

    <div v-if="pending" class="vacancies-empty">Загрузка...</div>
    <div v-else-if="!vacancies.length" class="vacancies-empty">Сейчас открытых вакансий нет</div>
    <div v-else class="vacancies-grid">
      <article v-for="item in vacancies" :key="item.id" class="vacancy-card">
        <div class="vacancy-card-meta">
          <span v-if="item.city">{{ item.city }}</span>
          <span v-if="item.employment_type">{{ item.employment_type }}</span>
        </div>
        <h2>
          <NuxtLink :to="`/vacancies/${item.slug}`">{{ item.title }}</NuxtLink>
        </h2>
        <p class="vacancy-salary">{{ item.salary_label }}</p>
        <p v-if="item.short_description" class="vacancy-desc">{{ item.short_description }}</p>
        <NuxtLink class="vacancy-cta" :to="`/vacancies/${item.slug}`">Подробнее</NuxtLink>
      </article>
    </div>
  </div>
  <IndexGiveLead />
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'page',
  title: 'Вакансии',
})

import { loadVacanciesList } from '~/utils/vacanciesPage'
import { readNuxtPayload } from '~/utils/catalogPage'
import { applyListedSeo, PAGE_SEO } from '~/utils/pageSeo'

applyListedSeo('/vacancies')
const listedSeo = PAGE_SEO['/vacancies']

const { data, pending } = await useAsyncData(
  'vacancies-index',
  () => loadVacanciesList(),
  { getCachedData: readNuxtPayload },
)

const vacancies = computed(() => data.value || [])
</script>

<style scoped>
.vacancies-page {
  max-width: 1320px;
  margin: 0 auto 125px auto;
  width: calc(100% - 40px);
}
h1 {
  font-size: 36px;
  font-weight: 700;
  margin: 0 0 12px;
}
.vacancies-lead {
  max-width: 720px;
  font-size: 16px;
  line-height: 1.5;
  color: #444;
  margin: 0 0 40px;
}
.vacancies-empty {
  padding: 40px 0;
  font-size: 18px;
  color: #666;
}
.vacancies-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 20px;
}
.vacancy-card {
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 8px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.vacancy-card-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}
.vacancy-card-meta span {
  background: #f4f4f4;
  border-radius: 4px;
  padding: 4px 8px;
  font-size: 13px;
  color: #555;
}
.vacancy-card h2 {
  font-size: 20px;
  font-weight: 600;
  margin: 0;
}
.vacancy-card h2 a {
  color: #000;
  text-decoration: none;
}
.vacancy-salary {
  font-size: 16px;
  font-weight: 600;
  color: #ce2e41;
  margin: 0;
}
.vacancy-desc {
  font-size: 14px;
  line-height: 1.45;
  color: #555;
  margin: 0;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.vacancy-cta {
  margin-top: auto;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 42px;
  padding: 0 18px;
  background: #ce2e41;
  color: #fff;
  text-decoration: none;
  border-radius: 5px;
  font-weight: 600;
  width: fit-content;
}
@media (max-width: 980px) {
  .vacancies-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}
@media (max-width: 640px) {
  .vacancies-grid {
    grid-template-columns: 1fr;
  }
  h1 {
    font-size: 28px;
  }
}
</style>
