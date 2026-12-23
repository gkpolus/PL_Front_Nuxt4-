// LPTracker: загрузка виджета и подмена номеров.
// Сниппет из lptracker.txt. При копировании из файла пропали операторы || — здесь они восстановлены.
// Отключён в nuxt.config.ts (hooks.app:resolve): файл не попадает в клиентский бандл.
// Чтобы вернуть на сайт — убрать фильтр по 'lptracker' в nuxt.config.ts.
export default defineNuxtPlugin(() => {
  if (typeof window === 'undefined') return

  // --- загрузка виджета (парсинг заявок и calltracking) ---
  ;(function () {
    'use strict'

    const HOST_API = 'https://my.lptracker.ru/land/widget/'
    const PATH_PARSER = '/lpt_widget/out/parser.min.js'
    const PATH_KICK = '/lpt_widget/kick-widget.js'

    function boot() {
      const botRe = /bot|crawler|spider|crawling|facebook|pingdom|headless|phantom|slurp|mediapartners|adsbot|duckduckbot|bingpreview|pinterest|yandex|baiduspider|googlebot/i
      const isBot = navigator.webdriver || botRe.test(navigator.userAgent)
      let started = false

      function loadScript(src: string) {
        const s = document.createElement('script')
        s.type = 'text/javascript'
        s.async = true
        s.src = src
        document.head.appendChild(s)
      }

      function fetchHost(cb: (host: string | null) => void) {
        const name = 'lptWgCb_' + Math.random().toString(36).slice(2)
        let s: HTMLScriptElement | null = null
        let t: ReturnType<typeof setTimeout>
        const w = window as unknown as Record<string, unknown>
        function cleanup() {
          clearTimeout(t)
          try { delete w[name] } catch { w[name] = undefined }
          if (s && s.parentNode) s.parentNode.removeChild(s)
        }
        w[name] = function (data: { host?: string } | null) {
          cleanup()
          cb(data && data.host ? data.host : null)
        }
        t = setTimeout(function () { cleanup(); cb(null) }, 5000)
        s = document.createElement('script')
        s.async = true
        s.src = HOST_API + '?cb=' + name
        s.onerror = function () { cleanup(); cb(null) }
        document.head.appendChild(s)
      }

      function init() {
        if (started) return
        started = true
        removeUserListeners()

        fetchHost(function (host) {
          if (!host) return
          const w = window as unknown as { lptWg?: { host?: string, projectId?: number, parser?: boolean } }
          w.lptWg = w.lptWg || {}
          w.lptWg.host = host
          w.lptWg.projectId = 195614
          w.lptWg.parser = true
          loadScript('https://' + host + PATH_PARSER)
          loadScript('https://' + host + PATH_KICK)
        })
      }

      function onUserEvent(evt: Event) {
        if (evt && evt.isTrusted) init()
      }

      const userEvents = ['keydown', 'scroll', 'touchstart', 'click', 'mousemove', 'mousedown']

      function addUserListeners() {
        userEvents.forEach(function (ev) {
          window.addEventListener(ev, onUserEvent, { passive: true, once: true })
        })
      }

      function removeUserListeners() {
        userEvents.forEach(function (ev) {
          window.removeEventListener(ev, onUserEvent)
        })
      }

      if (!isBot) addUserListeners()
    }

    // Плагин может выполниться уже после window.load — иначе слушатель load никогда не сработает.
    if (document.readyState === 'complete') boot()
    else window.addEventListener('load', boot)
  })()

  // --- подмена номеров ---
  ;(function () {
    'use strict'

    const CFG = {
      numbers: [] as string[],
      hosts: ['crm-track.space', 'stats.lptracker.ru', 'stats.lptracker.io'],
      color: '',
      waitMs: 15000,
      skip: '#lpt-widget, [class*="lpt-"]',
      debug: false,
    }

    const IGNORE = /^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA|IFRAME|OPTION|SELECT)$/i
    const SEP = '[\\s()\\-.\\u00a0\\u2010-\\u2015\\u2212]*'

    let SRC: { d10: string, re: RegExp }[] = []
    let NEW: string | null = null

    function log(...args: unknown[]) {
      if (CFG.debug) console.log('[lpt-swap]', ...args)
    }

    function norm(s: unknown) {
      let d = String(s == null ? '' : s).replace(/\D/g, '')
      if (d.length === 11 && (d[0] === '7' || d[0] === '8')) d = d.slice(1)
      return d.length === 10 ? d : null
    }

    function reFor(d10: string) {
      return new RegExp('(?:\\+?7|8)?' + SEP + d10.split('').join(SEP), 'g')
    }

    function mask(orig: string, d10: string) {
      const digits = orig.match(/\d/g) || []
      let next: string
      if (digits.length === 11) next = digits[0] + d10
      else if (digits.length === 10) next = d10
      else return null
      let i = 0
      return orig.replace(/\d/g, function () { return next[i++] })
    }

    function skipped(el: Element | null) {
      return !!(CFG.skip && el && el.closest && el.closest(CFG.skip))
    }

    function textNodes(root: Node, fn: (n: Text) => void) {
      const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
        acceptNode: function (n) {
          const p = n.parentNode
          if (!p || p.nodeType !== 1 || IGNORE.test(p.nodeName)) return NodeFilter.FILTER_REJECT
          if (skipped(p as Element)) return NodeFilter.FILTER_REJECT
          return /\d/.test(n.nodeValue || '') ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_REJECT
        },
      })
      const list: Text[] = []
      let n: Node | null
      while ((n = w.nextNode())) list.push(n as Text)
      list.forEach(fn)
    }

    function telLinks() {
      return [].filter.call(document.querySelectorAll('a[href]'), function (a: Element) {
        return /^tel:/i.test(a.getAttribute('href') || '') && !skipped(a)
      }) as HTMLAnchorElement[]
    }

    function discover() {
      const set: Record<string, number> = {}
      ;(CFG.numbers || []).forEach(function (x) { const d = norm(x); if (d) set[d] = 1 })
      if (!Object.keys(set).length) {
        telLinks().forEach(function (a) { const d = norm(a.getAttribute('href')); if (d) set[d] = 1 })
      }
      SRC = Object.keys(set).map(function (d) { return { d10: d, re: reFor(d) } })
      log('исходные номера:', Object.keys(set))
    }

    function apply() {
      if (!NEW || !SRC.length) return
      let hits = 0

      textNodes(document.body, function (node) {
        const v = node.nodeValue || ''
        let out = v
        SRC.forEach(function (s) {
          if (s.d10 === NEW) return
          s.re.lastIndex = 0
          out = out.replace(s.re, function (m) { return mask(m, NEW as string) || m })
        })
        if (out !== v) {
          node.nodeValue = out
          hits++
          if (CFG.color && node.parentElement) node.parentElement.style.color = CFG.color
        }
      })

      telLinks().forEach(function (a) {
        const d = norm(a.getAttribute('href'))
        if (!d || d === NEW) return
        if (!SRC.some(function (s) { return s.d10 === d })) return
        a.setAttribute('href', 'tel:+7' + NEW)
        hits++
      })

      if (hits) log('подменено узлов:', hits)
    }

    let timer: ReturnType<typeof setTimeout> | null = null
    let observing = false
    function observe() {
      if (observing || !window.MutationObserver) return
      observing = true
      new MutationObserver(function () {
        if (timer) clearTimeout(timer)
        timer = setTimeout(apply, 150)
      }).observe(document.body, { childList: true, subtree: true, characterData: true })
    }

    function hosts() {
      const out: string[] = []
      const add = function (h: string) { if (h && out.indexOf(h) < 0) out.push(h) }
      const w = window as unknown as { lptWg?: { host?: string } }
      if (w.lptWg && w.lptWg.host) add(w.lptWg.host)
      ;[].forEach.call(document.scripts, function (s: HTMLScriptElement) {
        const m = (s.src || '').match(/^https?:\/\/([^/]+)\/lpt_widget\//)
        if (m) add(m[1])
      })
      ;(CFG.hosts || []).forEach(add)
      return out
    }

    function fetchPhone(list: string[], i: number, cb: (n: string | null) => void) {
      if (i >= list.length) return cb(null)
      const viewId = (window as unknown as { LPTRACKER_VIEW_ID?: string }).LPTRACKER_VIEW_ID
      fetch('https://' + list[i] + '/track/get_calltracking_phone', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ view_id: viewId }),
      })
        .then(function (r) { if (!r.ok) throw new Error('HTTP ' + r.status); return r.json() })
        .then(function (d) {
          const n = norm(d && d.calltracking && d.calltracking.phone)
          if (!n) throw new Error('в ответе нет номера')
          cb(n)
        })
        .catch(function (e: Error) {
          log('хост ' + list[i] + ' не ответил:', e.message)
          fetchPhone(list, i + 1, cb)
        })
    }

    function start() {
      const t0 = Date.now()
      const iv = setInterval(function () {
        const viewId = (window as unknown as { LPTRACKER_VIEW_ID?: string }).LPTRACKER_VIEW_ID
        if (typeof viewId !== 'undefined' && viewId) {
          clearInterval(iv)
          discover()
          if (!SRC.length) { log('исходные номера не найдены — нечего подменять'); return }
          fetchPhone(hosts(), 0, function (n) {
            if (!n) { log('номер не получен — оставляем исходный'); return }
            NEW = n
            log('подменный номер:', n)
            apply()
            observe()
          })
          return
        }
        if (Date.now() - t0 > CFG.waitMs) {
          clearInterval(iv)
          log('LPTRACKER_VIEW_ID не появился за ' + CFG.waitMs + 'мс')
        }
      }, 100)
    }

    function arm() {
      const viewId = (window as unknown as { LPTRACKER_VIEW_ID?: string }).LPTRACKER_VIEW_ID
      if (typeof viewId !== 'undefined' && viewId) return start()
      const evs = ['keydown', 'scroll', 'touchstart', 'click', 'mousemove', 'mousedown']
      function off() { evs.forEach(function (ev) { window.removeEventListener(ev, on) }) }
      function on(e: Event) { if (!e || !e.isTrusted) return; off(); start() }
      evs.forEach(function (ev) { window.addEventListener(ev, on, { passive: true }) })
    }

    if (document.readyState === 'complete') arm()
    else window.addEventListener('load', arm)
  })()
})
