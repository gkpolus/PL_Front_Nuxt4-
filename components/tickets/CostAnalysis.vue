<template>
  <div class="ticket_layout">
    <section class="bg-white ticket" style="overflow: hidden;">
      
      <div class="ticket_back" @click="cost_analysis = false">
        
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="#272727"/>
</svg>

        
        <!-- X -->
      
      </div>
      <div class="ticket_content">
          <h2>
            Спасибо, что доверяете нам
          </h2>
          <p>
            Есть смета от другой компании? Пришлите её нам. Мы проанализируем и предложим более выгодные условия по тем же материалам.
          </p>
        <form action="" @submit.prevent="SelectionAnalog">
        <!-- <input type="text" placeholder="Ваш телефон *" required v-model="phone"> -->
        <!-- <textarea name="" id="" placeholder="Опишите вашу задачу 
  (что нужно поставить, количество, сроки)" v-model="text" required></textarea> -->

  <div class="form1" v-if="false">
    <div style="padding: 10px 10px 10px 10px;border-radius: 5px;display: flex;justify-content: center;gap: 10px;background-color: #CE2E411A;font-size: 12px;width: max-content;cursor: pointer;" @click="$refs.fileInput.click()">
      <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.1743 3.37529L10.9178 8.1188C11.8294 9.03038 11.8294 10.5071 10.9178 11.4186C10.0062 12.3302 8.52956 12.3302 7.61798 11.4186L2.46199 6.26264C1.89277 5.69342 1.89277 4.76947 2.46199 4.20025C3.03121 3.63103 3.95517 3.63103 4.52439 4.20025L8.85542 8.53128C9.08228 8.75814 9.08228 9.12937 8.85542 9.35623C8.62855 9.5831 8.25732 9.5831 8.03046 9.35623L4.11191 5.43768L3.49319 6.0564L7.41174 9.97495C7.98096 10.5442 8.90491 10.5442 9.47414 9.97495C10.0434 9.40573 10.0434 8.48178 9.47414 7.91256L5.14311 3.58153C4.23153 2.66995 2.75485 2.66995 1.84328 3.58153C0.931697 4.49311 0.931697 5.96978 1.84328 6.88136L6.99926 12.0373C8.2532 13.2913 10.2826 13.2913 11.5365 12.0373C12.7905 10.7834 12.7905 8.75402 11.5365 7.50008L6.79302 2.75657L6.1743 3.37529Z" fill="#CE2E41"/>
</svg>

      Прикрепить файл
    </div>
        <button type="submit" class="button">

          Отправить файл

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
          <ul class="ul_lead">
          <!-- <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.99 0.00488281C4.47 0.00488281 0 4.48488 0 10.0049C0 15.5249 4.47 20.0049 9.99 20.0049C15.52 20.0049 20 15.5249 20 10.0049C20 4.48488 15.52 0.00488281 9.99 0.00488281ZM13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="#CE2E41"/>
            <path d="M13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="white"/>
            </svg>
            У нас более 2000 наименований товаров, не ошибитесь с выбором, чтобы 
не пришлось тратить время на возвраты
          </li> -->
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.99 0.00488281C4.47 0.00488281 0 4.48488 0 10.0049C0 15.5249 4.47 20.0049 9.99 20.0049C15.52 20.0049 20 15.5249 20 10.0049C20 4.48488 15.52 0.00488281 9.99 0.00488281ZM13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="#CE2E41"/>
            <path d="M13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="white"/>
            </svg>

            Свяжемся в течение  15 минут
          </li>
        </ul>
        <!-- <label for="">
          <input type="checkbox" checked>
          <span>
            Нажимая на кнопку, вы соглашаетесь с <NuxtLink to=""> Пользовательским соглашением</NuxtLink>
          </span>
          </label> -->
  </div>
  <div class="form2">
<span style="font-size: 12px;padding: 10px 0px 10px 0px;">Отправить на почту</span>
<div style="height: 50px;display: flex;align-items: center;gap: 10px;background-color: #CE2E411A;border-radius: 5px;justify-content: center;" @click="window.location.href = 'mailto:zakaz@gk-polus.ru ';">
  <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M16.666 3.83301H3.33268C2.41602 3.83301 1.67435 4.58301 1.67435 5.49967L1.66602 15.4997C1.66602 16.4163 2.41602 17.1663 3.33268 17.1663H16.666C17.5827 17.1663 18.3327 16.4163 18.3327 15.4997V5.49967C18.3327 4.58301 17.5827 3.83301 16.666 3.83301ZM16.666 7.16634L9.99935 11.333L3.33268 7.16634V5.49967L9.99935 9.66634L16.666 5.49967V7.16634Z" fill="#CE2E41"/>
</svg>
  <a href="mailto:zakaz@gk-polus.ru ">zakaz@gk-polus.ru </a>
</div>
  <NuxtLink to="" @click.prevent="copyEmail">
    Скопировать адрес 
  </NuxtLink>
  </div>


      </form>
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
    	&#10060;<!--  Удалить -->
    </button>
  </li>
</ul>
        <p v-if="selectedFiles.length <= 0">
Файла нет, просто свяжитесь с нами любым способом. Мы подберем аналоги и сделаем предложение, от которого нельзя отказаться.Файла нет, просто свяжитесь с нами любым способом. Мы подберем аналоги и сделаем предложение, от которого нельзя отказаться.
        </p>

      
      </div>

      <div style="width: 100%;align-items: center;padding: 10px 40px 40px 40px;display: flex;"><span @click="window.location.href = 'tel:+74951590110';" style="font-size:20px;font-weight:500;width:max-content;min-width:max-content;display:flex;align-items:center;margin:0px 35px 0px 0px;"><svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin:0px 15px 0px 0px;"><path d="M4.12 7.79488C5.56 10.6249 7.88 12.9349 10.71 14.3849L12.91 12.1849C13.18 11.9149 13.58 11.8249 13.93 11.9449C15.05 12.3149 16.26 12.5149 17.5 12.5149C18.05 12.5149 18.5 12.9649 18.5 13.5149V17.0049C18.5 17.5549 18.05 18.0049 17.5 18.0049C8.11 18.0049 0.5 10.3949 0.5 1.00488C0.5 0.454883 0.95 0.00488281 1.5 0.00488281H5C5.55 0.00488281 6 0.454883 6 1.00488C6 2.25488 6.2 3.45488 6.57 4.57488C6.68 4.92488 6.6 5.31488 6.32 5.59488L4.12 7.79488Z" fill="#CE2E41"></path></svg> <a href="tel:+7 (901) 469-19-10">+7 (901) 469-19-10</a> </span>
        <a href="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow"><svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.00488281" width="30" height="30" rx="5" fill="#2AABEE"></rect><path fill-rule="evenodd" clip-rule="evenodd" d="M7.28977 14.8466C11.6626 12.9414 14.5785 11.6854 16.0374 11.0786C20.2031 9.34592 21.0687 9.04494 21.6329 9.035C21.757 9.03282 22.0344 9.06357 22.2141 9.2094C22.3659 9.33253 22.4076 9.49887 22.4276 9.61562C22.4476 9.73236 22.4725 9.99831 22.4527 10.2061C22.2269 12.578 21.2502 18.3338 20.7533 20.9904C20.543 22.1144 20.129 22.4913 19.7281 22.5282C18.8571 22.6084 18.1956 21.9525 17.3519 21.3995C16.0317 20.5341 15.2859 19.9954 14.0044 19.1509C12.5235 18.175 13.4835 17.6386 14.3275 16.762C14.5484 16.5325 18.3864 13.0416 18.4607 12.7249C18.4699 12.6853 18.4786 12.5377 18.3909 12.4597C18.3032 12.3818 18.1737 12.4084 18.0803 12.4296C17.9479 12.4597 15.8389 13.8537 11.7532 16.6116C11.1546 17.0227 10.6123 17.2229 10.1265 17.2124C9.59094 17.2009 8.5607 16.9096 7.79483 16.6607C6.85545 16.3553 6.10886 16.1939 6.17387 15.6753C6.20773 15.4052 6.5797 15.1289 7.28977 14.8466Z" fill="white"></path>
        </svg>
        </a>
        <a href="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow">
          <svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.00488281" width="30" height="30" rx="5" fill="#2CD44A"></rect><path d="M15.756 7.12354H15.7522C11.5468 7.12354 8.12695 10.5443 8.12695 14.7507C8.12695 16.4191 8.66467 17.9655 9.57897 19.2211L8.62844 22.0546L11.5601 21.1174C12.7661 21.9163 14.2048 22.3778 15.756 22.3778C19.9614 22.3778 23.3812 18.9561 23.3812 14.7507C23.3812 10.5453 19.9614 7.12354 15.756 7.12354ZM20.194 17.894C20.01 18.4136 19.2797 18.8445 18.6972 18.9704C18.2987 19.0552 17.7781 19.1229 16.0258 18.3964C13.7844 17.4678 12.3409 15.1902 12.2284 15.0424C12.1207 14.8946 11.3227 13.8364 11.3227 12.7419C11.3227 11.6474 11.8785 11.1144 12.1026 10.8856C12.2866 10.6978 12.5907 10.612 12.8825 10.612C12.9768 10.612 13.0617 10.6168 13.138 10.6206C13.362 10.6301 13.4745 10.6435 13.6223 10.9972C13.8063 11.4405 14.2544 12.535 14.3078 12.6475C14.3621 12.76 14.4165 12.9125 14.3402 13.0603C14.2687 13.2128 14.2058 13.2805 14.0933 13.4102C13.9808 13.5398 13.874 13.639 13.7615 13.7782C13.6585 13.8993 13.5422 14.0289 13.6719 14.253C13.8015 14.4723 14.2496 15.2035 14.9094 15.7908C15.7607 16.5487 16.451 16.7909 16.6979 16.8939C16.8819 16.9701 17.1012 16.952 17.2356 16.809C17.4063 16.625 17.617 16.3199 17.8315 16.0196C17.9841 15.8042 18.1766 15.7775 18.3788 15.8537C18.5847 15.9252 19.6744 16.4639 19.8985 16.5754C20.1225 16.6879 20.2703 16.7413 20.3246 16.8357C20.378 16.9301 20.378 17.3734 20.194 17.894Z" fill="white"></path></svg>
        </a>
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
const {cost_analysis} = storeToRefs(useAuthStore())

import axios from 'axios'
import { apiConfig } from '~/api/api';
const route = useRoute();
const phone = ref()
const text = ref()
async function SelectionAnalog(){
  if (!selectedFiles.value.length) {
    alert('Прикрепите файл сметы')
    return
  }
  try {
    const formData = new FormData()
    formData.append('page', window.location.href)
    formData.append('ticket_name', 'Анализ сметы')
    selectedFiles.value.forEach((file) => {
      formData.append('files', file)
    })

    const response = await axios.post(apiConfig.tickets_all, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    if (response.data && response.status === 200 || response.status === 201){
      cost_analysis.value = false
      navigateTo('/pay-finish')
    }
  } catch(error){
    alert(error)
  }
}
function removeFile(index: number) {
  selectedFiles.value.splice(index, 1)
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
</script>

<style scoped>
.toast {
  position: fixed!IMPORTANT;
  bottom: 20px!IMPORTANT;
  right: 20px!IMPORTANT;
  background: #333!IMPORTANT;
  color: white!IMPORTANT;
  padding: 10px 15px!IMPORTANT;
  border-radius: 8px!IMPORTANT;
  font-size: 14px!IMPORTANT;
  opacity: 0.9!IMPORTANT;
  z-index: 99999!IMPORTANT;
}
.form1,.form2{display: flex;flex-direction: column;width: calc(50% - 20px);gap: 10px;}
.ticket_content{
  display: flex;
  flex-direction: column;
  padding: 40px 40px 20px 40px;
  gap: 20px;
}
form{display: flex;}
.ticket_content form{
  display: flex;
  flex-direction: row;
  gap: 10px;
  justify-content: space-between;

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

.give_lead_info{
  width: 100%;

  && form{
    max-width: 100%;
    z-index: 4;
  }
  
  && input{
    border: 1px solid #959595 ! IMPORTANT;
    border-radius: 5px;
    padding: 10px 10px 10px 10px;
    margin: 0px 0px 10px 0px;
    width: 100%;
  }
  && textarea {
    border: 1px solid #959595 ! IMPORTANT;
    border-radius: 5px;
    padding: 10px 10px 10px 10px;
    margin: 0px 0px 10px 0px;
    width: 100%;
    min-height: 150px;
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
  margin: 0px 0px 00px 0px;
}

.ul_lead{
  line-height: 35px;
  margin: 0px 0px 00px 0px;
  z-index: 4;
  display: flex;
  flex-direction: column;
  gap: 20px;

  li{
    align-items: flex-start;
    line-height: 20px;
    margin: 0px 0px 0px 0px;
  }

  && svg{
    min-width: 18px;
    min-height: 18px;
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
  height: 90dvh;
  border-radius: 20px;
  width: 100%;
  width: calc(100vw - 40px);
  max-width: 769px;
  position: relative;
  height: max-content;
  /* top: 10dvh; */
  max-width: 536px;
  padding: 40px 40px;
  padding: 0px 40px;
  padding: 0;
  overflow-y: auto;
}

.ticket_back{
  position: absolute;
  top: 20px;
  right: 40px;
  font-size: 20px;
  font-weight: 700;font-weight: 400;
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
</style>