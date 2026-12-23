<template>
  <div>
    <div class="mobile_menu" :class="{'active': ToogleMenu}">
      <button @click="toogleMobileMenu">
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="#272727"/>
        </svg>
      </button>
      <ul>
        <li>
          <NuxtLink to="/sales/" @click="toogleMobileMenu">Акции</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/otzivi/" @click="toogleMobileMenu">Отзывы</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/pay/" @click="toogleMobileMenu">Оплата</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/delivery/" @click="toogleMobileMenu">Доставка</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/contacts/" @click="toogleMobileMenu">Контакты</NuxtLink>
        </li>
        <li>
          <NuxtLink to="/compare/" @click="toogleMobileMenu">Сравнение<span v-if="compareCount"> ({{ compareCount }})</span></NuxtLink>
        </li>
        <li>
          <NuxtLink to="#" @click="price_list=true">
            <svg width="14" height="15" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.0683 1.53544C4.92833 1.51911 1.55511 4.86583 1.53878 9.0058C1.52245 13.1458 4.86917 16.519 9.00914 16.5353C13.1491 16.5517 16.5223 13.2049 16.5387 9.06496C16.555 4.92499 13.2083 1.55177 9.0683 1.53544ZM9.76801 14.2883L8.26802 14.2824L8.27394 12.7824L9.77392 12.7883L9.76801 14.2883ZM11.3434 8.48197L10.6657 9.1693C10.1235 9.71467 9.78428 10.1633 9.77984 11.2883L8.27985 11.2824L8.28133 10.9074C8.28459 10.0824 8.62504 9.33375 9.1672 8.78839L10.1009 7.84706C10.3795 7.57816 10.546 7.20381 10.5476 6.79132C10.5508 5.96632 9.8785 5.28866 9.05351 5.28541C8.22852 5.28216 7.55086 5.95449 7.54761 6.77948L6.04762 6.77357C6.05416 5.11608 7.40194 3.77889 9.05943 3.78542C10.7169 3.79196 12.0541 5.13974 12.0476 6.79723C12.045 7.45723 11.7726 8.05616 11.3434 8.48197Z" fill="#CE2E41"/>
            </svg>
            Помощь в подборе
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="#" @click="openCallback">
            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M2.965 6.78244C4.045 8.90494 5.785 10.6374 7.9075 11.7249L9.5575 10.0749C9.76 9.87244 10.06 9.80494 10.3225 9.89494C11.1625 10.1724 12.07 10.3224 13 10.3224C13.4125 10.3224 13.75 10.6599 13.75 11.0724V13.6899C13.75 14.1024 13.4125 14.4399 13 14.4399C5.9575 14.4399 0.25 8.73244 0.25 1.68994C0.25 1.27744 0.5875 0.939941 1 0.939941H3.625C4.0375 0.939941 4.375 1.27744 4.375 1.68994C4.375 2.62744 4.525 3.52744 4.8025 4.36744C4.885 4.62994 4.825 4.92244 4.615 5.13244L2.965 6.78244Z" fill="#CE2E41"/>
            </svg>
            Заказать звонок
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="tel:+74951590110">
            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M2.965 6.78244C4.045 8.90494 5.785 10.6374 7.9075 11.7249L9.5575 10.0749C9.76 9.87244 10.06 9.80494 10.3225 9.89494C11.1625 10.1724 12.07 10.3224 13 10.3224C13.4125 10.3224 13.75 10.6599 13.75 11.0724V13.6899C13.75 14.1024 13.4125 14.4399 13 14.4399C5.9575 14.4399 0.25 8.73244 0.25 1.68994C0.25 1.27744 0.5875 0.939941 1 0.939941H3.625C4.0375 0.939941 4.375 1.27744 4.375 1.68994C4.375 2.62744 4.525 3.52744 4.8025 4.36744C4.885 4.62994 4.825 4.92244 4.615 5.13244L2.965 6.78244Z" fill="#CE2E41"/>
            </svg>
            {{ authStore?.contacts?.phone }}
          </NuxtLink>
        </li>
        <li>
          <NuxtLink to="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow">
            <svg width="50" height="51" viewBox="0 0 50 51" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect y="0.689941" width="50" height="50" rx="5" fill="#2AABEE"/>
          <path fill-rule="evenodd" clip-rule="evenodd" d="M11.3156 25.4258C18.6036 22.2506 23.4635 20.1572 25.8951 19.1459C32.8378 16.2581 34.2805 15.7565 35.2208 15.7399C35.4276 15.7363 35.89 15.7875 36.1895 16.0306C36.4425 16.2358 36.512 16.513 36.5453 16.7076C36.5786 16.9022 36.6201 17.3454 36.5872 17.6918C36.2109 21.6449 34.583 31.238 33.7548 35.6655C33.4043 37.539 32.7143 38.1671 32.0463 38.2286C30.5945 38.3622 29.492 37.2692 28.0859 36.3474C25.8856 34.9051 24.6425 34.0072 22.5067 32.5997C20.0384 30.9732 21.6385 30.0792 23.0452 28.6182C23.4133 28.2358 29.81 22.4176 29.9338 21.8898C29.9493 21.8238 29.9636 21.5777 29.8175 21.4478C29.6713 21.3178 29.4555 21.3623 29.2998 21.3976C29.0792 21.4477 25.5641 23.771 18.7547 28.3676C17.757 29.0527 16.8532 29.3865 16.0435 29.369C15.1509 29.3497 13.4339 28.8643 12.1574 28.4494C10.5918 27.9404 9.34744 27.6714 9.4558 26.8071C9.51223 26.3569 10.1322 25.8965 11.3156 25.4258Z" fill="white"/>
          </svg>

          </NuxtLink>
          <NuxtLink to="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow">
            <svg width="50" height="51" viewBox="0 0 50 51" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect y="0.689941" width="50" height="50" rx="5" fill="#2CD44A"/>
            <path d="M25.426 12.5547H25.4196C18.4106 12.5547 12.7109 18.256 12.7109 25.2666C12.7109 28.0473 13.6071 30.6246 15.131 32.7173L13.5467 37.4398L18.4329 35.8778C20.4429 37.2094 22.8407 37.9784 25.426 37.9784C32.435 37.9784 38.1347 32.2756 38.1347 25.2666C38.1347 18.2575 32.435 12.5547 25.426 12.5547ZM32.8227 30.5054C32.516 31.3714 31.2989 32.0896 30.328 32.2994C29.6638 32.4408 28.7962 32.5536 25.8757 31.3428C22.14 29.7952 19.7342 25.9991 19.5467 25.7528C19.3672 25.5065 18.0372 23.7427 18.0372 21.9186C18.0372 20.0944 18.9636 19.2062 19.337 18.8248C19.6437 18.5118 20.1506 18.3688 20.6368 18.3688C20.7941 18.3688 20.9355 18.3767 21.0626 18.3831C21.436 18.399 21.6235 18.4212 21.8698 19.0107C22.1765 19.7496 22.9233 21.5738 23.0123 21.7613C23.1029 21.9488 23.1935 22.203 23.0663 22.4493C22.9472 22.7035 22.8423 22.8163 22.6548 23.0324C22.4673 23.2485 22.2893 23.4138 22.1018 23.6458C21.9302 23.8476 21.7364 24.0637 21.9525 24.4371C22.1686 24.8026 22.9154 26.0213 24.015 27.0001C25.4339 28.2634 26.5843 28.667 26.9959 28.8386C27.3026 28.9657 27.668 28.9355 27.8921 28.6972C28.1765 28.3905 28.5277 27.882 28.8852 27.3815C29.1394 27.0224 29.4604 26.9779 29.7973 27.105C30.1405 27.2242 31.9567 28.122 32.3301 28.3079C32.7035 28.4954 32.9498 28.5844 33.0404 28.7417C33.1294 28.899 33.1294 29.6378 32.8227 30.5054Z" fill="white"/>
            </svg>
          </NuxtLink>
        </li>
      </ul>

    </div>
  </div>
</template>

<script lang="ts" setup>
const auth_store = useAuthStore();
const compareStore = useCompareStore();
const { count: compareCount } = storeToRefs(compareStore);
const {auth_user_type, ticket_tender, selection, wholesale_prices, opt_price, favorable_conditions, get_opt, price_list, cost_analysis, callback, user_number, accessToken, refreshToken, isAuthenticated, login, cartItemCount, local_cart, auth_form} = storeToRefs(auth_store);
const ToogleMenu = ref(false);
function toogleMobileMenu(){
  ToogleMenu.value = !ToogleMenu.value
}
function openCallback() {
  callback.value = true
  ToogleMenu.value = false
}

defineExpose({
  toogleMobileMenu,
});

const authStore = useAuthStore() as any;
</script>

<style scoped>


.mobile_menu{
  display: none;
}

.mobile_menu.active{
  background-color: white;
  padding: 40px 40px 40px 40px;
  display: flex;
  position: relative;
  position: fixed;
  width: 100%;
  height: 100dvh;
  z-index: 999;
  flex-direction: column;
}


.mobile_menu li{
  margin: 15px 0px 0px 0px;
}

.mobile_menu a{
  display: flex;
  align-items: center;
}

.mobile_menu button{
  position: absolute;
  top: 25px;
  right: 25px;
}

</style>