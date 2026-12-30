<template>
  <footer>
    <div class="content">
      <div class="footer_layout">
        <div class="footer_logo">
          <img src="~/assets/img/footer_logo.svg" alt="">

          <div class="footer_contacts">
          <span class="footer_phone" @click="window.location.href = 'tel:+74951590110';">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.62 10.7949C8.06 13.6249 10.38 15.9349 13.21 17.3849L15.41 15.1849C15.68 14.9149 16.08 14.8249 16.43 14.9449C17.55 15.3149 18.76 15.5149 20 15.5149C20.55 15.5149 21 15.9649 21 16.5149V20.0049C21 20.5549 20.55 21.0049 20 21.0049C10.61 21.0049 3 13.3949 3 4.00488C3 3.45488 3.45 3.00488 4 3.00488H7.5C8.05 3.00488 8.5 3.45488 8.5 4.00488C8.5 5.25488 8.7 6.45488 9.07 7.57488C9.18 7.92488 9.1 8.31488 8.82 8.59488L6.62 10.7949Z" fill="#CE2E41"/>
            </svg>
            <a :href="`tel:+ ${auth_store?.contacts?.phone}`">{{auth_store?.contacts?.phone}}</a>
          </span>
          
          <span class="footer_help" @click="price_list=true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2.00488C6.48 2.00488 2 6.48488 2 12.0049C2 17.5249 6.48 22.0049 12 22.0049C17.52 22.0049 22 17.5249 22 12.0049C22 6.48488 17.52 2.00488 12 2.00488ZM13 19.0049H11V17.0049H13V19.0049ZM15.07 11.2549L14.17 12.1749C13.45 12.9049 13 13.5049 13 15.0049H11V14.5049C11 13.4049 11.45 12.4049 12.17 11.6749L13.41 10.4149C13.78 10.0549 14 9.55488 14 9.00488C14 7.90488 13.1 7.00488 12 7.00488C10.9 7.00488 10 7.90488 10 9.00488H8C8 6.79488 9.79 5.00488 12 5.00488C14.21 5.00488 16 6.79488 16 9.00488C16 9.88488 15.64 10.6849 15.07 11.2549Z" fill="#CE2E41"/>
            </svg>

            Помощь в подборе
          </span>

          <span class="footer_social">
            <p>
              Написать:
            </p>
            <NuxtLink to="">

              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect y="0.00488281" width="30" height="30" rx="5" fill="#2AABEE"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M6.78977 14.8463C11.1626 12.9412 14.0785 11.6852 15.5374 11.0783C19.7031 9.34569 20.5687 9.04471 21.1329 9.03477C21.257 9.03259 21.5344 9.06334 21.7141 9.20917C21.8659 9.3323 21.9076 9.49864 21.9276 9.61539C21.9476 9.73213 21.9725 9.99808 21.9527 10.2059C21.7269 12.5777 20.7502 18.3336 20.2533 20.9901C20.043 22.1142 19.629 22.4911 19.2281 22.528C18.3571 22.6081 17.6956 21.9523 16.8519 21.3993C15.5317 20.5339 14.7859 19.9951 13.5044 19.1507C12.0235 18.1747 12.9835 17.6383 13.8275 16.7617C14.0484 16.5323 17.8864 13.0414 17.9607 12.7247C17.9699 12.6851 17.9786 12.5374 17.8909 12.4595C17.8032 12.3815 17.6737 12.4082 17.5803 12.4294C17.4479 12.4594 15.3389 13.8534 11.2532 16.6114C10.6546 17.0224 10.1123 17.2227 9.62652 17.2122C9.09094 17.2006 8.0607 16.9094 7.29483 16.6604C6.35545 16.3551 5.60886 16.1936 5.67387 15.6751C5.70773 15.4049 6.0797 15.1287 6.78977 14.8463Z" fill="white"/>
              </svg>
            </NuxtLink>
            <NuxtLink to="">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect y="0.00488281" width="30" height="30" rx="5" fill="#2CD44A"/>
              <path d="M15.256 7.12354H15.2522C11.0468 7.12354 7.62695 10.5443 7.62695 14.7507C7.62695 16.4191 8.16467 17.9655 9.07897 19.2211L8.12844 22.0546L11.0601 21.1174C12.2661 21.9163 13.7048 22.3778 15.256 22.3778C19.4614 22.3778 22.8812 18.9561 22.8812 14.7507C22.8812 10.5453 19.4614 7.12354 15.256 7.12354ZM19.694 17.894C19.51 18.4136 18.7797 18.8445 18.1972 18.9704C17.7987 19.0552 17.2781 19.1229 15.5258 18.3964C13.2844 17.4678 11.8409 15.1902 11.7284 15.0424C11.6207 14.8946 10.8227 13.8364 10.8227 12.7419C10.8227 11.6474 11.3785 11.1144 11.6026 10.8856C11.7866 10.6978 12.0907 10.612 12.3825 10.612C12.4768 10.612 12.5617 10.6168 12.638 10.6206C12.862 10.6301 12.9745 10.6435 13.1223 10.9972C13.3063 11.4405 13.7544 12.535 13.8078 12.6475C13.8621 12.76 13.9165 12.9125 13.8402 13.0603C13.7687 13.2128 13.7058 13.2805 13.5933 13.4102C13.4808 13.5398 13.374 13.639 13.2615 13.7782C13.1585 13.8993 13.0422 14.0289 13.1719 14.253C13.3015 14.4723 13.7496 15.2035 14.4094 15.7908C15.2607 16.5487 15.951 16.7909 16.1979 16.8939C16.3819 16.9701 16.6012 16.952 16.7356 16.809C16.9063 16.625 17.117 16.3199 17.3315 16.0196C17.4841 15.8042 17.6766 15.7775 17.8788 15.8537C18.0847 15.9252 19.1744 16.4639 19.3985 16.5754C19.6225 16.6879 19.7703 16.7413 19.8246 16.8357C19.878 16.9301 19.878 17.3734 19.694 17.894Z" fill="white"/>
              </svg>
            </NuxtLink>
          </span>
          <!-- <span class="footer_social">
            <p>
              Соц. сети:
            </p>
            <NuxtLink to="">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect y="0.00488281" width="30" height="30" rx="5" fill="#3794FF"/>
              <path d="M15.9249 21.13C9.77504 21.13 6.26726 16.9521 6.12109 10H9.20167C9.30286 15.1026 11.5739 17.264 13.3727 17.7097V10H16.2735V14.4007C18.0499 14.2113 19.916 12.2059 20.5456 10H23.4464C22.9629 12.7184 20.9392 14.7238 19.5001 15.5483C20.9392 16.2167 23.2441 17.9659 24.1211 21.13H20.928C20.2422 19.0132 18.5334 17.3754 16.2735 17.1526V21.13H15.9249Z" fill="white"/>
              </svg>
            </NuxtLink>
          </span> -->

          <button type="button" class="button" @click="get_opt = true">
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0.00488281H2C0.9 0.00488281 0.0100002 0.904883 0.0100002 2.00488L0 18.0049C0 19.1049 0.89 20.0049 1.99 20.0049H14C15.1 20.0049 16 19.1049 16 18.0049V6.00488L10 0.00488281ZM14 18.0049H2V2.00488H9V7.00488H14V18.0049Z" fill="white"/>
            </svg>
            Оптовый прайс-лист
          </button>
        </div>
        </div>

        <ul>
          <li class="li_title">Каталог</li>
          <li v-for="category in categories" :key="category?.id">
            <NuxtLink v-if="category?.in_navigation" :to="`/catalog/${category?.slug}/`">{{ category?.name }}</NuxtLink>
          </li>
          <!-- <li><NuxtLink to="">Утеплитель, изоляция</NuxtLink></li>
          <li><NuxtLink to="">Кирпичи, блоки</NuxtLink></li>
          <li><NuxtLink to="">Смеси</NuxtLink></li>
          <li><NuxtLink to="">Пиломатериалы</NuxtLink></li>
          <li><NuxtLink to="">Электрика</NuxtLink></li>
          <li><NuxtLink to="">Металлопрокат</NuxtLink></li>
          <li><NuxtLink to="">Отделочные материалы</NuxtLink></li>
          <li><NuxtLink to="">Бытовки</NuxtLink></li> -->
          <li><NuxtLink to="/catalog">Новинки</NuxtLink></li>
          <li><NuxtLink to="/sales">Акции</NuxtLink></li>
          <li><NuxtLink to="/brands">Бренды</NuxtLink></li>
        </ul>

        <ul>
          <li class="li_title">Покупателям</li>
          <li><NuxtLink to="/otzivi">Отзывы</NuxtLink></li>
          <li><NuxtLink to="/garantiya">Гарантии, возврат</NuxtLink></li>
          <li><NuxtLink to="/pay">Оплата</NuxtLink></li>
          <li><NuxtLink to="/delivery">Доставка</NuxtLink></li>
          <li><NuxtLink to="/why">Как купить</NuxtLink></li>
          <li><NuxtLink to="/wholesale">Оптовикам</NuxtLink></li>
          <li><NuxtLink to="/whosaledevelopers">Строителям</NuxtLink></li>
          <li><NuxtLink to="/faq">Вопрос-ответ</NuxtLink></li>
        </ul>

        <ul>
          <li class="li_title">Услуги</li>
          <li><NuxtLink to="/count">Расчет материалов</NuxtLink></li>
          <li><NuxtLink to="/csco">Комплексное снабжение</NuxtLink></li>

          <ul>
            <li class="li_title" style="margin: 34px 0px 0px 0px;">ГК полюс</li>
            <li><NuxtLink to="/about">О компании</NuxtLink></li>
            <li><NuxtLink to="/dobropolus">ДОБРОПОЛЮС</NuxtLink></li>
            <li><NuxtLink to="/features">Наши преимущества</NuxtLink></li>
            <li><NuxtLink to="/partner">Стань нашим партнёром</NuxtLink></li>
            <li><NuxtLink to="/documents">Документы</NuxtLink></li>
            <li><NuxtLink to="/achievements">Достижения и Благодарности</NuxtLink></li>
            <li><NuxtLink to="/blog">Блог</NuxtLink></li>
            <li><NuxtLink to="/news">Новости</NuxtLink></li>
            <li><NuxtLink to="/vacancies">Вакансии</NuxtLink></li>
            <li><NuxtLink to="/contacts">Контакты</NuxtLink></li>
          </ul>
        </ul>
        
        <div class="footer_contacts">
          <span class="footer_phone" @click="window.location.href = 'tel:+74951590110';">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M6.62 10.7949C8.06 13.6249 10.38 15.9349 13.21 17.3849L15.41 15.1849C15.68 14.9149 16.08 14.8249 16.43 14.9449C17.55 15.3149 18.76 15.5149 20 15.5149C20.55 15.5149 21 15.9649 21 16.5149V20.0049C21 20.5549 20.55 21.0049 20 21.0049C10.61 21.0049 3 13.3949 3 4.00488C3 3.45488 3.45 3.00488 4 3.00488H7.5C8.05 3.00488 8.5 3.45488 8.5 4.00488C8.5 5.25488 8.7 6.45488 9.07 7.57488C9.18 7.92488 9.1 8.31488 8.82 8.59488L6.62 10.7949Z" fill="#CE2E41"/>
            </svg>

            <a :href="`tel:+ ${auth_store?.contacts?.phone}`">{{auth_store?.contacts?.phone}}</a>
          </span>
          
          <span class="footer_help" @click="price_list=true">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2.00488C6.48 2.00488 2 6.48488 2 12.0049C2 17.5249 6.48 22.0049 12 22.0049C17.52 22.0049 22 17.5249 22 12.0049C22 6.48488 17.52 2.00488 12 2.00488ZM13 19.0049H11V17.0049H13V19.0049ZM15.07 11.2549L14.17 12.1749C13.45 12.9049 13 13.5049 13 15.0049H11V14.5049C11 13.4049 11.45 12.4049 12.17 11.6749L13.41 10.4149C13.78 10.0549 14 9.55488 14 9.00488C14 7.90488 13.1 7.00488 12 7.00488C10.9 7.00488 10 7.90488 10 9.00488H8C8 6.79488 9.79 5.00488 12 5.00488C14.21 5.00488 16 6.79488 16 9.00488C16 9.88488 15.64 10.6849 15.07 11.2549Z" fill="#CE2E41"/>
            </svg>

            Помощь в подборе
          </span>

          <span class="footer_social">
            <p>
              Написать:
            </p>
            <NuxtLink to="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow">

              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect y="0.00488281" width="30" height="30" rx="5" fill="#2AABEE"/>
              <path fill-rule="evenodd" clip-rule="evenodd" d="M6.78977 14.8463C11.1626 12.9412 14.0785 11.6852 15.5374 11.0783C19.7031 9.34569 20.5687 9.04471 21.1329 9.03477C21.257 9.03259 21.5344 9.06334 21.7141 9.20917C21.8659 9.3323 21.9076 9.49864 21.9276 9.61539C21.9476 9.73213 21.9725 9.99808 21.9527 10.2059C21.7269 12.5777 20.7502 18.3336 20.2533 20.9901C20.043 22.1142 19.629 22.4911 19.2281 22.528C18.3571 22.6081 17.6956 21.9523 16.8519 21.3993C15.5317 20.5339 14.7859 19.9951 13.5044 19.1507C12.0235 18.1747 12.9835 17.6383 13.8275 16.7617C14.0484 16.5323 17.8864 13.0414 17.9607 12.7247C17.9699 12.6851 17.9786 12.5374 17.8909 12.4595C17.8032 12.3815 17.6737 12.4082 17.5803 12.4294C17.4479 12.4594 15.3389 13.8534 11.2532 16.6114C10.6546 17.0224 10.1123 17.2227 9.62652 17.2122C9.09094 17.2006 8.0607 16.9094 7.29483 16.6604C6.35545 16.3551 5.60886 16.1936 5.67387 15.6751C5.70773 15.4049 6.0797 15.1287 6.78977 14.8463Z" fill="white"/>
              </svg>
            </NuxtLink>
            <NuxtLink to="https://wa.me/79060590110">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect y="0.00488281" width="30" height="30" rx="5" fill="#2CD44A"/>
              <path d="M15.256 7.12354H15.2522C11.0468 7.12354 7.62695 10.5443 7.62695 14.7507C7.62695 16.4191 8.16467 17.9655 9.07897 19.2211L8.12844 22.0546L11.0601 21.1174C12.2661 21.9163 13.7048 22.3778 15.256 22.3778C19.4614 22.3778 22.8812 18.9561 22.8812 14.7507C22.8812 10.5453 19.4614 7.12354 15.256 7.12354ZM19.694 17.894C19.51 18.4136 18.7797 18.8445 18.1972 18.9704C17.7987 19.0552 17.2781 19.1229 15.5258 18.3964C13.2844 17.4678 11.8409 15.1902 11.7284 15.0424C11.6207 14.8946 10.8227 13.8364 10.8227 12.7419C10.8227 11.6474 11.3785 11.1144 11.6026 10.8856C11.7866 10.6978 12.0907 10.612 12.3825 10.612C12.4768 10.612 12.5617 10.6168 12.638 10.6206C12.862 10.6301 12.9745 10.6435 13.1223 10.9972C13.3063 11.4405 13.7544 12.535 13.8078 12.6475C13.8621 12.76 13.9165 12.9125 13.8402 13.0603C13.7687 13.2128 13.7058 13.2805 13.5933 13.4102C13.4808 13.5398 13.374 13.639 13.2615 13.7782C13.1585 13.8993 13.0422 14.0289 13.1719 14.253C13.3015 14.4723 13.7496 15.2035 14.4094 15.7908C15.2607 16.5487 15.951 16.7909 16.1979 16.8939C16.3819 16.9701 16.6012 16.952 16.7356 16.809C16.9063 16.625 17.117 16.3199 17.3315 16.0196C17.4841 15.8042 17.6766 15.7775 17.8788 15.8537C18.0847 15.9252 19.1744 16.4639 19.3985 16.5754C19.6225 16.6879 19.7703 16.7413 19.8246 16.8357C19.878 16.9301 19.878 17.3734 19.694 17.894Z" fill="white"/>
              </svg>
            </NuxtLink>
          </span>
          <!-- <span class="footer_social">
            <p>
              Соц. сети:
            </p>
            <NuxtLink to="">
              <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect y="0.00488281" width="30" height="30" rx="5" fill="#3794FF"/>
              <path d="M15.9249 21.13C9.77504 21.13 6.26726 16.9521 6.12109 10H9.20167C9.30286 15.1026 11.5739 17.264 13.3727 17.7097V10H16.2735V14.4007C18.0499 14.2113 19.916 12.2059 20.5456 10H23.4464C22.9629 12.7184 20.9392 14.7238 19.5001 15.5483C20.9392 16.2167 23.2441 17.9659 24.1211 21.13H20.928C20.2422 19.0132 18.5334 17.3754 16.2735 17.1526V21.13H15.9249Z" fill="white"/>
              </svg>
            </NuxtLink>
          </span> -->

          <button type="button" class="button" @click="get_opt = true">
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M10 0.00488281H2C0.9 0.00488281 0.0100002 0.904883 0.0100002 2.00488L0 18.0049C0 19.1049 0.89 20.0049 1.99 20.0049H14C15.1 20.0049 16 19.1049 16 18.0049V6.00488L10 0.00488281ZM14 18.0049H2V2.00488H9V7.00488H14V18.0049Z" fill="white"/>
            </svg>
            Оптовый прайс-лист
          </button>
        </div>
      </div>
    </div>
    <div class="payments_services">
      <div class="content">
      <img src="~/assets/img/visa.svg" alt="">
      <img src="~/assets/img/master_card.svg" alt="">
      <img src="~/assets/img/master_card_2.svg" alt="">
      <img src="~/assets/img/mir.svg" alt="">
      <img src="~/assets/img/credit.svg" alt="">
      <img src="~/assets/img/halva.svg" alt="">
      <img src="~/assets/img/sbp.svg" alt="">
      </div>
    </div>
    <div class="footer_copyrigt">
      <div class="content" style="align-items: flex-start;
    flex-direction: column;
    gap: 20px;">
        <div class="copyright_layer">
          <p>
        Предложения на сайте не является публичной офертой.<br>
        Цена может быть скорректирована в связи со сменой рыночных цен
      </p>
      <NuxtLink to="/" style="color: #FFFFFF!IMPORTANT;" class="footer_copyright">© ГК Полюс</NuxtLink>
        </div>

        <div class="footer_links">
      <NuxtLink to="/personal-data-processing-policy.pdf" target="_blank" rel="noopener noreferrer">Политика конфиденциальности</NuxtLink>
      <NuxtLink to="/privacy-policy.pdf" target="_blank" rel="noopener noreferrer">Пользовательское соглашение</NuxtLink>
      <NuxtLink to="/personal_data_processing_policy.pdf" target="_blank" rel="noopener noreferrer">Политика обработки персональных данных</NuxtLink>

      <!-- <NuxtLink to="https://t.me/zhigalov_yura" target="_blank" rel="noopener noreferrer nofollow">Разработка Жигалов Юрий</NuxtLink> -->
      <!-- <NuxtLink to="https://artem.boich.ru/" target="_blank" rel="noopener noreferrer nofollow">
        <div class="__layout__">
          <span class="__name__">BOICH</span>
          <p>dev && prod</p>
        </div>
      </NuxtLink> -->
      <NuxtLink to="https://artem.boich.ru/" target="_blank" rel="noopener noreferrer nofollow">
        Разработка сайта — <span>BOICH</span>
      </NuxtLink>
    </div>
      </div>

    </div>
  </footer>
</template>

<script lang="ts" setup>
import { apiConfig } from '~/api/api';

// const {data: categories, pending, error} = useFetch(apiConfig.categories);
const props = defineProps({
  categories: {}
})

const auth_store = useAuthStore();
const {auth_user_type, ticket_tender, selection, wholesale_prices, opt_price, get_opt, price_list, user_number, accessToken, refreshToken, isAuthenticated, login, cartItemCount, local_cart, auth_form} = storeToRefs(auth_store);
</script>

<style scoped>
.footer_copyright{}
.footer_copyright:hover{color: #ffffffb4;}
.__name__{font-size: 16px;color: #FFFFFF;font-weight: 700;width: 100%;}
.__layout__{
  display: flex;
  align-items: center;
  justify-content: flex-start;
  padding: 9px 9px 0px 9px;
  border-left: 2px dashed;
  border-top: 2px dashed;
  flex-direction: column;
  text-align: left;
  line-height: normal;
  overflow: hidden;
  border-radius: 19px 19px 19px 0px;
  
  p{
    font-size: 9px;
  }
}

.footer_copyrigt{
  padding: 20px 0px 20px 0px;
  && .content{
    color: #FFFFFF90;
    font-size: 15px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 2%;
    flex-wrap: wrap;
    a{
      width: max-content;
      min-width: 0;
      max-width: 100%;
    }

  }
}
.payments_services{
  border-top: 1px solid #353535;
  border-bottom: 1px solid #353535;
  padding: 20px 0px 20px 0px;
  margin: 20px 0px 0px 0px;
  && .content{
    display: flex;
  align-items: center;
  justify-content: space-between;
  }

}
.footer_contacts{

  && span{
    width: max-content;
    display: flex;
    align-items: center;
    margin: 0px 0px 20px 0px;
    color: #FFFFFF;
  }

  && button{
    padding: 0px 15px 0px 15px;
  }

  && p{
    margin: 0px 15px 0px 0px;
  }

  && svg{
    margin: 0px 10px 0px 0px;
  }
}

.footer_social{
  width: max-content;

  && svg{
    margin: 0px 0px 0px 5px;
  }
}

.footer_phone{
  font-size: 20px;
}
.footer_help{
  text-decoration: underline;
  cursor: pointer;
}
.footer_layout{
  display: flex;
  gap: 20px;
  margin: 0px 0px 0px 0px;
  padding: 40px 0px 20px 0px;
  width: 100%;
  justify-content: space-between;

  && ul{
    color: #FFFFFF;
  }

  && li{
    font-size: 15px;
    line-height: 25px;
  }
}
footer{
  background-color: #272727;
}

.li_title{
  font-size: 17px;
  font-weight: 700;
  margin: 0px 0px 10px 0px;
  color: #FFFFFF90;
}
.footer_logo{

  && svg{
    max-height: 56px;
  }
}

.copyright_layer{
  display: flex;
  align-items: center;
  width: max-content;
  justify-content: space-between;
  font-size: 12px;
  margin: 0px 2vw 0px 0px;


  && {
    p{
     width: 100%;
     max-width: 350px;
     min-width: 350px;
     margin: 0px 2vw 0px 0px;
    }
  
  }
}
.footer_links{
  justify-content: flex-start;
  width: 100%;
  max-width: 100%;
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: 12px 24px;
}

.footer_logo{
    min-width: 215px;

    && .footer_contacts{
      display: none;
      margin: 50px 0px 0px 0px;
    }
  }

@media (max-width: 979px){
  .copyright_layer{
    width: 100%;

    && p{
      width: max-content;
    }

    && a{
      width: max-content;
    }
  }

  .footer_copyrigt{

    && .content{
      flex-direction: column;
      box-sizing: border-box!IMPORTANT;
      padding: 0px 15px 0px 15px;
    }
  }

  .footer_links{
    margin: 20px 0px 0px 0px;
    font-size: 12px;
    flex-wrap: wrap;
    gap: 10px 16px;
  }

  .footer_contacts{
    display: none;
  }
  .footer_logo{
    min-width: 215px;

    && .footer_contacts{
      display: block;
      margin: 50px 0px 0px 0px;
    }
  }

  .footer_layout{
    gap: 5%;
  }
  .payments_services{
    overflow: hidden;
    overflow-y: auto;
  }
  .copyright_layer{
    padding: 0px 0px 0px 0px;
    margin: 0px 0px 0px 0px;
  }
  .footer_copyrigt.footer_copyrigt .content{
    padding: 0px 0px 115px 0px;
    margin: 0 auto;
  }
}

@media (max-width: 679px){
  .content{
    gap: 0%!IMPORTANT;
  }
  .footer_logo{
    min-width: 215px;

    && .footer_contacts{
      display: none;
      margin: 50px 0px 0px 0px;
    }
  }
  .footer_contacts{
    display: block;
  }

  .footer_layout{
    flex-wrap: wrap;
    /* flex-direction: column; */
  }
  .footer_links{
    flex-direction: column;
    width: 100%;
    align-items: flex-start;
    padding: 0px 0px 0px 0px;
    margin: 0px 0px 0px 0px;
    gap: 10px;

    && a{
      margin: 0;
    }
  }
  .copyright_layer{
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
    margin: 0px 0px 0px 0px;
  }

  .payments_services.payments_services .content{
    gap: 20px!IMPORTANT;
    flex-wrap: wrap;
  }

  .footer_copyrigt.footer_copyrigt .content{
    padding: 0px 0px 115px 0px;
  }
  .footer_layout.footer_layout ul{
    margin: 20px 0px 0px 0px;
    width: max-content;
    max-width: max-content;
  }
  .footer_contacts{
    margin: 25px 0px 0px 0px;
  }.footer_layout.footer_layout li{
    font-size: 13px;
  }
  .footer_contacts{
    width: 100%;
    max-width: 100%;
  }
  .footer_logo{
    margin: 0px 0px 25px 0px;
  }
  .copyright_layer.copyright_layer p{
    width: 100%;
    min-width: 100%;
  }
}
</style>