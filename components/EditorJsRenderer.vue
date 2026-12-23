<template>
  <div class="editorjs-content">
    <template v-for="block in normalizedBlocks" :key="block.id || block.type + blockIndex(block)">
      
      <!-- Параграф -->
      <p v-if="block.type === 'paragraph'" v-html="externalHtml(block.data.text)"></p>
      
      <!-- Заголовок -->
      <component 
        v-else-if="block.type === 'header'"
        :is="headingTag(block.data.level)"
        class="editorjs-header"
        v-html="externalHtml(block.data.text)"
      />
      
      <!-- Обычный список -->
      <ul v-else-if="block.type === 'list' && block.data.style === 'unordered'">
        <li v-for="(item, idx) in block.data.items" :key="idx" v-html="externalHtml(item.content || '')"></li>
      </ul>
      
      <!-- Нумерованный список -->
      <ol v-else-if="block.type === 'list' && block.data.style === 'ordered'" 
          :type="getListType(block.data.meta?.counterType)">
        <li v-for="(item, idx) in block.data.items" :key="idx" v-html="externalHtml(item.content || '')"></li>
      </ol>
      
      <!-- Чеклист -->
      <div v-else-if="block.type === 'list' && block.data.style === 'checklist'" class="checklist">
        <label v-for="(item, idx) in block.data.items" :key="idx" class="checklist-item">
          <input type="checkbox" :checked="item.meta?.checked" disabled>
          <span :class="{ 'checked': item.meta?.checked }" v-html="externalHtml(item.content || '')"></span>
        </label>
      </div>
      
      <!-- Таблица -->
      <div v-else-if="block.type === 'table'" class="table-wrapper" 
           :class="{ 'stretched': block.data.stretched }">
        <table class="editorjs-table">
          <tbody>
            <tr v-for="(row, rowIdx) in block.data.content" :key="rowIdx">
              <td v-for="(cell, cellIdx) in row" :key="cellIdx" v-html="externalHtml(cell || '')"></td>
            </tr>
          </tbody>
        </table>
      </div>
      
      <!-- Цитата -->
      <blockquote v-else-if="block.type === 'quote'" 
                 :style="{ textAlign: block.data.alignment || 'left' }">
        <p v-html="externalHtml(block.data.text)"></p>
        <footer v-if="block.data.caption" v-html="externalHtml(block.data.caption)"></footer>
      </blockquote>
      
      <!-- Изображение -->
      <figure v-else-if="block.type === 'image'" class="editorjs-image">
        <img :src="block.data.file?.url" :alt="block.data.caption" loading="lazy">
        <figcaption v-if="block.data.caption" v-html="externalHtml(block.data.caption)"></figcaption>
      </figure>
      
      <!-- Код -->
      <pre v-else-if="block.type === 'code'"><code>{{ block.data.code }}</code></pre>
      
      <!-- Разделитель -->
      <hr v-else-if="block.type === 'delimiter'" class="editorjs-delimiter">
      
      <!-- Embed -->
      <div v-else-if="block.type === 'embed'" class="editorjs-embed">
        <iframe
          :src="block.data.embed"
          :width="block.data.width || 580"
          :height="block.data.height || 320"
          frameborder="0"
          allowfullscreen
        ></iframe>
        <figcaption v-if="block.data.caption" v-html="externalHtml(block.data.caption)"></figcaption>
      </div>
      
      <!-- Предупреждение для неизвестных блоков -->
      <div v-else class="unknown-block">
        [Неизвестный тип блока: {{ block.type }}]
        <pre>{{ JSON.stringify(block.data, null, 2) }}</pre>
      </div>
      
    </template>
  </div>
</template>

<script setup>
import { computed } from 'vue'

const props = defineProps({
  content: {
    type: [Object, String],
    required: true
  }
})

// Нормализация данных
const normalizedBlocks = computed(() => {
  try {
    const contentData = typeof props.content === 'string' 
      ? JSON.parse(props.content) 
      : props.content
    
    if (!contentData?.blocks) return []
    
    return contentData.blocks.map(block => {
      // Нормализация списков
      if (block.type === 'list' && block.data.items) {
        block.data.items = block.data.items.map(item => {
          if (typeof item === 'string') return { content: item, meta: {} }
          return { content: item.content || '', meta: item.meta || {} }
        })
      }
      
      // Нормализация таблиц
      if (block.type === 'table' && block.data.content) {
        block.data.content = block.data.content.map(row => row.map(cell => cell || ''))
      }

      // Добавляем уникальный id для ключей
      block.id = block.id || `${block.type}-${Math.random().toString(36).substr(2, 9)}`
      
      return block
    })
  } catch (e) {
    // console.error('Ошибка парсинга контента:', e)
    return []
  }
})

function externalHtml(html) {
  if (!html || typeof html !== 'string') return html || ''
  return html.replace(/<a\b([^>]*)>/gi, (full, attrs) => {
    const hrefMatch = attrs.match(/\bhref\s*=\s*(?:"([^"]*)"|'([^']*)')/i)
    const href = hrefMatch?.[1] || hrefMatch?.[2] || ''
    const external = /^https?:\/\//i.test(href) && !/gk-polus\.ru/i.test(href)
    if (!external || /\brel\s*=/i.test(attrs)) return full
    return `<a${attrs} rel="nofollow noopener noreferrer">`
  })
}

function headingTag(level) {
  const value = Number(level) || 2
  return `h${Math.min(6, Math.max(2, value))}`
}

// Типы нумерации для списков
const getListType = (counterType) => {
  const types = {
    'numeric': '1',
    'roman': 'i',
    'letters': 'a'
  }
  return types[counterType] || '1'
}

// Генерация ключей для блоков без id
const blockIndex = (block) => Math.random().toString(36).substr(2, 9)
</script>

<style scoped>
.editorjs-content {
  line-height: 1.6;
  /* max-width: 800px; */
  margin: 0 auto;
  font-family: inherit;
}

/* Общие стили */
.editorjs-content :deep(p) { margin-bottom: 1em; }
.editorjs-content :deep(a) { color: #0066cc; text-decoration: none; }
.editorjs-content :deep(a:hover) { text-decoration: underline; }

/* Заголовки */
.editorjs-content :deep(h1), .editorjs-content :deep(h2), 
.editorjs-content :deep(h3), .editorjs-content :deep(h4),
.editorjs-content :deep(h5), .editorjs-content :deep(h6) {
  margin: 0em 0 1.5em 0;
  font-weight: bold;
  line-height: 1.3;
}
.editorjs-content :deep(h1) { font-size: 2em; }
.editorjs-content :deep(h2) { font-size: 1.5em; }
.editorjs-content :deep(h3) { font-size: 1.3em; }
.editorjs-content :deep(h4) { font-size: 1.1em; }
.editorjs-content :deep(h5) { font-size: 1em; }
.editorjs-content :deep(h6) { font-size: 0.9em; }

/* Списки */
.editorjs-content :deep(ul), .editorjs-content :deep(ol) { margin-left: 0; margin-bottom: 1em; padding-left: 0em; }
.editorjs-content :deep(li) { margin-bottom: 0.5em; }
.editorjs-content :deep(li):before {
    content: "•";
    padding-left: 0em;
    padding: 0px 1.5em 0px 0px;
    color: #f74b4b;
    height: 20px;
    width: 20px;
}

/* Чеклист */
.editorjs-content .checklist { margin: 1em 0; }
.editorjs-content .checklist-item { display: flex; align-items: center; margin-bottom: 0.5em; }
.editorjs-content .checklist-item input { margin-right: 0.5em; flex-shrink: 0; }
.editorjs-content .checklist-item .checked { text-decoration: line-through; opacity: 0.7; }

/* Таблица */
.editorjs-content .table-wrapper { overflow-x: auto; margin: 1em 0; }
.editorjs-content .table-wrapper.stretched { width: 100%; }
.editorjs-content .editorjs-table { width: 100%; border-collapse: collapse; margin: 0; }
.editorjs-content .editorjs-table td { border: 1px solid #ddd; padding: 8px 12px; min-width: 50px; }
.editorjs-content .editorjs-table tr:nth-child(even) { background-color: #f9f9f9; }

/* Цитата */
.editorjs-content :deep(blockquote) { border-left: 3px solid #eee; padding: 0.5em 1em; margin: 1em 0; color: #555; background-color: #f9f9f9; }
.editorjs-content :deep(blockquote p) { margin: 0; }
.editorjs-content :deep(blockquote footer) { margin-top: 0.5em; font-size: 0.9em; color: #666; font-style: italic; }

/* Изображение */
.editorjs-content .editorjs-image { margin: 1.5em 0; text-align: center; }
.editorjs-content .editorjs-image img { max-width: 100%; height: auto; border-radius: 4px; }
.editorjs-content .editorjs-image figcaption { margin-top: 0.5em; font-size: 0.9em; color: #666; font-style: italic; }

/* Код */
.editorjs-content :deep(pre) { background-color: #f5f5f5; padding: 1em; border-radius: 4px; overflow-x: auto; margin: 1em 0; }
.editorjs-content :deep(code) { font-family: monospace; font-size: 0.9em; }

/* Разделитель */
.editorjs-content .editorjs-delimiter { border: none; border-top: 1px dashed #ccc; margin: 2em 0; }

/* Embed */
.editorjs-content .editorjs-embed { margin: 1.5em 0; text-align: center; }
.editorjs-content .editorjs-embed iframe { max-width: 100%; border-radius: 4px; }
.editorjs-content .editorjs-embed figcaption { margin-top: 0.5em; font-size: 0.9em; color: #666; font-style: italic; }

/* Неизвестные блоки */
.editorjs-content .unknown-block { background-color: #fff8e1; padding: 1em; margin: 1em 0; border-left: 3px solid #ffc107; }
.editorjs-content .unknown-block pre { font-size: 0.8em; white-space: pre-wrap; margin-top: 0.5em; }

    li{
        list-style:disc!IMPORTANT;
    }
</style>
