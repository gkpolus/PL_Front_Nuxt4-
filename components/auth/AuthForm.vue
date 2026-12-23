<template>
    <div class="select_type" v-if="isAuthenticated && (auth_user_type !== 'FL' && auth_user_type !== 'UL')">

      <img src="~/assets/img/b2d4b2c0f0ff6c95b0d6021a430beda4.gif" alt="" v-if="mount">


      <div class="auth_form_layer" v-if="!mount">
            
            <!-- Форма регистрации если пользователь не определился с типом -->
            <template v-if="!mount">
              <h1>Выбирите тип учётной записи</h1>
              <p>Тип учётной записи нельзя будет изменить</p>
              <div class="auth_btns">
                <button @click="toogle_form_fiz_fa" :class="{'active': form_fiz_fa}">Физическое лицо</button>
                <button @click="toogle_form_ul" :class="{'active': form_ul}">Юридическое лицо</button>
              </div>
              <div class="form_ul_regi" v-if="form_ul">
                <form action="" @submit.prevent="updateUser('UL')">
                  <input
                    v-if="needsEmailInput"
                    type="email"
                    v-model="email"
                    placeholder="Email *(для чеков)"
                    required
                  >
                  <p v-else class="oauth_email_hint">Email: {{ user?.email }}</p>
                  <input type="text" placeholder="Название компании" v-model="companyName">
                  <input type="text" placeholder="ИНН компании" v-model="inn">
                  <!-- <p>Придумайте пароль <br> <color style="color: #777777;font-size: 12px;">(его можно будет использовать для входа по электронной почте)</color></p>
                  <input type="password" name="" id="" placeholder="Пароль *" v-model="password">
                  <input type="password" name="" id="" placeholder="Повторите пароль *" v-model="password2"> -->
                  <button class="button" @submit.prevent="updateUser(`FL`)">Зарегистрироваться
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
                  <span v-if="updateError" style="font-weight: 700;color: #CE2E41;">{{ updateError }}</span>
                </form>
              </div>
              <div class="form_ul_regi" v-if="form_fiz_fa">
                <form action="" @submit.prevent="updateUser('FL')">
                  <input
                    v-if="needsEmailInput"
                    type="email"
                    placeholder="Email *(для чеков)"
                    v-model="email"
                    required
                  >
                  <p v-else class="oauth_email_hint">Email: {{ user?.email }}</p>
                  
                  <!-- <p>Придумайте пароль <br> <color style="color: #777777;font-size: 12px;">(его можно будет использовать для входа по электронной почте)</color></p>
                  <input type="password" name="" id="" placeholder="Пароль *" v-model="password">
                  <input type="password" name="" id="" placeholder="Повторите пароль *" v-model="password2"> -->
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
                  <span v-if="updateError" style="font-weight: 700;color: #CE2E41;">{{ updateError }}</span>
                </form>
              </div>
            </template>          

          </div>
    </div>

  <div v-if="!mount && auth_form" class="auth_form" :class="{'active': auth_form}" 

    @mousedown.self="mouseDownOnBackdrop = true"
  @mouseup.self="onBackdropMouseUp"
  >

    <!-- @click.self="AuthFormFunction" -->
      <div class="auth_form_layer" :class="{ 'auth_form_layer_verify': send_code && !user_number }">
                
        <button
          v-if="!isAuthenticated && send_code && !user_number"
          type="button"
          class="auth_back"
          aria-label="Назад к выбору способа входа"
          @click="goBackToAuthMethods"
        >
          <svg fill="#000000" width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <g data-name="arrow-ios-back">
              <path d="M13.83 19a1 1 0 0 1-.78-.37l-4.83-6a1 1 0 0 1 0-1.27l5-6a1 1 0 0 1 1.54 1.28L10.29 12l4.32 5.36a1 1 0 0 1-.78 1.64z" />
            </g>
          </svg>
        </button>

        <span class="auth_cl" @click="AuthFormFunction" v-if="!isAuthenticated && (user_type !== 'FL' && user_type !== 'UL')">
          
          
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="#272727"/>
</svg>

          
          <!-- X -->


        </span>
         <!-- v-if="!isAuthenticated" -->
        <h1 v-if="!send_code || user_number">Вход или регистрация</h1>
        <h1 v-else>{{ authMethod === 'email' ? 'Подтверждение почты' : 'Подтверждение номера' }}</h1>
        
        <!-- Форма авторизации -->
        <form action="" class="form_fl" v-if="!isAuthenticated && !send_code" @submit.prevent="auth">
          <div class="auth_btns auth_method_btns">
            <button type="button" @click="authMethod = 'phone'" :class="{'active': authMethod === 'phone'}">Телефон</button>
            <button type="button" @click="authMethod = 'email'" :class="{'active': authMethod === 'email'}">Email</button>
          </div>

          <p v-if="authMethod === 'phone'">
            Авторизируйтесь или войдите через номер телефона — 
            мы позвоним, а кодом будут последние 4 цифры номера звонящего
          </p>
          <p v-else>
            Введите email — мы отправим на почту 4-значный код. Код действует 10 минут.
          </p>
          
          <!-- <input type="text" placeholder="Ваш телефон *" v-model="phone_number" required> -->
          <!-- <input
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
          /> -->


<PhoneInput v-if="authMethod === 'phone'" v-model="phone" />

          <input
            v-else
            v-model="loginEmail"
            type="email"
            placeholder="Ваш email *"
            required
            autocomplete="email"
          />

                              <!-- <ProximaPhone style="border: 1px solid #00000020;width: max-content;padding: 0px 20px 0px 20px;border-radius: 5px;width: 100%;"
                                :style="phoneInputStyle" 
                                  format="+7 (***) ***-**-**"
                                  validity-status="both"
                                  field_required
                                  v-model="user_phone"
                                    country-code="7"
                                  requared
                                  onfocus="this.removeAttribute('readonly')"
                                  autocomplete="new-password"
                  /> -->



          <button class="button send_button" :class="{'active': !send_button}" :disabled="!send_button">Войти 
            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 10.59L7.58 6L3 1.41L4.41 0L10.41 6L4.41 12L3 10.59Z" fill="white"/>
            </svg>
          </button>

          <div class="social_auth">
            <p>Или войдите через сервисы</p>
            <div class="social_auth_buttons">
              <button type="button" class="social_auth_button yandex" @click="loginWithYandex">
                Яндекс
              </button>
              <button type="button" class="social_auth_button mailru" @click="loginWithMailRu">
                Mail.ru
              </button>
              <button type="button" class="social_auth_button vk" @click="loginWithVk">
                ВКонтакте
              </button>
            </div>
            <span v-if="message2" style="font-weight: 700;color: #CE2E41;">{{message2}}</span>
          </div>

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
          <template v-if="authMethod === 'email'">
            <p>
              {{ message || 'На почту отправлен 4-значный код.' }}<br>
              <span style="color: #CE2E41;">{{ normalizedLoginEmail }}</span>
            </p>
          </template>
          <template v-else>
            <p v-if="verificationDeliveryMethod === 'flashcall'">
              На номер телефона <span style="color: #CE2E41;">{{phone}}</span> поступит звонок,
              введите последние 4 цифры номера телефона.
            </p>
            <p v-else>
              {{message}} <br> <span style="color: #CE2E41;"> {{phone}}</span>
            </p>
          </template>
          <input v-model="code" :placeholder="codePlaceholder" required maxlength="4" inputmode="numeric"/>
          <p v-if="flashcallStatusMessage && authMethod === 'phone'" class="flashcall_status">{{flashcallStatusMessage}}</p>
          <span style="font-weight: 700;color: #CE2E41;">{{message2}}</span>
          <button type="submit" class="button send_code" :class="{'active': code.length < 4}" :disabled="code.length < 4">Подтвердить</button>
          <button
            v-if="authMethod === 'phone'"
            type="button"
            class="sms_fallback_button"
            :disabled="smsFallbackCountdown > 0 || smsFallbackLoading"
            @click="sendSmsFallback"
          >
            <template v-if="smsFallbackCountdown > 0">
              Не поступил звонок? Отправить SMS на номер через {{smsFallbackCountdown}} сек.
            </template>
            <template v-else-if="smsFallbackLoading">
              Отправляем SMS...
            </template>
            <template v-else>
              Не поступил звонок? Отправить SMS на номер
            </template>
          </button>
          <button
            v-else
            type="button"
            class="sms_fallback_button"
            :disabled="smsFallbackCountdown > 0 || smsFallbackLoading"
            @click="resendEmailCode"
          >
            <template v-if="smsFallbackCountdown > 0">
              Отправить код повторно через {{smsFallbackCountdown}} сек.
            </template>
            <template v-else-if="smsFallbackLoading">
              Отправляем код...
            </template>
            <template v-else>
              Отправить код повторно
            </template>
          </button>

          <div class="social_auth">
            <p>Или войдите через сервисы</p>
            <div class="social_auth_buttons">
              <button type="button" class="social_auth_button yandex" @click="loginWithYandex">
                Яндекс
              </button>
              <button type="button" class="social_auth_button mailru" @click="loginWithMailRu">
                Mail.ru
              </button>
              <button type="button" class="social_auth_button vk" @click="loginWithVk">
                ВКонтакте
              </button>
            </div>
            <span v-if="message2" style="font-weight: 700;color: #CE2E41;">{{message2}}</span>
          </div>
          
        </form>

      </div>
    </div>
</template>

<script lang="ts" setup>
const mouseDownOnBackdrop = ref(false);

const onBackdropMouseUp = () => {
  // Закрываем только если и mousedown, и mouseup были по фону
  if (mouseDownOnBackdrop.value) {
    AuthFormFunction();
  }
  mouseDownOnBackdrop.value = false;
};
const mount = ref(false)
import {useAuthStore} from '@/stores/auth';
import { storeToRefs } from 'pinia';
const auth_store = useAuthStore();
const {auth_user_type, user_number, accessToken, refreshToken, isAuthenticated, login, local_cart, auth_form, user} = storeToRefs(auth_store);
const phone = ref('')
const loginEmail = ref('')
const authMethod = ref<'phone' | 'email'>('phone')
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const normalizedLoginEmail = computed(() => loginEmail.value.trim().toLowerCase())
import ProximaPhone from 'proxima-vue/field/phone';
const user_phone = ref('');
// Вычисляемое свойство для определения стиля
const phoneInputStyle = computed(() => {
  return user_phone.value.length < 11 ? 'border: 1px solid #ce2e41;' : '';
});
import { ref } from 'vue';
const formattedPhone = ref('+7 ');
const clear_number = ref('');
// const send_button = ref(false);
const send_button = computed(() => {
  if (authMethod.value === 'email') {
    return emailPattern.test(normalizedLoginEmail.value)
  }
  return phone.value.length === 11
})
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
};
const setDefault = () => {
  if (!formattedPhone.value || formattedPhone.value === '+7 ') {
    formattedPhone.value = '+7 ';
  }
};

// очищенный номер только из цифр
const clearPhone = computed(() => {
  return user_phone.value.replace(/\D/g, "") // оставляем только цифры
})

// следим за вводом
watch(clearPhone, (val) => {
  clear_number.value = val
})



// const send_button = ref(false)
// const clear_number = ref()

const user_type = ref(false)
const send_code = ref(false)
const email = ref('')
const OAUTH_PLACEHOLDER_EMAIL_SUFFIX = '@oauth.gk-polus.local'

const isRealUserEmail = (value?: string | null) => {
  if (!value) return false
  return !value.toLowerCase().endsWith(OAUTH_PLACEHOLDER_EMAIL_SUFFIX)
}

const needsEmailInput = computed(() => !isRealUserEmail(user.value?.email))
const updateError = ref('')

watch(
  () => user.value?.email,
  (userEmail) => {
    if (isRealUserEmail(userEmail) && !email.value) {
      email.value = userEmail
    }
  },
  { immediate: true },
)
const phone_number = ref('')
const password = ref('')
const password2 = ref('')
const message = ref('')
const code = ref('')
const verificationDeliveryMethod = ref('flashcall')
const smsFallbackCountdown = ref(0)
const smsFallbackLoading = ref(false)
const flashcallServerId = ref('')
const flashcallStatusMessage = ref('')
let smsFallbackTimer: ReturnType<typeof setInterval> | null = null
let flashcallStatusTimer: ReturnType<typeof setInterval> | null = null
let flashcallStatusAttempts = 0
const codePlaceholder = computed(() => {
  if (authMethod.value === 'email') {
    return 'Введите код из письма'
  }
  return verificationDeliveryMethod.value === 'flashcall'
    ? 'Введите последние 4 цифры номера звонящего'
    : 'Введите код из SMS'
})
const runtimeConfig = useRuntimeConfig()
const { loginWithVkId } = useVkIdOAuth()

const clearSmsFallbackTimer = () => {
  if (smsFallbackTimer) {
    clearInterval(smsFallbackTimer)
    smsFallbackTimer = null
  }
}

const startSmsFallbackTimer = () => {
  clearSmsFallbackTimer()
  smsFallbackCountdown.value = 60
  smsFallbackTimer = setInterval(() => {
    if (smsFallbackCountdown.value <= 1) {
      smsFallbackCountdown.value = 0
      clearSmsFallbackTimer()
      return
    }
    smsFallbackCountdown.value -= 1
  }, 1000)
}

const clearFlashcallStatusTimer = () => {
  if (flashcallStatusTimer) {
    clearInterval(flashcallStatusTimer)
    flashcallStatusTimer = null
  }
}

const checkFlashcallStatus = async () => {
  if (!flashcallServerId.value) {
    return
  }

  flashcallStatusAttempts += 1

  try {
    const statusResponse = await $fetch<any>(apiConfig.verification_status, {
      query: { server_id: flashcallServerId.value },
    })

    if (statusResponse.status === '2') {
      flashcallStatusMessage.value = 'Звонок совершен. Проверьте журнал вызовов и введите последние 4 цифры номера.'
      clearFlashcallStatusTimer()
      return
    }

    if (statusResponse.status === '-1' || statusResponse.status === '-2') {
      flashcallStatusMessage.value = statusResponse.error_ru || 'Звонок не доставлен. Можно отправить код по SMS.'
      smsFallbackCountdown.value = 0
      clearSmsFallbackTimer()
      clearFlashcallStatusTimer()
      return
    }

    if (flashcallStatusAttempts >= 12) {
      flashcallStatusMessage.value = 'Не удалось быстро подтвердить статус звонка. Если звонка нет, отправьте SMS.'
      smsFallbackCountdown.value = 0
      clearSmsFallbackTimer()
      clearFlashcallStatusTimer()
    }
  } catch (error) {
    if (flashcallStatusAttempts >= 3) {
      flashcallStatusMessage.value = 'Не удалось проверить статус звонка. Если звонка нет, отправьте SMS.'
      smsFallbackCountdown.value = 0
      clearSmsFallbackTimer()
      clearFlashcallStatusTimer()
    }
  }
}

const startFlashcallStatusPolling = (serverId?: string) => {
  clearFlashcallStatusTimer()
  flashcallServerId.value = serverId || ''
  flashcallStatusMessage.value = ''
  flashcallStatusAttempts = 0

  if (!flashcallServerId.value) {
    return
  }

  flashcallStatusTimer = setInterval(checkFlashcallStatus, 5000)
}

const getYandexRedirectUri = () => {
  const oauthConfig = runtimeConfig.public.yandexOAuth
  if (typeof window !== 'undefined' && window.location.origin.includes('localhost')) {
    return oauthConfig.localRedirectUri
  }
  return oauthConfig.productionRedirectUri
}

const loginWithYandex = () => {
  const oauthConfig = runtimeConfig.public.yandexOAuth
  message2.value = ''

  if (!oauthConfig.clientId) {
    message2.value = 'Не настроен client_id для входа через Яндекс'
    return
  }

  const state = window.crypto?.randomUUID?.() || `${Date.now()}-${Math.random()}`
  localStorage.setItem('yandex_oauth_state', state)

  const params = new URLSearchParams({
    response_type: 'code',
    client_id: oauthConfig.clientId,
    redirect_uri: getYandexRedirectUri(),
    scope: 'login:email login:info',
    state,
  })

  window.location.href = `https://oauth.yandex.ru/authorize?${params.toString()}`
}

const loginWithVk = async () => {
  message2.value = ''
  try {
    await loginWithVkId('vkid')
  } catch (error: any) {
    message2.value = error?.message || 'Не удалось начать вход через ВКонтакте'
  }
}

const loginWithMailRu = async () => {
  message2.value = ''
  try {
    await loginWithVkId('mail_ru')
  } catch (error: any) {
    message2.value = error?.message || 'Не удалось начать вход через Mail.ru'
  }
}

const message2 = ref('')
const auth = async () => {
  mount.value = true
  message2.value = ''

  if (authMethod.value === 'email') {
    verificationDeliveryMethod.value = 'email'
    try {
      const response = await useFetch(apiConfig.register, {
        method: 'POST',
        body: {
          auth_method: 'email',
          email: normalizedLoginEmail.value,
        },
      });
      if (response.error.value) {
        message2.value = response.error.value.data?.error || 'Ошибка отправки кода на почту';
        mount.value = false
      } else {
        send_code.value = true
        const data = response.data.value as any;
        message.value = data?.message || 'Код подтверждения отправлен на вашу почту.';
        startSmsFallbackTimer()
        mount.value = false
      }
    } catch (error) {
      message2.value = 'Ошибка отправки кода на почту';
      mount.value = false
    }
    return
  }

  verificationDeliveryMethod.value = 'flashcall'
  try {
    const response = await useFetch(apiConfig.register, {
      method: 'POST',
      body: {
        phone: phone.value,
        delivery_method: 'flashcall',
      },
    });
    if (response.error.value) {
      message2.value = response.error.value.data?.error || 'Ошибка отправки звонка';
      mount.value = false
    } else {
      send_code.value = true
      const data = response.data.value as any;
      message.value = data?.message || '';
      startSmsFallbackTimer()
      startFlashcallStatusPolling(data?.server_id)
      mount.value = false
    }
  } catch (error) {
    message2.value = 'Ошибка отправки звонка';
    mount.value = false
  }
}

const goBackToAuthMethods = () => {
  send_code.value = false
  code.value = ''
  message.value = ''
  message2.value = ''
  verificationDeliveryMethod.value = 'flashcall'
  smsFallbackCountdown.value = 0
  smsFallbackLoading.value = false
  flashcallServerId.value = ''
  flashcallStatusMessage.value = ''
  clearSmsFallbackTimer()
  clearFlashcallStatusTimer()
  mount.value = false
}

const resendEmailCode = async () => {
  if (smsFallbackCountdown.value > 0 || smsFallbackLoading.value) {
    return
  }

  smsFallbackLoading.value = true
  message2.value = ''

  try {
    const response = await useFetch(apiConfig.register, {
      method: 'POST',
      body: {
        auth_method: 'email',
        email: normalizedLoginEmail.value,
      },
    });

    if (response.error.value) {
      message2.value = response.error.value.data?.error || 'Ошибка повторной отправки кода';
      return
    }

    const data = response.data.value as any;
    message.value = data?.message || 'Код подтверждения отправлен на вашу почту.';
    code.value = ''
    startSmsFallbackTimer()
  } catch (error) {
    message2.value = 'Ошибка повторной отправки кода';
  } finally {
    smsFallbackLoading.value = false
  }
}

const sendSmsFallback = async () => {
  if (smsFallbackCountdown.value > 0 || smsFallbackLoading.value) {
    return
  }

  smsFallbackLoading.value = true
  message2.value = ''

  try {
    const response = await useFetch(apiConfig.register, {
      method: 'POST',
      body: {
        phone: phone.value,
        delivery_method: 'sms',
      },
    });

    if (response.error.value) {
      message2.value = response.error.value.data?.error || 'Ошибка отправки SMS';
      return
    }

    const data = response.data.value as any;
    clearFlashcallStatusTimer()
    flashcallStatusMessage.value = ''
    flashcallServerId.value = ''
    verificationDeliveryMethod.value = 'sms'
    message.value = data?.message || 'SMS с кодом отправлено на ваш номер телефона.'
    startSmsFallbackTimer()
  } catch (error) {
    message2.value = 'Ошибка отправки SMS';
  } finally {
    smsFallbackLoading.value = false
  }
}

onUnmounted(() => {
  clearSmsFallbackTimer()
  clearFlashcallStatusTimer()
})
const toast = useToast();
import { authAxios } from "@/composables/authAxiosSettings";
import { apiConfig } from '~/api/api';
const newAxios = authAxios();
const isAuth = ref(isAuthenticated);
// const verifyCode = async () => {
//   mount.value = true
//     try {
//         const response = await useFetch(apiConfig.verify_code, {
//             method: 'POST',
//             body: {
//                 code: code.value,
//                 phone: phone.value,
//             },
//         });
//         if (response.error.value) {
//             const errorText = response.error.value.data?.error || 'Ошибка подтверждения кода';
//             message2.value = errorText;
//             mount.value = false;
//             toast.error(errorText, { timeout: 3000 });
//             message2.value = response.error.value.data.error || 'Ошибка подтверждения кода';
//             mount.value = false
//             return
//         }
        
//      // Проверяем наличие ошибки от сервера
//     if (response.error.value) {
//       const errorText =
//         response.error.value.data?.error || 'Ошибка подтверждения кода';
//       message2.value = errorText;
//       mount.value = false;
//       toast.error(errorText, { timeout: 3000 }); // ⛔ показываем тост с ошибкой
//       return;
//     }

//     // Проверяем статус
//     const status = response.status.value;
//     const data = response.data.value;

//     if (status !== 200 || !data || data.error) {
//       const errorText = data?.error || 'Неверный код подтверждения';
//       message2.value = errorText;
//       mount.value = false;
//       toast.error(errorText, { timeout: 3000 });
//       return;
//     }
//             // Успешная аутентификация
//             isAuthenticated.value = true;
//             isAuth.value = true;
//             message2.value = response.data.value.message;
//             auth_user_type.value = response.data.value.get_auth_user_type;
//             user_number.value = clear_number.value;
//             accessToken.value = response.data.value.access;
//             refreshToken.value = response.data.value.refresh;
//             auth_store.auth_form.value = false;
//             mount.value = false
//             // AuthFormFunction();
//             // login(response.data.value.access, response.data.value.refresh);
//             // console.log('Перед обновлением корзины', local_cart.value);
//             // Проверка на наличие данных в корзине
//             if (local_cart.value && local_cart.value.length > 0) {
//                 try {
//                     const updateResponse = await newAxios.post('carts/update/', {
//                         cart: local_cart.value,
//                     });
//                     // console.log('Данные на обновление корзины отправлены');
//                     if (updateResponse.data) {
//                         local_cart.value = updateResponse.data.items.map(cartItem => {
//                             const { id, quantity, info } = cartItem;
//                             return {
//                                 id,
//                                 quantity,
//                                 ...info
//                             };
//                         });
//                         // console.log(`Корзина обновлена: ${JSON.stringify(local_cart.value, null, 2)}`);
//                     }
//                 } catch (error) {
//                     // console.error("Ошибка при обновлении корзины", error);
//                 }
//             } else {
//                 // console.log('Корзина пуста, запрос не будет выполнен.');
//             }
//             //  auth_store.fetch_Cart();
//             //  window.location.reload();

//         // else {


//         // }
//     } catch (error) {
//         message2.value = 'Ошибка подтверждения кода';
//         mount.value = false
//     }
//     finally {
//         mount.value = true
//         auth_store.fetch_Cart();
//         // Перезагрузка страницы
//         window.location.reload();
//     }
// }
// const verifyCode = async () => {
//   mount.value = true;
//   try {
//     const { data, error, status } = await useFetch(apiConfig.verify_code, {
//       method: 'POST',
//       body: {
//         code: code.value,
//         phone: phone.value,
//       },
//     });

//     // ✅ Проверяем статус — если не 200, показываем ошибку
// if (status.value !== 'success' || error.value) {
//   const errMsg = error.value?.data?.error || data.value?.error || 'Ошибка подтверждения кода';
//   message2.value = errMsg;
//   mount.value = false;
//   console.warn('Ошибка кода:', errMsg);
//   return;
// }

//     // ✅ Проверяем, что есть токен и тип
//     if (!data.value || !data.value.access) {
//       const errMsg = 'Неверный ответ от сервера (нет токена)';
//       message2.value = errMsg;
//       mount.value = false;
//       console.warn(errMsg);
//       return;
//     }

//     // ✅ Успешная активация
//     isAuthenticated.value = true;
//     isAuth.value = true;
//     message2.value = data.value.message;
//     auth_user_type.value = data.value.get_auth_user_type;
//     user_number.value = clear_number.value;
//     accessToken.value = data.value.access;
//     refreshToken.value = data.value.refresh;
//     auth_store.auth_form.value = false;
//     mount.value = false;

//     console.log('✅ Код подтвержден, пользователь авторизован');

//     // ✅ Обновляем корзину, если есть
    // if (local_cart.value && local_cart.value.length > 0) {
    //   try {
    //     const updateResponse = await newAxios.post('carts/update/', {
    //       cart: local_cart.value,
    //     });
    //     if (updateResponse.data) {
    //       local_cart.value = updateResponse.data.items.map(cartItem => {
    //         const { id, quantity, info } = cartItem;
    //         return { id, quantity, ...info };
    //       });
    //     }
    //   } catch (err) {
    //     console.error('Ошибка при обновлении корзины', err);
    //   }
    // }

//   } catch (err) {
//     console.error('Ошибка подтверждения кода:', err);
//     message2.value = 'Ошибка подтверждения кода';
//   } finally {
//     mount.value = false;
//     if (isAuthenticated.value) {
//       auth_store.fetch_Cart();
//       window.location.reload();
//     }
//   }
// };

import axios from 'axios';
// const verifyCode = async () => {
//   mount.value = true;
//   message2.value = ''; // ✅ очищаем текст перед началом

//   try {
//     const response = await axios.post(apiConfig.verify_code, {
//       code: code.value,
//       phone: phone.value,
//     });

//     // ✅ Проверяем успешный ответ
//     if (response.status !== 200 || !response.data.access) {
//       const errMsg = response.data?.error || 'Ошибка подтверждения кода';
//       message2.value = errMsg;
//       mount.value = true;
//       console.warn('Ошибка кода:', errMsg);
//       return;
//     }

//     // ✅ Успешная активация
//     const data = response.data;

//     isAuthenticated.value = true;
//     isAuth.value = true;
//     // message2.value = ''; // очищаем, чтобы не мигала ошибка
//     auth_user_type.value = data.get_auth_user_type;
//     user_number.value = clear_number.value;
//     accessToken.value = data.access;
//     refreshToken.value = data.refresh;
//     auth_store.auth_form.value = false;

//     console.log('✅ Код подтвержден, пользователь авторизован');

//     // ✅ Если корзина есть — обновляем
//     if (local_cart.value && local_cart.value.length > 0) {
//       try {
//         const updateResponse = await newAxios.post('carts/update/', {
//           cart: local_cart.value,
//         });

//         if (updateResponse.data) {
//           local_cart.value = updateResponse.data.items.map(cartItem => {
//             const { id, quantity, info } = cartItem;
//             return { id, quantity, ...info };
//           });
//         }
//       } catch (err) {
//         console.error('Ошибка при обновлении корзины', err);
//       }
//     }

//     // ✅ Даем интерфейсу обновиться перед reload
//     setTimeout(() => {
//       auth_store.fetch_Cart();
//       window.location.reload();
//     }, 300);

//   } catch (err) {
//     if (err.response) {
//       const errMsg = err.response.data?.error || 'Ошибка подтверждения кода';
//       message2.value = errMsg;
//       console.warn('Ошибка сервера:', errMsg);
//     } else {
//       window.location.reload();
//       // ⚠️ это сработает только если реально нет связи
//       // message2.value = 'Проблема с соединением или сервер недоступен';
//       // console.error('Ошибка сети:', err);
//     }
//   } finally {
//     mount.value = true;
//   }
// };


// const verifyCode = async () => {
//   mount.value = true
//   message2.value = '' // очищаем старое сообщение

//   try {
//     const response = await axios.post(apiConfig.verify_code, {
//       code: code.value,
//       phone: phone.value,
//     })

//     // если ответ не 200 или нет токена — ошибка
//     if (response.status !== 200 || !response.data?.access) {
//       const errMsg = response.data?.error || 'Неверный код подтверждения'
//       message2.value = errMsg
//       mount.value = false // ❗️ форма остаётся открытой
//       return
//     }

//     // успешная авторизация
//     const data = response.data
//     isAuthenticated.value = true
//     isAuth.value = true
//     auth_user_type.value = data.get_auth_user_type
//     user_number.value = clear_number.value
//     accessToken.value = data.access
//     refreshToken.value = data.refresh
//     auth_store.auth_form.value = false

//     isAuthenticated.value = true;
//     isAuth.value = true;
//     message2.value = response.data.value.message;
//     auth_user_type.value = response.data.value.get_auth_user_type;
//     user_number.value = clear_number.value;
//     accessToken.value = response.data.value.access;
//     refreshToken.value = response.data.value.refresh;
//     // auth_store.auth_form.value = false;
//     mount.value = false
//     // AuthFormFunction();
//     // login(response.data.value.access, response.data.value.refresh);
//     // console.log('Перед обновлением корзины', local_cart.value);
//     // Проверка на наличие данных в корзине
//     if (local_cart.value && local_cart.value.length > 0) {
//         try {
//             const updateResponse = await newAxios.post('carts/update/', {
//                 cart: local_cart.value,
//             });
//             // console.log('Данные на обновление корзины отправлены');
//             if (updateResponse.data) {
//                 local_cart.value = updateResponse.data.items.map(cartItem => {
//                     const { id, quantity, info } = cartItem;
//                     return {
//                         id,
//                         quantity,
//                         ...info
//                     };
//                 });
//                 // console.log(`Корзина обновлена: ${JSON.stringify(local_cart.value, null, 2)}`);
//             }
//         } catch (error) {
//             // console.error("Ошибка при обновлении корзины", error);
//         }
//     } else {
//         // console.log('Корзина пуста, запрос не будет выполнен.');
//     }


//   } catch (err) {
//     // если сервер вернул ошибку
//     if (err.response) {
//       message2.value = err.response.data?.error || 'Неверный код подтверждения'
//       mount.value = false // ❗️ не закрываем форму
//     } else {
//       window.location.reload()
//     }
//   }
// }


const verifyCode = async () => {
  mount.value = true;
  message2.value = '';

  try {
    const verifyBody = authMethod.value === 'email'
      ? { code: code.value, email: normalizedLoginEmail.value }
      : { code: code.value, phone: phone.value };

    const response = await axios.post(apiConfig.verify_code, verifyBody);

    // Универсально: сервер иногда кладёт полезные данные в response.data.value (useFetch),
    // иногда прямо в response.data (axios). Поддерживаем оба варианта.
    const payload = response.data?.value ?? response.data ?? null;

    // Если нет полезного тела — ошибка
    if (!payload) {
      message2.value = 'Неверный ответ от сервера';
      console.warn('verifyCode: пустой payload', response);
      return;
    }

    // Если токена нет, то это неуспешная верификация
    if (!payload.access) {
      message2.value = payload.error || 'Неверный код подтверждения';
      console.warn('verifyCode: нет access в payload', payload);
      return;
    }

    // --- Успешная авторизация: записываем токены и профиль в store/localStorage ---
    accessToken.value = payload.access;
    refreshToken.value = payload.refresh ?? payload.refresh_token ?? '';
    auth_user_type.value = payload.get_auth_user_type ?? auth_user_type.value;
    user_number.value = authMethod.value === 'email'
      ? normalizedLoginEmail.value
      : (clear_number.value || phone.value);
    isAuthenticated.value = true;
    isAuth.value = true;

    // Сохраняем в localStorage (если в проекте это используется для authAxios)
    try {
      localStorage.setItem('accessToken', accessToken.value);
      if (refreshToken.value) localStorage.setItem('refreshToken', refreshToken.value);
    } catch (e) {
      console.warn('Не удалось записать токены в localStorage', e);
    }

    // Если в сторе есть action login — вызовем, чтобы store полностью инициализировался
    if (typeof auth_store.login === 'function') {
      try { await auth_store.login(accessToken.value, refreshToken.value); } catch(e){ /* noop */ }
    }

    // Закрываем форму авторизации
    auth_store.auth_form = false;
    // (на всякий случай, если auth_form — ref в storeToRefs)
    if (auth_store.auth_form && typeof auth_store.auth_form === 'object' && 'value' in auth_store.auth_form) {
      auth_store.auth_form.value = false;
    }

    // --- Обновление корзины на сервере (выполняем до перезагрузки) ---
    if (local_cart.value && local_cart.value.length > 0) {
      try {
        // newAxios должен уже подхватить токен (authAxios). Если нет — можно явно установить заголовок:
        if (newAxios && newAxios.defaults) {
          newAxios.defaults.headers = newAxios.defaults.headers || {};
          newAxios.defaults.headers.common = newAxios.defaults.headers.common || {};
          newAxios.defaults.headers.common['Authorization'] = `Bearer ${accessToken.value}`;
        }

        const updateResponse = await newAxios.post('carts/update/', {
          cart: local_cart.value,
        });

        // Обрабатываем ответ — ожидаем items
        const items = updateResponse.data?.items ?? updateResponse.data ?? null;
        if (items && Array.isArray(items)) {
          local_cart.value = items.map(cartItem => {
            const { id, quantity, info } = cartItem;
            return { id, quantity, ...info };
          });
        } else {
          // если пришёл формат другой — просто логируем
          console.warn('verifyCode: unexpected carts/update response:', updateResponse.data);
        }

        // Дополнительно — очистим локальное хранилище корзины, если оно там лежит
        try { localStorage.removeItem('local_cart'); } catch(e){}

      } catch (cartErr) {
        console.error('Ошибка при обновлении корзины:', cartErr);
        // Не останавливаем дальнейшую логику — пользователь уже авторизован.
        // Можно показать тост/сообщение:
        message2.value = 'Авторизованы, но не удалось перенести корзину — она сохранена локально.';
      }
    }

    // Обновляем корзину из стора, если есть такая функция
    if (typeof auth_store.fetch_Cart === 'function') {
      try { await auth_store.fetch_Cart(); } catch(e){ console.warn('fetch_Cart failed', e); }
    }

    // Небольшая пауза, чтобы UI обновился и всё гарантированно завершилось
    setTimeout(() => {
      // Перезагрузим страницу, чтобы UI подхватил новый авторизованный стейт
      window.location.reload();
    }, 150);

  } catch (err) {
    // Если сервер вернул ошибку (axios бросает), попробуем аккуратно распарсить тело ошибки
    const srv = err?.response?.data ?? err?.response ?? null;

    // Если сервер всё-таки прислал токены в теле ошибки — поддержим и этот кейс
    const fallbackPayload = srv?.value ?? srv ?? null;
    if (fallbackPayload && fallbackPayload.access) {
      console.warn('verifyCode: получили токен в ошибке ответа, используем его', fallbackPayload);
      // повторно выполнем установку токенов и обновление корзины (как в основной ветке)
      accessToken.value = fallbackPayload.access;
      refreshToken.value = fallbackPayload.refresh ?? '';
      isAuthenticated.value = true;
      auth_store.auth_form = false;
      try { localStorage.setItem('accessToken', accessToken.value); } catch(e){}
      // попытка обновить корзину (как в main branch)
      if (local_cart.value && local_cart.value.length > 0) {
        try {
          if (newAxios && newAxios.defaults) {
            newAxios.defaults.headers.common['Authorization'] = `Bearer ${accessToken.value}`;
          }
          const updateResponse = await newAxios.post('carts/update/', { cart: local_cart.value });
          const items = updateResponse.data?.items ?? updateResponse.data ?? null;
          if (items && Array.isArray(items)) {
            local_cart.value = items.map(ci => ({ id: ci.id, quantity: ci.quantity, ...ci.info }));
          }
          try { localStorage.removeItem('local_cart'); } catch(e){}
        } catch(e) { console.error('cart update from fallback failed', e); }
      }
      // запрашиваем корзину и перезагружаем
      if (typeof auth_store.fetch_Cart === 'function') try { await auth_store.fetch_Cart(); } catch(e){}
      window.location.reload();
      return;
    }

    // Обычная ошибка подтверждения кода
    message2.value = err?.response?.data?.error ?? err?.response?.data ?? 'Ошибка подтверждения кода';
    console.error('verifyCode error:', err);
  } finally {
    mount.value = false;
  }
};



const form_reg = ref(false)
// const auth_form = ref(false)
const form_fl = ref(false)
const form_fiz_fa = ref(true)
const form_ul = ref(false)
const authStore = useAuthStore();

const AuthFormFunction = () => {
  authStore.toggleAuthForm(); // Вызываем функцию для изменения состоянияalert(authStore.auth_form); // Выводим текущее состояние
};
// function toogle_auth_form(){
//   auth_form.value = !auth_form.value
// }

// const AuthForm = () =>{
//   auth_form.value = !auth_form.value;
// }


function toogle_form_fiz_fa(){
  if (form_fl.value == true){
    return
  } else {
    form_fiz_fa.value = true
    form_ul.value = false
  }
}


function toogle_form_ul(){
  if (form_ul.value == true){
    return
  } else {
    form_fiz_fa.value = false
    form_ul.value = true
  }
}


// defineExpose({AuthForm});






const companyName = ref('');
const inn = ref('');

async function updateUser(types_users){
  mount.value = true
  updateError.value = ''

  const emailToSend = isRealUserEmail(user.value?.email)
    ? user.value.email.trim().toLowerCase()
    : email.value.trim().toLowerCase()

  const response = await fetch(`${apiConfig.API}/user/update/`,{
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${accessToken.value}`,
    },
    body: JSON.stringify({
      email: emailToSend,
      password: password.value,
      company_name: companyName.value,
      inn: inn.value,
      type: types_users
    }),
  });
  if (response.ok) {
    auth_user_type.value = types_users
    window.location.reload();
    return
  }

  const data = await response.json().catch(() => ({}));
  updateError.value = data.error || 'Не удалось сохранить данные профиля.';
  mount.value = false;
};




const tabValue = ref(0)



onMounted(() => {
  mount.value = false
     const SavedTypeOrder = localStorage.getItem('type_order');
     if (SavedTypeOrder) {
     if (SavedTypeOrder === 'ul') {
       tabValue.value = "1"; // Юридическое лицо
       form_fiz_fa.value = false
       form_ul.value = true
     } if (SavedTypeOrder === 'fl') {
       tabValue.value = "0"; // Физическое лицо
       form_fiz_fa.value = true
       form_ul.value = false
     }
   }

  
})
</script>

<style scoped>
.select_type{
  background-color: #27272740;
  width: 100%;
  height: 100dvh;
  z-index: 99999999;
  position: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  
  && img{
    width: 100%;
    height: 100%;
    max-width: 320px;
    max-height: 320px;
    object-fit: cover;
    margin: 0 auto;
    padding: 50px;
    background-color: #F8F8F8;
    border-radius: 8px;
  }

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
  p{
    font-size: 15px;
    font-weight: 400;
  }

  .auth_btns{
    margin: 20px 0px 20px 0px;
  }

  .auth_form_layer{
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}
.send_code.active{
  background-color: #959595;
}
.send_button.active{
  background-color: #959595;
}
.sms_fallback_button{
  width: max-content!important;
  padding: 0!important;
  border: 0!important;
  background: transparent!important;
  color: #CE2E41;
  font-size: 14px!important;
  font-weight: 700!important;
  cursor: pointer;
}
.sms_fallback_button:disabled{
  color: #959595;
  cursor: not-allowed;
}
.flashcall_status{
  margin: -8px 0 0;
  color: #959595;
  font-size: 13px!important;
}
.social_auth{
  display: flex;
  flex-direction: column;
  gap: 10px;

  p{
    margin: 0;
    color: #959595;
    font-size: 14px;
  }
}
.social_auth_buttons{
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 10px;
}
.social_auth_button{
  justify-content: center;
  cursor: pointer;
  font-weight: 700;
  background-color: #F0F0F0;
}
.social_auth_button.yandex{
  background-color: #FFCC00;
  color: #272727;
}
.social_auth_button.mailru{
  background-color: #168DE2;
  color: #FFFFFF;
}
.social_auth_button.vk{
  background-color: #0077FF;
  color: #FFFFFF;
}
.social_auth_button:disabled{
  cursor: not-allowed;
  opacity: 0.6;
}
.auth_form{
  background-color: #27272700;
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
  transition:
    visibility 0s linear 0.42s,
    opacity 0.28s ease,
    background-color 0.28s ease;
  -webkit-transition:
    visibility 0s linear 0.42s,
    opacity 0.28s ease,
    background-color 0.28s ease;
  -moz-transition:
    visibility 0s linear 0.42s,
    opacity 0.28s ease,
    background-color 0.28s ease;
  flex-direction: column;
  opacity: 0;
  justify-content: center;
  align-items: center;
  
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
      border-radius: 25px;
      border: 1px solid #E0E0E0;
      font-size: 16px;
      font-weight: 400;
      outline: none;
    }
    button{
      width: 1;
      padding: 15px 25px 15px 25px;
      border-radius: 25px;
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
.auth_form.active{
  visibility: visible;
  opacity: 1;
  background-color: #27272779;
  transition-delay: 0s;
}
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
  box-shadow: 0 28px 90px #00000035;
  position: relative;
  overflow-y: auto;
  opacity: 0;
  transform: translateY(34px) scale(0.96);
  transition:
    opacity 0.26s ease,
    transform 0.48s cubic-bezier(0.18, 1.25, 0.32, 1);
  will-change: transform, opacity;
}
.auth_form.active .auth_form_layer{
  opacity: 1;
  transform: translateY(0) scale(1);
}

.auth_back {
  position: absolute;
  left: 25px;
  top: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  padding: 4px;
  border: 2px solid #000000;
  border-radius: 50%;
  background: transparent;
  cursor: pointer;
  z-index: 2;
}

.auth_back svg {
  width: 100%;
  height: 100%;
}

.auth_form_layer_verify h1 {
  padding-left: 42px;
  padding-right: 42px;
}

.auth_cl{
  position: absolute;
  right: 25px;
  top: 20px;
  font-size: 20px;
  cursor: pointer;
  z-index: 2;
}
.auth_method_btns{
  margin: 0;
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