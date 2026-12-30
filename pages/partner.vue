<template>
  <Head>
    <Title>Партнёрам ГК ПОЛЮС — сотрудничество с поставщиками, агентами и производителями</Title>
    <Meta name="description" content="Сотрудничество с ГК ПОЛЮС для поставщиков, агентов и производителей стройматериалов." />
  </Head>

  <BreadCrabms class="content"></BreadCrabms>

  <div class="partner-page">
    <div class="content partner-wrap">
      <header class="intro">
        <div class="kicker">Сотрудничество</div>
        <h1>Партнёрам <span>ГК ПОЛЮС</span></h1>
        <p>Производите или поставляете стройматериалы? Мы расширяем базу партнёров и открыты к прямому сотрудничеству. Мы заинтересованы в долгосрочных партнерских отношениях и рассматриваем как крупных федеральных игроков, так и локальных производителей.</p>
      </header>

      <nav class="mobile-partner-nav" aria-label="Перейти к формату сотрудничества">
        <a href="#supplier">Поставщикам <span aria-hidden="true">↓</span></a>
        <a href="#agent">Агентам <span aria-hidden="true">↓</span></a>
        <a href="#manufacturer">Производителям <span aria-hidden="true">↓</span></a>
        <a href="#crossmarketing">Смежному бизнесу <span aria-hidden="true">↓</span></a>
      </nav>

      <div class="section-head"><h2>Выберите свой формат сотрудничества</h2></div>

      <section class="partners" aria-label="Форматы сотрудничества">
        <article
          v-for="card in cards"
          :id="card.id"
          :key="card.id"
          class="partner"
          tabindex="-1"
          :aria-labelledby="`title-${card.id}`"
        >
          <header class="partner-head">
            <div class="eyebrow"><span class="number">{{ card.num }}</span>{{ card.eyebrow }}</div>
            <h2 :id="`title-${card.id}`">{{ card.title }}</h2>
          </header>
          <figure class="visual">
            <img :src="card.image" width="768" height="768" :alt="card.alt">
          </figure>
          <div class="role">
            <h3>Ваша роль</h3>
            <p>{{ card.role }}</p>
          </div>
          <section class="detail offer">
            <h3>Что вы можете предложить</h3>
            <p>{{ card.offer }}</p>
          </section>
          <section class="detail expect">
            <h3>Что мы ждём от партнёра</h3>
            <p>{{ card.expect }}</p>
          </section>
          <section class="detail needs">
            <h3>Что прислать для начала</h3>
            <p>{{ card.needs }}</p>
          </section>
          <section class="detail benefit">
            <h3>Что даёт ГК ПОЛЮС</h3>
            <p>{{ card.benefit }}</p>
          </section>
          <div class="partner-contact">
            <span class="contact-label">Обсудить условия и заключить договор</span>
            <button
              type="button"
              class="button"
              :data-partner="card.id"
              aria-haspopup="dialog"
              aria-controls="partner-dialog"
              @click="openForm(card.id)"
            >
              {{ card.cta }}
              <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </button>
          </div>
        </article>
      </section>

      <section class="process" aria-labelledby="process-title">
        <div class="process-heading">
          <h2 id="process-title">Как начать сотрудничество</h2>
          <span>От первого письма до совместной работы</span>
        </div>
        <ol class="steps">
          <li>
            <div class="step-top">
              <span class="step-icon">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/></svg>
              </span>
              <span class="step-num">01</span>
            </div>
            <h3>Отправьте предложение</h3>
            <a class="step-email" href="mailto:info@gk-polus.ru">info@gk-polus.ru</a>
            <p>Выберите свой формат сотрудничества и напишите нам на электронную почту.</p>
          </li>
          <li>
            <div class="step-top">
              <span class="step-icon">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11a8 8 0 0 1-8 8H7l-4 3V7a4 4 0 0 1 4-4h6a8 8 0 0 1 8 8Z"/><path d="M7 8h9M7 12h7"/></svg>
              </span>
              <span class="step-num">02</span>
            </div>
            <h3>Обсудите условия</h3>
            <p>Наши специалисты рассмотрят предложение и свяжутся с вами для уточнения деталей.</p>
          </li>
          <li>
            <div class="step-top">
              <span class="step-icon">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5"/></svg>
              </span>
              <span class="step-num">03</span>
            </div>
            <h3>Оформите договор</h3>
            <p>Согласуйте условия сотрудничества и оформите договор.</p>
          </li>
          <li>
            <div class="step-top">
              <span class="step-icon">
                <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 18V6l15 6-15 6Z"/></svg>
              </span>
              <span class="step-num">04</span>
            </div>
            <h3>Начните работу</h3>
            <p>После подписания договора приступайте к работе в согласованном формате.</p>
          </li>
        </ol>
        <p class="response">
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11a8 8 0 0 1-8 8H7l-4 3V7a4 4 0 0 1 4-4h6a8 8 0 0 1 8 8Z"/><path d="M7 8h9M7 12h7"/></svg>
          <span>Для поставщиков: наши специалисты рассмотрят предложение и свяжутся с вами для уточнения деталей в течение <strong>3–5 рабочих дней.</strong></span>
        </p>
      </section>

      <aside class="closing">
        <div>
          <h2>Начнём с вашего предложения</h2>
          <p>Для обсуждения сотрудничества и заключения договора напишите нам.</p>
        </div>
        <a href="mailto:info@gk-polus.ru">
          info@gk-polus.ru
          <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg>
        </a>
      </aside>

      <section v-if="hasPageContent" class="partner-editor">
        <EditorJsRenderer :content="pageContent"></EditorJsRenderer>
      </section>
    </div>

    <dialog
      id="partner-dialog"
      ref="dialogRef"
      aria-labelledby="partner-form-title"
      aria-describedby="partner-form-description"
      @click="onDialogClick"
      @close="onDialogClose"
    >
      <button class="dialog-close" type="button" aria-label="Закрыть форму" @click="closeForm">
        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" aria-hidden="true">
          <path d="m5 5 14 14M19 5 5 19" />
        </svg>
      </button>
      <div class="partner-form-shell">
        <div class="form-heading">
          <span class="form-heading-icon">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9zM14 3v6h6M8 13h8M8 17h5"/></svg>
          </span>
          <div>
            <h2 id="partner-form-title">{{ formConfig.title }}</h2>
            <p id="partner-form-description">{{ formConfig.description }}</p>
          </div>
        </div>

        <form class="partner-form" @submit.prevent="submitForm">
          <input v-model="form.name" name="name" autocomplete="name" aria-label="Ваше имя" placeholder="Ваше имя" required>
          <input v-model="form.phone" name="phone" type="tel" autocomplete="tel" aria-label="Телефон" placeholder="Телефон" required>
          <input v-model="form.email" name="email" type="email" autocomplete="email" aria-label="Рабочая почта" placeholder="Рабочая почта" required>

          <div v-if="showCompanyFields" class="form-columns">
            <input v-model="form.company" name="company" autocomplete="organization" aria-label="Наименование организации" placeholder="Организация">
            <input v-model="form.inn" name="inn" inputmode="numeric" aria-label="ИНН" placeholder="ИНН">
          </div>

          <div v-if="isCross" class="form-columns">
            <input v-model="form.company" name="cross_company" autocomplete="organization" aria-label="Название компании" placeholder="Название компании">
            <input v-model="form.website" name="website" type="url" inputmode="url" aria-label="Сайт компании" placeholder="Сайт компании">
          </div>

          <input
            v-if="isAgent"
            v-model="form.region"
            name="region"
            autocomplete="address-level1"
            aria-label="Регион работы"
            placeholder="Регион работы"
          >

          <label class="description-label" for="partner-proposal">{{ formConfig.label }}</label>
          <textarea
            id="partner-proposal"
            v-model="form.proposal"
            name="proposal"
            :placeholder="formConfig.placeholder"
            required
          ></textarea>

          <label class="attachment">
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m20 11-8 8a6 6 0 0 1-8.5-8.5L13 1a4 4 0 0 1 5.7 5.7L9 16.4a2 2 0 0 1-2.8-2.8L15 4.8"/></svg>
            <span>{{ fileLabel }}</span>
            <input
              ref="fileRef"
              name="attachment"
              type="file"
              aria-label="Прикрепить файл"
              accept=".pdf,.doc,.docx,.xls,.xlsx,.jpg,.jpeg,.png,.webp,.zip,.txt"
              @change="onFileChange"
            >
          </label>

          <button type="submit" class="button form-submit" :disabled="submitting">
            <span>{{ submitting ? 'Отправляем…' : formConfig.submit }}</span>
            <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 5 7 7-7 7"/></svg>
          </button>
          <p class="form-consent">
            Нажимая кнопку, вы соглашаетесь с
            <a href="/personal_data_processing_policy.pdf" target="_blank" rel="noopener">политикой обработки персональных данных.</a>
          </p>
        </form>
      </div>
    </dialog>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'page',
  title: 'Стань нашим партнёром',
  description: 'Стань нашим партнёром',
  breadcrumbs: [
    {
      title: 'Стань нашим партнёром',
      url: '/partner'
    }
  ],
  breadcrumbsTitle: 'Стань нашим партнёром',
  breadcrumbsDescription: 'Стань нашим партнёром'
})

import axios from 'axios'
import { apiConfig } from '~/api/api'
import { editorHasText, loadEditorPage } from '~/utils/infoPage'
import { readNuxtPayload } from '~/utils/catalogPage'

type PartnerRole = 'supplier' | 'agent' | 'manufacturer' | 'crossmarketing'

const { data: editorPage } = await useAsyncData(
  'partner-page',
  () => loadEditorPage(apiConfig.partner),
  { getCachedData: readNuxtPayload },
)
const pageContent = computed(() => editorPage.value?.content ?? null)
const hasPageContent = computed(() => editorHasText(pageContent.value))

const cards = [
  {
    id: 'supplier' as const,
    num: '01',
    eyebrow: 'Поставка стройматериалов',
    title: 'Поставщикам',
    image: '/partner/supplier.png',
    alt: 'Иконка поставок — грузовик с товарами',
    role: 'Поставляете стройматериалы? Мы расширяем базу партнёров и открыты к прямому сотрудничеству.',
    offer: 'Предложите свой ассортимент стройматериалов и условия поставки.',
    expect: 'Мы заинтересованы в долгосрочных стабильных поставках.',
    needs: 'Наименование организации, ИНН, контактное лицо, перечень предлагаемых товаров/услуг и ссылку на прайс-лист.',
    benefit: 'Берём на себя логистику и транспортный электронный документооборот. Работаем по договору, соблюдаем сроки оплаты.',
    cta: 'Предложить поставки',
  },
  {
    id: 'agent' as const,
    num: '02',
    eyebrow: 'Привлечение покупателей',
    title: 'Агентам',
    image: '/partner/agent.png',
    alt: 'Иконка агента',
    role: 'Работаете со строительными компаниями, подрядчиками или снабженцами?',
    offer: 'Продавайте им стройматериалы из нашего каталога — от утеплителей и гидроизоляции до фанеры и пиломатериалов.',
    expect: 'Привлекайте покупателей, консультируйте их по ассортименту, оплате и поставке, сопровождайте сделки.',
    needs: 'Имя, контакты и регион. Расскажите, с какими покупателями вы работаете.',
    benefit: 'ГК ПОЛЮС выплачивает агентское вознаграждение на условиях договора.',
    cta: 'Стать агентом',
  },
  {
    id: 'manufacturer' as const,
    num: '03',
    eyebrow: 'Прямые поставки с производства',
    title: 'Производителям',
    image: '/partner/manufacturer.png',
    alt: 'Иконка производителя — завод',
    role: 'Производите стройматериалы? Рассматриваем как крупных федеральных игроков, так и локальных производителей.',
    offer: 'Предложите стройматериалы собственного производства и условия прямых поставок.',
    expect: 'Мы заинтересованы в долгосрочных партнёрских отношениях и стабильных поставках.',
    needs: 'Наименование организации, ИНН, контактное лицо, перечень предлагаемых товаров/услуг и ссылку на прайс-лист.',
    benefit: 'Берём на себя логистику и транспортный электронный документооборот. Работаем по договору, соблюдаем сроки оплаты.',
    cta: 'Предложить продукцию',
  },
  {
    id: 'crossmarketing' as const,
    num: '04',
    eyebrow: 'Кросс-маркетинг',
    title: 'Смежному бизнесу',
    image: '/partner/crossmarketing.png',
    alt: 'Иконка смежного бизнеса — две бытовки и рукопожатие',
    role: 'Вашему бизнесу нужны те же клиенты, что и нам? Объединим усилия через взаимные рекомендации и рекламу.',
    offer: 'Рекомендуйте наши стройматериалы своим клиентам, а мы расскажем о вас своим. Формат обсудим вместе: взаимные рекомендации, совместные предложения и акции, упоминания друг о друге на сайтах, в рассылках и соцсетях.',
    expect: 'Пересечение целевой аудитории и готовность к взаимной рекламе на равных условиях. Важно, чтобы ваши продукт или услуга были надёжными: мы будем рекомендовать вас своим клиентам.',
    needs: 'Название компании, сайт, контактное лицо, описание ваших клиентов и идею, как мы могли бы продвигать друг друга.',
    benefit: 'Расскажем о вас нашим клиентам и откроем доступ к новой аудитории без затрат на рекламу. Работаем по договору и заранее согласуем формат сотрудничества.',
    cta: 'Предложить сотрудничество',
  },
]

const configurations: Record<PartnerRole, {
  title: string
  description: string
  label: string
  placeholder: string
  attachment: string
  submit: string
  ticketName: string
}> = {
  supplier: {
    title: 'Станьте поставщиком ГК\u00A0ПОЛЮС',
    description: 'Расскажите, какие стройматериалы вы поставляете. Прикрепите коммерческое предложение или прайс-лист.',
    label: 'Какие материалы вы предлагаете',
    placeholder: 'Укажите ассортимент, условия поставки и ссылку на прайс-лист.',
    attachment: 'Прикрепить КП или прайс-лист',
    submit: 'Отправить предложение',
    ticketName: 'Партнёрам: поставщик',
  },
  agent: {
    title: 'Станьте агентом ГК\u00A0ПОЛЮС',
    description: 'Расскажите, с какими покупателями вы работаете и в каком регионе хотите продавать стройматериалы.',
    label: 'Расскажите о вашей работе с покупателями',
    placeholder: 'С какими компаниями вы работаете? Какой опыт продаж стройматериалов у вас есть?',
    attachment: 'Прикрепить файл',
    submit: 'Отправить заявку',
    ticketName: 'Партнёрам: агент',
  },
  manufacturer: {
    title: 'Предложите продукцию ГК\u00A0ПОЛЮС',
    description: 'Расскажите о вашей продукции и условиях прямых поставок. Прикрепите коммерческое предложение или прайс-лист.',
    label: 'Какую продукцию вы производите',
    placeholder: 'Укажите продукцию, условия прямых поставок и ссылку на прайс-лист.',
    attachment: 'Прикрепить КП или прайс-лист',
    submit: 'Отправить предложение',
    ticketName: 'Партнёрам: производитель',
  },
  crossmarketing: {
    title: 'Станьте партнёром по кросс-маркетингу',
    description: 'Расскажите о вашей компании и клиентах. Предложите формат взаимного продвижения.',
    label: 'Расскажите о вашем бизнесе и идее сотрудничества',
    placeholder: 'Чем вы занимаетесь, кто ваши клиенты и как мы можем продвигать друг друга?',
    attachment: 'Прикрепить презентацию или файл',
    submit: 'Отправить предложение',
    ticketName: 'Партнёрам: кросс-маркетинг',
  },
}

const dialogRef = ref<HTMLDialogElement | null>(null)
const fileRef = ref<HTMLInputElement | null>(null)
const opener = ref<HTMLElement | null>(null)
const role = ref<PartnerRole>('supplier')
const selectedFile = ref<File | null>(null)
const submitting = ref(false)
const requestKey = createRequestKey()

const form = reactive({
  name: '',
  phone: '',
  email: '',
  company: '',
  inn: '',
  website: '',
  region: '',
  proposal: '',
})

const formConfig = computed(() => configurations[role.value])
const isAgent = computed(() => role.value === 'agent')
const isCross = computed(() => role.value === 'crossmarketing')
const showCompanyFields = computed(() => role.value === 'supplier' || role.value === 'manufacturer')
const fileLabel = computed(() => selectedFile.value?.name || formConfig.value.attachment)

function resetForm() {
  form.name = ''
  form.phone = ''
  form.email = ''
  form.company = ''
  form.inn = ''
  form.website = ''
  form.region = ''
  form.proposal = ''
  selectedFile.value = null
  if (fileRef.value) fileRef.value.value = ''
}

function openForm(nextRole: PartnerRole) {
  role.value = nextRole
  resetForm()
  opener.value = document.activeElement as HTMLElement | null
  dialogRef.value?.showModal()
  nextTick(() => {
    const nameInput = dialogRef.value?.querySelector<HTMLInputElement>('input[name="name"]')
    nameInput?.focus({ preventScroll: true })
  })
}

function closeForm() {
  dialogRef.value?.close()
}

function onDialogClose() {
  opener.value?.focus({ preventScroll: true })
}

function onDialogClick(event: MouseEvent) {
  const dialog = dialogRef.value
  if (!dialog || event.target !== dialog) return
  const rect = dialog.getBoundingClientRect()
  if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
    dialog.close()
  }
}

function onFileChange(event: Event) {
  const input = event.target as HTMLInputElement
  selectedFile.value = input.files?.[0] || null
}

function buildText() {
  const lines = [
    `Формат: ${cards.find(card => card.id === role.value)?.title || role.value}`,
    form.company ? `Компания: ${form.company}` : '',
    form.inn ? `ИНН: ${form.inn}` : '',
    form.website ? `Сайт: ${form.website}` : '',
    form.region ? `Регион: ${form.region}` : '',
    form.proposal,
  ]
  return lines.filter(Boolean).join('\n')
}

async function submitForm() {
  if (missingRequired([form.name, form.phone, form.email, form.proposal])) {
    alert('Заполните обязательные поля')
    return
  }
  if (invalidPhone(form.phone)) {
    alert('Укажите телефон: не меньше 10 цифр, без букв')
    return
  }
  if (!beginTicketSubmit()) return
  submitting.value = true
  try {
    const formData = new FormData()
    formData.append('user_name', form.name)
    formData.append('phone', form.phone)
    formData.append('email', form.email)
    formData.append('communication_method', 'Телефон')
    formData.append('page', window.location.href)
    formData.append('ticket_name', formConfig.value.ticketName)
    formData.append('text', buildText())
    formData.append('request_key', requestKey)
    if (form.inn) formData.append('inn', form.inn)
    if (form.region) formData.append('user_address', form.region)
    if (selectedFile.value) formData.append('files', selectedFile.value)

    const response = await axios.post(apiConfig.tickets_all, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    })
    if (response.status === 200 || response.status === 201) {
      closeForm()
      navigateTo('/pay-finish')
    }
  } catch (error: any) {
    const message = error?.response?.data?.error || 'Ошибка при отправке формы. Попробуйте позже.'
    alert(message)
  } finally {
    submitting.value = false
    endTicketSubmit()
  }
}
</script>

<style scoped>
.partner-page {
  --red: #CE2E41;
  --text: #272727;
  --muted: #6F6F6F;
  --bg: #F5F5F5;
  --pink: #F8E9EB;
  --line: #E8E8E8;
  color: var(--text);
  font-size: 16px;
  line-height: 1.48;
}

.partner-wrap {
  padding-bottom: 24px;
}

.intro {
  padding: 28px 0;
}

.kicker {
  display: flex;
  align-items: center;
  gap: 9px;
  color: var(--red);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 1.6px;
  text-transform: uppercase;
  margin-bottom: 15px;
}

.kicker::before {
  content: "";
  width: 22px;
  height: 2px;
  background: var(--red);
}

.intro h1 {
  font-size: 40px;
  line-height: 1.12;
  font-weight: 700;
  letter-spacing: -.8px;
  margin: 0 0 18px;
}

.intro h1 span {
  color: var(--red);
}

.intro p {
  max-width: 910px;
  margin: 0;
  color: #565656;
  font-size: 17px;
  line-height: 1.52;
}

.section-head {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 0 0 18px;
}

.section-head h2 {
  margin: 0;
  font-size: 19px;
  line-height: 1.3;
  font-weight: 500;
}

.section-head::after {
  content: "";
  height: 1px;
  background: #ddd;
  flex: 1;
}

.partners {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 16px;
  align-items: stretch;
}

.partner {
  display: grid;
  grid-template-rows: auto auto auto auto auto auto 1fr auto;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 16px;
  overflow: hidden;
  scroll-margin-top: 16px;
}

.partner-head {
  padding: 20px 20px 12px;
}

.eyebrow {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  color: var(--muted);
  line-height: 1.3;
  margin-bottom: 12px;
}

.number {
  font-size: 12px;
  font-weight: 500;
  color: var(--red);
  border: 1px solid #e9c5ca;
  border-radius: 50%;
  width: 26px;
  height: 26px;
  flex-shrink: 0;
  display: grid;
  place-items: center;
}

.partner h2 {
  margin: 0;
  font-size: clamp(22px, 1.7vw, 28px);
  line-height: 1.18;
  letter-spacing: -.5px;
}

.visual {
  position: relative;
  display: block;
  height: 134px;
  margin: 0 14px 16px;
  overflow: hidden;
  clip-path: inset(0 0 18px 0);
}

.visual img {
  position: absolute;
  display: block;
  max-width: none;
  object-fit: contain;
}

#supplier .visual img { width: 138px; height: 138px; left: -9px; top: -5px; }
#agent .visual img { width: 137px; height: 137px; left: -23px; top: 1px; }
#manufacturer .visual img { width: 176px; height: 176px; left: -35px; top: -30px; }
#crossmarketing .visual img { width: 180px; height: 180px; left: -8px; top: -30px; }

.icon {
  width: 22px;
  height: 22px;
  flex-shrink: 0;
  vertical-align: middle;
}

.role,
.detail {
  margin: 0 20px;
}

.role {
  padding: 0 0 14px;
}

.role h3,
.detail h3 {
  margin: 0 0 8px;
  font-size: 18px;
  line-height: 1.3;
  font-weight: 700;
}

.role p,
.detail p {
  margin: 0;
  font-size: 15px;
  line-height: 1.48;
}

.detail {
  padding: 14px 0;
  border-top: 1px solid var(--line);
}

.benefit {
  padding-bottom: 16px;
}

.partner-contact {
  padding: 17px 20px 18px;
  background: var(--pink);
  display: flex;
  flex-direction: column;
  gap: 9px;
}

.contact-label {
  font-size: 13px;
  color: #7b4d54;
  line-height: 1.4;
}

.button {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  min-height: 50px;
  width: 100%;
  padding: 13px 18px;
  background: var(--red);
  color: #fff;
  border: 0;
  border-radius: 9px !important;
  text-decoration: none;
  font-weight: 500;
  font-size: 15px;
  line-height: 1.3;
  text-align: left;
  cursor: pointer;
}

.button:hover {
  background: #b82235;
  opacity: 1;
}

.process {
  padding: 40px 0 0;
}

.process-heading {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  gap: 24px;
  margin-bottom: 24px;
}

.process h2 {
  margin: 0;
  font-size: 30px;
  line-height: 1.2;
  letter-spacing: -.4px;
}

.process-heading > span {
  font-size: 14px;
  color: var(--muted);
}

.steps {
  list-style: none !important;
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0;
  margin: 0;
  padding: 0;
  background: #fff;
  border: 1px solid var(--line);
  border-radius: 14px;
}

.steps li {
  display: block;
  padding: 25px 22px 28px;
  list-style: none !important;
}

.steps li + li {
  border-left: 1px solid var(--line);
}

.step-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 18px;
}

.step-icon {
  display: grid;
  place-items: center;
  background: var(--pink);
  color: var(--red);
  width: 44px;
  height: 44px;
  border-radius: 12px;
}

.step-icon .icon {
  width: 24px;
  height: 24px;
  margin: 0;
}

.step-num {
  font-size: 14px;
  color: #a2a2a2;
}

.steps h3 {
  margin: 0 0 10px;
  font-size: 18px;
  line-height: 1.25;
  font-weight: 500;
}

.steps p {
  margin: 0;
  font-size: 15px;
  color: #656565;
  line-height: 1.48;
}

.step-email {
  display: inline-block;
  margin: -1px 0 10px;
  color: var(--red);
  font-size: 16px;
  line-height: 1.4;
}

.response {
  display: flex;
  align-items: flex-start;
  gap: 12px;
  margin: 0;
  padding: 18px 2px;
  color: var(--muted);
  font-size: 14px;
}

.response strong {
  font-weight: 500;
  color: var(--text);
}

.response .icon {
  width: 20px;
  height: 20px;
  color: var(--red);
  margin: 0;
}

.closing {
  margin: 27px 0 48px;
  border-top: 1px solid #dcdcdc;
  padding-top: 29px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 35px;
}

.closing h2 {
  margin: 0 0 8px;
  font-size: 24px;
  line-height: 1.25;
}

.closing p {
  margin: 0;
  color: var(--muted);
  font-size: 15px;
}

.closing > a {
  display: flex;
  align-items: center;
  gap: 14px;
  color: var(--red);
  font-size: 22px;
  text-decoration: none;
  white-space: nowrap;
}

.closing > a .icon {
  width: 26px;
  height: 26px;
}

.partner-editor {
  margin: 0 0 40px;
  padding: 32px;
  border-radius: 14px;
  background: #fff;
  border: 1px solid #F0F0F0;
}

.mobile-partner-nav {
  display: none;
}

#partner-dialog {
  border: 0;
  padding: 0;
  width: min(660px, calc(100% - 40px));
  max-width: none;
  max-height: calc(100dvh - 40px);
  margin: auto;
  border-radius: 28px;
  background: #fff;
  color: var(--text);
  box-shadow: 0 24px 90px #0002;
  overflow: hidden;
  overscroll-behavior: contain;
}

#partner-dialog::backdrop {
  background: rgba(39, 39, 39, .38);
  backdrop-filter: blur(4px);
}

.partner-form-shell {
  padding: 32px;
  position: relative;
  max-height: calc(100dvh - 40px);
  overflow-y: auto;
  overscroll-behavior: contain;
}

.dialog-close {
  position: absolute;
  right: 18px;
  top: 18px;
  z-index: 2;
  width: 42px;
  height: 42px;
  border: 1.5px solid #d7d7d7;
  border-radius: 50% !important;
  background: #fff;
  display: grid;
  place-items: center;
  cursor: pointer;
  color: #111;
}

.dialog-close .icon {
  width: 25px;
  height: 25px;
}

.dialog-close:hover {
  background: var(--bg);
  opacity: 1;
}

.form-heading {
  display: grid;
  grid-template-columns: 58px minmax(0, 1fr);
  gap: 20px;
  padding-right: 35px;
  align-items: start;
  margin-bottom: 22px;
}

.form-heading-icon {
  width: 58px;
  height: 58px;
  display: grid;
  place-items: center;
  background: var(--pink);
  color: var(--red);
  border-radius: 16px;
  margin-top: 3px;
}

.form-heading-icon .icon {
  width: 31px;
  height: 31px;
}

.form-heading h2 {
  margin: 0 0 12px;
  font-size: 29px;
  line-height: 1.16;
  letter-spacing: -.4px;
  font-weight: 700;
}

.form-heading p {
  margin: 0;
  font-size: 17px;
  line-height: 1.45;
  color: #5b5b5b;
}

.partner-form {
  display: grid;
  gap: 12px;
}

.partner-form input:not([type=file]),
.partner-form textarea {
  width: 100%;
  min-width: 0;
  border: 1.5px solid #d5d5d5;
  border-radius: 15px;
  padding: 14px 19px;
  color: var(--text);
  background: white;
  font: inherit;
  font-size: 18px;
  line-height: 1.4;
  outline: none;
}

.partner-form input:not([type=file]) {
  height: 54px;
}

.partner-form input:focus,
.partner-form textarea:focus {
  border-color: var(--red);
  box-shadow: 0 0 0 3px #CE2E4112;
}

.form-columns {
  display: grid;
  grid-template-columns: 1.35fr 1fr;
  gap: 12px;
}

.partner-form .description-label {
  display: block;
  font-weight: 700;
  font-size: 18px;
  line-height: 1.3;
  margin: 6px 0 -2px;
}

.partner-form textarea {
  height: 112px;
  min-height: 95px;
  resize: vertical;
}

.attachment {
  position: relative;
  display: flex;
  align-items: center;
  gap: 14px;
  min-height: 56px;
  border: 1.5px solid #d5d5d5;
  border-radius: 18px;
  color: #777;
  padding: 14px 20px;
  cursor: pointer;
  font-size: 18px;
  font-weight: 500;
  overflow: hidden;
}

.attachment:hover {
  border-color: #aaa;
  background: #fafafa;
}

.attachment .icon {
  width: 26px;
  height: 26px;
}

.attachment input {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  cursor: pointer;
}

.form-submit {
  border-radius: 999px !important;
  min-height: 58px;
  justify-content: center;
  position: relative;
  font-size: 20px;
  margin-top: 4px;
  padding: 15px 50px;
}

.form-submit:disabled {
  opacity: .7;
  cursor: wait;
}

.form-submit .icon {
  position: absolute;
  right: 29px;
  width: 25px;
  height: 25px;
}

.form-consent {
  margin: 4px 0 0;
  font-size: 14px;
  line-height: 1.45;
  color: #6f6f6f;
}

.form-consent a {
  text-decoration: underline;
  text-underline-offset: 2px;
}

@media (min-width: 901px) and (max-width: 1199px) {
  .partners {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 900px) {
  .intro h1 {
    font-size: 34px;
  }

  .intro h1 span {
    display: inline-block;
    white-space: nowrap;
  }

  .mobile-partner-nav {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    margin: 0 0 24px;
  }

  .mobile-partner-nav a {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 9px;
    min-height: 44px;
    padding: 10px 14px;
    border: 1px solid #d8c0c4;
    border-radius: 10px;
    color: var(--red);
    background: #fff;
    text-decoration: none;
    font-size: 15px;
    line-height: 1.35;
    font-weight: 500;
  }

  .partners {
    grid-template-columns: 1fr;
  }

  .partner {
    display: block;
  }

  .partner-head,
  .role,
  .detail,
  .partner-contact {
    padding-left: 21px;
    padding-right: 21px;
  }

  .role,
  .detail {
    margin-left: 0;
    margin-right: 0;
  }

  .visual {
    margin: 0 21px 16px;
  }

  .process-heading {
    display: block;
  }

  .process-heading > span {
    display: block;
    margin-top: 10px;
  }

  .steps {
    grid-template-columns: 1fr 1fr;
  }

  .steps li:nth-child(3) {
    border-left: 0;
    border-top: 1px solid var(--line);
  }

  .steps li:nth-child(4) {
    border-top: 1px solid var(--line);
  }

  .closing {
    align-items: flex-start;
    flex-direction: column;
    gap: 20px;
  }
}

@media (max-width: 600px) {
  .intro h1 {
    font-size: 30px;
  }

  .steps {
    grid-template-columns: 1fr;
  }

  .steps li + li {
    border-left: 0;
    border-top: 1px solid var(--line);
  }

  #partner-dialog {
    width: calc(100% - 24px);
    max-height: calc(100dvh - 24px);
    border-radius: 22px;
  }

  .partner-form-shell {
    padding: 25px 20px;
    max-height: calc(100dvh - 24px);
  }

  .form-heading {
    grid-template-columns: 44px minmax(0, 1fr);
    gap: 12px;
    padding-right: 34px;
  }

  .form-heading-icon {
    width: 44px;
    height: 44px;
    border-radius: 12px;
  }

  .form-heading h2 {
    font-size: 24px;
  }

  .form-heading p,
  .partner-form input:not([type=file]),
  .partner-form textarea,
  .attachment {
    font-size: 16px;
  }

  .form-columns {
    grid-template-columns: 1fr;
  }

  .form-submit {
    font-size: 18px;
  }

  .dialog-close {
    width: 44px;
    height: 44px;
    right: 10px;
    top: 10px;
  }
}
</style>
