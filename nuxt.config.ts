// import Aura from '@primevue/themes/aura';
// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  // Keep Nuxt 3 flat structure (do not require app/ directory)
  srcDir: '.',
  dir: {
    app: 'app',
  },
  app: {
     router: {
      options: {
        scrollBehavior(to, from, savedPosition) {
          // если есть сохранённая позиция (навигация назад/вперёд) — восстанавливаем
          if (savedPosition) return savedPosition
          // иначе — наверх
          return { top: 0 }
        }
      }
    },
    head: {
      title: 'ГК ПОЛЮС | Стройматериалы по оптовым ценам', // и бытовки для длительного проживания.
      lang: 'ru',
      meta: [
        { name: 'description', content: 'Строительные материалы оптом: прямые поставки от производителей, доставка по России.' },
        { name: 'author', content: 'Главный разработчик (Фронтенд, Бэкенд) — Бойко Артём Вячеславович (BOICH), карточка https://artem.boich.org, Компания BOICH: https://boich.org' },
        { name: 'theme-color', content: '#CE2E41' },
        { name: 'msapplication-TileColor', content: '#ffffff' },
        { name: 'msapplication-config', content: '/browserconfig.xml' },
        { property: 'og:site_name', content: 'ГК ПОЛЮС' },
        { property: 'og:locale', content: 'ru_RU' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: 'ГК ПОЛЮС | Стройматериалы по оптовым ценам' },
        { property: 'og:description', content: 'Строительные материалы оптом: прямые поставки от производителей, доставка по России.' },
        { property: 'og:image', content: 'https://gk-polus.ru/og-image.png' },
        { property: 'og:image:alt', content: 'ГК ПОЛЮС — строительные материалы оптом' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: 'ГК ПОЛЮС | Стройматериалы по оптовым ценам' },
        { name: 'twitter:description', content: 'Строительные материалы оптом: прямые поставки от производителей, доставка по России.' },
        { name: 'twitter:image', content: 'https://gk-polus.ru/og-image.png' },
      ],
      link: [
        { rel: 'icon', type: 'image/x-icon', href: '/favicon.ico' },
        { rel: 'icon', type: 'image/png', sizes: '32x32', href: '/favicon-32x32.png' },
        { rel: 'icon', type: 'image/png', sizes: '96x96', href: '/favicon-96x96.png' },
        { rel: 'apple-touch-icon', sizes: '180x180', href: '/apple-icon-180x180.png' },
        { rel: 'manifest', href: '/manifest.json' },
      ],
    },
  },
  compatibilityDate: '2026-07-17',
  devtools: { enabled: false },
  hooks: {
    'app:resolve'(app) {
      app.plugins = app.plugins.filter((plugin) => (
        !plugin.src.includes('lptracker')
        && !plugin.src.includes('yandex-metrika')
        && !plugin.src.includes('bitrix24')
      ))
    },
  },
  ssr: true,
  components: true,
  build: {
    transpile: ['proxima-vue'],
  },
  // build: {
  //   transpile: ['vite-svg-loader'],
  // },
  // vite: {
  //   plugins: [
  //     // другие плагины
  //     require('vite-svg-loader')(),
  //   ],
  //   server: {
  //     // Отключить предупреждения
  //     strictPort: false,
  //     watch: {
  //       usePolling: true,
  //     },
  //   },
  // },

  modules: [
    ['vue3-carousel-nuxt', { prefix: 'Vue3' }],
    'maz-ui/nuxt',
    '@storefront-ui/nuxt',
    '@pinia/nuxt',
    '@primevue/nuxt-module',
  ],
  css: [
    '@/assets/css/stylesheet.css',
    '@/assets/css/style.css',
  ],
  mazUi: {
    injectComponents: true,
    injectCss: true,
    injectAos: {
      injectCss: true,
    },
    injectUseToast: false,
    injectUseDialog: false,
    installVClickOutside: false,
    injectUseThemeHandler: true,
    devtools: false,
  },
  // primevue: {
  //     options: {
  //         theme: {
  //             preset: 'Aura'
  //         }
  //     }
  // },
  routeRules: {
    '/bitovki': { redirect: { to: '/catalog', statusCode: 301 } },
    '/bitovki/**': { redirect: { to: '/catalog', statusCode: 301 } },
    '/bitovka/**': { redirect: { to: '/catalog', statusCode: 301 } },
    '/sitemap.xml': { swr: 300 },
    // Готовый HTML карточки. Короткий кэш, чтобы робот не ждал API на каждом заходе.
    '/product/**': { swr: 600 },
    // Корень не кэшируем: на Windows ключ «/» совпадает с каталогом payload и страница отдаёт 500.
    '/catalog': { swr: 600 },
    '/catalog/**': { swr: 600 },
    // Блог не кэшируем: новая и удалённая статья должна сразу быть видна на сайте.
    '/blog': { headers: { 'cache-control': 'no-cache, no-store, must-revalidate' } },
    '/blog/**': { headers: { 'cache-control': 'no-cache, no-store, must-revalidate' } },
    '/dobropolus': { headers: { 'cache-control': 'no-cache, no-store, must-revalidate' } },
    '/dobropolus/': { headers: { 'cache-control': 'no-cache, no-store, must-revalidate' } },
    '/news': { swr: 600 },
    '/news/**': { swr: 600 },
    '/vacancies': { swr: 600 },
    '/vacancies/**': { swr: 600 },
    '/about': { swr: 600 },
    '/delivery': { swr: 600 },
    '/pay': { swr: 600 },
    '/contacts': { swr: 600 },
  },
  runtimeConfig: {
    sitemapApiUrl: process.env.NUXT_SITEMAP_API_URL || 'https://admin.gk-polus.ru/api',
    sitemapSiteUrl: process.env.NUXT_SITEMAP_SITE_URL || 'https://gk-polus.ru',
    public: {
      siteUrl: process.env.NUXT_PUBLIC_SITE_URL || process.env.NUXT_SITEMAP_SITE_URL || 'https://gk-polus.ru',
      yandexOAuth: {
        clientId: process.env.NUXT_PUBLIC_YANDEX_CLIENT_ID || '77a49865cfa44d4fa5b3f70740c62a99',
        localRedirectUri: 'http://localhost:3000/auth/yandex/callback',
        productionRedirectUri: 'https://gk-polus.ru/auth/yandex/callback',
      },
      vkOAuth: {
        clientId: process.env.NUXT_PUBLIC_VK_CLIENT_ID || '54614715',
        localRedirectUri: 'http://localhost:3000/redirect/',
        productionRedirectUri: 'https://gk-polus.ru/redirect/',
      },
      mazUi: {
        // ...
      }
    }
  }
})