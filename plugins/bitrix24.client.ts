// Кнопка CRM Bitrix24. .client.ts — только браузер, Nuxt подхватывает plugins/ сам.
export default defineNuxtPlugin(() => {
  const src = 'https://cdn-ru.bitrix24.ru/b31417846/crm/site_button/loader_1_sncjwu.js'

  for (let i = 0; i < document.scripts.length; i++) {
    if (document.scripts[i].src.startsWith(src)) return
  }

  const script = document.createElement('script')
  script.async = true
  script.src = `${src}?${(Date.now() / 60000) | 0}`

  const first = document.getElementsByTagName('script')[0]
  if (first?.parentNode) first.parentNode.insertBefore(script, first)
  else document.head.appendChild(script)
})
