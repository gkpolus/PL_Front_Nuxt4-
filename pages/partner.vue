<template>
  <Head>
    <Title>ГК ПОЛЮС | Стань нашим партнёром — сотрудничество с производителями и поставщиками</Title>
    <Meta name="description" content="Мы открыты для сотрудничества с производителями, поставщиками материалов и подрядными организациями. Отправьте коммерческое предложение на info@gk-polus.ru." />
  </Head>

  <BreadCrabms class="content"></BreadCrabms>

  <div class="partner_page">
    <section class="content partner_hero">
      <div class="partner_badge">
        <span class="partner_badge_dot"></span>
        стань нашим партнёром
      </div>

      <h1 class="partner_title">
        Мы <span>открыты для сотрудничества</span> с производителями, поставщиками материалов и подрядными организациями.
      </h1>
    </section>

    <section class="content partner_howto">
      <h2>Для начала работы необходимо:</h2>

      <div class="partner_steps">
        <article class="partner_step">
          <span class="partner_step_num">01</span>
          <p>
            Отправить коммерческое предложение на нашу электронную почту:
            <a href="mailto:info@gk-polus.ru">info@gk-polus.ru</a>
          </p>
        </article>
        <article class="partner_step">
          <span class="partner_step_num">02</span>
          <p>
            В письме укажите: наименование организации, ИНН, контактное лицо, перечень предлагаемых товаров/услуг и ссылку на прайс-лист.
          </p>
        </article>
        <article class="partner_step">
          <span class="partner_step_num">03</span>
          <p>
            Наши специалисты рассмотрят предложение и свяжутся с вами для уточнения деталей в течение
            <b>3–5 рабочих дней</b>.
          </p>
        </article>
      </div>
    </section>

    <section class="content partner_note_wrap">
      <div class="partner_note">
        <span class="partner_note_icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 3H14L18 7V21H7V3Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/>
            <path d="M14 3V7H18M9 12H15M9 16H13" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <p>
          Мы заинтересованы в долгосрочных партнерских отношениях и рассматриваем как крупных федеральных игроков, так и локальных производителей.
        </p>
      </div>
    </section>

    <section v-if="hasPageContent" class="content partner_editor">
      <EditorJsRenderer :content="pageContent"></EditorJsRenderer>
    </section>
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

import { apiConfig } from '~/api/api'
import { editorHasText, loadEditorPage } from '~/utils/infoPage'
import { readNuxtPayload } from '~/utils/catalogPage'

const { data: editorPage } = await useAsyncData(
  'partner-page',
  () => loadEditorPage(apiConfig.partner),
  { getCachedData: readNuxtPayload },
)
const pageContent = computed(() => editorPage.value?.content ?? null)
const hasPageContent = computed(() => editorHasText(pageContent.value))
</script>

<style scoped>
.partner_page {
  --pt-red: #CE2E41;
  --pt-red-soft: #F8E9EB;
  --pt-text: #272727;
  --pt-muted: #5F5F5F;
  --pt-line: #E8E8E8;
  --pt-card: #F5F5F5;
  --pt-white: #FFFFFF;
  padding: 8px 0 80px;
}

.partner_hero {
  padding-top: 12px;
}

.partner_badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: 999px;
  background: var(--pt-red);
  color: var(--pt-white);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  width: fit-content;
}

.partner_badge_dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--pt-white);
  flex: 0 0 auto;
}

.partner_title {
  margin: 28px 0 0;
  max-width: 40ch;
  color: var(--pt-text);
  font-size: clamp(28px, 3.4vw, 44px);
  font-weight: 800;
  line-height: 1.12;
  text-transform: uppercase;
}

.partner_title span {
  color: var(--pt-red);
}

.partner_howto {
  margin-top: 48px;
  padding-top: 40px;
  border-top: 1px solid var(--pt-line);
}

.partner_howto h2 {
  margin: 0;
  color: var(--pt-text);
  font-size: clamp(22px, 2.2vw, 30px);
  font-weight: 800;
  line-height: 1.25;
}

.partner_steps {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 0;
  margin-top: 28px;
}

.partner_step {
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 0 28px;
}

.partner_step:first-child {
  padding-left: 0;
}

.partner_step:last-child {
  padding-right: 0;
}

.partner_step + .partner_step {
  border-left: 1px solid var(--pt-line);
}

.partner_step_num {
  color: var(--pt-red);
  font-size: 42px;
  font-weight: 800;
  line-height: 1;
}

.partner_step p {
  margin: 0;
  max-width: 28ch;
  color: var(--pt-text);
  font-size: 16px;
  line-height: 1.45;
}

.partner_step a {
  color: var(--pt-red);
  font-weight: 700;
  text-decoration: none;
}

.partner_step a:hover {
  text-decoration: underline;
}

.partner_step b {
  font-weight: 700;
}

.partner_note_wrap {
  margin-top: 40px;
  padding-top: 40px;
  border-top: 1px solid var(--pt-line);
}

.partner_note {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 20px 0px 20px 0px;
  border-radius: 14px;
  background: var(--pt-card);
}

.partner_note_icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--pt-red);
  flex: 0 0 auto;
}

.partner_note_icon svg {
  width: 24px;
  height: 24px;
}

.partner_note p {
  margin: 0;
  color: var(--pt-text);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
}

.partner_editor {
  margin-top: 40px;
  padding: 40px;
  border-radius: 14px;
  background: var(--pt-white);
  border: 1px solid #F0F0F0;
}

.partner_editor :deep(h2) {
  font-size: 28px;
  font-weight: 700;
}

.partner_editor :deep(p),
.partner_editor :deep(ul),
.partner_editor :deep(ol) {
  margin: 16px 0 0;
}

@media (max-width: 900px) {
  .partner_title {
    max-width: none;
  }

  .partner_steps {
    grid-template-columns: 1fr;
    gap: 0;
  }

  .partner_step,
  .partner_step:first-child,
  .partner_step:last-child {
    padding: 22px 0;
  }

  .partner_step + .partner_step {
    border-left: none;
    border-top: 1px solid var(--pt-line);
  }

  .partner_step p {
    max-width: none;
  }
}

@media (max-width: 720px) {
  .partner_page {
    padding-bottom: 48px;
  }

  .partner_title {
    font-size: 28px;
    text-transform: none;
  }

  .partner_howto {
    margin-top: 32px;
    padding-top: 28px;
  }

  .partner_step_num {
    font-size: 36px;
  }

  .partner_note {
    padding: 20px;
    gap: 14px;
  }

  .partner_note p {
    font-size: 16px;
  }

  .partner_editor {
    padding: 24px 20px;
  }
}
</style>
