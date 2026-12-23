<template>
  <!-- <div v-if="modelValue" class="modal" @click.self="close_modal">
    <div class="modal-content">
      <slot />
    </div>
  </div> -->
    <div
    v-if="modelValue"
    class="modal"
    @mousedown="handleMouseDown"
    @click.self="handleBackdropClick"
  >
    <div class="modal-content" ref="modalContent">
      <slot />
    </div>
  </div>
</template>

<!-- <script setup lang="ts">
const props = defineProps<{ modelValue: boolean }>()
const emit = defineEmits(["update:modelValue"]);
function close_modal(){
  emit("update:modelValue", false);
  document.querySelector('html').style.overflow = 'auto'
}
function asdasd(){
  document.querySelector('html').style.overflow = 'hidden';
}
// следим за состоянием модалки (только на клиенте)
if (process.client) {
  watch(
    () => props.modelValue,
    (val) => {
      const html = document.querySelector("html");
      if (!html) return;
      if (val) {
        const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
        html.style.overflow = "hidden";
        html.style.paddingRight = scrollbarWidth ? `${scrollbarWidth}px` : "6px";
      } else {
        html.style.overflow = "auto";
        html.style.paddingRight = "";
      }
    },
    { immediate: true }
  );
}
onMounted(() => {})
</script> -->
<script setup lang="ts">
import { ref } from "vue";

const props = defineProps<{ modelValue: boolean }>();
const emit = defineEmits(["update:modelValue"]);

const modalContent = ref<HTMLElement | null>(null);
let clickStartedInside = false;

function close_modal() {
  emit("update:modelValue", false);
  document.querySelector("html")!.style.overflow = "auto";
}

function handleMouseDown(e: MouseEvent) {
  // Проверяем, был ли клик начат внутри контента
  clickStartedInside = modalContent.value?.contains(e.target as Node) ?? false;
}

function handleBackdropClick(e: MouseEvent) {
  // Закрываем только если клик начался и закончился снаружи
  if (!clickStartedInside) {
    close_modal();
  }
  clickStartedInside = false; // сбрасываем состояние
}

// следим за состоянием модалки (только на клиенте)
if (process.client) {
  watch(
    () => props.modelValue,
    (val) => {
      const html = document.querySelector("html");
      if (!html) return;
      if (val) {
        const scrollbarWidth =
          window.innerWidth - document.documentElement.clientWidth;
        html.style.overflow = "hidden";
        html.style.paddingRight = scrollbarWidth
          ? `${scrollbarWidth}px`
          : "6px";
      } else {
        html.style.overflow = "auto";
        html.style.paddingRight = "";
      }
    },
    { immediate: true }
  );
}
</script>
<style scoped>.modal{display: flex;align-items: center;position: fixed;background-color: #00000020;background-color: #00000079;width: 100%;height: 100dvh;padding: 40px 40px 40px 40px;padding: 0px 0px 0px 0px;z-index: 999999;}.modal-content{width: calc(100% - 40px);margin: 0 auto;height: max-content;/*display: flex;justify-content: center;align-items: center;*/width: max-content;max-height: 95dvh;
    overflow: hidden;
    overflow-y: auto;}
    @media (max-width: 768px){
      .modal-content{
        margin: 0 auto;
        max-width: 100%;
        min-width: 0;
        height: 100dvh;
        width: 100%;
        border-radius: 0px;
    overflow: hidden;
    overflow-y: auto;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: #FFFFFF;
  }
    }


    
    </style>