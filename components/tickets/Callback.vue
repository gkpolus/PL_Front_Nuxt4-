<template>
  <div class="ticket_layout Callback">
    <section class="bg-white ticket">
      <div class="ticket_back" @click="callback = false">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="#272727"/>
        </svg>
      </div>
      <div class="ticket_content">
        <h2>Заказать звонок</h2>
        <p>Оставьте номер — менеджер перезвонит и ответит на вопросы по заказу, ценам и доставке.</p>

        <ul class="ul_lead">
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M9.99 0.00488281C4.47 0.00488281 0 4.48488 0 10.0049C0 15.5249 4.47 20.0049 9.99 20.0049C15.52 20.0049 20 15.5249 20 10.0049C20 4.48488 15.52 0.00488281 9.99 0.00488281ZM13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="#CE2E41"/>
              <path d="M13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="white"/>
            </svg>
            Свяжемся в течение 15 минут в рабочее время
          </li>
        </ul>

        <form @submit.prevent="submitCallback">
          <input type="text" placeholder="Ваше имя" v-model="name">
          <input type="tel" placeholder="Ваш телефон *" required v-model="phone">
          <textarea placeholder="Комментарий (необязательно)" v-model="text" rows="3"></textarea>
          <button type="submit" class="button" :disabled="loading">
            {{ loading ? 'Отправляем…' : 'Жду звонка' }}
            <svg v-if="!loading" width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3.5 10.5949L8.08 6.00488L3.5 1.41488L4.91 0.00488281L10.91 6.00488L4.91 12.0049L3.5 10.5949Z" fill="white"/>
            </svg>
          </button>
          <label>
            <input type="checkbox" checked>
            <span>
              Нажимая на кнопку, Вы даете согласие на обработку Ваших персональных данных на условиях и для целей, определенных в политике конфиденциальности
            </span>
          </label>
        </form>
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'
import { apiConfig } from '~/api/api'

const { callback } = storeToRefs(useAuthStore())
const name = ref('')
const phone = ref('')
const text = ref('')
const loading = ref(false)
const requestKey = createRequestKey()

async function submitCallback() {
  if (missingRequired([phone.value]) || invalidPhone(phone.value)) {
    alert('Укажите телефон: не меньше 10 цифр, без букв')
    return
  }
  if (!beginTicketSubmit()) return
  loading.value = true
  try {
    const response = await axios.post(apiConfig.tickets_all, {
      phone: phone.value,
      user_name: name.value,
      text: text.value,
      page: window.location.href,
      ticket_name: 'Заказать звонок',
      communication_method: 'Телефон',
      request_key: requestKey,
    })
    if (response.data && (response.status === 200 || response.status === 201)) {
      callback.value = false
      navigateTo('/pay-finish')
    }
  } catch (error: any) {
    alert(error?.response?.data?.error || 'Не удалось отправить заявку')
  } finally {
    loading.value = false
    endTicketSubmit()
  }
}
</script>

<style scoped>
.ticket_layout{
  position: relative;
  right: 0;
  left: 0;
  display: flex;
  align-items: center;
  justify-content: center;
}

.ticket{
  width: calc(100vw - 40px);
  max-width: 420px;
  min-width: 200px;
  margin: 0 auto;
  border-radius: 20px;
  overflow: hidden;
  position: relative;
  height: max-content;
  padding: 0;
}

.ticket_back{
  position: absolute;
  top: 20px;
  right: 24px;
  z-index: 2;
  font-size: 20px;
  font-weight: 400;
  cursor: pointer;
}

.ticket_back:hover{
  opacity: 0.9;
}

.ticket_content{
  display: flex;
  flex-direction: column;
  padding: 40px 28px 24px;
  gap: 16px;
  width: 100%;
}

.ticket_content h2{
  font-size: 28px;
  font-weight: 700;
  line-height: 1.2;
  margin: 0;
  color: #272727;
  padding-right: 28px;
}

.ticket_content p{
  font-size: 15px;
  line-height: 1.45;
  margin: 0;
  color: #272727;
}

.ul_lead{
  display: flex;
  flex-direction: column;
  gap: 12px;
  margin: 0;
  padding: 0;
  list-style: none;
  line-height: 20px;
}

.ul_lead li{
  display: flex;
  gap: 10px;
  align-items: flex-start;
  font-size: 14px;
  line-height: 1.4;
  margin: 0;
}

.ul_lead svg{
  flex: 0 0 auto;
  min-width: 18px;
  min-height: 18px;
  max-width: 18px;
  max-height: 18px;
  margin-top: 1px;
}

.ticket_content form{
  display: flex;
  flex-direction: column;
  gap: 0;
  max-width: 100%;
  z-index: 4;
}

.ticket_content form input[type="text"],
.ticket_content form input[type="tel"],
.ticket_content form textarea{
  border: 1px solid #959595;
  border-radius: 5px;
  padding: 10px 20px;
  margin: 0 0 10px;
  width: 100%;
  font-size: 15px;
  background: #fff;
}

.ticket_content form input[type="text"],
.ticket_content form input[type="tel"]{
  height: 50px;
}

.ticket_content form textarea{
  min-height: 90px;
  resize: vertical;
}

.ticket_content form .button{
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 10px;
  border-radius: 999px;
  margin: 0;
}

.ticket_content form label{
  display: flex;
  align-items: flex-start;
  width: 100%;
  justify-content: flex-start;
  margin: 16px 0 0;
  max-width: 100%;
  gap: 0;
}

.ticket_content form label input[type="checkbox"]{
  margin: 2px 10px 0 0 !important;
  height: 20px !important;
  width: 20px !important;
  min-width: 20px;
  flex: 0 0 auto;
}

.ticket_content form label span{
  display: inline;
  width: 100%;
  font-size: 12px;
  color: #959595;
  line-height: 1.35;
}

@media (max-width: 979px){
  .ticket_content h2{
    font-size: 24px;
  }
}

@media (max-width: 679px){
  .ticket{
    max-width: 100%;
  }

  .ticket_content{
    padding: 28px 20px 20px;
  }

  .ticket_back{
    right: 20px;
  }
}
</style>
