<template>
  <div class="calc-page">
    <div v-show="!ready" class="calc-fallback content">
      <nav class="calc-crumbs" aria-label="Хлебные крошки">
        <NuxtLink to="/">Главная</NuxtLink>
        <template v-if="page.slug">
          <span>/</span>
          <NuxtLink to="/kalkulyatory/">Калькуляторы</NuxtLink>
        </template>
      </nav>
      <h1>{{ page.h1 }}</h1>
      <p class="calc-intro">{{ page.intro }}</p>

      <div class="calc-status" role="status">
        <template v-if="failed">
          Не удалось загрузить калькулятор.
          <button type="button" @click="start">Повторить</button>
        </template>
        <template v-else>Загружаем калькулятор…</template>
      </div>

      <ul v-if="page.cards.length" class="calc-cards">
        <li v-for="card in page.cards" :key="card.path">
          <NuxtLink :to="card.path"><strong>{{ card.name }}</strong></NuxtLink>
          <p>{{ card.text }}</p>
        </li>
      </ul>
      <ul v-if="related.length" class="calc-related">
        <li v-for="item in related" :key="item.path"><NuxtLink :to="item.path">{{ item.name }}</NuxtLink></li>
      </ul>

      <section v-if="page.blocks.length || page.faq.length" class="calc-copy">
        <component :is="block[0]" v-for="(block, i) in page.blocks" :key="i">{{ block[1] }}</component>
        <template v-if="page.faq.length">
          <h2>{{ page.faqHeading }}</h2>
          <details v-for="(item, i) in page.faq" :key="i">
            <summary>{{ item[0] }}</summary>
            <p>{{ item[1] }}</p>
          </details>
        </template>
      </section>
    </div>
    <div ref="host" class="calc-host" :class="{ 'is-loading': !ready }"></div>
  </div>
</template>

<script setup lang="ts">
import { calculatorPages, findCalculatorPage, CALCULATOR_LIST_SLUG } from '~/shared/calculators'
import { mountCalculatorEngine } from '~/utils/calculatorEngine'

definePageMeta({ key: 'kalkulyatory' })

const route = useRoute()
const router = useRouter()
const slugOf = (value: unknown) => String(value || '')
const notFound = () => createError({ statusCode: 404, statusMessage: 'Страница не найдена', fatal: true })

const initial = findCalculatorPage(slugOf(route.params.slug))
if (!initial) throw notFound()
const page = shallowRef(initial)

const isList = computed(() => page.value.slug === CALCULATOR_LIST_SLUG)
const related = computed(() => {
  if (page.value.cards.length) return []
  if (!page.value.slug || isList.value) return calculatorPages.filter(p => p.index !== null)
  return calculatorPages.filter(p => p.slug && p.group === page.value.group && p.slug !== page.value.slug)
})

const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://gk-polus.ru').replace(/\/$/, '')
const canonical = computed(() => `${siteUrl}${page.value.path}`)
const title = computed(() => page.value.title)
const description = computed(() => page.value.description)

useSeoMeta({
  title,
  description,
  ogTitle: title,
  ogDescription: description,
  ogUrl: canonical,
  twitterTitle: title,
  twitterDescription: description,
  robots: computed(() => (isList.value ? 'noindex, follow' : 'index, follow')),
})
useHead(() => ({
  link: [
    { rel: 'canonical', href: canonical.value },
    { rel: 'stylesheet', href: '/calculators/engine/fonts.css?v=1' },
  ],
  script: page.value.faq.length
    ? [{
        key: 'calc-faq-jsonld',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: page.value.faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
        }).replace(/</g, '\\u003c'),
      }]
    : [],
}))

const host = ref<HTMLElement | null>(null)
const ready = ref(false)
const failed = ref(false)
let engine: { navigate: (path: string) => void } | null = null
let controller: AbortController | null = null
let requested = ''

function onRoute(path: string) {
  if (path === (requested || page.value.path)) return
  requested = path
  router.push({ path, query: route.query }).finally(() => {
    if (requested === path) requested = ''
  })
}

watch(() => route.path, (path) => {
  if (!path.startsWith('/kalkulyatory')) return
  const next = findCalculatorPage(slugOf(route.params.slug))
  if (!next) {
    showError(notFound())
    return
  }
  page.value = next
  if (!requested || requested === next.path) engine?.navigate(next.path)
})

async function start() {
  if (!host.value) return
  failed.value = false
  controller?.abort()
  controller = new AbortController()
  try {
    engine = await mountCalculatorEngine(host.value, {
      path: () => page.value.path,
      onRoute,
      open: path => router.push(path),
      signal: controller.signal,
    })
    if (engine) {
      engine.navigate(page.value.path)
      ready.value = true
    }
  } catch (error) {
    console.error(error)
    controller?.abort()
    failed.value = true
  }
}

onMounted(start)
onBeforeUnmount(() => {
  controller?.abort()
  engine = null
})
</script>

<style>
html.calc-overlay-open { overflow: hidden; }
</style>

<style scoped>
.calc-page { background: #fff; min-height: 60vh; }
.calc-host.is-loading { position: absolute; left: 0; right: 0; visibility: hidden; pointer-events: none; height: 0; overflow: hidden; }
.calc-fallback { padding: 28px 0 48px; color: #17191b; font-size: 16px; line-height: 1.45; }
.calc-crumbs { display: flex; gap: 8px; color: #60646a; font-size: 14px; margin-bottom: 16px; }
.calc-fallback h1 { font-size: clamp(26px, 3vw, 38px); font-weight: 700; line-height: 1.15; margin-bottom: 12px; }
.calc-intro { max-width: 880px; color: #555d65; }
.calc-status { margin: 20px 0; padding: 16px; background: #f3f4f4; border-radius: 12px; color: #60646a; }
.calc-status button { margin-left: 8px; padding: 8px 16px; background: #ffcd18; font-weight: 600; }
.calc-cards { display: grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 12px; }
.calc-cards li { display: block; padding: 16px; border: 1px solid #e2e3e4; border-radius: 14px; }
.calc-cards p { margin-top: 6px; font-size: 14px; color: #60646a; }
.calc-related { display: flex; flex-wrap: wrap; gap: 8px 18px; }
.calc-related a, .calc-cards a { text-decoration: underline; }
.calc-copy { max-width: 880px; margin-top: 32px; padding-top: 16px; border-top: 1px solid #ddd; }
.calc-copy h2 { font-size: 22px; font-weight: 700; margin: 18px 0 10px; }
.calc-copy h3 { font-size: 17px; font-weight: 700; margin: 16px 0 6px; }
.calc-copy p { margin: 6px 0 12px; }
.calc-copy details { border-bottom: 1px solid #ddd; padding: 12px 0; }
.calc-copy summary { cursor: pointer; font-weight: 600; }
</style>
