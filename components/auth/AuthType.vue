<template>
        <div class="auth_form" :class="{'active': auth_form}">
          <div class="auth_form_layer">
            <span class="auth_cl" @click="toogle_auth_form" v-if="!isAuthenticated && (user_type !== 'FL' && user_type !== 'UL')">X</span>
            <h1 v-if="!isAuthenticated">Вход или регистрация {{isAuthenticated}}</h1> {{ auth_user_type }}
            
            <template v-if="isAuthenticated && (auth_user_type !== 'FL' && auth_user_type !== 'UL')">
              <h1>Выбирите тип учётной записи</h1>
              <p>Тип учётной записи нельзя будет изменить</p>

              <div class="auth_btns">
                <button @click="toogle_form_fl" :class="{'active': form_fl}">Физическое лицо</button>
                <button @click="toogle_form_ul" :class="{'active': form_ul}">Юридическое лицо</button>
              </div>              
            </template>

          
            <div class="form_ul_regi" v-if="form_reg">
                <form action="">
                  <input type="text" placeholder="Телефон *">
                  <input type="text" placeholder="Email *">
                  <input type="text" placeholder="Название компании">
                  <input type="text" placeholder="ИНН компании">
                  <input type="password" name="" id="" placeholder="Пароль *">
                  <input type="password" name="" id="" placeholder="Повторите пароль *">
                  <button class="button">Зарегистрироваться
                    <svg width="13" height="12" viewBox="0 0 13 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3.5 10.59L8.08 6L3.5 1.41L4.91 0L10.91 6L4.91 12L3.5 10.59Z" fill="white"/>
                    </svg>
                  </button>
                  <label for="">
                    <input type="checkbox" checked>
                    Нажимая на кнопку, вы соглашаетесь с Пользовательским соглашением
                  </label>
                  <p>
              Будет создан личный кабинет. Сможете следить
              за историей заказов и получать бонусы за покупки
            </p>
                </form>
            </div>

            <!-- Форма авторизации -->
            <form action="" class="form_fl" v-if="!isAuthenticated && !send_code" @submit.prevent="auth">
              <!-- <span class="auth_cl">X</span> -->
              <p>
                Авторизируйтесь или войдите через номер телефона — 
                мы отправим код подтверждения в смс
              </p>
              <!-- <input type="text" placeholder="Ваш телефон *" v-model="phone_number" required> -->
              <input
                id="phone"
                type="text"
                v-model="formattedPhone"
                @input="formatPhone"
                @focus="setDefault"
                placeholder="+7 9999999999"
                maxlength="13"
                required
                readonly
                onfocus="this.removeAttribute('readonly')"
                autocomplete="new-password"
              />
              <button class="button send_button" :class="{'active': !send_button}" :disabled="!send_button">Войти 
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M3 10.59L7.58 6L3 1.41L4.41 0L10.41 6L4.41 12L3 10.59Z" fill="white"/>
                </svg>
              </button>
              <label for="">
                <input type="checkbox" checked>
                Нажимая на кнопку, вы соглашаетесь с Пользовательским соглашением
              </label>
              <p>
                Будет создан личный кабинет. Сможете следить
                за историей заказов и получать бонусы за покупки
              </p>
              <!-- <hr> -->
              <!-- <NuxtLink to="" @click="toogle_form_regu">Нет аккаунта? Зарегистрироваться</NuxtLink> -->
              <!-- <div class="auth_social">
                <p>Или войдите через сервисы</p>
                <span>
                  <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="50" height="50" rx="5" fill="#FC3F1D"/>
                  <path d="M28.6508 37H32.7847V13H26.771C20.7243 13 17.5463 16.1426 17.5463 20.7694C17.5463 24.4648 19.2887 26.64 22.3984 28.8851L17 37H21.4754L27.4892 27.9176L25.4045 26.5026C22.8764 24.775 21.6465 23.4291 21.6465 20.5283C21.6465 17.9723 23.4235 16.2463 26.8055 16.2463H28.6508V37Z" fill="white"/>
                  </svg>

                  <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="50" height="50" rx="5" fill="#0077FF"/>
                  <path d="M26.6165 32.4583C18.0749 32.4583 13.203 26.6557 13 17H17.2786C17.4191 24.087 20.5733 27.0889 23.0717 27.7079V17H27.1006V23.1121C29.5678 22.8491 32.1596 20.0638 33.0341 17H37.0629C36.3915 20.7756 33.5807 23.5609 31.582 24.7059C33.5807 25.6343 36.782 28.0637 38 32.4583H33.5651C32.6126 29.5183 30.2393 27.2436 27.1006 26.9341V32.4583H26.6165Z" fill="white"/>
                  </svg>

                  <svg width="50" height="50" viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect width="50" height="50" rx="5" fill="#272727"/>
                  <path d="M8 16H26.78V25.445C26.78 27.8663 25.4883 30.1037 23.3916 31.3144L17.39 34.78L11.3885 31.3144C9.29166 30.1037 8 27.8663 8 25.445V16Z" fill="#FFDD2D"/>
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M13.1562 20.9712V23.9088C13.558 23.4552 14.2883 23.1482 15.1234 23.1482H16.0309V26.5631C16.0309 27.4716 15.784 28.2668 15.4178 28.7042H19.3652C18.9997 28.2664 18.7534 27.4722 18.7534 26.5648V23.1482H19.661C20.496 23.1482 21.2264 23.4552 21.6281 23.9088V20.9712H13.1562Z" fill="#333333"/>
                  <path d="M38.6782 21.417C40.0252 21.417 41.0808 21.7726 41.845 22.4839C42.6169 23.1877 43.0028 24.1563 43.0028 25.3897C43.0028 26.6231 42.6169 27.5955 41.845 28.3068C41.0732 29.0105 40.0176 29.3624 38.6782 29.3624H35.9654V21.417H38.6782ZM38.6896 23.3466H38.1221V27.4328H38.6896C39.3176 27.4328 39.8133 27.2587 40.1765 26.9107C40.5473 26.5626 40.7327 26.0556 40.7327 25.3897C40.7327 24.7238 40.5473 24.2168 40.1765 23.8687C39.8133 23.5206 39.3176 23.3466 38.6896 23.3466Z" fill="white"/>
                  <path d="M34.7191 21.417V29.3624H32.5625V21.417H34.7191Z" fill="white"/>
                  </svg>

                </span>
              </div> -->
              <!-- <h1>Вход или регистрация</h1>
              <div class="auth_btns">
                <button>Физическое лицо</button>
                <button>Юридическое лицо</button>
              </div> -->
            </form>
          
            <form @submit.prevent="verifyCode" v-if="send_code && !user_number">
              <p>{{message}} <span style="color: #CE2E41;"> {{formattedPhone}}</span></p>
              <input v-model="code" placeholder="Введите код подтверждения" required maxlength="4"/>
              <span style="font-weight: 700;color: #CE2E41;">{{message2}}</span>
              <button type="submit" class="button send_code" :class="{'active': code.length < 4}" :disabled="code.length < 7">Подтвердить</button>
            </form>

          </div>
        </div>
</template>

<script lang="ts" setup>
import {useAuthStore} from '@/stores/auth';
import { storeToRefs } from 'pinia';
const auth_store = useAuthStore();
// const {auth_user_type, user_number, accessToken, refreshToken, isAuthenticated, login} = storeToRefs(auth_store);
const {auth_user_type, user_number, accessToken, refreshToken, isAuthenticated, login, local_cart} = storeToRefs(auth_store);
import { ref } from 'vue';
import { apiConfig } from '~/api/api';
const formattedPhone = ref('+7 ');
const clear_number = ref('');
const send_button = ref(false);

const verify_code = ref()

const formatPhone = (event) => {
  const input = event.target.value;
  // Удаляем все символы, кроме цифр
  const digits = input.replace(/\D/g, '');
  // Ограничиваем ввод до 11 цифр
  if (digits.length > 11) {
    return; // Если длина больше 11, ничего не делаем
  }
  // Форматируем номер
  let formatted = '+7 ';
  if (digits.length > 0) {
    formatted += digits.slice(1); // Все цифры после +7
  }
  // Обновляем форматированный номер
  formattedPhone.value = formatted;
  // Сохраняем номер в формате 79999999999
  clear_number.value = digits.length > 0 ? '7' + digits.slice(1) : '';
  // Активируем кнопку, если номер состоит из 11 символов
  send_button.value = clear_number.value.length === 11;
};
const setDefault = () => {
  if (!formattedPhone.value || formattedPhone.value === '+7 ') {
    formattedPhone.value = '+7 ';
  }
};

// const send_button = ref(false)
// const clear_number = ref()

const user_type = ref(false)
const send_code = ref(false)
const email = ref('')
const phone_number = ref('')
const password = ref('')
const message = ref('')
const code = ref('')

const message2 = ref('')
const auth = async () => {
  try {
    const response = await useFetch(apiConfig.register, {
      method: 'POST',
      body: {
        // email: email.value,
        phone: clear_number.value,
        // password: password.value,
      },
    });
    if (response.error.value) {
      // message.value = response.error.value.data.error || 'Ошибка регистрации';
    } else {
      send_code.value = true
      message.value = response.data.value.message;


    }
  } catch (error) {
    // message.value = 'Ошибка регистрации';
  }
}

const isAuth = ref(isAuthenticated);



// const verifyCode = async () => {
//   try {
//     const response = await useFetch(apiConfig.verify_code, {
//       method: 'POST',
//       body: {
//         code: code.value,
//         phone: clear_number.value,
//       },
//     });
//     if (response.error.value) {
//       message2.value = response.error.value.data.error || 'Ошибка подтверждения кода';
//     } else {
//       isAuthenticated.value = true
//       isAuth.value = true
//       message2.value = response.data.value.message;
//       auth_user_type.value = response.data.value.get_auth_user_type;
//       user_number.value = clear_number.value;
//       accessToken.value = response.data.value.access;
//       refreshToken.value = response.data.value.refresh;

//       login(response.data.value.access, response.data.value.refresh);

//       alert(isAuth.value)
//     }
//   } catch (error) {
//     message2.value = 'Ошибка подтверждения кода';
//   }
// }

const verifyCode = async () => {
    try {
        const response = await useFetch(apiConfig.verify_code, {
            method: 'POST',
            body: {
                code: code.value,
                phone: clear_number.value,
            },
        });
        if (response.error.value) {
            message2.value = response.error.value.data.error || 'Ошибка подтверждения кода';
        } else {
            // Успешная аутентификация
            isAuthenticated.value = true;
            isAuth.value = true;
            message2.value = response.data.value.message;
            auth_user_type.value = response.data.value.get_auth_user_type;
            user_number.value = clear_number.value;
            accessToken.value = response.data.value.access;
            refreshToken.value = response.data.value.refresh;
            auth_form.value = false;
            // login(response.data.value.access, response.data.value.refresh);
            // console.log('Перед обновлением корзины', local_cart.value);
            // Проверка на наличие данных в корзине
            if (local_cart.value && local_cart.value.length > 0) {
                try {
                    const updateResponse = await newAxios.post('carts/update/', {
                        cart: local_cart.value,
                    });
                    // console.log('Данные на обновление корзины отправлены');
                    if (updateResponse.data) {
                        local_cart.value = updateResponse.data.items.map(cartItem => {
                            const { id, quantity, info } = cartItem;
                            return {
                                id,
                                quantity,
                                ...info
                            };
                        });
                        // console.log(`Корзина обновлена: ${JSON.stringify(local_cart.value, null, 2)}`);
                    }
                } catch (error) {
                    // console.error("Ошибка при обновлении корзины", error);
                }
            } else {
                // console.log('Корзина пуста, запрос не будет выполнен.');
            }

        }
    } catch (error) {
        message2.value = 'Ошибка подтверждения кода';
    }
    finally {
        auth_store.fetch_Cart();
        // Перезагрузка страницы
        window.location.reload();
    }
}

const form_reg = ref(false)
const auth_form = ref(true)
const form_fl = ref(true)
const form_ul = ref(false)


</script>

<style scoped>

.send_code{}
.send_code.active{
  background-color: #959595;
}
.send_button{}
.send_button.active{
  background-color: #959595;
}
.auth_form{
  background-color: #27272740;
  width: 100%;
  height: 100dvh;
  position: fixed;
  top: 0;
  right: 0;
  left: 0;
  z-index: 99999999;
  display: flex;
  align-items: flex-start;
  justify-content: flex-start;
  flex-direction: column;
  visibility: hidden;
  transition: visibility 0.5s;
  -webkit-transition: visibility 0.5s;
  -moz-transition: visibility 0.5s;
  flex-direction: column;
  opacity: 0;
  
  && form{
    /* background-color: #FFFFFF;
    border-radius:5px;
    padding: 40px 40px 40px 40px;
    max-width: 536px;
    width: 90%;
    
    
    
    box-shadow: 0px 0px;
    position: relative; */
    display: flex;
    gap: 20px;
    flex-direction: column;
    
    h1{
      font-size: 30px;
      font-weight: 700;
    }
    input{
      width: 100%;
      padding: 15px 25px 15px 25px;
      border-radius: 5px;
      border: 1px solid #E0E0E0;
      font-size: 16px;
      font-weight: 400;
      outline: none;
    }
    button{
      width: 1;
      padding: 15px 25px 15px 25px;
      border-radius: 5px;
      border: 1px solid #E0E0E0;
      font-size: 16px;
      font-weight: 400;
      gap: 9px;
      display: flex;
    }
    label{
      display: flex;
      align-items: flex-start;
      font-size: 12px;
      color: #959595;

      input{
        height: 15px;
        width: 15px;
        margin: 0px 9px 0px 0px;
      }
    }
  }
  && h1{
      font-size: 30px;
      font-weight: 700;
    }
}
.auth_form.active{visibility: visible;opacity: 9;}
.auth_social{
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.auth_social span{
  display: flex;
  gap: 9px;
  
  svg{cursor: pointer;}
}
.auth_form_layer{
  background-color: #FFFFFF;
  border-radius:25px;
  padding: 40px 40px 40px 40px;
  max-width: 536px;
  width: 90%;
  display: flex;
  flex-direction: column;
  gap: 15px;
  box-shadow: 0px 0px;
  position: relative;
  overflow-y: auto;
}

.auth_cl{
  position: absolute;
  right: 25px;
  top: 20px;
  font-size: 20px;
  cursor: pointer;
}
.auth_btns{
  width: 100%;
  display: flex;
  gap: 10px;

  && button{
    width: 100%;
    padding: 20px 25px 20px 25px;
    border-radius: 5px;
    font-size: 16px;
    font-weight: 700;
    cursor: pointer;
    background-color: #F0F0F0;
  }
  && button.active{background-color: #272727;color: #FFFFFF;}
.auth_btns .auth_btns_active{
  background-color: #272727;
  }
}
</style>