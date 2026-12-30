<template>
  <Teleport to="body">
    <dialog
      id="card-view"
      ref="dialogRef"
      class="partner-card-view"
      aria-labelledby="card-title"
      @click="onBackdropClick"
      @close="onNativeClose"
      @cancel.prevent="close"
    >
      <div class="cardbar">
        <strong id="card-title">Карта партнёра ГК ПОЛЮС</strong>
        <a
          href="/partner-card.pdf"
          download="Карта партнера ООО ГК ПОЛЮС 04.09.pdf"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5"/>
          </svg>
          Скачать PDF
        </a>
        <button type="button" aria-label="Закрыть" @click="close">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true">
            <path d="M4 4l12 12M4 16L16 4"/>
          </svg>
        </button>
      </div>
      <section ref="sheetRef" tabindex="0">
        <img
          src="/partner-card.png"
          alt="Карта партнёра ГК ПОЛЮС, страница 1 из 1"
          width="860"
          height="1216"
        >
      </section>
    </dialog>
  </Teleport>
</template>

<script lang="ts" setup>
const props = defineProps<{ modelValue: boolean }>()
const emit = defineEmits<{ 'update:modelValue': [value: boolean] }>()

const dialogRef = ref<HTMLDialogElement | null>(null)
const sheetRef = ref<HTMLElement | null>(null)

function close() {
  emit('update:modelValue', false)
}

function onNativeClose() {
  if (props.modelValue) emit('update:modelValue', false)
}

function onBackdropClick(event: MouseEvent) {
  if (event.target === dialogRef.value) close()
}

function lockScroll(lock: boolean) {
  if (!import.meta.client) return
  document.documentElement.style.overflow = lock ? 'hidden' : ''
  document.body.style.overflow = lock ? 'hidden' : ''
}

watch(
  () => props.modelValue,
  async (open) => {
    if (!import.meta.client) return
    await nextTick()
    const dialog = dialogRef.value
    if (!dialog) return
    if (open) {
      if (!dialog.open) dialog.showModal()
      if (sheetRef.value) sheetRef.value.scrollTop = 0
      lockScroll(true)
    } else if (dialog.open) {
      dialog.close()
      lockScroll(false)
    } else {
      lockScroll(false)
    }
  },
)

onUnmounted(() => {
  lockScroll(false)
})
</script>

<style scoped>
.partner-card-view{
  margin: auto;
  position: fixed;
  inset: 0;
  width: min(860px, 94vw);
  max-width: 94vw;
  max-height: 92vh;
  padding: 0;
  border: 0;
  border-radius: 18px;
  background: #fff;
  color: #272727;
  box-shadow: 0 20px 70px #0003;
  font: 500 20px "GT Eesti Pro Text", sans-serif;
  overflow: hidden;
}

.partner-card-view:not([open]){
  display: none;
}

.partner-card-view::backdrop{
  background: rgba(22, 27, 34, .56);
}

.cardbar{
  display: flex;
  align-items: center;
  gap: 14px;
  height: 76px;
  padding: 0 20px 0 26px;
  border-bottom: 1px solid #e8e8e8;
}

.cardbar strong{
  margin-right: auto;
  line-height: 1.15;
}

.cardbar a,
.cardbar button{
  border: 0;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font: 500 16px "GT Eesti Pro Text", sans-serif;
  border-radius: 24px;
  height: 42px;
}

.cardbar a{
  background: #ce2e41;
  color: #fff;
  padding: 0 20px;
  text-decoration: none;
  white-space: nowrap;
}

.cardbar a:hover{
  background: #b12435;
}

.cardbar button{
  background: #f5f5f5;
  color: #272727;
  width: 42px;
  flex-shrink: 0;
}

.cardbar button:hover{
  background: #e8e8e8;
}

.partner-card-view section{
  display: block;
  margin: 0;
  padding: 0;
  max-height: calc(92vh - 76px);
  overflow: auto;
  overscroll-behavior: contain;
}

.partner-card-view img{
  width: 100%;
  height: auto;
  display: block;
}

@media (max-width: 600px){
  .cardbar{
    gap: 6px;
    padding: 0 8px;
    font-size: 15px;
  }

  .cardbar a{
    font-size: 14px;
    padding: 0 10px;
  }
}
</style>
