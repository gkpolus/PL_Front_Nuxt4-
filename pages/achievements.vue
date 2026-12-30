<template>
  <Head>
    <Title>ГК ПОЛЮС | Достижения и Благодарности</Title>
    <Meta name="description" content="Грамоты, сертификаты и благодарственные письма компании ГК Полюс." />
  </Head>

  <BreadCrabms class="content"></BreadCrabms>

  <div class="achievements_page">
    <section class="content achievements_hero">
      <div class="achievements_badge">
        <span class="achievements_badge_dot"></span>
        Наши достижения
      </div>

      <h1 class="achievements_title">
        Достижения и <span>благодарности</span>
      </h1>

      <p class="achievements_lead">
        Грамоты, сертификаты и благодарственные письма
      </p>

      <div class="achievements_features">
        <div class="achievements_feature">
          <span class="achievements_feature_icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 3L14.2 8.2L20 9L15.8 12.8L17 18.5L12 15.7L7 18.5L8.2 12.8L4 9L9.8 8.2L12 3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
            </svg>
          </span>
          <div class="achievements_feature_text">
            <b>Грамоты</b>
            <span>и награды</span>
          </div>
        </div>
        <div class="achievements_feature">
          <span class="achievements_feature_icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M7 3H14L18 7V21H7V3Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M14 3V7H18M9 12H15M9 16H13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </span>
          <div class="achievements_feature_text">
            <b>Сертификаты</b>
            <span>качества</span>
          </div>
        </div>
        <div class="achievements_feature">
          <span class="achievements_feature_icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M4 18V6H20V18H4Z" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>
              <path d="M8 10H16M8 14H13" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </span>
          <div class="achievements_feature_text">
            <b>Благодарности</b>
            <span>партнёров</span>
          </div>
        </div>
      </div>
    </section>

    <!-- <section class="content achievements_note_wrap">
      <div class="achievements_note">
        <span class="achievements_note_icon" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M7 3H14L18 7V21H7V3Z" stroke="white" stroke-width="1.7" stroke-linejoin="round"/>
            <path d="M14 3V7H18M9 12H15M9 16H13" stroke="white" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>
        </span>
        <p>
          Здесь собраны официальные документы, подтверждающие надёжность и репутацию компании
        </p>
      </div>
    </section> -->

    <section class="content achievements_body">
      <div class="achievements_tabs">
        <button
          type="button"
          class="achievements_tab"
          :class="{ active: filter === 'all' }"
          @click="filter = 'all'"
        >
          Все
        </button>
        <button
          type="button"
          class="achievements_tab"
          :class="{ active: filter === 'achievement' }"
          @click="filter = 'achievement'"
        >
          Достижения
        </button>
        <button
          type="button"
          class="achievements_tab"
          :class="{ active: filter === 'thanks' }"
          @click="filter = 'thanks'"
        >
          Благодарности
        </button>
      </div>

      <div v-if="pending" class="achievements_state">Загрузка...</div>
      <div v-else-if="!visibleItems.length" class="achievements_state">
        Пока нет опубликованных материалов
      </div>

      <div v-else class="achievements_groups">
        <article
          v-for="group in visibleGroups"
          :key="group.key"
          class="achievements_group"
        >
          <div class="achievements_group_head">
            <span>{{ group.title }}</span>
            <span class="achievements_group_count">{{ group.items.length }}</span>
          </div>

          <div class="achievements_list">
            <button
              v-for="item in group.items"
              :key="item.id"
              type="button"
              class="achievements_item"
              @click="openModal(item)"
            >
              <div class="achievements_item_preview">
                <img v-if="previewSrc(item)" :src="previewSrc(item)" :alt="item.title" />
                <div v-else class="achievements_item_fallback">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M20 2H8C6.9 2 6 2.9 6 4V16C6 17.1 6.9 18 8 18H20C21.1 18 22 17.1 22 16V4C22 2.9 21.1 2 20 2Z" stroke="#CE2E41" stroke-width="1.5"/>
                    <path d="M4 6H2V20C2 21.1 2.9 22 4 22H18V20H4V6Z" fill="#CE2E41"/>
                  </svg>
                  <span>{{ isPdf(item.file) ? 'PDF' : 'Файл' }}</span>
                </div>
              </div>
              <div class="achievements_item_meta">
                <span class="achievements_item_kind">
                  {{ item.kind === 'thanks' ? 'Благодарность' : 'Достижение' }}
                </span>
                <h2>{{ item.title }}</h2>
                <span class="achievements_item_open">Смотреть →</span>
              </div>
            </button>
          </div>
        </article>
      </div>
    </section>

    <Teleport to="body">
      <div
        v-if="activeItem"
        class="achievements_modal_backdrop"
        @click.self="closeModal"
      >
        <div
          class="achievements_modal"
          role="dialog"
          aria-modal="true"
          :aria-label="activeItem.title"
        >
          <div class="achievements_modal_head">
            <div>
              <span class="achievements_modal_kind">
                {{ activeItem.kind === 'thanks' ? 'Благодарность' : 'Достижение' }}
              </span>
              <h2>{{ activeItem.title }}</h2>
            </div>
            <button type="button" class="achievements_modal_close" aria-label="Закрыть" @click="closeModal">
              ×
            </button>
          </div>

          <div class="achievements_modal_body">
            <img
              v-if="modalIsImage"
              :src="modalSrc"
              :alt="activeItem.title"
              class="achievements_modal_image"
            >
            <iframe
              v-else-if="modalIsPdf"
              :src="modalSrc"
              class="achievements_modal_iframe"
              title="Просмотр документа"
            />
            <div v-else class="achievements_modal_fallback">
              <p>Предпросмотр этого файла недоступен</p>
              <a
                v-if="modalSrc"
                :href="modalSrc"
                target="_blank"
                rel="noopener noreferrer"
                class="achievements_modal_link"
              >
                Открыть файл
              </a>
            </div>
          </div>

          <div class="achievements_modal_foot" v-if="modalSrc">
            <a
              :href="modalSrc"
              target="_blank"
              rel="noopener noreferrer"
              class="achievements_modal_link"
            >
              Открыть в новой вкладке
            </a>
          </div>
        </div>
      </div>
    </Teleport>
  </div>
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'page',
  title: 'Достижения и Благодарности',
  description: 'Достижения и Благодарности',
  breadcrumbs: [
    {
      title: 'Достижения и Благодарности',
      url: '/achievements',
    },
  ],
  breadcrumbsTitle: 'Достижения и Благодарности',
  breadcrumbsDescription: 'Достижения и Благодарности',
})

import { computed, onBeforeUnmount, onMounted, ref } from 'vue'
import { apiConfig } from '~/api/api'

type AchievementItem = {
  id: number
  title: string
  kind: string
  file?: string | null
  image?: string | null
  position?: number
}

const filter = ref<'all' | 'achievement' | 'thanks'>('all')
const activeItem = ref<AchievementItem | null>(null)

const { data, pending } = await useAsyncData('achievements-page', async () => {
  try {
    const res = await $fetch(apiConfig.achievements, {
      params: { is_published: true },
    })
    return Array.isArray(res) ? res : (res as any)?.results || []
  } catch {
    return []
  }
})

const items = computed<AchievementItem[]>(() => (data.value as AchievementItem[]) || [])

const visibleItems = computed(() => {
  if (filter.value === 'all') return items.value
  return items.value.filter((i) => i.kind === filter.value)
})

const visibleGroups = computed(() => {
  const groups = [
    {
      key: 'achievement',
      title: 'Достижения и грамоты',
      items: visibleItems.value.filter((i) => i.kind !== 'thanks'),
    },
    {
      key: 'thanks',
      title: 'Благодарности',
      items: visibleItems.value.filter((i) => i.kind === 'thanks'),
    },
  ]
  return groups.filter((g) => g.items.length)
})

const isPdf = (url?: string | null) => !!url && /\.pdf($|\?)/i.test(url)
const isImageUrl = (url?: string | null) => !!url && /\.(jpe?g|png|webp|gif)($|\?)/i.test(url)

const previewSrc = (item: AchievementItem) => {
  if (item.image) return item.image
  if (isImageUrl(item.file)) return item.file || ''
  return ''
}

const modalSrc = computed(() => {
  const item = activeItem.value
  if (!item) return ''
  return item.file || item.image || ''
})

const modalIsImage = computed(() => {
  const item = activeItem.value
  if (!item) return false
  if (item.image && !item.file) return true
  return isImageUrl(modalSrc.value)
})

const modalIsPdf = computed(() => isPdf(modalSrc.value))

const openModal = (item: AchievementItem) => {
  activeItem.value = item
  if (import.meta.client) document.body.style.overflow = 'hidden'
}

const closeModal = () => {
  activeItem.value = null
  if (import.meta.client) document.body.style.overflow = ''
}

const onKeydown = (e: KeyboardEvent) => {
  if (e.key === 'Escape' && activeItem.value) closeModal()
}

onMounted(() => {
  if (import.meta.client) window.addEventListener('keydown', onKeydown)
})

onBeforeUnmount(() => {
  if (import.meta.client) {
    window.removeEventListener('keydown', onKeydown)
    document.body.style.overflow = ''
  }
})
</script>

<style scoped>
.achievements_page {
  --ac-red: #CE2E41;
  --ac-red-soft: #F8E9EB;
  --ac-text: #272727;
  --ac-muted: #5F5F5F;
  --ac-line: #E8E8E8;
  --ac-card: #F5F5F5;
  --ac-white: #FFFFFF;
  padding: 8px 0 80px;
}

.achievements_hero {
  padding-top: 12px;
}

.achievements_badge {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 12px;
  border-radius: 999px;
  background: var(--ac-red);
  color: var(--ac-white);
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  width: fit-content;
}

.achievements_badge_dot {
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--ac-white);
  flex: 0 0 auto;
}

.achievements_title {
  margin: 28px 0 0;
  max-width: 40ch;
  color: var(--ac-text);
  font-size: clamp(28px, 3.4vw, 44px);
  font-weight: 800;
  line-height: 1.12;
  text-transform: uppercase;
}

.achievements_title span {
  color: var(--ac-red);
}

.achievements_lead {
  margin: 18px 0 0;
  max-width: 54ch;
  color: var(--ac-muted);
  font-size: 17px;
  line-height: 1.45;
}

.achievements_features {
  display: flex;
  flex-wrap: wrap;
  gap: 18px 28px;
  margin-top: 28px;
}

.achievements_feature {
  display: flex;
  align-items: center;
  gap: 12px;
}

.achievements_feature_icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 42px;
  height: 42px;
  border-radius: 12px;
  background: var(--ac-red-soft);
  color: var(--ac-red);
  flex: 0 0 auto;
}

.achievements_feature_icon svg {
  width: 22px;
  height: 22px;
}

.achievements_feature_text {
  display: flex;
  flex-direction: column;
  gap: 2px;
}

.achievements_feature_text b {
  color: var(--ac-text);
  font-size: 15px;
  font-weight: 700;
  line-height: 1.2;
}

.achievements_feature_text span {
  color: var(--ac-muted);
  font-size: 13px;
  line-height: 1.3;
}

.achievements_note_wrap {
  margin-top: 40px;
  padding-top: 40px;
  border-top: 1px solid var(--ac-line);
}

.achievements_note {
  display: flex;
  align-items: flex-start;
  gap: 18px;
  padding: 20px;
  border-radius: 14px;
  background: var(--ac-card);
}

.achievements_note_icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 44px;
  height: 44px;
  border-radius: 10px;
  background: var(--ac-red);
  flex: 0 0 auto;
}

.achievements_note_icon svg {
  width: 24px;
  height: 24px;
}

.achievements_note p {
  margin: 0;
  color: var(--ac-text);
  font-size: 18px;
  font-weight: 600;
  line-height: 1.4;
}

.achievements_body {
  margin-top: 48px;
}

.achievements_tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 28px;
}

.achievements_tab {
  border: 1px solid var(--ac-line);
  background: var(--ac-white);
  color: var(--ac-text);
  padding: 10px 16px;
  border-radius: 999px;
  cursor: pointer;
  font: inherit;
  font-weight: 600;
  transition: border-color 0.15s ease, background 0.15s ease, color 0.15s ease;
}

.achievements_tab.active {
  border-color: var(--ac-red);
  background: var(--ac-red);
  color: var(--ac-white);
}

.achievements_state {
  padding: 24px 0 40px;
  color: var(--ac-muted);
  font-size: 16px;
}

.achievements_groups {
  display: flex;
  flex-direction: column;
  gap: 28px;
}

.achievements_group {
  background: var(--ac-white);
  border: 1px solid #F0F0F0;
  border-radius: 14px;
  padding: 24px 28px 28px;
}

.achievements_group_head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 18px;
}

.achievements_group_head span:first-child {
  color: var(--ac-text);
  font-size: 25px;
  font-weight: 700;
  line-height: 1.2;
}

.achievements_group_count {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 34px;
  height: 34px;
  padding: 0 10px;
  border-radius: 999px;
  background: var(--ac-red-soft);
  color: var(--ac-red);
  font-size: 14px;
  font-weight: 700;
}

.achievements_list {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 14px;
}

.achievements_item {
  display: flex;
  align-items: center;
  gap: 16px;
  width: 100%;
  padding: 14px 16px;
  border: none;
  border-radius: 12px;
  background: var(--ac-red-soft);
  text-align: left;
  text-decoration: none;
  color: inherit;
  cursor: pointer;
  font: inherit;
  transition: transform 0.15s ease, box-shadow 0.15s ease;
}

.achievements_item:hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px rgba(206, 46, 65, 0.12);
}

.achievements_item_preview {
  width: 72px;
  height: 96px;
  border-radius: 8px;
  overflow: hidden;
  background: var(--ac-white);
  flex: 0 0 auto;
  display: flex;
  align-items: center;
  justify-content: center;
}

.achievements_item_preview img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.achievements_item_fallback {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 6px;
  color: var(--ac-muted);
  font-size: 12px;
  font-weight: 600;
}

.achievements_item_meta {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.achievements_item_kind {
  color: var(--ac-red);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.04em;
}

.achievements_item_meta h2 {
  margin: 0;
  color: var(--ac-text);
  font-size: 16px;
  font-weight: 700;
  line-height: 1.3;
}

.achievements_item_open {
  margin-top: 4px;
  color: var(--ac-muted);
  font-size: 13px;
  font-weight: 500;
}

@media (max-width: 900px) {
  .achievements_list {
    grid-template-columns: 1fr;
  }

  .achievements_title {
    max-width: none;
  }
}

@media (max-width: 720px) {
  .achievements_page {
    padding-bottom: 48px;
  }

  .achievements_title {
    font-size: 28px;
    text-transform: none;
  }

  .achievements_note {
    padding: 18px;
    gap: 14px;
  }

  .achievements_note p {
    font-size: 16px;
  }

  .achievements_group {
    padding: 18px 16px 20px;
  }

  .achievements_group_head span:first-child {
    font-size: 20px;
  }

  .achievements_item {
    align-items: flex-start;
  }
}
</style>
