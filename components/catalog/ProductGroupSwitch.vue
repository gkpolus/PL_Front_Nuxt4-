<script setup lang="ts">
import { computed, reactive, ref, watch } from 'vue'
import { useRouter } from 'vue-router'

type GroupProductAttribute = {
  dynamic_parameter: string
  value: string | number | null
  unit?: string | null
  info?: {
    name?: string | null
  } | null
}

type GroupProduct = {
  id: number
  slug: string
  name: string
  attributes?: GroupProductAttribute[]
}

type GroupAttribute = {
  id: number
  dynamic_parameter: {
    name: string
  } | string
  value?: string | null
}

type Group = {
  group_attributes?: GroupAttribute[]
  products?: GroupProduct[]
}

const props = withDefaults(
  defineProps<{
    group: Group | null | undefined
    currentSlug: string | string[]
    /**
     * Список характеристик, по которым строим переключатели (как SWITCH_PROPS в бытовках).
     * Если не передан — берём все из group.group_attributes.
     */
    switchProps?: string[]
    /** Если false — только emit, без перехода на страницу товара */
    navigate?: boolean
    /** Сколько осей показывать до кнопки «Развернуть». 0 = все */
    maxVisible?: number
    /** Более плотные отступы (для модалки) */
    compact?: boolean
  }>(),
  {
    navigate: true,
    maxVisible: 0,
    compact: false,
  },
)

const emit = defineEmits<{
  change: [product: GroupProduct]
}>()

const router = useRouter()

const normalize = (s: unknown = '') =>
  String(s ?? '')
    .replace(/\u00A0/g, ' ')
    .replace(/[\u200B-\u200D\uFEFF]/g, '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .replace(/[.,]$/g, '')

const products = computed<GroupProduct[]>(() => props.group?.products || [])

type SwitchProp = { key: string; label: string }

const switchPropsResolved = computed<SwitchProp[]>(() => {
  // Явно переданные prop'ом названия — считаем, что это display-лейблы
  if (props.switchProps && props.switchProps.length) {
    return props.switchProps.map(label => ({
      key: normalize(label),
      label,
    }))
  }

  const attrs = props.group?.group_attributes || []
  const seen = new Set<string>()
  const list: SwitchProp[] = []

  attrs.forEach(a => {
    const label =
      typeof a.dynamic_parameter === 'string'
        ? a.dynamic_parameter
        : a.dynamic_parameter?.name
    if (!label) return
    const key = normalize(label)
    if (seen.has(key)) return
    seen.add(key)
    list.push({ key, label })
  })

  return list
})

const formatLabel = (label: string) => {
  if (!label) return ''
  return label.charAt(0).toUpperCase() + label.slice(1)
}

const currentSelection = reactive<Record<string, string | number | null>>({})

const productPropsMap = computed(() =>
  products.value.map(p => {
    const map: Record<string, string | number | null> = {}
    ;(p.attributes || []).forEach(attr => {
      if (!attr.dynamic_parameter) return
      const key = normalize(attr.dynamic_parameter)
      map[key] = attr.value
    })
    return {
      product: p,
      props: map,
    }
  }),
)

const initSelection = () => {
  const raw = props.currentSlug
  if (!raw) return

  const slug =
    typeof raw === 'string'
      ? raw
      : Array.isArray(raw)
        ? raw[0]
        : ''

  if (!slug) return

  const current = productPropsMap.value.find(entry => entry.product.slug === slug)
  if (!current) return

  switchPropsResolved.value.forEach(sp => {
    if (current.props[sp.key] != null) {
      currentSelection[sp.key] = current.props[sp.key]
    }
  })
}

watch(
  () => [props.group, props.currentSlug],
  () => {
    Object.keys(currentSelection).forEach(k => {
      delete currentSelection[k]
    })
    initSelection()
  },
  { immediate: true },
)

const params = computed<
  Record<string, { value: string | number | null; unit: string }[]>
>(() => {
  const result: Record<string, { value: string | number | null; unit: string }[]> =
    {}

  const byKey: Record<
    string,
    { seen: Set<string>; items: { value: string | number | null; unit: string }[] }
  > = {}

  switchPropsResolved.value.forEach(sp => {
    byKey[sp.key] = { seen: new Set(), items: [] }
  })

  products.value.forEach(p => {
    const attrs = p.attributes || []

    switchPropsResolved.value.forEach(sp => {
      const item = byKey[sp.key]
      if (!item) return

      const attr = attrs.find(a => normalize(a.dynamic_parameter) === sp.key)
      if (!attr) return

      const value = attr.value
      const unit = attr.info?.name || attr.unit || ''

      const uniqKey = `${normalize(value)}||${normalize(unit)}`
      if (item.seen.has(uniqKey)) return
      item.seen.add(uniqKey)
      item.items.push({ value, unit })
    })
  })

  Object.entries(byKey).forEach(([key, entry]) => {
    if (entry.items.length) {
      result[key] = entry.items
    }
  })

  return result
})

const expanded = ref(false)
const paramEntries = computed(() => Object.entries(params.value || {}))
const hasHiddenParams = computed(
  () => !!props.maxVisible && paramEntries.value.length > props.maxVisible,
)
const visibleParamEntries = computed(() => {
  if (!props.maxVisible || expanded.value) return paramEntries.value
  return paramEntries.value.slice(0, props.maxVisible)
})

watch(
  () => [props.group, props.currentSlug, props.maxVisible],
  () => {
    expanded.value = false
  },
)

function existsInGroup(propKey: string, value: string | number | null) {
  return productPropsMap.value.some(({ props }) => props[propKey] === value)
}

function isAvailable(propKey: string, value: string | number | null) {
  const order = switchPropsResolved.value
  const idx = order.findIndex(sp => sp.key === propKey)

  // если порядок не найден — считаем по старой простой логике
  if (idx === -1) {
    return productPropsMap.value.some(({ props }) =>
      order.every(sp => {
        if (sp.key === propKey) return props[sp.key] === value
        const sel = currentSelection[sp.key]
        if (sel == null) return true
        return props[sp.key] === sel
      }),
    )
  }

  return productPropsMap.value.some(({ props }) => {
    // Текущее значение должно совпасть
    if (props[propKey] !== value) return false

    // Для всех ПРЕДЫДУЩИХ параметров в порядке
    for (let i = 0; i < idx; i++) {
      const sp = order[i]
      const sel = currentSelection[sp.key]
      if (sel == null) continue
      if (props[sp.key] !== sel) return false
    }

    // Параметры правее текущего не участвуют в проверке доступности
    return true
  })
}

function findProductBySelection(
  selection: Record<string, string | number | null>,
) {
  return productPropsMap.value.find(({ props }) =>
    switchPropsResolved.value.every(sp => {
      const sel = selection[sp.key]
      if (sel == null) return true
      return props[sp.key] === sel
    }),
  )?.product
}

function select(propKey: string, value: string | number | null) {
  if (!existsInGroup(propKey, value)) return

  const nextSelection: Record<string, string | number | null> = {
    ...currentSelection,
    [propKey]: value,
  }

  let next = findProductBySelection(nextSelection)

  if (!next) {
    next = productPropsMap.value.find(({ props }) => props[propKey] === value)
      ?.product
  }

  if (!next) return

  const raw = props.currentSlug
  const currentSlug =
    typeof raw === 'string'
      ? raw
      : Array.isArray(raw)
        ? raw[0]
        : ''

  if (currentSlug && next.slug !== currentSlug) {
    emit('change', next)
    if (props.navigate !== false) {
      router.push(`/product/${next.slug}`)
    }
  }
}
</script>

<template>
  <div
    v-if="group && Object.keys(params)?.length"
    class="pgs"
    :class="{ 'pgs--compact': compact }"
  >
    <div
      v-for="[propKey, values] in visibleParamEntries"
      :key="propKey"
      class="pgs-row"
    >
      <div class="pgs-label">
        {{
          formatLabel(
            switchPropsResolved.find(sp => sp.key === propKey)?.label || propKey,
          )
        }}
      </div>

      <div class="pgs-options">
        <template
          v-for="option in values"
          :key="`${propKey}-${normalize(option.value)}-${normalize(option.unit)}`"
        >
          <button
            v-if="isAvailable(propKey, option.value)"
            type="button"
            class="pgs-option"
            :class="{
              'is-active': currentSelection[propKey] === option.value,
              'is-fallback': existsInGroup(propKey, option.value) && !isAvailable(propKey, option.value),
            }"
            :title="
              !isAvailable(propKey, option.value)
                ? 'Нет товара в таком сочетании'
                : ''
            "
            @click="select(propKey, option.value)"
          >
            {{ option.value }}<span v-if="option.unit">&nbsp;{{ option.unit }}</span>
          </button>
        </template>
      </div>
    </div>

    <button
      v-if="hasHiddenParams"
      type="button"
      class="pgs-toggle"
      @click="expanded = !expanded"
    >
      {{ expanded ? 'Свернуть' : `Развернуть ещё ${paramEntries.length - maxVisible}` }}
    </button>
  </div>
</template>

<style scoped>
.pgs {
  margin-top: 12px;
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.pgs--compact {
  margin-top: 8px;
  gap: 6px;
}

.pgs-row {
  padding-bottom: 8px;
  border-bottom: 1px solid #f0f0f0;
}

.pgs-row:last-of-type {
  border-bottom: 0;
  padding-bottom: 0;
}

.pgs--compact .pgs-row {
  padding-bottom: 6px;
}

.pgs-label {
  margin-bottom: 6px;
  font-size: 13px;
  font-weight: 600;
  color: #272727;
  line-height: 1.2;
}

.pgs--compact .pgs-label {
  margin-bottom: 4px;
  font-size: 12px;
}

.pgs-options {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}

.pgs-option {
  padding: 6px 10px;
  border: 1px solid #efefef;
  border-radius: 6px;
  background: #f3f4f6;
  color: #9ca3af;
  font-size: 12px;
  font-style: italic;
  line-height: 1.2;
  cursor: pointer;
  transition: border-color 0.15s ease, color 0.15s ease, background 0.15s ease;
}

.pgs-option.is-active {
  background: #272727;
  border-color: #272727;
  color: #fff;
  font-style: normal;
}

.pgs-option.is-fallback:not(.is-active) {
  font-style: italic;
}

.pgs-toggle {
  align-self: flex-start;
  margin-top: 2px;
  padding: 0;
  border: 0;
  background: transparent;
  color: #ce2e41;
  font-size: 13px;
  font-weight: 600;
  cursor: pointer;
}

.pgs-toggle:hover {
  text-decoration: underline;
}
</style>

