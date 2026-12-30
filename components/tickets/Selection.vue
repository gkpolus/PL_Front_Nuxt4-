<template>
  <div class="ticket_layout">
    <section class="bg-white ticket" style="overflow: hidden;">
      
      <div class="ticket_back" @click="selection = false">
      
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="#272727"/>
</svg>
        <!-- X -->
      
      </div>
      <div class="ticket_content">
          <h2>
            Оставьте заявку на подбор зарубежного аналога
          </h2>
          <p>
            Предоставим цену ниже до 2 раз импортного при том же качестве или предложим отечественный аналог с лучшими показателями
          </p>
        
        <ul class="ul_lead">
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.99 0.00488281C4.47 0.00488281 0 4.48488 0 10.0049C0 15.5249 4.47 20.0049 9.99 20.0049C15.52 20.0049 20 15.5249 20 10.0049C20 4.48488 15.52 0.00488281 9.99 0.00488281ZM13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="#CE2E41"/>
            <path d="M13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="white"/>
            </svg>

            У нас более 2000 наименований товаров, не ошибитесь с выбором, чтобы 
не пришлось тратить время на возвраты
          </li>
          <li>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.99 0.00488281C4.47 0.00488281 0 4.48488 0 10.0049C0 15.5249 4.47 20.0049 9.99 20.0049C15.52 20.0049 20 15.5249 20 10.0049C20 4.48488 15.52 0.00488281 9.99 0.00488281ZM13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="#CE2E41"/>
            <path d="M13.29 14.7149L9 10.4149V5.00488H11V9.59488L14.71 13.3049L13.29 14.7149Z" fill="white"/>
            </svg>

            Свяжемся в течение  15 минут
          </li>
        </ul>
      <form action="" @submit.prevent="SelectionAnalog">
        <input type="text" placeholder="Ваш телефон *" required v-model="phone">
        <!-- <textarea name="" id="" placeholder="Опишите вашу задачу 
  (что нужно поставить, количество, сроки)" v-model="text" required></textarea> -->
        <button type="submit" class="button">

          Оставить заявку на подбор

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
          <span style="max-width:379px;">
            Нажимая на кнопку, Вы даете согласие на обработку Ваших персональных данных на условиях и для целей, определенных в политике конфиденциальности, политике обработки персональных данных и пользовательском соглашении
          </span>
          
        </label>

      </form>
      
      </div>
    </section>
  </div>
</template>

<script lang="ts" setup>
import {useAuthStore} from '@/stores/auth';
const {selection} = storeToRefs(useAuthStore())

import axios from 'axios'
import { apiConfig } from '~/api/api';
const route = useRoute();
const phone = ref()
const requestKey = createRequestKey()
const text = ref()
async function SelectionAnalog(){
  if (missingRequired([phone.value])) {
    alert('Заполните обязательные поля')
    return
  }
  if (!beginTicketSubmit()) return
  try {
    const response = await axios.post(apiConfig.tickets_all, {
      phone: phone.value,
      page: window.location.href,
      ticket_name: 'подбор зарубежного аналога',
      communication_method: 'Телефон',
      request_key: requestKey,
      // text: text.value
    })
    if (response.data && response.status === 200 || response.status === 201){
      selection.value = false
      navigateTo('/pay-finish')
    }
  } catch(error){
    alert(error)
  } finally {
    endTicketSubmit()
  }
}
</script>

<style scoped>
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
  /* background-color: #00000020; */
  position: fixed;
  position: relative;
  right: 0;
  left: 0;
  display: block;
  align-items: center;
  justify-content: center;
  /* z-index: 99999999; */
  width: 100%;
  width: max-content;
  height: 100dvh;
  height: max-content;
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