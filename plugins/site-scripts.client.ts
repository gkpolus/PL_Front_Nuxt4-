import { apiConfig } from '~/api/api'

type SiteScript = {
  id: number
  title: string
  code: string
  placement: 'head' | 'body_end' | string
  sort_order: number
}

const SCRIPT_ATTR = 'data-site-script-id'

function alreadyInjected(id: number) {
  return Boolean(document.querySelector(`[${SCRIPT_ATTR}="${id}"]`))
}

function targetFor(placement: string) {
  return placement === 'body_end' ? document.body : document.head
}

function mark(node: Element, id: number) {
  node.setAttribute(SCRIPT_ATTR, String(id))
}

function appendExecutable(node: Node, target: Node, id: number) {
  if (node.nodeType === Node.TEXT_NODE) {
    if (node.textContent?.trim()) {
      target.appendChild(node.cloneNode(true))
    }
    return
  }

  if (node.nodeType !== Node.ELEMENT_NODE) {
    return
  }

  const el = node as HTMLElement

  if (el.tagName === 'SCRIPT') {
    const script = document.createElement('script')
    for (const attr of Array.from(el.attributes)) {
      script.setAttribute(attr.name, attr.value)
    }
    mark(script, id)
    if (el.textContent) {
      script.text = el.textContent
    }
    target.appendChild(script)
    return
  }

  const clone = el.cloneNode(false) as HTMLElement
  mark(clone, id)
  for (const child of Array.from(el.childNodes)) {
    appendExecutable(child, clone, id)
  }
  target.appendChild(clone)
}

function injectSnippet(item: SiteScript) {
  if (!item?.id || alreadyInjected(item.id)) {
    return
  }

  const code = (item.code || '').trim()
  if (!code) {
    return
  }

  const target = targetFor(item.placement)
  const template = document.createElement('template')
  template.innerHTML = code
  const nodes = Array.from(template.content.childNodes)
  const hasElement = nodes.some((node) => node.nodeType === Node.ELEMENT_NODE)

  if (!hasElement) {
    const script = document.createElement('script')
    mark(script, item.id)
    script.text = code
    target.appendChild(script)
    return
  }

  for (const node of nodes) {
    appendExecutable(node, target, item.id)
  }
}

export default defineNuxtPlugin(async () => {
  try {
    const scripts = await $fetch<SiteScript[]>(apiConfig.site_scripts)
    const list = Array.isArray(scripts) ? scripts : []
    for (const item of list) {
      injectSnippet(item)
    }
  } catch (error) {
    console.error('Не удалось загрузить скрипты сайта', error)
  }
})
