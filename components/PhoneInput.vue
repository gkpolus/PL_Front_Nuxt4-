<script setup lang="ts">
import { ref, watch } from 'vue'

const emit = defineEmits(['update:modelValue'])
const props = defineProps<{ modelValue?: string, required?: boolean }>()

const displayValue = ref('')
const rawValue = ref(props.modelValue || '')

watch(
  () => props.modelValue,
  (val) => {
    if (val && val !== rawValue.value) {
      rawValue.value = val
      displayValue.value = formatDisplay(val)
    }
  },
  { immediate: true }
)

function onInput(e: Event) {
  const inputEl = e.target as HTMLInputElement
  let input = inputEl.value.replace(/\D/g, '') // оставляем только цифры

  // --- Определяем префикс по первым цифрам ---
  if (input.startsWith('8')) {
    input = '7' + input.slice(1)
  } else if (input.startsWith('9')) {
    input = '7' + input
  } else if (input.startsWith('7')) {
    input = '7' + input.slice(1)
  } else if (input.startsWith('0')) {
    input = '7' + input.slice(1)
  }

  // --- Ограничиваем длину (11 цифр) ---
  if (input.length > 11) {
    input = input.slice(0, 11)
  }

  rawValue.value = input
  displayValue.value = formatDisplay(input)

  emit('update:modelValue', input)
}

function formatDisplay(num: string): string {
  if (!num) return ''

  let res = '+' + (num.startsWith('7') ? '7 ' : num.slice(0, 1) + ' ')

  if (num.length > 1) res += num.slice(1, 4)
  if (num.length >= 5) res += '-' + num.slice(4, 7)
  if (num.length >= 8) res += '-' + num.slice(7, 9)
  if (num.length >= 10) res += '-' + num.slice(9, 11)

  return res
}
</script>

<template>
  <div class="phone-input">
    <input
      type="tel"
      maxlength="16"
      :value="displayValue"
      @input="onInput"
      placeholder="+7 999-999-99-99"
      :required="required"
      class="border rounded-lg px-3 py-2 w-full focus:outline-none focus:ring-2 focus:ring-blue-400"
    />
  </div>
</template>
<style scoped>
.phone-input{
  border: 2px solid #e5e7eb;
  border-radius: 25px;
  padding: 0px 0px 0px 0px;height: 50px;
  width: 100%;
}
.phone-input input{
  border: none;
  outline: none;
  width: 100%;
  height: 100%;
  font-size: 16px;
  padding: 0 20px;
  border-radius: 25px;
}
</style>