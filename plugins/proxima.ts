import proxima from 'proxima-vue'

export default defineNuxtPlugin(({ vueApp }) => {
  vueApp.use(proxima, {
    lang: 'ru',
    ssr: true,
  })
})
