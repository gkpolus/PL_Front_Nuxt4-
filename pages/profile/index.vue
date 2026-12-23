<template>
        <Head>
      <Title>ГК ПОЛЮС | Профиль</Title>
      <Meta name="description" content="" />
      </Head>
  <div>
    <form action="" class="profile_settings_info" @submit.prevent="submitForm"  @keydown.enter.prevent>
      <section>
        <h2>Личные данные</h2>
        <div>
          <label for="">Имя</label>
          <input type="text" v-model="first_name">
        </div>
        <div>
          <label for="">Фамилия</label>
          <input type="text" v-model="last_name">
        </div>
        <div>
          <label for="">Телефон</label>
          <input type="text" v-model="phone" readonly>
        </div>
        <div>
          <label for="">Email</label>
          <input type="text" v-model="email" readonly>
        </div>
        <div>

        </div>
      </section>

      <section v-if="auth_user_type == 'UL'">
        <h2>Компания</h2>
        <div>
          <label for="">Название компании</label>
          <input type="text" v-model="company.name">
        </div>
        <div>
          <label for="">КПП</label>
          <input type="text" v-model="company.kpp">
        </div>
        <div>
          <label for="">ИНН компании</label>
          <input type="text" v-model="company.inn">
        </div>
        <div>
          <label for="">ОГРН</label>
          <input type="text" v-model="company.ogrn">
        </div>
        <div style="width: 100%;">
          <label for="">Юр. адрес компании</label>
          <input type="text" class="w100" v-model="company.ul_address">
        </div>
        <div>
        </div>
      </section>
      <section v-if="auth_user_type == 'UL'">
        <h2>Банковские реквизиты</h2>
        <div>
          <label for="">Расчетный счет</label>
          <input type="text" v-model="bank.settlement">
        </div>
        <div>
          <label for="">Банк</label>
          <input type="text" v-model="bank.name">
        </div>
        <div>
          <label for="">ИНН банка</label>
          <input type="text" v-model="bank.inn">
        </div>
        <div>
          <label for="">Бик банка</label>
          <input type="text" v-model="bank.bik">
        </div>
        <div style="width: 100%;">
          <label for="">Корреспондентский счет банка</label>
          <input type="text" class="w100" v-model="bank.correspondent">
        </div>
        <div>

        </div>
      </section>



      <div class="profile_form_button">
        <button class="profile_exit_button" @click="logout">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 8L15.59 9.41L17.17 11H9V13H17.17L15.59 14.58L17 16L21 12L17 8ZM5 5H12V3H5C3.9 3 3 3.9 3 5V19C3 20.1 3.9 21 5 21H12V19H5V5Z" fill="#CE2E41"/>
            </svg>

            Выйти
          </button>
          <button class="button">
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M0 18.001H3.75L14.81 6.94103L11.06 3.19104L0 14.251V18.001ZM2 15.081L11.06 6.02104L11.98 6.94103L2.92 16.001H2V15.081Z" fill="white"/>
              <path d="M15.37 0.291035C14.98 -0.0989648 14.35 -0.0989648 13.96 0.291035L12.13 2.12104L15.88 5.87104L17.71 4.04104C18.1 3.65104 18.1 3.02104 17.71 2.63104L15.37 0.291035Z" fill="white"/>
            </svg>

            Обновить данные
          </button>
      </div>


    </form>
  </div>

  <div class="succefull_save" v-if="succefull_save">Данные сохранены</div>
  
</template>

<script lang="ts" setup>
definePageMeta({
  layout: 'profile',
  middleware: 'auth',
  title: 'Профиль',
  description: 'Профиль',
  breadcrumbs: [
  {
    title: 'Профиль',
    url: '/profile'
  }
  ],
  breadcrumbsTitle: 'Профиль',
  breadcrumbsDescription: 'Профиль'
})


const succefull_save = ref(false)

function showSuccessMessage() {
  succefull_save.value = true;
  setTimeout(() => {
    succefull_save.value = false;
  }, 3000); // Скрыть сообщение через 3 секунды
}

const props = defineProps({
  profile_title: {
    type: String,
    default: ''
  }
})
import {useAuth} from '@/composables/auth';
const {logout} = useAuth();

import {useAuthStore} from '@/stores/auth';
const {user, isAuthenticated, loadUser, auth_user_type} = storeToRefs(useAuthStore());
import { authAxios } from "@/composables/authAxiosSettings";
const newAxios = authAxios();
const fetch_user = ref(null)
const last_name = ref(null)
const first_name = ref(null)
const patronymic = ref(null)
const email = ref(null)
const phone = ref(null)



const company = ref({
  name: '',
  inn: '',
  ogrn: '',
  kpp: '',
  ul_address: ''
});

const bank = ref({
  name: '',
  inn: '',
  bik: '',
  settlement: '',
  correspondent: '',
  user: null
});
const submitForm = () => {

  newAxios.post('/submit/', {
    last_name: last_name.value,
    first_name: first_name.value,
    company_name: company.value.name,
    kompany_inn: company.value.inn,
    ogrn: company.value.ogrn,
    kpp: company.value.kpp,
    ul_address: company.value.ul_address,
    bank_name: bank.value.name,
    bank_inn: bank.value.inn,
    bik: bank.value.bik,
    settlement: bank.value.settlement,
    correspondent: bank.value.correspondent

  })
    .then(response => {
      //console.log('Success:', response.data);
         showSuccessMessage()
      if (response.data.status === 'success') {
        //console.log('Data submitted successfully');
     
        fetchUser()
      } else {
        //console.warn('Submission failed:', response.data.message);
      }

    })
    .catch(error => {
      //console.error('Error:', error);
    });
};


// const dataToSend = {
//     first_name,
//     last_name,
//     company: {
//       name: company.value.name,
//       inn: company.value.inn,
//       ogrn: company.value.ogrn,
//       kpp: company.value.kpp,
//       ul_address: company.value.ul_address
//     },
//     bank: {
//       name: bank.value.name,
//       inn: bank.value.inn,
//       bik: bank.value.bik,
//       settlement: bank.value.settlement,
//       correspondent: bank.value.correspondent,
//       user: bank.value.user
//     }
//   };



async function fetchUser() {
      let res = null;
      
      try {
          const response = await newAxios.get('/profile-info/');
          if (response.data) {
              res = response.data;
            //   console.log(`ПОЛУЧАЕМ ИНФОРМАЦИЮ ПО ЮЗЕРУ ${response.data}`)
          } else {
            //   console.warn("No user data found");
            //   console.log("No user data found");

          }
      } catch (error) {
        //   console.error("Error fetching user data:", error);
        //   console.log("Error fetching user data:", error);
          throw error;
      } finally {
          if (res) {
              fetch_user.value = res
              loadUser.value = false
              last_name.value = res.last_name
              email.value = res.email
              first_name.value = res.first_name
              patronymic.value = res.patronymic
              phone.value = res.phone
              company.value.inn = res.user_company[0].inn
              company.value.kpp = res.user_company[0].kpp
              company.value.name = res.user_company[0].name
              company.value.ogrn = res.user_company[0].ogrn
              company.value.ul_address = res.user_company[0].ul_address
              bank.value.name = res.user_bank[0].name
              bank.value.inn = res.user_bank[0].inn
              bank.value.bik = res.user_bank[0].bik
              bank.value.settlement = res.user_bank[0].settlement
              bank.value.correspondent = res.user_bank[0].correspondent
              

          } else {
            logout()
            navigateTo('/')
          }
      }
  }

onMounted(async () => {
  await fetchUser()
});


</script>

<style scoped>
.succefull_save{
  position: fixed;
  bottom: 20px;
  right: 20px;
  background-color: #4BB543; /* Зеленый фон */
  color: white; /* Белый текст */
  padding: 10px 20px;
  border-radius: 5px;
  box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
  z-index: 1000; /* Поверх других элементов */
}
.profile_settings_info{
  display: flex;
  flex-wrap: wrap;
  gap: 4%;
  width: 100%;

  && div{
    width: 47.5%;
    display: flex;
    margin: 2% auto auto auto;
    flex-direction: column;
    gap: 10px;
  }

  && input{
    width: 100%;
    border: 1px solid #F0F0F0;
    border-radius: 5px;
    padding: 20px 20px;
    font-size: 16px;
    line-height: 19px;
    color: #000000;
  }
  
  && button{
    display: flex;
    align-items: center;
    width: max-content;
    padding: 25px 25px 25px 25px;
    margin: 40px 0px 0px 0px;
  }

  && section{
    width: 100%;
    display: flex;
    flex-wrap: wrap;
    gap: 4%;
    width: 100%;

    h2{
      width: 100%;
      font-weight: 700;
      font-size: 29px;
      margin: 0px 0px 20px 0px;
    }
  }
}

.profile_exit_button{
  background-color: #FBEBEC;
  color: #272727;
  font-size: 15px;
  font-weight: 500;
  height: 50px;
  display: flex;
  width: 100%;
  height: 50px;
  display: flex;
  width: 100%;
  border-radius: 5px;
  justify-content: center;
  align-items: center;
}

.profile_settings_info div:last-child{
  flex-direction: row;
  width: 100%;
  justify-content: flex-start;
}

@media (max-width: 979px){
  .profile_settings_info{
    gap: 2%; 

    && div{
      width: 100%;
    }
  }
  h2{
    font-size: 20px!IMPORTANT;
    margin: 0px 0px 20px 0px!IMPORTANT;
  }

  && input{
    font-size: 15px!IMPORTANT;
    padding: 15px 15px 15px 15px!IMPORTANT;
  }
  && label{
    font-size: 15px!IMPORTANT;
  }
  button{
    margin: 0px!IMPORTANT;
  }
}
</style>