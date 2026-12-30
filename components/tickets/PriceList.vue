<template>
  <div class="ticket_layout PriceList">
    <section class="bg-white ticket">
      <div class="ticket_back" @click="price_list=false">
      
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="#272727"/>
</svg>
                <!-- X -->
      
      </div>
      <div class="ticket_content">
          <h2>

            Получить быстрый заказ по списку или готовому файлу

          </h2>
          <p>
            Загрузите список, спецификацию товаров или прикрепите файл в любом формате.
          </p>
        
        <ul class="ul_lead">
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.99 0.00488281C4.47 0.00488281 0 4.48488 0 10.0049C0 15.5249 4.47 20.0049 9.99 20.0049C15.52 20.0049 20 15.5249 20 10.0049C20 4.48488 15.52 0.00488281 9.99 0.00488281ZM13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="#CE2E41"/>
            <path d="M13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="white"/>
            </svg>

Менеджер подберет товары, отправит коммерческое предложение с оптовыми ценами и сроками доставки.
          </li>
          <!-- <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.99 0.00488281C4.47 0.00488281 0 4.48488 0 10.0049C0 15.5249 4.47 20.0049 9.99 20.0049C15.52 20.0049 20 15.5249 20 10.0049C20 4.48488 15.52 0.00488281 9.99 0.00488281ZM13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="#CE2E41"/>
            <path d="M13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="white"/>
            </svg>

            Свяжемся в течение  15 минут
          </li> -->
        </ul>
      <form action="" @submit.prevent="SelectionAnalog">
        <input type="text" placeholder="Ваш телефон для связи *" required v-model="phone">
        <textarea name="" id="" placeholder="Вставьте список нужных товаров и их количество. Укажите подробности задачи." v-model="text" required></textarea>
                <input
          type="file"
          id="fileUpload"
          multiple
          @change="handleFiles"
          ref="fileInput"
          style="display: none"
        />
        <ul v-if="selectedFiles.length > 0">
  <li v-for="(file, index) in selectedFiles" :key="index">
    {{ file.name }} ({{ (file.size / 1024).toFixed(1) }} KB)
    <button type="button" @click="removeFile(index)">
    &#10060;
      <!-- Удалить -->
    </button>
  </li>
</ul>
        <button type="button" class="form_file_button_item" @click="$refs.fileInput.click()"><svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.17528 3.37529L10.9188 8.1188C11.8304 9.03038 11.8304 10.5071 10.9188 11.4186C10.0072 12.3302 8.53054 12.3302 7.61896 11.4186L2.46297 6.26264C1.89375 5.69342 1.89375 4.76947 2.46297 4.20025C3.03219 3.63103 3.95614 3.63103 4.52536 4.20025L8.85639 8.53128C9.08326 8.75814 9.08326 9.12937 8.85639 9.35623C8.62953 9.5831 8.2583 9.5831 8.03144 9.35623L4.11289 5.43768L3.49417 6.0564L7.41272 9.97495C7.98194 10.5442 8.90589 10.5442 9.47511 9.97495C10.0443 9.40573 10.0443 8.48178 9.47511 7.91256L5.14408 3.58153C4.2325 2.66995 2.75583 2.66995 1.84425 3.58153C0.932673 4.49311 0.932673 5.96978 1.84425 6.88136L7.00024 12.0373C8.25417 13.2913 10.2836 13.2913 11.5375 12.0373C12.7914 10.7834 12.7914 8.75402 11.5375 7.50008L6.794 2.75657L6.17528 3.37529Z" fill="#CE2E41"/>
</svg>
 Прикрепить документы (смету и пр.)</button>
        <button type="submit" class="button">

          Отправить список

          <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clip-path="url(#clip0_101_3601)">
          <path d="M3.5 10.5949L8.08 6.00488L3.5 1.41488L4.91 0.00488281L10.91 6.00488L4.91 12.0049L3.5 10.5949Z" fill="white"/>
          </g>
          <defs>
          <clipPath id="clip0_101_3601">
          <rect width="12" height="12" fill="white" transform="translate(0.5 0.00488281)"/>
          </clipPath>
          </defs>
          </svg>
        </button>
        <label for="">
          <input type="checkbox" checked>
          <span>
            Нажимая на кнопку, Вы даете согласие на обработку Ваших персональных данных на условиях и для целей, определенных в политике конфиденциальности, политике обработки персональных данных и пользовательском соглашении
          </span>
          
        </label>
        <h2>Нет времени ждать?</h2>
        <p>Закажите в 1 клик</p>

        <div class="ticket_form_social_layout">
          <div class="social_item" style="background-color: #2CD44A;color: #FFFFFF;text-align: center;">
           <NuxtLink to="https://wa.me/79060590110" style="text-align: center;"> Заказ через WhatsApp</NuxtLink>
          </div>
          <div class="social_item" style="background-color: #2AABEE;color: #FFFFFF;text-align: center;">
           <NuxtLink to="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow" style="text-align: center;"> Заказ через Telegram</NuxtLink>
          </div>
          <div class="social_item" style="background-color: inherit;padding: 10px 0px 10px 1px;width: 33%;">
            <span @click="window.location.href = 'mailto:zakaz@gk-polus.ru';">
              <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M16.6666 3.8335H3.33329C2.41663 3.8335 1.67496 4.5835 1.67496 5.50016L1.66663 15.5002C1.66663 16.4168 2.41663 17.1668 3.33329 17.1668H16.6666C17.5833 17.1668 18.3333 16.4168 18.3333 15.5002V5.50016C18.3333 4.5835 17.5833 3.8335 16.6666 3.8335ZM16.6666 7.16683L9.99996 11.3335L3.33329 7.16683V5.50016L9.99996 9.66683L16.6666 5.50016V7.16683Z" fill="#CE2E41"/>
              </svg>
              <a href="mailto:zakaz@gk-polus.ru">zakaz@gk-polus.ru</a>
            </span>
              <NuxtLink to="" style="font-size: 12px;font-size: 12px;
    padding: 0px 0px 0px 30px;" @click.prevent="copyEmail">Скопировать адрес</NuxtLink>
          </div>
        </div>
      </form>
      
      
      </div>
    </section>
  </div>
      <!-- уведомление -->
    <transition name="fade">
      <div v-if="showToast" class="toast">Email скопирован 📋</div>
    </transition>
</template>

<script lang="ts" setup>
import {useAuthStore} from '@/stores/auth';
const {price_list, wholesale_prices} = storeToRefs(useAuthStore())

import axios from 'axios'
import { apiConfig } from '~/api/api';
const route = useRoute();
const phone = ref()
const requestKey = createRequestKey()
const text = ref()

const selectedFiles = ref<File[]>([])

function handleFiles(event: Event) {
  const input = event.target as HTMLInputElement
  if (input.files) {
    const newFiles = Array.from(input.files)

    // Фильтруем, чтобы не было дубликатов по имени + размеру
    const existing = selectedFiles.value.map(f => f.name + f.size)
    const uniqueFiles = newFiles.filter(
      f => !existing.includes(f.name + f.size)
    )

    selectedFiles.value.push(...uniqueFiles)
    //console.log('📎 Все файлы:', selectedFiles.value)
  }
}

function removeFile(index: number) {
  selectedFiles.value.splice(index, 1)
}
async function SelectionAnalog(){
  if (missingRequired([phone.value, text.value])) {
    alert('Заполните обязательные поля')
    return
  }
  if (!beginTicketSubmit()) return
  try {
    const formData = new FormData()
    formData.append('phone', phone.value)
    // formData.append('email', email.value)
    formData.append('page', window.location.href)
    formData.append('text', text.value)
    formData.append('ticket_name', 'быстрый заказ по списку файлов')
    formData.append('communication_method', 'Телефон')
    formData.append('request_key', requestKey)
    // formData.append('inn', inn.value)
    // 🔹 Добавляем все выбранные файлы в FormData
    selectedFiles.value.forEach(file => {
      formData.append('files', file)
    })
    const response = await axios.post(apiConfig.tickets_all, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    if (response.data && response.status === 200 || response.status === 201){
      wholesale_prices.value = false
      price_list.value = false
      navigateTo('/pay-finish')
    }
  } catch(error){
    alert(error)
  } finally {
    endTicketSubmit()
  }
}
const showToast = ref(false)

function copyEmail() {
  const email = 'info@gk-polus.ru'
  navigator.clipboard.writeText(email).then(() => {
    showToast.value = true
    setTimeout(() => {
      showToast.value = false
    }, 2000)
  })
}
</script>

<style scoped>
.ticket_form_social_layout{
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 10px;
}
.social_item{
  width: 30%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 5px;
  padding: 10px 20px 10px 20px;
  border-radius: 5px;
  text-align: center;
}
.social_item span{display: flex;gap: 10px;}
.social_item a{font-size: 14px;text-align: left;width: 100%;}.social_item a:hover{color: inherit;}
@media (max-width: 600px){
  .ticket_form_social_layout{

  }
  .ticket_form_social_layout .social_item{
    width: calc(50% - 7px);
  }
  .ticket_form_social_layout .social_item:last-child{
    min-width: 100%;
    justify-content: space-between;
    flex-direction: row;
    span{
      min-width: 50%;
      font-size: 13px!IMPORTANT;
      align-items: center;
      display: flex;
    }
    a{
      min-width: 50%;
      font-size: 11px!IMPORTANT;
      align-items: center;
      display: flex;
    }
  }
}
.ticket_content{
  display: flex;
  flex-direction: column;
  padding: 40px 40px 20px 40px;
  gap: 20px;
}

.ticket_content form{
  display: flex;
  flex-direction: column;
  gap: 10px;

  input{
    padding: 10px 20px 10px 20px;
    border: 1px solid #00000020;
    width: 100%;
    border-radius: 5px;
    height: 50px;
  }
  
  button{
    height: 50px;
    display: flex;
    gap: 10px;
  }
}
label{
  display: flex;
  align-items: center;
  width: max-content;
  justify-content: flex-start;
  margin: 20px 0px 20px 0px;
  max-width: 100%;

  input{
    margin: 0px 10px 0px 0px!IMPORTANT;
    height: 20px!IMPORTANT;
    width: 20px!IMPORTANT;
  }

  span{
    display: inline;
    width: 100%;
    font-size: 12px;
    color: #959595;
  }
}

.give_lead_info, .ticket_content{
  width: 100%;

  && form{
    max-width: 100%;
    z-index: 4;
  }
  
  && input{
    border: 1px solid #959595 ! IMPORTANT;
    border-radius: 5px;
    padding: 10px 10px 10px 10px;
    padding: 10px 20px 10px 20px;
    margin: 0px 0px 10px 0px;
    width: 100%;
  }
  && textarea {
    border: 1px solid #959595 ! IMPORTANT;
    border-radius: 5px;
    padding: 10px 10px 10px 10px;
    margin: 0px 0px 10px 0px;
    width: 100%;
    min-height: 120px;
    padding: 10px 20px 10px 20px;
    border: 1px solid #00000020;
  }
}

.give_lead{
  position: relative;

  & img{
    object-fit: cover;
    height: calc(100% - 125px);

    -o-object-fit: cover;
    object-fit: cover;
    height: calc(100% - 126px);
    height: auto;
    width: 60vw;
    max-width: 500px;
    z-index: 2;
  }
}

.give_lead_img{
  position: absolute;
  right: 0;
  bottom: 0;
  object-fit: cover;
  width: auto;
}

h2{
  font-size: 30px;
  font-weight: 700;
  margin: 0px 0px 0px 0px;
}
p{
  font-size: 16px;
  margin: 0px 0px 0px 0px;
}

.ul_lead{
  line-height: 35px;
  margin: 0px 0px 0px 0px;
  z-index: 4;
  display: flex;
  gap: 20px;
  flex-direction: column;


  li{
    align-items: flex-start;
    line-height: 20px;
    margin: 0px 0px 0px 0px;
  }

  && svg{
    min-width: 18px;
    min-height: 18px;
    max-width: 18px;
    max-height: 18px;
  }

  b{
    display: inline;
    height: max-content;
    width: max-content;
    padding: 0;
    margin: 0;
  }
}


.ticket_layout{
  /* background-color: #00000020;
  position: fixed; */
  position: relative;
  right: 0;
  left: 0;
  display: block;
  align-items: center;
  justify-content: center;
  /* z-index: 99999999;
  width: 100%;
  height: 100dvh; */
  display: flex;
}
.ticket{
  max-width: 100%;
  margin: 0 auto;
  border-radius: 20px;
  width: 100%;
  width: calc(100vw - 40px);
  max-width: 769px;
  position: relative;
  height: max-content;
  min-width: 200px;
  /* top: 10dvh; */
  max-width: 536px;
  padding: 40px 40px;
  padding: 0px 40px;
  padding: 0;
}

.ticket_back{
  position: absolute;
  top: 20px;
  right: 40px;
  font-size: 20px;
  font-weight: 700;
  font-weight: 400;
  cursor: pointer;
}
.ticket_back:hover{opacity: 0.9;}
@media (max-width: 979px){
  .give_lead{
  position: relative;

  & img{
    object-fit: cover;
    height: calc(100% - 125px);

    -o-object-fit: cover;
    object-fit: cover;
    height: calc(100% - 126px);
    height: auto;
    width: 60vw;
    max-width: 350px;
    z-index: 2;
    right: -15%;
  }
}

  h2{
    font-size: 25px;
  }
  .give_lead_info{
    width: 70%;
  }

  p{
    font-size: 16px;
  }
  .ul_lead li{
    font-size: 14px;
  }

  .give_lead_info{
    padding: 50px 0px 50px 0px;
  }
}

@media (max-width: 679px){
  .give_lead_info{
    max-width: 100%;
    width: 100%;
  }
  .give_lead img{
    display: none;
  }
  label{
    width: 100%;
  }
}

.toast {
  position: fixed;
  bottom: 20px;
  right: 20px;
  background: #333;
  color: white;
  padding: 10px 15px;
  border-radius: 8px;
  font-size: 14px;
  opacity: 0.9;
}

/* анимация появления/скрытия */
.fade-enter-active, .fade-leave-active {
  transition: opacity 0.3s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
}
</style>