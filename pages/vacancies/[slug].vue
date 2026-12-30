<template>
  <div class="vacancy-detail content">
    <nav style="padding: 0; width: 100%;">
      <ol class="breadcrumb">
        <li><NuxtLink to="/">Главная</NuxtLink></li>
        <li><NuxtLink to="/vacancies">Вакансии</NuxtLink></li>
        <li><span>{{ vacancy?.title }}</span></li>
      </ol>
    </nav>

    <div class="vacancy-detail-layout">
      <div class="vacancy-main">
        <h1>{{ vacancy?.title }}</h1>
        <div class="vacancy-meta">
          <span v-if="vacancy?.city">{{ vacancy.city }}</span>
          <span v-if="vacancy?.employment_type">{{ vacancy.employment_type }}</span>
          <span class="salary">{{ vacancy?.salary_label }}</span>
        </div>
        <p v-if="vacancy?.short_description" class="vacancy-short">{{ vacancy.short_description }}</p>
        <img v-if="vacancy?.image" class="vacancy-image" :src="vacancy.image" :alt="vacancy.title" />
        <div class="vacancy-body">
          <EditorJsRenderer :content="vacancy?.content" />
        </div>
      </div>

      <aside class="vacancy-aside">
        <div class="apply-card">
          <h2>Откликнуться</h2>
          <p>Оставьте контакты и резюме — мы свяжемся с вами.</p>
          <form class="apply-form" @submit.prevent="submitApplication">
            <input v-model="form.user_name" type="text" placeholder="Ваше имя" required />
            <input v-model="form.phone" type="tel" placeholder="Телефон" required />
            <input v-model="form.email" type="email" placeholder="Email" />
            <textarea v-model="form.text" rows="4" placeholder="Сопроводительное сообщение" />
            <label class="file-label">
              <span>{{ resumeName || 'Прикрепить резюме (PDF, DOC)' }}</span>
              <input type="file" accept=".pdf,.doc,.docx,application/pdf" @change="onResumeChange" />
            </label>
            <button type="submit" :disabled="sending">
              {{ sending ? 'Отправка...' : 'Отправить отклик' }}
            </button>
            <p v-if="formError" class="form-error">{{ formError }}</p>
            <p v-if="formSuccess" class="form-success">{{ formSuccess }}</p>
          </form>
        </div>
      </aside>
    </div>
  </div>
  <IndexGiveLead />
</template>

<script lang="ts" setup>
import { loadVacancyPage, vacancyMetaDescription } from '~/utils/vacanciesPage'
import { readNuxtPayload } from '~/utils/catalogPage'
import { apiConfig } from '~/api/api'
import axios from 'axios'

definePageMeta({ layout: 'page' })

const route = useRoute()
const slug = computed(() => {
  const value = route.params.slug
  return Array.isArray(value) ? String(value[0] || '') : String(value || '')
})

const { data: vacancy, error } = await useAsyncData(
  () => `vacancy-${slug.value}`,
  () => loadVacancyPage(slug.value),
  { watch: [slug], getCachedData: readNuxtPayload },
)

if (error.value && !vacancy.value) {
  const status = Number((error.value as any)?.statusCode || (error.value as any)?.status || 0)
  throw createError({
    statusCode: status === 404 ? 404 : 502,
    statusMessage: status === 404 ? 'Вакансия не найдена' : 'Не удалось загрузить вакансию',
    fatal: true,
  })
}

const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://gk-polus.ru').replace(/\/$/, '')
const pageTitle = computed(() => vacancy.value?.seo_title || (vacancy.value?.title ? `${vacancy.value.title} — Вакансии ГК «Полюс»` : 'Вакансии ГК «Полюс»'))
const pageDescription = computed(() => vacancyMetaDescription(vacancy.value))

useSeoMeta({
  title: pageTitle,
  description: pageDescription,
  ogTitle: pageTitle,
  ogDescription: pageDescription,
  ogUrl: computed(() => `${siteUrl}/vacancies/${slug.value}`),
  ogImage: `${siteUrl}/og-image.png`,
  twitterCard: 'summary_large_image',
  twitterTitle: pageTitle,
  twitterDescription: pageDescription,
  twitterImage: `${siteUrl}/og-image.png`,
})
useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/vacancies/${slug.value}` }],
})

const form = reactive({
  user_name: '',
  phone: '',
  email: '',
  text: '',
})
const resumeFile = ref<File | null>(null)
const resumeName = ref('')
const sending = ref(false)
const formError = ref('')
const formSuccess = ref('')

const onResumeChange = (event: Event) => {
  const target = event.target as HTMLInputElement
  const file = target.files?.[0] || null
  resumeFile.value = file
  resumeName.value = file?.name || ''
}

const submitApplication = async () => {
  formError.value = ''
  formSuccess.value = ''
  if (!vacancy.value?.id) {
    formError.value = 'Вакансия не загружена'
    return
  }
  try {
    sending.value = true
    const body = new FormData()
    body.append('vacancy', String(vacancy.value.id))
    body.append('user_name', form.user_name)
    body.append('phone', form.phone)
    body.append('email', form.email)
    body.append('text', form.text)
    body.append('page', route.fullPath)
    if (resumeFile.value) body.append('resume', resumeFile.value)

    await axios.post(apiConfig.vacancy_applications, body, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    formSuccess.value = 'Отклик отправлен. Мы свяжемся с вами.'
    form.user_name = ''
    form.phone = ''
    form.email = ''
    form.text = ''
    resumeFile.value = null
    resumeName.value = ''
  } catch (e: any) {
    formError.value = e?.response?.data?.error || 'Не удалось отправить отклик'
  } finally {
    sending.value = false
  }
}
</script>

<style scoped>
.vacancy-detail {
  margin: 0 auto 100px;
  width: calc(100% - 40px);
  max-width: 1320px;
}
.vacancy-detail-layout {
  display: grid;
  grid-template-columns: minmax(0, 1fr) 360px;
  gap: 32px;
  align-items: start;
}
h1 {
  font-size: 34px;
  font-weight: 700;
  margin: 0 0 16px;
}
.vacancy-meta {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 16px;
}
.vacancy-meta span {
  background: #f4f4f4;
  border-radius: 4px;
  padding: 6px 10px;
  font-size: 14px;
}
.vacancy-meta .salary {
  background: #ce2e4112;
  color: #ce2e41;
  font-weight: 600;
}
.vacancy-short {
  font-size: 16px;
  line-height: 1.5;
  color: #444;
  margin: 0 0 20px;
}
.vacancy-image {
  width: 100%;
  max-height: 360px;
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 24px;
}
.vacancy-body {
  font-size: 16px;
  line-height: 1.6;
}
.apply-card {
  background: #fff;
  border: 1px solid #e8e8e8;
  border-radius: 10px;
  padding: 24px;
  position: sticky;
  top: 20px;
}
.apply-card h2 {
  font-size: 22px;
  font-weight: 700;
  margin: 0 0 8px;
}
.apply-card > p {
  margin: 0 0 16px;
  color: #555;
  font-size: 14px;
}
.apply-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}
.apply-form input,
.apply-form textarea {
  width: 100%;
  border: 1px solid #ddd;
  border-radius: 6px;
  padding: 12px 14px;
  font-size: 14px;
  font-family: inherit;
}
.file-label {
  border: 1px dashed #bbb;
  border-radius: 6px;
  padding: 12px;
  cursor: pointer;
  font-size: 13px;
  color: #555;
}
.file-label input {
  display: none;
}
.apply-form button {
  height: 46px;
  border: none;
  border-radius: 6px;
  background: #ce2e41;
  color: #fff;
  font-weight: 600;
  cursor: pointer;
}
.apply-form button:disabled {
  opacity: 0.7;
  cursor: default;
}
.form-error { color: #c62828; font-size: 13px; margin: 0; }
.form-success { color: #2e7d32; font-size: 13px; margin: 0; }

@media (max-width: 900px) {
  .vacancy-detail-layout {
    grid-template-columns: 1fr;
  }
  .apply-card {
    position: static;
  }
}
</style>
