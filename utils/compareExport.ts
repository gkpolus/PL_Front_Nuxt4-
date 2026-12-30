import { formatProductPrice } from '@/utils/productPrice'

export type CompareExportProduct = {
  id: number
  name: string
  article?: string | null
  price?: number | string | null
  price_on_request?: boolean | null
  discount?: number | null
}

export type CompareExportRow = {
  name: string
  values: Record<string, { display?: string }>
}

export type CompareExportGroup = {
  name: string
  rows: CompareExportRow[]
}

function safeFilePart(value: string) {
  return value
    .trim()
    .replace(/[<>:"/\\|?*]+/g, '')
    .replace(/\s+/g, '-')
    .slice(0, 60) || 'sravnenie'
}

function fileBase(categoryName?: string | null) {
  const date = new Date().toISOString().slice(0, 10)
  return `sravnenie-${safeFilePart(categoryName || 'tovary')}-${date}`
}

function escapeXml(value: unknown) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
}

function escapeHtml(value: unknown) {
  return escapeXml(value).replace(/'/g, '&#39;')
}

function buildTable(products: CompareExportProduct[], groups: CompareExportGroup[]) {
  const headers = ['Характеристика', ...products.map((product) => product.name)]
  const rows: Array<{ cells: string[], group?: boolean }> = []

  rows.push({
    cells: ['Артикул', ...products.map((product) => product.article || '—')],
  })
  rows.push({
    cells: ['Цена', ...products.map((product) => formatProductPrice(product.price, product))],
  })

  for (const group of groups) {
    rows.push({
      group: true,
      cells: [group.name, ...products.map(() => '')],
    })
    for (const row of group.rows || []) {
      rows.push({
        cells: [
          row.name,
          ...products.map((product) => row.values?.[String(product.id)]?.display || '—'),
        ],
      })
    }
  }

  return { headers, rows }
}

function downloadBlob(blob: Blob, filename: string) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()
  URL.revokeObjectURL(url)
}

function excelCell(value: string) {
  return `<Cell><Data ss:Type="String">${escapeXml(value)}</Data></Cell>`
}

export async function exportCompareXlsx(options: {
  products: CompareExportProduct[]
  groups: CompareExportGroup[]
  categoryName?: string | null
}) {
  const { headers, rows } = buildTable(options.products, options.groups)
  const xmlRows = [
    `<Row>${headers.map((cell) => excelCell(cell)).join('')}</Row>`,
    ...rows.map((row) => `<Row>${row.cells.map((cell) => excelCell(cell)).join('')}</Row>`),
  ].join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<?mso-application progid="Excel.Sheet"?>
<Workbook xmlns="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:o="urn:schemas-microsoft-com:office:office"
 xmlns:x="urn:schemas-microsoft-com:office:excel"
 xmlns:ss="urn:schemas-microsoft-com:office:spreadsheet"
 xmlns:html="http://www.w3.org/TR/REC-html40">
 <Worksheet ss:Name="Сравнение">
  <Table>${xmlRows}</Table>
 </Worksheet>
</Workbook>`

  downloadBlob(
    new Blob([`\uFEFF${xml}`], { type: 'application/vnd.ms-excel;charset=utf-8' }),
    `${fileBase(options.categoryName)}.xls`,
  )
}

export async function exportComparePdf(options: {
  products: CompareExportProduct[]
  groups: CompareExportGroup[]
  categoryName?: string | null
}) {
  const { headers, rows } = buildTable(options.products, options.groups)
  const title = options.categoryName
    ? `Сравнение товаров — ${options.categoryName}`
    : 'Сравнение товаров'

  const headHtml = headers.map((cell) => `<th>${escapeHtml(cell)}</th>`).join('')
  const bodyHtml = rows.map((row) => {
    return `<tr${row.group ? ' class="group"' : ''}>${row.cells.map((cell, index) => {
      const tag = index === 0 || row.group ? 'th' : 'td'
      return `<${tag}>${escapeHtml(cell)}</${tag}>`
    }).join('')}</tr>`
  }).join('')

  const html = `<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="utf-8" />
  <title>${escapeHtml(title)}</title>
  <style>
    body { font-family: Arial, Helvetica, sans-serif; color: #272727; margin: 24px; }
    h1 { font-size: 20px; margin: 0 0 8px; }
    .meta { color: #777; font-size: 12px; margin-bottom: 16px; }
    table { border-collapse: collapse; width: 100%; font-size: 11px; }
    th, td { border: 1px solid #e5e5e5; padding: 8px; vertical-align: top; text-align: left; }
    thead th { background: #ce2e41; color: #fff; }
    tr.group th { background: #f5f5f5; font-weight: 700; }
    tbody th { background: #fafafa; font-weight: 600; width: 180px; }
    @page { size: landscape; margin: 12mm; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <div class="meta">ГК ПОЛЮС · ${escapeHtml(new Date().toLocaleDateString('ru-RU'))}</div>
  <table>
    <thead><tr>${headHtml}</tr></thead>
    <tbody>${bodyHtml}</tbody>
  </table>
  <script>
    window.onload = function () {
      setTimeout(function () {
        window.focus();
        window.print();
      }, 50);
    };
  <\/script>
</body>
</html>`

  const popup = window.open('', '_blank')
  if (!popup) {
    throw new Error('popup-blocked')
  }
  popup.document.open()
  popup.document.write(html)
  popup.document.close()
}
