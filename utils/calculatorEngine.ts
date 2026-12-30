import { apiConfig } from '~/api/api'
import { createRequestKey } from '~/utils/ticketRequest'

const BASE = '/calculators/engine/'
const VERSION = '?v=4'

type Engine = { navigate: (path: string) => void }
type Assets = { css: string, html: string }

declare global {
  interface Window { __polusCalcMount?: (host: Record<string, unknown>) => Engine }
}

let assetsPromise: Promise<Assets> | null = null
let doorAssetsPromise: Promise<unknown> | null = null

async function fetchAsset(name: string) {
  const res = await fetch(BASE + name + VERSION)
  if (!res.ok) throw new Error(`Не удалось загрузить ${name}`)
  return res
}

function loadScript() {
  if (window.__polusCalcMount) return Promise.resolve()
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement('script')
    script.src = BASE + 'engine.js' + VERSION
    script.onload = () => resolve()
    script.onerror = () => { script.remove(); reject(new Error('Не удалось загрузить калькуляторы')) }
    document.head.append(script)
  })
}

function loadAssets() {
  assetsPromise ||= Promise.all([
    fetchAsset('engine.css').then(r => r.text()),
    fetchAsset('engine.html').then(r => r.text()),
    loadScript(),
  ]).then(([css, html]) => ({ css, html })).catch((e) => {
    assetsPromise = null
    throw e
  })
  return assetsPromise
}

function loadDoorAssets() {
  doorAssetsPromise ||= fetchAsset('door-assets.json').then(r => r.json()).catch((e) => {
    doorAssetsPromise = null
    throw e
  })
  return doorAssetsPromise
}

export async function mountCalculatorEngine(container: HTMLElement, options: {
  path: () => string
  onRoute: (path: string) => void
  open: (path: string) => void
  signal: AbortSignal
}): Promise<Engine | null> {
  const { css, html } = await loadAssets()
  const { signal } = options
  if (signal.aborted || !window.__polusCalcMount) return null

  const shadow = container.shadowRoot || container.attachShadow({ mode: 'open' })
  const style = document.createElement('style')
  style.textContent = css
  const root = document.createElement('calc-root')
  root.className = 'insOn'
  root.innerHTML = html
  shadow.replaceChildren(style, root)

  const listen = (target: EventTarget) => (type: string, fn: EventListener, opts?: boolean | AddEventListenerOptions) => {
    const base = typeof opts === 'boolean' ? { capture: opts } : opts
    target.addEventListener(type, fn, { ...base, signal })
  }

  let topOffset = 0
  const measure = () => {
    const pinned = document.querySelector<HTMLElement>('.navUserMenuLayout.is-pinned')
    const nav = document.querySelector<HTMLElement>('.device_nav')
    topOffset = pinned?.offsetHeight || 0
    const bottom = nav && nav.offsetHeight ? Math.max(0, window.innerHeight - nav.getBoundingClientRect().top) : 0
    root.style.setProperty('--calc-offset-top', `${topOffset}px`)
    root.style.setProperty('--calc-offset-bottom', `${bottom}px`)
  }
  let frame = 0
  const scheduleMeasure = () => {
    if (!frame) frame = requestAnimationFrame(() => { frame = 0; measure() })
  }
  measure()
  const onWindow = listen(window)
  onWindow('scroll', scheduleMeasure, { passive: true })
  onWindow('resize', scheduleMeasure)
  window.visualViewport?.addEventListener('resize', scheduleMeasure, { signal })
  const headerObserver = new MutationObserver(scheduleMeasure)
  const header = document.querySelector('header')
  if (header) headerObserver.observe(header, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] })
  else setTimeout(scheduleMeasure, 500)

  const observers: MutationObserver[] = [headerObserver]
  class TrackedObserver extends MutationObserver {
    constructor(cb: MutationCallback) { super(cb); observers.push(this) }
  }

  const lockObserver = new MutationObserver(() => {
    const locked = root.classList.contains('showNav62') || root.classList.contains('showResult62')
    document.documentElement.classList.toggle('calc-overlay-open', locked)
  })
  lockObserver.observe(root, { attributes: true, attributeFilter: ['class'] })
  observers.push(lockObserver)

  let ready = false
  const scrollTop = () => {
    if (!ready) return
    const top = container.getBoundingClientRect().top + window.scrollY
    const pinnedHeight = document.querySelector<HTMLElement>('.navUserMenuLayout')?.offsetHeight || 0
    const target = Math.max(0, top - (window.innerWidth > 979 ? pinnedHeight : 0))
    if (window.scrollY > target) window.scrollTo({ top: target, behavior: 'instant' as ScrollBehavior })
  }

  const doc = {
    title: '',
    body: root,
    head: document.head,
    getElementById: (id: string) => shadow.getElementById(id),
    querySelector: (s: string) => shadow.querySelector(s),
    querySelectorAll: (s: string) => shadow.querySelectorAll(s),
    createElement: (t: string) => document.createElement(t),
    createElementNS: (ns: string, t: string) => document.createElementNS(ns, t),
    createTextNode: (t: string) => document.createTextNode(t),
    addEventListener: listen(root),
  }
  const win = {
    scrollTo: scrollTop,
    addEventListener: onWindow,
    confirm: (m: string) => window.confirm(m),
    get Tesseract() { return (window as any).Tesseract },
  }

  signal.addEventListener('abort', () => {
    cancelAnimationFrame(frame)
    observers.forEach(o => o.disconnect())
    document.documentElement.classList.remove('calc-overlay-open')
    shadow.replaceChildren()
  })

  // The engine calls scrollIntoView while filling in example values.
  const initialScroll = window.scrollY
  const engine = window.__polusCalcMount({
    document: doc,
    window: win,
    location: { hash: '', hostname: '', protocol: 'about:', search: '', assign: options.open },
    history: { replaceState: () => {} },
    scrollTo: scrollTop,
    addEventListener: onWindow,
    MutationObserver: TrackedObserver,
    delivery: {
      url: `${apiConfig.tickets_all}calculator/`,
      consentUrl: '/personal_data_processing_policy.pdf',
      version: 'v63',
      projectEnabled: true,
      aiEnabled: false,
    },
    path: options.path(),
    origin: window.location.origin,
    pageUrl: () => window.location.href,
    requestKey: createRequestKey,
    loadDoorAssets,
    onRoute: (path: string) => { if (!signal.aborted) options.onRoute(path) },
    open: options.open,
  })
  if (window.scrollY !== initialScroll) window.scrollTo({ top: initialScroll, behavior: 'instant' as ScrollBehavior })
  ready = true
  return engine
}
