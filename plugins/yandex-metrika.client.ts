export default defineNuxtPlugin(() => {
  if (process.server) return

  ;(function (m, e, t, r, i, k, a) {
    // @ts-ignore
    m[i] = m[i] || function () {
      // @ts-ignore
      ;(m[i].a = m[i].a || []).push(arguments)
    }
    // @ts-ignore
    m[i].l = 1 * new Date()

    for (let j = 0; j < document.scripts.length; j++) {
      if (document.scripts[j].src === r) return
    }

    k = e.createElement(t)
    a = e.getElementsByTagName(t)[0]
    k.async = true
    k.src = r
    a.parentNode?.insertBefore(k, a)
  })(
    window,
    document,
    'script',
    'https://mc.yandex.ru/metrika/tag.js?id=105771421',
    'ym'
  )

  // @ts-ignore
  window.ym(105771421, 'init', {
    ssr: true,
    webvisor: true,
    clickmap: true,
    accurateTrackBounce: true,
    trackLinks: true,
  })
})