<template>
  <Head>
    <Title>ГК ПОЛЮС | Материалы по смете для строителей — расчёт под объект</Title>
    <Meta name="description" content="Подберём материалы по смете, привезём точно в срок и не дадим бригаде простаивать. Расчёт под объект за 1 день." />
  </Head>

  <BreadCrabms class="content"></BreadCrabms>

  <div class="builders_page">
    <section class="content builders_hero_wrap">
      <div class="builders_hero">
        <div class="builders_hero_main">
          <div class="builders_badge">
            <span class="builders_badge_dot"></span>
            для строителей
          </div>

          <h1 class="builders_hero_title">
            Подберём материалы по смете, привезём точно в срок и
            <span>не дадим бригаде простаивать.</span>
          </h1>

          <div class="builders_features">
            <div class="builders_feature">
              <span class="builders_feature_icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 20V9.5L8 7V5H16V7L21 9.5V20H3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <path d="M8 20V14H16V20" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <path d="M10 8H14M10 11H14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
              </span>
              <div class="builders_feature_text">
                <b>Работаем с заводами</b>
                <span>производителями</span>
              </div>
            </div>
            <div class="builders_feature">
              <span class="builders_feature_icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 20V8H20V20" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <path d="M2 20H22" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                  <path d="M8 8V5H16V8" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <path d="M9 12H11M13 12H15M9 15H11M13 15H15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
              </span>
              <div class="builders_feature_text">
                <b>Свой склад</b>
                <span>Собственная логистика</span>
              </div>
            </div>
            <div class="builders_feature">
              <span class="builders_feature_icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 16V10H14V16" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <path d="M14 12H18L21 15V16H14V12Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <circle cx="7" cy="17.5" r="1.5" stroke="currentColor" stroke-width="1.6"/>
                  <circle cx="17" cy="17.5" r="1.5" stroke="currentColor" stroke-width="1.6"/>
                </svg>
              </span>
              <div class="builders_feature_text">
                <b>Доставка</b>
                <span>По всей России</span>
              </div>
            </div>
          </div>
        </div>

        <form class="builders_form" @submit.prevent="submitForm">
          <input
            v-model="user_name"
            type="text"
            name="name"
            autocomplete="name"
            placeholder="Ваше имя"
            required
          >
          <input
            v-model="phone"
            type="tel"
            name="phone"
            autocomplete="tel"
            placeholder="Телефон"
            required
          >
          <input
            v-model="email"
            type="email"
            name="email"
            autocomplete="email"
            placeholder="Рабочая почта"
          >

          <label class="builders_file">
            <input
              ref="fileInput"
              type="file"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.zip,.rar"
              @change="handleFiles"
            >
            <span class="builders_file_icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15.5 7.5L9.2 13.8C8.1 14.9 8.1 16.7 9.2 17.8C10.3 18.9 12.1 18.9 13.2 17.8L19.1 11.9C20.8 10.2 20.8 7.5 19.1 5.8C17.4 4.1 14.7 4.1 13 5.8L7.1 11.7C4.7 14.1 4.7 18 7.1 20.4C9.5 22.8 13.4 22.8 15.8 20.4L21 15.2" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </span>
            <span class="builders_file_label">
              {{ estimateFile ? estimateFile.name : 'Прикрепить смету' }}
            </span>
            <button
              v-if="estimateFile"
              type="button"
              class="builders_file_clear"
              aria-label="Удалить файл"
              @click.prevent="clearFile"
            >×</button>
          </label>

          <button class="builders_submit" type="submit" :disabled="submitting">
            Получить расчет под объект
            <svg width="14" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M3.5 10.59L8.08 6L3.5 1.41L4.91 0L10.91 6L4.91 12L3.5 10.59Z" fill="white"/>
            </svg>
          </button>

          <p class="builders_policy">
            Нажимая кнопку, вы соглашаетесь с
            <NuxtLink to="/privacy-policy">политикой обработки персональных данных</NuxtLink>
          </p>
        </form>
      </div>
    </section>

    <section class="content builders_benefits">
      <h2>Почему строители выбирают нас</h2>
      <div class="builders_benefits_grid">
        <article
          v-for="(item, index) in benefits"
          :key="index"
          class="builders_benefit_card"
        >
          <span class="builders_benefit_icon" aria-hidden="true" v-html="item.icon"></span>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section class="content builders_steps">
      <h2>Как мы работаем со стройкой</h2>
      <div class="builders_steps_row">
        <article
          v-for="(step, index) in steps"
          :key="index"
          class="builders_step"
        >
          <span class="builders_step_num">{{ step.num }}</span>
          <p>{{ step.text }}</p>
        </article>
      </div>
    </section>

    <section v-if="hasPageContent" class="content page_editor_text">
      <EditorJsRenderer :content="pageContent"></EditorJsRenderer>
    </section>

    <!-- <section>
      <LazyIndexPopularCategoriesLayer :categories="categories"></LazyIndexPopularCategoriesLayer>
    </section>

    <IndexReviewsWho></IndexReviewsWho>
    <IndexCerificates></IndexCerificates> -->
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'page',
  title: 'Оптовые продажи для строителей',
  description: 'Оптовые продажи для строителей',
  breadcrumbs: [
    {
      title: 'Оптовые продажи для строителей',
      url: '/whosaledevelopers'
    }
  ],
  breadcrumbsTitle: 'Оптовые продажи для строителей',
  breadcrumbsDescription: 'Оптовые продажи для строителей'
})

import { useAuthStore } from '@/stores/auth'
import { apiConfig } from '~/api/api'
import { editorHasText, loadEditorPage } from '~/utils/infoPage'
import { readNuxtPayload } from '~/utils/catalogPage'
import axios from 'axios'

const store = useAuthStore()
const { categories } = storeToRefs(store)

const email = ref('')
const user_name = ref('')
const phone = ref('')
const submitting = ref(false)
const requestKey = createRequestKey()
const estimateFile = ref<File | null>(null)
const fileInput = ref<HTMLInputElement | null>(null)

const { data: editorPage } = await useAsyncData(
  'builders-page',
  () => loadEditorPage(apiConfig.builders),
  { getCachedData: readNuxtPayload },
)
const pageContent = computed(() => editorPage.value?.content ?? null)
const hasPageContent = computed(() => editorHasText(pageContent.value))

const benefits = [
  {
    text: 'Точный расчёт по вашей смете за 1 день + подбор аналогов без потери качества.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="5" y="3" width="14" height="18" rx="2" stroke="white" stroke-width="1.7"/><path d="M9 8H15M9 12H15M9 16H13" stroke="white" stroke-width="1.7" stroke-linecap="round"/></svg>`
  },
  {
    text: 'Фиксация цены и сроков в договоре — никаких сюрпризов в процессе стройки.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 3H14L18 7V21H7V3Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 3V7H18M9 13H15M9 17H13" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/><circle cx="15.5" cy="15.5" r="3.5" stroke="white" stroke-width="1.5"/><path d="M15.5 14V15.5L16.5 16.2" stroke="white" stroke-width="1.5" stroke-linecap="round"/></svg>`
  },
  {
    text: 'Доставка от 1 дня или по графику объекта. Любые объёмы — от газели до фуры.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 16V10H14V16" stroke="white" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 12H18L21 15V16H14V12Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/><circle cx="7" cy="17.5" r="1.5" stroke="white" stroke-width="1.7"/><circle cx="17" cy="17.5" r="1.5" stroke="white" stroke-width="1.7"/></svg>`
  },
  {
    text: 'Полный комплект закрывающих документов + работа с НДС, ЭДО и казначейскими счетами.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 3H14L18 7V21H7V3Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 3V7H18M9 12L11 14L15 10" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    text: 'Аккредитация и опыт участия в тендерах.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3L14.5 8.2L20.2 9L16.1 13L17.1 18.7L12 16L6.9 18.7L7.9 13L3.8 9L9.5 8.2L12 3Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/></svg>`
  },
  {
    text: 'Персональный менеджер со стройкой в голове — не просто продавец, а человек, который понимает, что такое «завтра заливка».',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="8" r="3.2" stroke="white" stroke-width="1.7"/><path d="M5.5 19C6.8 15.9 9.1 14.5 12 14.5C14.9 14.5 17.2 15.9 18.5 19" stroke="white" stroke-width="1.7" stroke-linecap="round"/></svg>`
  },
]

const steps = [
  { num: '01', text: 'Вы присылаете смету или список материалов.' },
  { num: '02', text: 'Мы делаем точный расчёт и предлагаем оптимальные позиции.' },
  { num: '03', text: 'Заключаем договор с фиксацией цены и сроков.' },
  { num: '04', text: 'Поставляем материалы точно в срок на объект.' },
]

function handleFiles(event: Event) {
  const input = event.target as HTMLInputElement
  const file = input.files?.[0] || null
  estimateFile.value = file
}

function clearFile() {
  estimateFile.value = null
  if (fileInput.value) {
    fileInput.value.value = ''
  }
}

async function submitForm() {
  if (missingRequired([user_name.value, phone.value])) {
    alert('Заполните обязательные поля')
    return
  }
  if (!beginTicketSubmit()) return
  submitting.value = true
  try {
    const formData = new FormData()
    formData.append('phone', phone.value)
    formData.append('communication_method', 'Телефон')
    formData.append('user_name', user_name.value)
    formData.append('email', email.value)
    formData.append('text', 'Заявка на расчёт под объект со страницы /whosaledevelopers')
    formData.append('page', window.location.href)
    formData.append('ticket_name', 'Оптовая продажа стройматериалов для строителей')
    formData.append('request_key', requestKey)
    if (estimateFile.value) {
      formData.append('files', estimateFile.value)
    }

    const response = await axios.post(apiConfig.tickets_all, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    if (response.status === 201 || response.status === 200) {
      navigateTo('/pay-finish')
    }
  } catch (error) {
    alert('Ошибка при отправке формы. Попробуйте позже.')
  } finally {
    submitting.value = false
    endTicketSubmit()
  }
}
</script>

<style scoped>
.builders_page {
  --bd-red: #CE2E41;
  --bd-red-soft: #F8E9EB;
  --bd-text: #272727;
  --bd-muted: #6F6F6F;
  --bd-line: #E8E8E8;
  --bd-card: #F5F5F5;
  --bd-white: #FFFFFF;
  padding-bottom: 40px;
}

.builders_hero_wrap {
  margin: 20px auto 0;
}

.builders_hero {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(280px, 360px);
  gap: 48px;
  align-items: start;
  background: var(--bd-card);
  border-radius: 16px;
  padding: 40px 44px;
  padding: 20px 0px 0px 0px;
}

.builders_badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: 999px;
  background: var(--bd-red-soft);
  color: var(--bd-red);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  width: fit-content;
}

.builders_badge_dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--bd-red);
  flex: 0 0 auto;
}

.builders_hero_title {
  margin: 18px 0 0;
  color: var(--bd-text);
  font-size: clamp(28px, 3.1vw, 40px);
  font-weight: 800;
  line-height: 1.15;
  text-transform: uppercase;
  max-width: 30ch;
}

.builders_hero_title span {
  color: var(--bd-red);
}

.builders_features {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 28px;
}

.builders_feature {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 100%;
  padding: 16px;
  border-radius: 12px;
  background: var(--bd-white);
}

.builders_feature_icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--bd-red-soft);
  color: var(--bd-red);
}

.builders_feature_icon svg {
  width: 20px;
  height: 20px;
}

.builders_feature_text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.builders_feature_text b {
  color: var(--bd-text);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.25;
}

.builders_feature_text span {
  color: var(--bd-muted);
  font-size: 13px;
  line-height: 1.3;
}

.builders_form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 8px;
}

.builders_form input[type="text"],
.builders_form input[type="tel"],
.builders_form input[type="email"] {
  width: 100%;
  height: 52px;
  padding: 0 16px;
  border: 1px solid #DDDDDD;
  border-radius: 12px;
  background: var(--bd-white);
  color: var(--bd-text);
  font-size: 15px;
  outline: none;
  transition: border-color 0.15s ease;
}

.builders_form input:focus {
  border-color: #C9C9C9;
}

.builders_form input::placeholder {
  color: #9A9A9A;
}

.builders_file {
  position: relative;
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  min-height: 52px;
  padding: 0 16px;
  border: 1px solid #DDDDDD;
  border-radius: 12px;
  background: var(--bd-white);
  color: #9A9A9A;
  font-size: 15px;
  cursor: pointer;
}

.builders_file input {
  position: absolute;
  inset: 0;
  opacity: 0;
  cursor: pointer;
}

.builders_file_icon {
  display: inline-flex;
  color: #9A9A9A;
  flex: 0 0 auto;
}

.builders_file_icon svg {
  width: 18px;
  height: 18px;
}

.builders_file_label {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: inherit;
}

.builders_file:has(.builders_file_clear) .builders_file_label {
  color: var(--bd-text);
}

.builders_file_clear {
  position: relative;
  z-index: 1;
  border: none;
  background: none;
  color: #9A9A9A;
  font-size: 22px;
  line-height: 1;
  cursor: pointer;
  padding: 0 0 0 8px;
}

.builders_submit {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  width: 100%;
  min-height: 54px;
  margin-top: 4px;
  padding: 14px 18px;
  border: none;
  border-radius: 12px;
  background: var(--bd-red);
  color: var(--bd-white);
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(206, 46, 65, 0.28);
  transition: transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
}

.builders_submit:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 12px 28px rgba(206, 46, 65, 0.34);
}

.builders_submit:disabled {
  opacity: 0.7;
  cursor: wait;
}

.builders_policy {
  margin: 4px 0 0;
  color: #9A9A9A;
  font-size: 12px;
  line-height: 1.4;
}

.builders_policy a {
  color: inherit;
  text-decoration: underline;
}

.builders_benefits,
.builders_steps {
  margin: 72px auto 0;
}

.builders_benefits h2,
.builders_steps h2 {
  margin: 0;
  color: var(--bd-text);
  font-size: clamp(24px, 2.4vw, 34px);
  font-weight: 800;
  line-height: 1.2;
}

.builders_benefits_grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 28px;
}

.builders_benefit_card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-height: 100%;
  padding: 22px 20px;
  border-radius: 14px;
  background: var(--bd-white);
  border: 1px solid #F0F0F0;
}

.builders_benefit_icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--bd-red);
  flex: 0 0 auto;
}

.builders_benefit_icon :deep(svg) {
  width: 22px;
  height: 22px;
}

.builders_benefit_card p {
  margin: 0;
  color: var(--bd-text);
  font-size: 15px;
  line-height: 1.4;
}

.builders_steps_row {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin-top: 28px;
  padding: 28px 8px;
  border-radius: 14px;
  background: var(--bd-white);
  border: 1px solid #F0F0F0;
}

.builders_step {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 8px 22px;
}

.builders_step + .builders_step {
  border-left: 1px solid var(--bd-line);
}

.builders_step_num {
  color: var(--bd-red);
  font-size: 42px;
  font-weight: 800;
  line-height: 1;
}

.builders_step p {
  margin: 0;
  max-width: 20ch;
  color: var(--bd-text);
  font-size: 15px;
  line-height: 1.4;
}

.page_editor_text {
  padding: 40px;
  background-color: #FFFFFF;
  margin: 40px auto;
  border-radius: 12px;
}

.page_editor_text :deep(h2) {
  font-size: 30px;
  font-weight: 700;
}

.page_editor_text :deep(p),
.page_editor_text :deep(ul),
.page_editor_text :deep(ol) {
  margin: 20px 0 0 0;
}

@media (max-width: 1100px) {
  .builders_hero {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 28px;
  }

  .builders_hero_title {
    max-width: none;
  }

  .builders_form {
    max-width: 420px;
  }

  .builders_steps_row {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .builders_step:nth-child(3),
  .builders_step:nth-child(4) {
    border-top: 1px solid var(--bd-line);
  }

  .builders_step:nth-child(odd) {
    border-left: none;
  }

  .builders_step:nth-child(even) {
    border-left: 1px solid var(--bd-line);
  }
}

@media (max-width: 900px) {
  .builders_features {
    grid-template-columns: 1fr;
  }

  .builders_feature {
    flex-direction: row;
    align-items: center;
  }

  .builders_benefits_grid {
    grid-template-columns: 1fr;
  }
}

@media (max-width: 720px) {
  .builders_hero_wrap {
    margin-top: 12px;
  }

  .builders_hero {
    background: transparent;
    border-radius: 0;
    padding: 8px 0 0;
    gap: 22px;
  }

  .builders_hero_title {
    font-size: 28px;
    text-transform: none;
  }

  .builders_features {
    gap: 10px;
    margin-top: 20px;
  }

  .builders_feature {
    padding: 14px 16px;
    background: #F3F3F3;
  }

  .builders_form {
    max-width: none;
  }

  .builders_form input[type="text"],
  .builders_form input[type="tel"],
  .builders_form input[type="email"],
  .builders_file {
    background: #F3F3F3;
    border-color: transparent;
  }

  .builders_benefits,
  .builders_steps {
    margin-top: 48px;
  }

  .builders_steps_row {
    grid-template-columns: 1fr;
    padding: 8px 0;
  }

  .builders_step {
    padding: 20px 24px;
  }

  .builders_step + .builders_step,
  .builders_step:nth-child(even),
  .builders_step:nth-child(3),
  .builders_step:nth-child(4) {
    border-left: none;
    border-top: 1px solid var(--bd-line);
  }

  .builders_step_num {
    font-size: 36px;
  }
}
</style>
