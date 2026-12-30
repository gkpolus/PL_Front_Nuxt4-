<template>
  <div ref="editorContainer"></div>
</template>

<script setup>
import { ref, onMounted, watch, defineProps, defineEmits, defineExpose } from 'vue'
import EditorJS from '@editorjs/editorjs'
import Header from '@editorjs/header'
import List from '@editorjs/list'
import ImageTool from '@editorjs/image'
import Quote from '@editorjs/quote'
import Embed from '@editorjs/embed'
import Paragraph from '@editorjs/paragraph'
import Delimiter from '@editorjs/delimiter'
import Table from '@editorjs/table'

// --- Обёртки с русским названием для тулбара ---
class HeaderRU extends Header {
  static get toolbox() {
    return { title: 'Заголовок', icon: 'H' }
  }
}
class ListRU extends List {
  static get toolbox() {
    return { title: 'Список', icon: 'UL' }
  }
}
class ImageRU extends ImageTool {
  static get toolbox() {
    return { title: 'Изображение', icon: '<svg>…</svg>' } // можно оставить иконку
  }
}
class QuoteRU extends Quote {
  static get toolbox() {
    return { title: 'Цитата', icon: '"' }
  }
}
class EmbedRU extends Embed {
  static get toolbox() {
    return { title: 'Встраивание', icon: '▶' }
  }
}
class ParagraphRU extends Paragraph {
  static get toolbox() {
    return { title: 'Текст', icon: 'T' }
  }
}
class TableRU extends Table {
  static get toolbox() {
    return { title: 'Таблица', icon: 'T' }
  }
}

// --- Props и ref ---
const props = defineProps({
  initialData: {
    type: Object,
    default: () => ({
      time: Date.now(),
      blocks: [{ type: 'paragraph', data: { text: 'Загрузка статьи...' } }]
    })
  }
})

const emit = defineEmits(['change'])
const editorContainer = ref(null)
const editor = ref(null)

// --- Инициализация EditorJS ---
const initEditor = (data) => {
  const safeData = JSON.parse(JSON.stringify(data))

  editor.value = new EditorJS({
    holder: editorContainer.value,
    placeholder: 'Введите текст...',
    tools: {
      header: { class: HeaderRU, config: { placeholder: 'Введите заголовок', levels: [2,3,4], defaultLevel: 2 } },
      list: { class: ListRU, inlineToolbar: ['bold','italic','link'] },
      image: { class: ImageRU, config: { endpoints: { byFile: '/upload' }, captionPlaceholder: 'Описание изображения' } },
      quote: { class: QuoteRU, inlineToolbar: true, config: { quotePlaceholder: 'Введите цитату', captionPlaceholder: 'Автор цитаты' } },
      embed: { class: EmbedRU, config: { services: { youtube: true, coub: true } } },
      paragraph: { class: ParagraphRU, inlineToolbar: ['bold','italic','link'] },
      delimiter: Delimiter,
      table: { class: TableRU, inlineToolbar: ['bold','italic'], config: { rows: 2, cols: 2 } }
    },
    data: safeData,
    onChange: async () => {
      const output = await editor.value.save()
      emit('change', output)
    }
  })
}

const updateEditorContent = async (newData) => {
  if (!editor.value) return
  const safeData = JSON.parse(JSON.stringify(newData))
  await editor.value.render(safeData)
}

onMounted(() => initEditor(props.initialData))

watch(
  () => props.initialData,
  (newData) => updateEditorContent(newData),
  { deep: true }
)

defineExpose({
  async save() {
    return await editor.value.save()
  }
})
</script>

<style>
/* Можно добавить стили для русского тулбара, если нужно */
</style>