<template>
  <Head>
    <Title>ГК ПОЛЮС | Оптовые цены на стройматериалы для строителей и подрядчиков</Title>
    <Meta name="description" content="Зарегистрируйтесь и получите оптовые цены. Официальный дистрибьютор строительных материалов с прямыми поставками с заводов." />
  </Head>

  <BreadCrabms class="content"></BreadCrabms>

  <div class="wholesale_page">
    <section class="content wholesale_hero_wrap">
      <div class="wholesale_hero">
        <div class="wholesale_hero_main">
          <div class="wholesale_badge">
            <span class="wholesale_badge_dot"></span>
            для оптовых клиентов
          </div>

          <h1 class="wholesale_hero_title wholesale_hero_title--desktop">
            Зарегистрируйтесь и получите
            <span>оптовые цены</span>
          </h1>
          <h1 class="wholesale_hero_title wholesale_hero_title--mobile">
            Подберём всё под смету, привезём точно в срок и
            <span>не дадим бригаде простаивать.</span>
          </h1>

          <p class="wholesale_hero_lead wholesale_hero_lead--desktop">
            Официальный дистрибьютор строительных материалов. Откройте доступ к ценам для строителей, прорабов и подрядчиков.
          </p>
          <p class="wholesale_hero_lead wholesale_hero_lead--mobile">
            Работаем с прорабами, подрядчиками и застройщиками.
          </p>

          <div class="wholesale_features">
            <div class="wholesale_feature">
              <span class="wholesale_feature_icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 20V9.5L8 7V5H16V7L21 9.5V20H3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <path d="M8 20V14H16V20" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <path d="M10 8H14M10 11H14" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
              </span>
              <div class="wholesale_feature_text">
                <b class="wholesale_feature_title--desktop">Прямые поставки</b>
                <b class="wholesale_feature_title--mobile">Работаем с заводами</b>
                <span class="wholesale_feature_sub--desktop">С заводов-производителей</span>
                <span class="wholesale_feature_sub--mobile">производителями</span>
              </div>
            </div>
            <div class="wholesale_feature">
              <span class="wholesale_feature_icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M4 20V8H20V20" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <path d="M2 20H22" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                  <path d="M8 8V5H16V8" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <path d="M9 12H11M13 12H15M9 15H11M13 15H15" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
                </svg>
              </span>
              <div class="wholesale_feature_text">
                <b>Свой склад</b>
                <span>Собственная логистика</span>
              </div>
            </div>
            <div class="wholesale_feature">
              <span class="wholesale_feature_icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 16V10H14V16" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <path d="M14 12H18L21 15V16H14V12Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
                  <circle cx="7" cy="17.5" r="1.5" stroke="currentColor" stroke-width="1.6"/>
                  <circle cx="17" cy="17.5" r="1.5" stroke="currentColor" stroke-width="1.6"/>
                </svg>
              </span>
              <div class="wholesale_feature_text">
                <b>Доставка</b>
                <span>По всей России</span>
              </div>
            </div>
          </div>
        </div>

        <form class="wholesale_form" @submit.prevent="submitForm">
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

          <button class="wholesale_submit" type="submit" :disabled="submitting">
            <span class="wholesale_submit_desktop">Получить оптовые цены</span>
            <span class="wholesale_submit_mobile">Прислать смету / Получить расчёт под объект</span>
            <svg width="14" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <path d="M3.5 10.59L8.08 6L3.5 1.41L4.91 0L10.91 6L4.91 12L3.5 10.59Z" fill="white"/>
            </svg>
          </button>

          <p class="wholesale_policy">
            Нажимая кнопку, вы соглашаетесь с
            <NuxtLink to="/privacy-policy">политикой обработки персональных данных</NuxtLink>
          </p>

          <p class="wholesale_login" v-if="!isAuthenticated">
            Уже есть аккаунт?
            <button type="button" @click="openAuth">Войти</button>
          </p>
        </form>
      </div>
    </section>

    <section class="content wholesale_benefits">
      <h2>Почему выгодно работать с нами как оптовику</h2>
      <div class="wholesale_benefits_grid">
        <article
          v-for="(item, index) in benefits"
          :key="index"
          class="wholesale_benefit_card"
        >
          <span class="wholesale_benefit_icon" aria-hidden="true" v-html="item.icon"></span>
          <p>{{ item.text }}</p>
        </article>
      </div>
    </section>

    <section class="content wholesale_steps">
      <h2>Как стать партнёром</h2>
      <div class="wholesale_steps_row">
        <article
          v-for="(step, index) in steps"
          :key="index"
          class="wholesale_step"
        >
          <span class="wholesale_step_num">{{ step.num }}</span>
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
  title: 'Оптовым покупателям',
  description: 'Оптовым покупателям',
  breadcrumbs: [
    {
      title: 'Оптовым покупателям',
      url: '/wholesale'
    }
  ],
  breadcrumbsTitle: 'Оптовым покупателям',
  breadcrumbsDescription: 'Оптовым покупателям'
})

import { useAuthStore } from '@/stores/auth'
import { apiConfig } from '~/api/api'
import { editorHasText, loadEditorPage } from '~/utils/infoPage'
import { readNuxtPayload } from '~/utils/catalogPage'
import axios from 'axios'

const store = useAuthStore()
const { categories, isAuthenticated, auth_form } = storeToRefs(store)

const email = ref('')
const user_name = ref('')
const phone = ref('')
const submitting = ref(false)
const requestKey = createRequestKey()

const { data: editorPage } = await useAsyncData(
  'wholesale-page',
  () => loadEditorPage(apiConfig.wholesale),
  { getCachedData: readNuxtPayload },
)
const pageContent = computed(() => editorPage.value?.content ?? null)
const hasPageContent = computed(() => editorHasText(pageContent.value))

const benefits = [
  {
    text: 'Прогрессивная система скидок — чем больше объём и оборот, тем ниже цена.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4 19V5M4 19H20M7 15L11 10L14 13L19 7" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    text: 'Дилерский прайс и возможность работать с собственной наценкой.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 3H14L18 7V21H7V3Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 3V7H18M9 11H15M9 15H15" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    text: 'Прямые поставки с заводов.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M3 20V9.5L8 7V5H16V7L21 9.5V20H3Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/><path d="M8 20V14H16V20" stroke="white" stroke-width="1.7" stroke-linejoin="round"/></svg>`
  },
  {
    text: 'Полный пакет документов, ЭДО и возврат НДС — удобно для вашей бухгалтерии и клиентов.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7 3H14L18 7V21H7V3Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/><path d="M14 3V7H18M9 12L11 14L15 10" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  },
  {
    text: 'Персональный менеджер, который знает специфику оптовых закупок и поможет с аналогами.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="8" r="3.2" stroke="white" stroke-width="1.7"/><path d="M5.5 19C6.8 15.9 9.1 14.5 12 14.5C14.9 14.5 17.2 15.9 18.5 19" stroke="white" stroke-width="1.7" stroke-linecap="round"/></svg>`
  },
  {
    text: 'Аккредитация и опыт участия в тендерах.',
    icon: `<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 3L14.5 8.2L20.2 9L16.1 13L17.1 18.7L12 16L6.9 18.7L7.9 13L3.8 9L9.5 8.2L12 3Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/></svg>`
  },
]

const steps = [
  { num: '01', text: 'Оставьте заявку или напишите нам.' },
  { num: '02', text: 'Получите индивидуальные условия и дилерский прайс.' },
  { num: '03', text: 'Сделайте первую поставку и начните зарабатывать.' },
]

function openAuth() {
  auth_form.value = true
}

async function submitForm() {
  if (missingRequired([user_name.value, phone.value])) {
    alert('Заполните обязательные поля')
    return
  }
  if (!beginTicketSubmit()) return
  submitting.value = true
  try {
    const response = await axios.post(apiConfig.tickets_all, {
      phone: phone.value,
      communication_method: 'Телефон',
      user_name: user_name.value,
      email: email.value,
      text: 'Заявка на оптовые цены со страницы /wholesale',
      page: window.location.href,
      ticket_name: 'Оптовая продажа стройматериалов Оптовым покупателям',
      request_key: requestKey,
    })
    if (response.status === 201) {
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
.wholesale_page {
  --ws-red: #CE2E41;
  --ws-red-soft: #F8E9EB;
  --ws-text: #272727;
  --ws-muted: #6F6F6F;
  --ws-line: #E8E8E8;
  --ws-card: #F5F5F5;
  --ws-white: #FFFFFF;
  padding-bottom: 40px;
}

.wholesale_hero_wrap {
  margin: 20px auto 0;
}

.wholesale_hero {
  display: grid;
  grid-template-columns: minmax(0, 1.35fr) minmax(280px, 360px);
  gap: 48px;
  align-items: start;
  background: var(--ws-card);
  border-radius: 16px;
  padding: 40px 44px;
  padding: 20px 0px 0px 0px; 
}

.wholesale_badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: 999px;
  background: var(--ws-red-soft);
  color: var(--ws-red);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  width: fit-content;
}

.wholesale_badge_dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ws-red);
  flex: 0 0 auto;
}

.wholesale_hero_title {
  margin: 18px 0 0;
  color: var(--ws-text);
  font-size: clamp(28px, 3.2vw, 42px);
  font-weight: 800;
  line-height: 1.15;
  text-transform: uppercase;
  max-width: 16ch;
}

.wholesale_hero_title span {
  color: var(--ws-red);
}

.wholesale_hero_title--mobile,
.wholesale_hero_lead--mobile,
.wholesale_feature_title--mobile,
.wholesale_feature_sub--mobile,
.wholesale_submit_mobile {
  display: none;
}

.wholesale_hero_lead {
  margin: 16px 0 0;
  max-width: 42ch;
  color: var(--ws-muted);
  font-size: 16px;
  line-height: 1.45;
}

.wholesale_features {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
  margin-top: 28px;
}

.wholesale_feature {
  display: flex;
  flex-direction: column;
  gap: 12px;
  min-height: 100%;
  padding: 16px;
  border-radius: 12px;
  background: var(--ws-white);
}

.wholesale_feature_icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 10px;
  background: var(--ws-red-soft);
  color: var(--ws-red);
}

.wholesale_feature_icon svg {
  width: 20px;
  height: 20px;
}

.wholesale_feature_text {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.wholesale_feature_text b {
  color: var(--ws-text);
  font-size: 14px;
  font-weight: 700;
  line-height: 1.25;
}

.wholesale_feature_text span {
  color: var(--ws-muted);
  font-size: 13px;
  line-height: 1.3;
}

.wholesale_form {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding-top: 8px;
}

.wholesale_form input {
  width: 100%;
  height: 52px;
  padding: 0 16px;
  border: 1px solid #DDDDDD;
  border-radius: 12px;
  background: var(--ws-white);
  color: var(--ws-text);
  font-size: 15px;
  outline: none;
  transition: border-color 0.15s ease;
}

.wholesale_form input:focus {
  border-color: #C9C9C9;
}

.wholesale_form input::placeholder {
  color: #9A9A9A;
}

.wholesale_submit {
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
  background: var(--ws-red);
  color: var(--ws-white);
  font-size: 16px;
  font-weight: 700;
  cursor: pointer;
  box-shadow: 0 10px 24px rgba(206, 46, 65, 0.28);
  transition: transform 0.15s ease, box-shadow 0.15s ease, opacity 0.15s ease;
}

.wholesale_submit:hover:not(:disabled) {
  transform: translateY(-1px);
  box-shadow: 0 12px 28px rgba(206, 46, 65, 0.34);
}

.wholesale_submit:disabled {
  opacity: 0.7;
  cursor: wait;
}

.wholesale_policy {
  margin: 4px 0 0;
  color: #9A9A9A;
  font-size: 12px;
  line-height: 1.4;
}

.wholesale_policy a {
  color: inherit;
  text-decoration: underline;
}

.wholesale_login {
  margin: 8px 0 0;
  color: var(--ws-muted);
  font-size: 14px;
  text-align: right;
}

.wholesale_login button {
  border: none;
  background: none;
  color: var(--ws-red);
  font: inherit;
  font-weight: 700;
  cursor: pointer;
  padding: 0;
}

.wholesale_benefits,
.wholesale_steps {
  margin: 72px auto 0;
}

.wholesale_benefits h2,
.wholesale_steps h2 {
  margin: 0;
  color: var(--ws-text);
  font-size: clamp(24px, 2.4vw, 34px);
  font-weight: 800;
  line-height: 1.2;
}

.wholesale_benefits_grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 16px;
  margin-top: 28px;
}

.wholesale_benefit_card {
  display: flex;
  align-items: flex-start;
  gap: 14px;
  min-height: 100%;
  padding: 22px 20px;
  border-radius: 14px;
  background: var(--ws-white);
  box-shadow: 0 1px 0 rgba(0, 0, 0, 0.02);
  border: 1px solid #F0F0F0;
}

.wholesale_benefit_icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 10px;
  background: var(--ws-red);
  flex: 0 0 auto;
}

.wholesale_benefit_icon :deep(svg) {
  width: 22px;
  height: 22px;
}

.wholesale_benefit_card p {
  margin: 0;
  color: var(--ws-text);
  font-size: 15px;
  line-height: 1.4;
}

.wholesale_steps_row {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  margin-top: 28px;
  padding: 28px 8px;
  border-radius: 14px;
  background: var(--ws-white);
  border: 1px solid #F0F0F0;
}

.wholesale_step {
  display: flex;
  flex-direction: column;
  gap: 14px;
  padding: 8px 28px;
}

.wholesale_step + .wholesale_step {
  border-left: 1px solid var(--ws-line);
}

.wholesale_step_num {
  color: var(--ws-red);
  font-size: 42px;
  font-weight: 800;
  line-height: 1;
}

.wholesale_step p {
  margin: 0;
  max-width: 22ch;
  color: var(--ws-text);
  font-size: 16px;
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
  .wholesale_hero {
    grid-template-columns: 1fr;
    gap: 28px;
    padding: 28px;
  }

  .wholesale_hero_title {
    max-width: none;
  }

  .wholesale_form {
    max-width: 420px;
  }
}

@media (max-width: 900px) {
  .wholesale_features {
    grid-template-columns: 1fr;
  }

  .wholesale_feature {
    flex-direction: row;
    align-items: center;
  }

  .wholesale_benefits_grid {
    grid-template-columns: 1fr;
  }

  .wholesale_steps_row {
    grid-template-columns: 1fr;
    gap: 0;
    padding: 8px 0;
  }

  .wholesale_step {
    padding: 20px 24px;
  }

  .wholesale_step + .wholesale_step {
    border-left: none;
    border-top: 1px solid var(--ws-line);
  }
}

@media (max-width: 720px) {
  .wholesale_hero_wrap {
    margin-top: 12px;
  }

  .wholesale_hero {
    background: transparent;
    border-radius: 0;
    padding: 8px 0 0;
    gap: 22px;
  }

  .wholesale_hero_title--desktop,
  .wholesale_hero_lead--desktop,
  .wholesale_feature_title--desktop,
  .wholesale_feature_sub--desktop,
  .wholesale_submit_desktop,
  .wholesale_login {
    display: none;
  }

  .wholesale_hero_title--mobile,
  .wholesale_hero_lead--mobile,
  .wholesale_feature_title--mobile,
  .wholesale_feature_sub--mobile,
  .wholesale_submit_mobile {
    display: block;
  }

  .wholesale_hero_title {
    font-size: 28px;
    text-transform: none;
    max-width: none;
  }

  .wholesale_hero_lead {
    font-size: 15px;
  }

  .wholesale_features {
    gap: 10px;
    margin-top: 20px;
  }

  .wholesale_feature {
    padding: 14px 16px;
    background: #F3F3F3;
  }

  .wholesale_form {
    max-width: none;
  }

  .wholesale_form input {
    background: #F3F3F3;
    border-color: transparent;
  }

  .wholesale_benefits,
  .wholesale_steps {
    margin-top: 48px;
  }

  .wholesale_benefit_card {
    padding: 18px 16px;
  }

  .wholesale_step_num {
    font-size: 36px;
  }
}
</style>
