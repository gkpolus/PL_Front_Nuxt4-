<template>
  <div ref="observer" v-if="isVisible">
    <slot></slot>
  </div>
</template>
<script setup>
import { ref, onMounted, onUnmounted } from 'vue';
const props = defineProps(['id']);
const isVisible = ref(false);
const observer = ref(null);
const loadComponent = (entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      //console.log(`Компонент ${props.id} загружен`);  Логируем загрузку компонента
      isVisible.value = true;
      if (observer.value) {
        observer.value.disconnect();
      }
    }
  });
};
onMounted(() => {
  observer.value = new IntersectionObserver(loadComponent, {
    root: null, 
    threshold: 0.1 // Загружать компонент, когда 10% его видимо
  });
  
  // Проверяем, существует ли элемент перед наблюдением
  const element = document.querySelector(`#${props.id}`);
  if (element) {
    observer.value.observe(element);
  } else {
    // console.error(`Элемент с id ${props.id} не найден`);
  }
});
onUnmounted(() => {
  if (observer.value) {
    observer.value.disconnect();
  }
});
</script>