<template>
  <div>
    <form @submit.prevent="register">
      <input v-model="email" type="email" placeholder="Email" required />
      <input v-model="phone_number" placeholder="Телефон" required />
      <input v-model="password" type="password" placeholder="Пароль" required />
      <button type="submit">Зарегистрироваться</button>
    </form>
    <div v-if="message">{{ message }}</div>
    <form @submit.prevent="verifyCode">
      <input v-model="code" placeholder="Введите код подтверждения" required />
      <button type="submit">Подтвердить</button>
    </form>
    <div v-if="message2">{{ message2 }}</div>
  </div>



  <div>
    <label for="phone">Введите номер телефона:</label>
    <input
      id="phone"
      type="text"
      v-model="formattedPhone"
      @input="formatPhone"
      @focus="setDefault"
      placeholder="+7 (___) ___-__-__"
    />
  </div>
</template>

<script lang="ts" setup>
import { ref } from 'vue';
const formattedPhone = ref('+7 ');
const formatPhone = (event) => {
  // Получаем введенное значение
  const input = event.target.value;
  // Удаляем все символы, кроме цифр
  const digits = input.replace(/\D/g, '');
  // Форматируем номер
  let formatted = '+7 ';
  if (digits.length > 0) {
    formatted += `(${digits.slice(1, 4)}`;
  }
  if (digits.length >= 4) {
    formatted += `) ${digits.slice(4, 7)}`;
  }
  if (digits.length >= 7) {
    formatted += `-${digits.slice(7, 9)}`;
  }
  if (digits.length >= 9) {
    formatted += `-${digits.slice(9, 11)}`;
  }
  formattedPhone.value = formatted;
  // Устанавливаем курсор в нужное положение
  setTimeout(() => {
    event.target.selectionStart = event.target.selectionEnd = formatted.length;
  }, 0);
};
const setDefault = () => {
  if (!formattedPhone.value || formattedPhone.value === '+7 ') {
    formattedPhone.value = '+7 ';
  }
};
const email = ref('')
const phone_number = ref('')
const password = ref('')
const message = ref('')
const code = ref('')
const message2 = ref('')
const register = async () => {
  try {
    const response = await useFetch('http://127.0.0.1:8000/api/register/', {
      method: 'POST',
      body: {
        email: email.value,
        phone: phone_number.value,
        password: password.value,
      },
    });
    if (response.error.value) {
      message.value = response.error.value.data.error || 'Ошибка регистрации';
    } else {
      message.value = response.data.value.message;
    }
  } catch (error) {
    message.value = 'Ошибка регистрации';
  }
}
const verifyCode = async () => {
  try {
    const response = await useFetch('http://127.0.0.1:8000/api/verify-code/', {
      method: 'POST',
      body: {
        code: code.value,
      },
    });
    if (response.error.value) {
      message2.value = response.error.value.data.error || 'Ошибка подтверждения кода';
    } else {
      message2.value = response.data.value.message;
    }
  } catch (error) {
    message2.value = 'Ошибка подтверждения кода';
  }
}
</script>

<style>

</style>