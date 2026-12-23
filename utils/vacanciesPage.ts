import { apiConfig } from '~/api/api'
import { textFromEditor, textFromHtml } from '~/utils/productDetailPayload'

function asList(payload: any) {
  if (Array.isArray(payload)) return payload
  if (Array.isArray(payload?.results)) return payload.results
  return []
}

function formatSalary(item: any) {
  if (item.salary_from && item.salary_to) {
    return `${item.salary_from.toLocaleString('ru-RU')} – ${item.salary_to.toLocaleString('ru-RU')} ₽`
  }
  if (item.salary_from) return `от ${item.salary_from.toLocaleString('ru-RU')} ₽`
  if (item.salary_to) return `до ${item.salary_to.toLocaleString('ru-RU')} ₽`
  return 'По договорённости'
}

export function pickVacancyCard(item: any) {
  if (!item) return null
  return {
    id: item.id,
    title: item.title || '',
    slug: item.slug || '',
    city: item.city || '',
    employment_type: item.employment_type || '',
    short_description: item.short_description || '',
    salary_label: formatSalary(item),
    image: item.image || null,
  }
}

export function pickVacancy(item: any) {
  if (!item || typeof item !== 'object') return null
  return {
    id: item.id,
    title: item.title || '',
    slug: item.slug || '',
    city: item.city || '',
    employment_type: item.employment_type || '',
    short_description: item.short_description || '',
    salary_from: item.salary_from,
    salary_to: item.salary_to,
    salary_label: formatSalary(item),
    content: item.content ?? null,
    image: item.image || null,
    seo_title: item.seo_title || '',
    seo_description: item.seo_description || '',
  }
}

export function vacancyMetaDescription(item: ReturnType<typeof pickVacancy>) {
  if (!item) return 'Вакансии ГК «Полюс»'
  const seo = textFromHtml(item.seo_description)
  if (seo) return seo.slice(0, 180)
  if (item.short_description) return textFromHtml(item.short_description).slice(0, 180)
  const content = textFromEditor(item.content)
  if (content) return content.slice(0, 180)
  return item.title || 'Вакансии ГК «Полюс»'
}

export async function loadVacanciesList() {
  const raw = await $fetch<any>(apiConfig.vacancies)
  return asList(raw).map(pickVacancyCard).filter(Boolean)
}

export async function loadVacancyPage(slug: string) {
  const raw = await $fetch<any>(`${apiConfig.vacancies_slug}${encodeURIComponent(slug)}/`)
  return pickVacancy(raw)
}
