<template>
  <div class="ticket_layout">
    <section class="bg-white ticket" style="overflow: hidden;">
      
      <div class="ticket_back" @click="close">
      
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="#272727"/>
</svg>
        <!-- X -->
      
      </div>
      <div class="content give_lead">
        <img src="~/assets/img/give_lead.png" alt="" class="give_lead_img">
        <div class="give_lead_info p-125-0" style="padding: 20px 20px 20px 20px">
          <h2>
            Комплексное снабжение строительных объектов 
      </h2>
        
        <ul class="ul_lead">
          <li>
<svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9 0.5C4.032 0.5 0 4.532 0 9.5C0 14.468 4.032 18.5 9 18.5C13.968 18.5 18 14.468 18 9.5C18 4.532 13.968 0.5 9 0.5ZM7.2 14L2.7 9.5L3.969 8.231L7.2 11.453L14.031 4.622L15.3 5.9L7.2 14Z" fill="#CE2E41"/>
</svg>


Изучим и свяжемся в течение  15 минут
          </li>
        </ul>
      <form action="" @submit.prevent="GiveLead">
        <input type="text" placeholder="Ваш телефон *" required v-model="phone">
        <textarea name="" id="" placeholder="Опишите вашу задачу 
  (что нужно поставить, количество, сроки)" v-model="text" required></textarea>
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
        <button type="button" class="form_file_button_item" @click="$refs.fileInput.click()" style="margin: 0px 0px 10px 0px;"><svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.17528 3.37529L10.9188 8.1188C11.8304 9.03038 11.8304 10.5071 10.9188 11.4186C10.0072 12.3302 8.53054 12.3302 7.61896 11.4186L2.46297 6.26264C1.89375 5.69342 1.89375 4.76947 2.46297 4.20025C3.03219 3.63103 3.95614 3.63103 4.52536 4.20025L8.85639 8.53128C9.08326 8.75814 9.08326 9.12937 8.85639 9.35623C8.62953 9.5831 8.2583 9.5831 8.03144 9.35623L4.11289 5.43768L3.49417 6.0564L7.41272 9.97495C7.98194 10.5442 8.90589 10.5442 9.47511 9.97495C10.0443 9.40573 10.0443 8.48178 9.47511 7.91256L5.14408 3.58153C4.2325 2.66995 2.75583 2.66995 1.84425 3.58153C0.932673 4.49311 0.932673 5.96978 1.84425 6.88136L7.00024 12.0373C8.25417 13.2913 10.2836 13.2913 11.5375 12.0373C12.7914 10.7834 12.7914 8.75402 11.5375 7.50008L6.794 2.75657L6.17528 3.37529Z" fill="#CE2E41"/>
</svg>
 Прикрепите ТЗ, КП и другие документы</button>
        <button type="submit" class="button" style="margin: 0px 0px 15px 0px;">

          Пригласить на тендер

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
          <span style="max-width: 379px;">
            Нажимая на кнопку, Вы даете согласие на обработку Ваших персональных данных на условиях и для целей, определенных в политике конфиденциальности, политике обработки персональных данных и пользовательском соглашении
          </span>
          
        </label>

      </form>
      <div data-v-59f5b55a="" style="width: 100%; align-items: center; padding: 10px 40px 40px 0px;padding: 0px 0px 0px 0px; display: flex;"><span data-v-59f5b55a="" style="font-size: 20px; font-weight: 500; width: max-content; min-width: max-content; display: flex; align-items: center; margin: 0px 35px 0px 0px;gap:10px;"><svg data-v-59f5b55a="" width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg" style="margin: 0px 15px 0px 0px;"><path data-v-59f5b55a="" d="M4.12 7.79488C5.56 10.6249 7.88 12.9349 10.71 14.3849L12.91 12.1849C13.18 11.9149 13.58 11.8249 13.93 11.9449C15.05 12.3149 16.26 12.5149 17.5 12.5149C18.05 12.5149 18.5 12.9649 18.5 13.5149V17.0049C18.5 17.5549 18.05 18.0049 17.5 18.0049C8.11 18.0049 0.5 10.3949 0.5 1.00488C0.5 0.454883 0.95 0.00488281 1.5 0.00488281H5C5.55 0.00488281 6 0.454883 6 1.00488C6 2.25488 6.2 3.45488 6.57 4.57488C6.68 4.92488 6.6 5.31488 6.32 5.59488L4.12 7.79488Z" fill="#CE2E41"></path></svg> <a data-v-59f5b55a="" href="tel:+7 (901) 469-19-10">+7 (901) 469-19-10</a></span><a href="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow" data-v-59f5b55a=""><svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-59f5b55a=""><rect x="0.5" y="0.00488281" width="30" height="30" rx="5" fill="#2AABEE" data-v-59f5b55a=""></rect><path fill-rule="evenodd" clip-rule="evenodd" d="M7.28977 14.8466C11.6626 12.9414 14.5785 11.6854 16.0374 11.0786C20.2031 9.34592 21.0687 9.04494 21.6329 9.035C21.757 9.03282 22.0344 9.06357 22.2141 9.2094C22.3659 9.33253 22.4076 9.49887 22.4276 9.61562C22.4476 9.73236 22.4725 9.99831 22.4527 10.2061C22.2269 12.578 21.2502 18.3338 20.7533 20.9904C20.543 22.1144 20.129 22.4913 19.7281 22.5282C18.8571 22.6084 18.1956 21.9525 17.3519 21.3995C16.0317 20.5341 15.2859 19.9954 14.0044 19.1509C12.5235 18.175 13.4835 17.6386 14.3275 16.762C14.5484 16.5325 18.3864 13.0416 18.4607 12.7249C18.4699 12.6853 18.4786 12.5377 18.3909 12.4597C18.3032 12.3818 18.1737 12.4084 18.0803 12.4296C17.9479 12.4597 15.8389 13.8537 11.7532 16.6116C11.1546 17.0227 10.6123 17.2229 10.1265 17.2124C9.59094 17.2009 8.5607 16.9096 7.79483 16.6607C6.85545 16.3553 6.10886 16.1939 6.17387 15.6753C6.20773 15.4052 6.5797 15.1289 7.28977 14.8466Z" fill="white" data-v-59f5b55a=""></path></svg></a><a href="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow" data-v-59f5b55a=""><svg width="31" height="30" viewBox="0 0 31 30" fill="none" xmlns="http://www.w3.org/2000/svg" data-v-59f5b55a=""><rect x="0.5" y="0.00488281" width="30" height="30" rx="5" fill="#2CD44A" data-v-59f5b55a=""></rect><path d="M15.756 7.12354H15.7522C11.5468 7.12354 8.12695 10.5443 8.12695 14.7507C8.12695 16.4191 8.66467 17.9655 9.57897 19.2211L8.62844 22.0546L11.5601 21.1174C12.7661 21.9163 14.2048 22.3778 15.756 22.3778C19.9614 22.3778 23.3812 18.9561 23.3812 14.7507C23.3812 10.5453 19.9614 7.12354 15.756 7.12354ZM20.194 17.894C20.01 18.4136 19.2797 18.8445 18.6972 18.9704C18.2987 19.0552 17.7781 19.1229 16.0258 18.3964C13.7844 17.4678 12.3409 15.1902 12.2284 15.0424C12.1207 14.8946 11.3227 13.8364 11.3227 12.7419C11.3227 11.6474 11.8785 11.1144 12.1026 10.8856C12.2866 10.6978 12.5907 10.612 12.8825 10.612C12.9768 10.612 13.0617 10.6168 13.138 10.6206C13.362 10.6301 13.4745 10.6435 13.6223 10.9972C13.8063 11.4405 14.2544 12.535 14.3078 12.6475C14.3621 12.76 14.4165 12.9125 14.3402 13.0603C14.2687 13.2128 14.2058 13.2805 14.0933 13.4102C13.9808 13.5398 13.874 13.639 13.7615 13.7782C13.6585 13.8993 13.5422 14.0289 13.6719 14.253C13.8015 14.4723 14.2496 15.2035 14.9094 15.7908C15.7607 16.5487 16.451 16.7909 16.6979 16.8939C16.8819 16.9701 17.1012 16.952 17.2356 16.809C17.4063 16.625 17.617 16.3199 17.8315 16.0196C17.9841 15.8042 18.1766 15.7775 18.3788 15.8537C18.5847 15.9252 19.6744 16.4639 19.8985 16.5754C20.1225 16.6879 20.2703 16.7413 20.3246 16.8357C20.378 16.9301 20.378 17.3734 20.194 17.894Z" fill="white" data-v-59f5b55a=""></path></svg></a></div>
        </div>
          <div class="givelead">
      <span>Михаил Миронов</span>
      <p>Эксперт по строительным материалам</p>
    </div>
      
      </div>

    </section>

  </div>
</template>

<script lang="ts" setup>
import {useAuthStore} from '@/stores/auth';
const {ticket_tender} = storeToRefs(useAuthStore())

import axios from 'axios'
import { apiConfig } from '~/api/api';
const route = useRoute();
const phone = ref()
const requestKey = createRequestKey()
const text = ref()
function close(){
    ticket_tender.value = false
    document.querySelector('html').style.overflow = '';
}
if(ticket_tender.value == true){
  document.querySelector('html').style.overflow = 'hidden';
}else{
  document.querySelector('html').style.overflow = '';
}
async function GiveLead(){
  if (missingRequired([phone.value, text.value])) {
    alert('Заполните обязательные поля')
    return
  }
  if (!beginTicketSubmit()) return
  try {
    const formData = new FormData()
    formData.append('phone', phone.value)
    formData.append('page', window.location.href)
    formData.append('text', text.value) // если нужно
    //formData.append('inn', inn.value)  если нужно
    formData.append('ticket_name', 'Тендеры')
    formData.append('communication_method', 'Телефон')
    formData.append('request_key', requestKey)
    selectedFiles.value.forEach((file) => {
      formData.append('files', file) // или 'files[]', зависит от backend'а
    })

    const response = await axios.post(apiConfig.tickets_all, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    if (response.data && response.status === 200 || response.status === 201){
      ticket_tender.value = false
      navigateTo('/pay-finish')
    }
  } catch(error){
    alert(error)
  } finally {
    endTicketSubmit()
  }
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

function removeFile(index: number) {
  selectedFiles.value.splice(index, 1)
}
</script>

<style scoped>

.form_file_button_item{
  width: max-content;
  padding: 10px 20px 10px 20px;
  display: flex;
  gap: 10px;
  align-items: center;
  justify-content: center;
  border-radius: 5px;
  background-color: #CE2E411A;
  font-size: 12px;
  max-height: 34px;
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
  width: 60%;

  && form{
    max-width: 456px;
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

.givelead{
  position: absolute;
  bottom: 20%;
  z-index: 9;
  right: 0vw;
  background-color: #FFFFFF90;
  padding: 40px 40px 40px 40px;padding: 20px 20px 20px 20px;
  text-align: right;
  height: auto;
  border-radius: 5px;
}
.givelead span{
  font-size: 20px;
  font-weight: 700;
}
.give_lead p{
  font-size: 14px;
  margin: 0px;
  color: #000000;
}

.give_lead{
  position: relative;
  display: flex;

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
    max-width: 400px;
    right: -5vw;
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
  font-size: 40px;font-size: 30px;
  font-weight: 700;
  margin: 0px 0px 20px 0px;
}
p{
  font-size: 20px;
  margin: 0px 0px 20px 0px;
}

.ul_lead{
  line-height: 35px;
  margin: 0px 0px 20px 0px;
  z-index: 4;


  li{
    align-items: flex-start;
    line-height: 20px;
    margin: 20px 0px 0px 0px;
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
  /* background-color: #00000020; */
  /* position: fixed; */
  right: 0;
  left: 0;
  display: block;
  align-items: center;
  justify-content: center;
  /* z-index: 99999999; */
  /* width: 100%; */
  /* height: 100dvh; */
  display: flex;
  position: relative;
  height: max-content;
  max-width: 896px;
  padding: 0px 0px 0px 0px;
}
.ticket{
  max-width: 100%;
  margin: 0 auto;
  height: 90dvh;
  border-radius: 20px;
  border-radius: 5px;
  width: 100%;
  max-width: 769px;
  position: relative;
  height: max-content;
  /* top: 10dvh; */
  width: calc(100vw - 40px);
  max-width: 1320px;
  padding: 40px 40px;
  padding: 0px 40px;padding: 20px 0px 0px 0px;
  overflow-y: auto;
}

.ticket_back{
  position: absolute;
  top: 20px;
  right: 40px;
  z-index: 50;
  font-size: 20px;
  font-weight: 700;
  cursor: pointer;
  padding: 8px;
  line-height: 0;
  transition: opacity 0.2s ease, transform 0.2s ease;
}
.ticket_back:hover{
  opacity: 0.55;
  transform: scale(1.08);
}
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
    z-index: 20;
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
@media (max-width: 700px){
  .give_lead{
    flex-direction: column;
  }
  .give_lead_info{
    width: 100%;
  }
  .give_lead img{
    position: relative;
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
  .givelead{
    display: none;
  }
}
</style>