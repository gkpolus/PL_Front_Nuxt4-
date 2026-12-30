<script setup lang="ts">
import { computed } from 'vue'
import { useRouter } from 'vue-router'

type Variant = {
  value: string | number | null
  unit: string | null
  param_id: number
  is_current: boolean
  available: boolean
  title: string
  product_id?: number
  product_slug?: string
  product_name?: string
  product_article?: string
  url?: string
  is_fallback?: boolean
}

type GroupNavigation = Record<string, Variant[]>

const props = defineProps<{
  groupNavigation: GroupNavigation
}>()

const router = useRouter()

// Мапа для красивых заголовков (опционально)
const paramLabels: Record<string, string> = {
  'размер': 'Размер',
  'толщина': 'Толщина',
  'ширина': 'Ширина',
  'длина': 'Длина',
  'цвет': 'Цвет',
}

const normalizedGroups = computed(() => {
  if (!props.groupNavigation) return []
  return Object.entries(props.groupNavigation).map(([key, variants]) => {
    const label = paramLabels[key] || (key.charAt(0).toUpperCase() + key.slice(1))
    return {
      key,
      label,
      variants,
    }
  })
})

const onClickVariant = (variant: Variant) => {
  if (!variant.url) return
  // Если это текущий вариант — ничего не делаем
  if (variant.is_current) return

  // Переходим по урлу из бэка
  router.push(variant.url)
}
</script>

<template>
  <div v-if="normalizedGroups.length" class="space-y-4">
    <div
      v-for="group in normalizedGroups"
      :key="group.key"
      class="border-b border-gray-100 pb-3 last:border-b-0"
    >
      <div class="text-sm font-medium text-gray-800 mb-2">
        {{ group.label }}
      </div>

      <div class="flex flex-wrap gap-2">
        <button
          v-for="variant in group.variants"
          :key="`${variant.param_id}-${variant.value}`"
          type="button"
          class="px-3 py-1.5 rounded-md text-xs border transition
            focus:outline-none focus:ring-2 focus:ring-offset-1
            disabled:cursor-not-allowed"
            :style="
            variant.is_current
            ? 'background-color: #272727;'
            : ''
            "
          :class="[
            // Текущий вариант
            variant.is_current
              ? 'bg-blue-600 text-white border-blue-600'
              : '',
            // Доступен, но не текущий
            !variant.is_current && variant.available
              ? 'bg-white text-gray-900 border-gray-300 hover:border-blue-500 hover:text-blue-600'
              : '',
            // Недоступная комбинация — серый
            !variant.available
              ? 'bg-gray-100 text-gray-400 border-gray-200 hover:border-gray-300'
              : '',
            // Fallback можно дополнительно подчеркнуть
            variant.is_fallback && !variant.available
              ? 'italic'
              : ''
          ]"
          :title="!variant.available
            ? 'Нет товара в таком сочетании'
            : (variant.is_fallback ? 'Переход к ближайшему варианту' : '')"
          @click="onClickVariant(variant)"
        >
          {{ variant.title }}
        </button>
      </div>
    </div>
  </div>
</template>

<style scoped>
/* Можно добавить лёгкий tooltip-эффект через title, либо позже прикрутить библиотеку */
</style>