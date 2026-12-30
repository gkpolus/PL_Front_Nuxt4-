import data from './pages.json'

export type CalculatorPage = {
  slug: string
  path: string
  name: string
  group: string
  index: number | null
  title: string
  description: string
  h1: string
  intro: string
  cards: { path: string, index: number, name: string, text: string }[]
  blocks: string[][]
  faqHeading: string
  faq: string[][]
}

export const calculatorPages = data as CalculatorPage[]

export const CALCULATOR_LIST_SLUG = 'spisok-zakupki'

export const calculatorListPage: CalculatorPage = {
  slug: CALCULATOR_LIST_SLUG,
  path: `/kalkulyatory/${CALCULATOR_LIST_SLUG}/`,
  name: 'Список закупки',
  group: '',
  index: null,
  title: 'Список закупки | ПОЛЮС',
  description: 'Сохранённые расчёты и список закупки.',
  h1: 'Список закупки',
  intro: 'Сохранённые расчёты и список закупки.',
  cards: [],
  blocks: [],
  faqHeading: '',
  faq: [],
}

export function findCalculatorPage(slug: string) {
  if (slug === CALCULATOR_LIST_SLUG) return calculatorListPage
  return calculatorPages.find(page => page.slug === slug)
}
