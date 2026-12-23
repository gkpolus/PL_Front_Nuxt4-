import { buildSitemapXml, collectSitemapUrls } from '../utils/sitemap'

export default defineEventHandler(async (event) => {
  const config = useRuntimeConfig()
  const urls = await collectSitemapUrls(config.sitemapApiUrl || 'https://admin.gk-polus.ru/api')
  const xml = buildSitemapXml(config.sitemapSiteUrl || 'https://gk-polus.ru', urls)

  setHeader(event, 'Content-Type', 'application/xml; charset=utf-8')
  return xml
})
