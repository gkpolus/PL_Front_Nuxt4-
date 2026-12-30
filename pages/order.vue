<template>
  <div class="content">
      <Head>
      <Title>ГК ПОЛЮС | Оформление заказа</Title>
      <Meta name="description" content="" />
      </Head>
    <nav class="content" style="padding: 0px 0px 0px 0px;width: 100%;">
    <ol class="breadcrumb">
      <li>
        <NuxtLink to="/">Главная</NuxtLink>        
      </li>
      <li>
        <span>Оформление заказа</span>
      </li>
    </ol>
  </nav>

      <section class="title">
        <h1>Завершите оформление заказа</h1>
      </section>


              <img src="~/assets/img/spiner_site.gif" alt="" v-if="page_loading" style="display: flex;margin: 250px auto 250px auto;width: 150px;height: 150px;object-fit: contain;">

      <div class="order_layer" v-if="!page_loading">
      <form action="" method="post" @submit.prevent="pay_order">

        <div class="order_section">
          <h2>1. Данные для заказа</h2>
 <!--  -->
    <Tabs :value="tabValue" v-if="!isAuthenticated">
    <TabList>
        <Tab value="0" @click="TYPEORDER('fl')">Физическое лицо</Tab>
        <Tab value="1" @click="TYPEORDER('ul')">Юридическое лицо</Tab>
    </TabList>
    <TabPanels>
        <TabPanel value="0">
            <p class="m-0">
          <div class="user_info" v-if="!isAuthenticated">
            <div class="auth_method">
              <span @click="AuthFormFunction">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 1.9C9.16 1.9 10.1 2.84 10.1 4C10.1 5.16 9.16 6.1 8 6.1C6.84 6.1 5.9 5.16 5.9 4C5.9 2.84 6.84 1.9 8 1.9ZM8 10.9C10.97 10.9 14.1 12.36 14.1 13V14.1H1.9V13C1.9 12.36 5.03 10.9 8 10.9ZM8 0C5.79 0 4 1.79 4 4C4 6.21 5.79 8 8 8C10.21 8 12 6.21 12 4C12 1.79 10.21 0 8 0ZM8 9C5.33 9 0 10.34 0 13V16H16V13C16 10.34 10.67 9 8 9Z" fill="#CE2E41"/>
</svg>

                Есть учетная запись? Войти</span>
            </div>
            <!-- <div class="input_content">
              <label for="">Фамилия</label>
              <input type="text" placeholder="Фамилия">
            </div> -->
            
            <div class="input_content">
              <label for="">Имя</label>
              <input type="text" placeholder="Имя (необязательно)" v-model="user_name">
            </div>

            <!-- <div class="input_content">
              <label for="">Отчество</label>
              <input type="text" placeholder="Отчество">
            </div> -->
            
            <div class="input_content">
              <label for="">Электронная почта* (для чеков)</label>
              <input type="email" placeholder="Электронная почта" v-model="user_email" required>
            </div>
            
            <div class="input_content">
              <label for="">Телефон</label>

             <!-- placeholder="+7 9999999999"
                    required -->
                    <!-- {{user_phone}} -->

                    <PhoneInput v-model="phone" required />

                    
                    <!-- <ProximaPhone style="border: 1px solid #00000020;width: max-content;padding: 0px 20px 0px 20px;border-radius: 5px;" class="new_phone"
                    :style="phoneInputStyle" 
                      format="+7 (***) ***-**-**"
                      validity-status="both"
                      field_required
                      v-model="user_phone"
                      requared

                                  onfocus="this.removeAttribute('readonly')"
            autocomplete="new-password"
                  /> -->
            <!-- <input type="text" name="" id="" placeholder="Телефон" ИНН
            
            v-model="formattedPhone"
            @input="formatPhone"
            @focus="setDefault"
           
            maxlength="13"
     
            readonly
            onfocus="this.removeAttribute('readonly')"
            autocomplete="new-password"
            :required="true"
            > -->
            </div>

          </div>
            </p>
        </TabPanel>
        <TabPanel value="1">
            <p class="m-0">

                              <span style="background: #FFFFFF;border: 1px solid;display: flex;
   padding: 10px 10px 10px 10px;
    border-radius: 5px;
    display: flex;
    gap: 10px;
    align-items: center;width: max-content;" class="alert_ul">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<circle cx="10.0026" cy="10.0002" r="9.16667" stroke="#CE2E41" stroke-width="1.5"/>
<path d="M10 5.8335V10.0002" stroke="#CE2E41" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10 13.3335V13.7502" stroke="#CE2E41" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                  Чтобы оформить заказ как юридическое лицо, Вам необходимо сначала
                  
                  <span  @click="AuthFormFunction" style="color: #CE2E41;cursor: pointer;">
                    зарегистрироваться
                  </span>
                  <!-- <button @click="AuthFormFunction" style="color: #CE2E41;">зарегистрироваться</button> -->
                </span>

                          <div class="auth_method">
              <span @click="AuthFormFunction">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8 1.9C9.16 1.9 10.1 2.84 10.1 4C10.1 5.16 9.16 6.1 8 6.1C6.84 6.1 5.9 5.16 5.9 4C5.9 2.84 6.84 1.9 8 1.9ZM8 10.9C10.97 10.9 14.1 12.36 14.1 13V14.1H1.9V13C1.9 12.36 5.03 10.9 8 10.9ZM8 0C5.79 0 4 1.79 4 4C4 6.21 5.79 8 8 8C10.21 8 12 6.21 12 4C12 1.79 10.21 0 8 0ZM8 9C5.33 9 0 10.34 0 13V16H16V13C16 10.34 10.67 9 8 9Z" fill="#CE2E41"/>
</svg>

                Есть учетная запись? Войти</span>


            </div>
            </p>
        </TabPanel>
    </TabPanels>
</Tabs>
          <div class="user_info" v-if="isAuthenticated">
            <div class="input_content">
              <p>Фамилия</p>
              <span v-if="user?.last_name">{{user?.last_name}}</span>
              <span v-else>Не заполнено</span>
            </div>
            <div class="input_content">
              <p>Имя</p>
              <span v-if="user?.first_name">{{user?.first_name}}</span>
              <span v-else>Не заполнено</span>
            </div>
            <div class="input_content">
              <p>Отчество</p>
              <span v-if="user?.patronymic">{{user?.patronymic}}</span>
              <span v-else>Не заполнено</span>
            </div>
            <div class="input_content">
              <p>Телефон</p>
              <span>{{user?.phone}}</span>
            </div>
            <div class="input_content">
              <p>Электронная почта</p>
              <span>{{user?.email}}</span>
            </div>
            <!-- <button v-if="hasEmptyUserFields" class="button" style="margin-top: 20px;" @click="editUserData">Редактировать данные</button> -->
             <NuxtLink to="/profile" v-if="user?.type == 'FL'" class="button" style="margin-top: 20px;color: #FFFFFF;" @click="editUserData">Редактировать данные</NuxtLink>
          </div>
          <!-- {{user}} -->
          <template v-if="user?.type == 'UL' && isAuthenticated">
            <div class="input_content">
              <p>Название компании</p>
              <span v-if="user?.user_company?.length > 0">{{user?.user_company?.[0]?.name}}</span>
              <span v-else>Не заполнено</span>
            </div>
            <div class="input_content">
              <p>ИНН</p>
              <span v-if="user?.user_company?.[0]?.inn?.length > 0">{{user?.user_company?.[0]?.inn}}</span>
              <span v-else>Не заполнено</span>
            </div>
            <div class="input_content">
              <p>ОГРН</p>
              <span v-if="user?.user_company?.[0]?.ogrn?.length > 0">{{user?.user_company?.[0]?.ogrn}}</span>
              <span v-else>Не заполнено</span>
            </div>
            <div class="input_content">
              <p>КПП</p>
              <span v-if="user?.user_company?.[0]?.kpp?.length > 0">{{user?.user_company?.[0]?.kpp}}</span>
              <span v-else>Не заполнено</span>
            </div>
            <div class="input_content">
              <p>Юридический адрес</p>
              <span v-if="user?.user_company?.[0]?.ul_address?.length > 0">{{user?.user_company?.[0]?.ul_address}}</span>
              <span v-else>Не заполнено</span>
            </div>
            <!-- <button v-if="hasEmptyCompanyFields" class="button" style="margin-top: 20px;" @click="editUserData">Редактировать данные</button> -->
             <!-- <NuxtLink to="/profile" v-if="hasEmptyUserFields" class="button" style="margin-top: 20px;color: #FFFFFF;" @click="editUserData">Редактировать данные</NuxtLink> -->

                          <NuxtLink to="/profile" v-if="user?.type == 'UL'" class="button" style="margin-top: 20px;color: #FFFFFF;" @click="editUserData">Редактировать данные</NuxtLink>
          </template>

        </div>
    <div class="order_section">
        <h2>2. Выберите способ получения</h2>
                <div class="custom_tabs">
                  <div class="custom_tabs_buttons_layer">
                  <div class="custom_tabs_button" :class="{'active': delevery_type == 'самовывоз'}" @click="toogle_delivery_method('самовывоз')">Самовывоз - Бесплатно</div>
                  <div  class="custom_tabs_button":class="{'active': delevery_type == 'доставка'}" @click="toogle_delivery_method('доставка')"> Доставка по России</div>
                  </div>
                  <div class="custom_tabs_content_layer">
                    <div class="custom_tabs_content" v-if="delevery_type == 'самовывоз'">
                    
              <span style="font-size: 18px;font-weight: 700;margin: 20px 0px 10px 0px;display: flex;">
                Адрес склада самовывоза
              </span>

                        <ul style="display: flex!IMPORTANT;flex-direction: column;" v-if="delivery_method == 'самовывоз'">
                                      <li><svg width="18" height="19" viewBox="0 0 12 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M6 0C3.0975 0 0.75 2.3475 0.75 5.25C0.75 9.1875 6 15 6 15C6 15 11.25 9.1875 11.25 5.25C11.25 2.3475 8.9025 0 6 0ZM6 7.125C4.965 7.125 4.125 6.285 4.125 5.25C4.125 4.215 4.965 3.375 6 3.375C7.035 3.375 7.875 4.215 7.875 5.25C7.875 6.285 7.035 7.125 6 7.125Z" fill="#CE2E41"/>
                      </svg>
                      ул. Ленинская Слобода, 19, 4 этаж, офис 4047 (БЦ Омега Плаза)</li>
                                      <li><svg width="18" height="19" viewBox="0 0 18 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M8.9925 2C4.8525 2 1.5 5.36 1.5 9.5C1.5 13.64 4.8525 17 8.9925 17C13.14 17 16.5 13.64 16.5 9.5C16.5 5.36 13.14 2 8.9925 2ZM11.4675 13.0325L8.25 9.8075V5.75H9.75V9.1925L12.5325 11.975L11.4675 13.0325Z" fill="#CE2E41"/>
                      </svg>
                      Пн-Пт с 09:00 - 19:00</li>
                        </ul>
                    
                    </div>
                    <div class="custom_tabs_content" v-if="delevery_type == 'доставка'">
                                    <span style="font-size: 18px;font-weight: 700;">Выбранный город:*
                <span v-if="select_city" style="color: #CE2E41;text-transform: capitalize;">{{select_city}}</span>
              </span>
              <input type="text" v-model="select_city" style="border: 1px solid #00000020;border-radius: 5px;padding: 10px 10px 10px 10px;color: #000000;width: 100%;display: flex;max-width: 220px;margin: 10px 0px 10px 0px;text-transform: capitalize;" placeholder="Название" :required="delevery_type == 'доставка'">
              <!-- <select name="city" id="" v-model="select_city" style="border: 1px solid #00000020;border-radius: 5px;padding: 10px 10px 10px 10px;color: #000000;width: 100%;display: flex;max-width: max-content;margin: 10px 0px 10px 0px;">
                <option :value="city.name" v-for="city in cities" :key="city.id" style="font-weight: 700;">{{ city.name }}</option>
                <option value="" disabled selected>Выбирите город</option>
              </select> -->
              <p style="font-size: 15px;color: #959595;">
                Сроки доставки рассчитывает менеджер после оформления заказа
              </p>
              <span style="font-size: 18px;font-weight: 700;margin: 10px 0px 10px 0px;display: flex;">Адрес доставки</span>
              <textarea name="" id="" placeholder="Улица, дом, подъезд, кв .." style="width: 100%;border: 1px solid #00000020; padding: 20px 20px 20px 20px;" v-model="delivery_address" :required="delevery_type == 'доставка'"></textarea>
                    </div>
                  </div>
                </div>





      </div>
      
      <div class="order_section">
        <h2>3. Выберите способ оплаты</h2>


                <div class="custom_tabs">
                  <div class="custom_tabs_buttons_layer">
                  <div v-if="false" class="custom_tabs_button" :class="{'active': payment_method == 'онлайн'}" @click="toogle_payment_method('онлайн')">Онлайн</div>
                  <div v-if="true"  class="custom_tabs_button":class="{'active': payment_method == 'при получении'}" @click="toogle_payment_method('при получении')"> При получении</div>
                  </div>
                  <div class="custom_tabs_content_layer">
                    <div class="custom_tabs_content" v-if="payment_method == 'онлайн'">
              <p style="margin: 20px 0px 0px 0px;">Сможете оплатить банковскими картами, кошельком ЮMoney и др.</p>
              
              <div class="pay_variant" style="border: 2px solid #CE2E41;cursor:pointer;">
                <img src="~/assets/img/yuokassa.png" alt="">
              </div>
                    
                    </div>
                    <div class="custom_tabs_content" v-if="payment_method == 'при получении'">
                      <!--  -->
                    </div>
                  </div>
                </div>




        <div class="order_comment">
          Комментарии к заказу
          <textarea name="" id="" placeholder="Укажите любые сведения, которые считаете важными" v-model="order_comment"></textarea>
        </div>
      </div>

      <section class="order_section pay_order">
        <div class="order_price">
          <h2>Итого</h2>
          <div class="cart_info">
            <ul>
              <li><span>Товары</span><span style="justify-content: flex-end; text-align: right;">
                <!-- {{totalSumWithoutDiscount}} руб. -->
                {{formatPrice(totalSumWithoutDiscount)}} руб.
              </span></li>
              <li><span>Скидка</span><span style="justify-content: flex-end; text-align: right;">
                <!-- {{totalDiscountSum}} руб. -->
                {{formatPrice(totalDiscountSum)}} руб.
              </span></li>
              <li><span>Итого</span><span style="justify-content: flex-end; text-align: right; font-size: 20px; font-weight: 700; color: rgb(206, 46, 65);">
                <!-- {{summa}} руб. -->
                {{formatPrice(summa)}} руб.
              </span>
              </li>
              <li v-if="totalWeight > 0">
                <span>Общий вес заказа</span>
                <span style="justify-content: flex-end; text-align: right; font-size: 20px; font-weight: 700; color: rgb(206, 46, 65);">
                  <!-- {{totalWeight}} кг. -->
                {{formatPrice(totalWeight)}} кг.
                </span>
              </li>
            </ul>
          </div>
        </div>
        <div class="order_alert">
          <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg">
          <circle cx="10.0026" cy="10.5002" r="9.16667" stroke="#CE2E41" stroke-width="1.5"/>
          <path d="M10 6.3335V11.3335L12.0833 13.4168" stroke="#CE2E41" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
          </svg>

          <span>В течение  15 минут позвонит менеджер для подтверждения заказа и расчета стоимости доставки</span>
          <p>Сможете внести любые изменения через менеджера</p>
        </div>
        <button v-if="type_order == 'fl'" class="button" :class="{'active': checked}" :disabled="!checked">Оформить заказ</button>
        <button v-if="type_order == 'ul'" class="button" :class="{'active': checked}" :disabled="!checked">Оформить заказ</button>
        <div class="order_checkbox">
          <input type="checkbox" :checked="checked" @click="checked = !checked">
          <label for="">Нажимая на кнопку, вы соглашаетесь с Пользовательским соглашением</label>
        </div>
      </section>
      </form>
      
      <div class="can_we_help_you">

        
        <h2>Нужна помощь?</h2>


      <div class="help_contants">
        <span>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M3.62 7.79C5.06 10.62 7.38 12.93 10.21 14.38L12.41 12.18C12.68 11.91 13.08 11.82 13.43 11.94C14.55 12.31 15.76 12.51 17 12.51C17.55 12.51 18 12.96 18 13.51V17C18 17.55 17.55 18 17 18C7.61 18 0 10.39 0 1C0 0.45 0.45 0 1 0H4.5C5.05 0 5.5 0.45 5.5 1C5.5 2.25 5.7 3.45 6.07 4.57C6.18 4.92 6.1 5.31 5.82 5.59L3.62 7.79Z" fill="#CE2E41"/>
          </svg>
          <a href="tel:+74951590110">8 495 159 01 10</a>

          <a href="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#2AABEE"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M6.79173 14.8414C11.1645 12.9363 14.0804 11.6803 15.5394 11.0734C19.7051 9.34081 20.5706 9.03983 21.1348 9.02989C21.2589 9.02771 21.5364 9.05846 21.7161 9.20429C21.8678 9.32742 21.9096 9.49376 21.9296 9.6105C21.9495 9.72725 21.9744 9.9932 21.9546 10.201C21.7289 12.5729 20.7521 18.3287 20.2552 20.9852C20.0449 22.1093 19.6309 22.4862 19.2301 22.5231C18.359 22.6033 17.6976 21.9474 16.8539 21.3944C15.5337 20.529 14.7879 19.9903 13.5064 19.1458C12.0254 18.1698 12.9855 17.6335 13.8295 16.7568C14.0503 16.5274 17.8883 13.0365 17.9626 12.7198C17.9719 12.6802 17.9805 12.5326 17.8928 12.4546C17.8051 12.3766 17.6757 12.4033 17.5822 12.4245C17.4498 12.4546 15.3408 13.8485 11.2552 16.6065C10.6565 17.0175 10.1143 17.2178 9.62847 17.2073C9.09289 17.1958 8.06266 16.9045 7.29678 16.6556C6.35741 16.3502 5.61081 16.1888 5.67582 15.6702C5.70968 15.4001 6.08165 15.1238 6.79173 14.8414Z" fill="white"/>
</svg>

          </a>
          <a href="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow">
            <svg width="30" height="30" viewBox="0 0 30 30" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="30" height="30" rx="5" fill="#2CD44A"/>
<path d="M15.254 7.11865H15.2502C11.0448 7.11865 7.625 10.5394 7.625 14.7458C7.625 16.4142 8.16271 17.9606 9.07701 19.2162L8.12648 22.0497L11.0582 21.1125C12.2642 21.9115 13.7029 22.3729 15.254 22.3729C19.4594 22.3729 22.8792 18.9512 22.8792 14.7458C22.8792 10.5404 19.4594 7.11865 15.254 7.11865ZM19.6921 17.8891C19.5081 18.4087 18.7778 18.8396 18.1952 18.9655C17.7967 19.0503 17.2762 19.118 15.5238 18.3915C13.2824 17.4629 11.839 15.1853 11.7265 15.0375C11.6188 14.8897 10.8208 13.8315 10.8208 12.737C10.8208 11.6425 11.3766 11.1095 11.6006 10.8807C11.7846 10.6929 12.0888 10.6071 12.3805 10.6071C12.4749 10.6071 12.5597 10.6119 12.636 10.6157C12.8601 10.6252 12.9726 10.6386 13.1203 10.9923C13.3043 11.4356 13.7524 12.5301 13.8058 12.6426C13.8602 12.7551 13.9145 12.9076 13.8382 13.0554C13.7667 13.208 13.7038 13.2756 13.5913 13.4053C13.4788 13.535 13.372 13.6341 13.2595 13.7733C13.1566 13.8944 13.0403 14.0241 13.1699 14.2481C13.2996 14.4674 13.7477 15.1986 14.4074 15.7859C15.2588 16.5439 15.949 16.786 16.196 16.889C16.38 16.9653 16.5993 16.9471 16.7337 16.8041C16.9043 16.6201 17.115 16.3151 17.3296 16.0147C17.4821 15.7993 17.6747 15.7726 17.8768 15.8488C18.0827 15.9203 19.1725 16.459 19.3965 16.5706C19.6206 16.6831 19.7683 16.7365 19.8227 16.8308C19.8761 16.9252 19.8761 17.3685 19.6921 17.8891Z" fill="white"/>
</svg>

          </a>
        </span>
        <p>
          

          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M9.99 0C4.47 0 0 4.48 0 10C0 15.52 4.47 20 9.99 20C15.52 20 20 15.52 20 10C20 4.48 15.52 0 9.99 0ZM13.29 14.71L9 10.41V5H11V9.59L14.71 13.3L13.29 14.71Z" fill="#CE2E41"/>
          </svg>

          с 8:00 до 20:00 Мск
        </p>
      </div>

      </div>
      </div>


      
  </div>
</template>

<script lang="ts" setup>
import { useAuthStore } from "@/stores/auth";
import { isPriceOnRequest } from '@/utils/productPrice';
const store = useAuthStore();
const {local_cart, isAuthenticated, user} = storeToRefs(store)
const phone = ref('')
const requestKey = createRequestKey()
// Проверка на незаполненные поля пользователя
const hasEmptyUserFields = computed(() => {
  if (!user.value) return false;
  return !user?.value?.last_name || !user?.value?.first_name || !user?.value?.patronymic || !user?.value?.phone || !user?.value?.email;
});

const hasEmptyCompanyFields = computed(() => {
  if (!user.value || user.value.type !== 'UL') return false;
  return !user.value.company_name || !user.value.inn || !user.value.ogrn;
});

function editUserData() {
  // Здесь можно открыть модалку или перейти на страницу редактирования профиля
  // Например:
  window.location.href = '/profile';
}
import Tabs from 'primevue/tabs';
import TabList from 'primevue/tablist';
import Tab from 'primevue/tab';
import TabPanels from 'primevue/tabpanels';
import TabPanel from 'primevue/tabpanel';
import ProximaPhone from 'proxima-vue/field/phone';
const user_phone = ref('+7');
import {useAuth} from '@/composables/auth';
const type_order = ref('fl')
function TYPEORDER(type){
  type_order.value = type
  localStorage.setItem('type_order', type);

}




// const {AuthFormFunction} = useAuth();
const user_email = ref('');
// Вычисляемое свойство для определения стиля
const phoneInputStyle = computed(() => {
  return user_phone.value.length < 11 ? 'border: 1px solid #ce2e41;' : '';
});
const formatPhoneNumber = (phone) => {
  // Удаляем все символы, кроме цифр
  return phone.replace(/\D/g, '');
};
const formattedPhone = ref('+7 ');
const clear_number = ref('');
const send_button = ref(false);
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

const delivery_method = ref('самовывоз')

const user_name = ref('');

const delivery_address = ref('');

const {data: cities} = await useFetch(apiConfig.cities);
const select_city = ref('');

const payment_method = ref('при получении');
const payment_method_text = ref('');

const checked = ref(true)
import { authAxios } from "@/composables/authAxiosSettings";
const newAxios = authAxios()

import { apiConfig } from '~/api/api';

const order_comment = ref('');



const AuthFormFunction = () => {
  store.toggleAuthForm(); // Вызываем функцию для изменения состоянияalert(store.auth_form); // Выводим текущее состояние
};


// Вычесляем вес корзины и всех товаров
const totalWeight = computed(() => {
  return local_cart.value.reduce((total, item) => {
    const weightParam = item.dynamic_parameter_values?.find(
      param => param.dynamic_parameter?.name?.toLowerCase() === 'вес'
    );
    const weight = parseFloat(weightParam?.value) || 0;
    return total + (weight * item.quantity);
  }, 0);
});

const summa = ref(9)
const items = ref([])


const totalSumWithDiscount = ref(0);
const totalSumWithoutDiscount = ref(0);
const totalDiscountSum = ref(0);

const page_loading = ref(true);



// async function check_cart(){
//   page_loading.value = true;
//   //console.log(local_cart.value)
//   let totalSum = 0;
//   let disc = 0;
//   let totalSumWithDiscountLet = 0

//   // Обход элементов в корзине
//   for (const item of local_cart.value) {
//     const name = item.name;
//     const product_id = item.id; // ID продукта
//     const quantity = item.quantity || 1; // Количество
//     const price = item.price; // Цена товара
//     totalSumWithDiscountLet += price
//     totalSumWithoutDiscount.value = totalSumWithDiscountLet * quantity
//     const discount = item.discount || 0; // Скидка в процентах
//     // Рассчитываем сумму для данного товара с учетом скидки
//     const discountAmount = (price * discount) / 100; // Сумма скидки
//     disc += discountAmount
//     totalDiscountSum.value = disc * quantity
//     const itemTotal = (price - discountAmount) * quantity; // Итоговая сумма товара с учетом скидки
//     totalSum += itemTotal; // Добавляем к общей сумме
//     // Добавляем товар в массив items    
//     items.value.push({
//       name,
//       product_id,
//       quantity,
//       price: price.toFixed(2) - discountAmount, // Сохраняем цену с учетом скидки
//       total: itemTotal.toFixed(2) // Добавляем итоговую сумму для данного товара
//     });
//   }
//   // Обновляем общую сумму
//   summa.value = totalSum;
//   page_loading.value = false;
  
// }

async function check_cart(){
  page_loading.value = true;

  items.value = []; // очищаем перед заполнением

  let totalWithDiscount = 0;
  let totalWithoutDiscount = 0;
  let totalDiscount = 0;

  for (const item of local_cart.value) {
    const name = item.name;
    const product_id = item.id;
    const quantity = Number(item.quantity) || 1;

    if (isPriceOnRequest(item)) {
      items.value.push({
        name,
        product_id,
        quantity,
        price: '0',
        total: '0',
        price_on_request: true,
      });
      continue;
    }

    const price = Number(item.price) || 0;
    const discountPerc = Number(item.discount) || 0;

    // сумма без скидки для этого товара
    const itemWithout = price * quantity;

    // скидка на одну штуку и на всю позицию
    const discountPerUnit = (price * discountPerc) / 100;
    const itemDiscount = discountPerUnit * quantity;

    // итоговая сумма для позиции с учётом скидки
    const itemWith = (price - discountPerUnit) * quantity;

    // аккумулируем
    totalWithoutDiscount += itemWithout;
    totalDiscount += itemDiscount;
    totalWithDiscount += itemWith;

    // пушим в items (цена — цена за 1шт с учётом скидки; total — сумма для позиции)
    items.value.push({
      name,
      product_id,
      quantity,
      price: (price - discountPerUnit).toFixed(2),
      total: itemWith.toFixed(2)
    });
  }

  // записываем в reфы
  totalSumWithDiscount.value = parseFloat(totalWithDiscount.toFixed(2));
  totalSumWithoutDiscount.value = parseFloat(totalWithoutDiscount.toFixed(2));
  totalDiscountSum.value = parseFloat(totalDiscount.toFixed(2));

  // основная сумма для отправки/показа
  summa.value = totalWithDiscount;

  page_loading.value = false;
}

import axios from 'axios';
async function pay_order(){ 
  if (!beginTicketSubmit()) return
  const mergedItems = [];


  items.value.forEach(item => {
  const existing = mergedItems.find(i => i.product_id === item.product_id);
  if (existing) {
    existing.quantity += item.quantity;
    existing.total = (parseFloat(existing.total) + parseFloat(item.total)).toFixed(2);
  } else {
    mergedItems.push({ ...item });
  }
});


  try {
    //console.log(items.value)
    const email = isAuthenticated.value ? user?.value?.email : user_email.value;
    // const phone_form = isAuthenticated.value ? user?.value?.phone : phone.value;



    if (type_order.value == 'fl'){
      if (isAuthenticated.value){
        phone.value = user?.value?.phone
      }
      const phoneDigits = String(phone.value || '').replace(/\D/g, '')
      if (phoneDigits.length < 11) {
        alert('Пожалуйста, введите корректный номер телефона (он должен быть следуюещего вида: +7 123 456 78 99');
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
    }

    if (delevery_type.value == 'доставка' && missingRequired([select_city.value, delivery_address.value])) {
      alert('Укажите город и адрес доставки')
      return
    }

    if (type_order.value == 'ul' && !isAuthenticated.value){
            alert('Чтобы оформить заказ как юридическое лицо, Вам необходимо сначала зарегистрироваться')
            window.scrollTo({ top: 0, behavior: 'smooth' }); // скролл вверх
            return;
      }



    const response = await newAxios.post(apiConfig.pay_order, {    
      // body: {}
        summa: summa.value.toFixed(2),
        user_email: email,
        user_phone: phone.value,
        user_name: user_name.value,
        delivery_city: select_city.value,
        delivery_address: delivery_address.value,
        delivery_method: delivery_method.value,
        payment_method: payment_method.value,
        payment_method_text: payment_method_text.value,
        items: items.value,
        order_comment: order_comment.value,
        isAuthenticated: isAuthenticated.value,
        request_key: requestKey,
    });
    // alert(delivery_method.value)
    if (response.data.order_id && process.client) {
      localStorage.setItem('last_order_id', response.data.order_id);

      // Сохраняем данные формы заказа
      localStorage.setItem('order_form_data', JSON.stringify({
        user_email: email,
        user_phone: phone.value,
        user_name: user_name.value,
        delivery_city: select_city.value,
        delivery_address: delivery_address.value,
        delivery_method: delevery_type.value,
        payment_method: payment_method.value,
        payment_method_text: payment_method_text.value,
        items: items.value,
        order_comment: order_comment.value,
        // isAuthenticated: isAuthenticated.value,
        type_order: type_order.value
      }));
    }

    //console.log(response.data);
    // local_cart.value = [];
    if (response.data.confirmation_url){
      
       window.location.href = response.data.confirmation_url;
    }




//  else {
    

//     }

  } catch(error){
    //console.log('не отправилось')    // Проверяем, есть ли response в ошибке
    if (error.response) {
        // Сервер ответил с кодом состояния, который выходит за пределы диапазона 2xx
        alert(error.response.data.error || 'Произошла ошибка при обработке запроса.');
    } else if (error.request) {
        // Запрос был сделан, но нет ответа
        alert('Запрос был сделан, но сервер не ответил.');
    } else {
        // Произошла ошибка при настройке запроса
        alert('Ошибка: ' + error.message);
    }
  } finally {
    endTicketSubmit()
  }
}

async function check_null(){
  if (local_cart.value == 0){
    // navigateTo('/cart')
    // return await navigateTo('/cart');
    return
  }
}

const tabValue = ref("0");

onMounted(async () =>{
  const savedData = localStorage.getItem('order_form_data');
  // const SavedTypeOrder = localStorage.getItem('type_order');

  // if (SavedTypeOrder) {
  //   type_order.value = SavedTypeOrder;

  //   if (SavedTypeOrder === 'ul') {
  //     tabValue.value = "1"; // Юридическое лицо
  //   } if (SavedTypeOrder === 'fl') {
  //     tabValue.value = "0"; // Физическое лицо
  //   }
  // }

  if(isAuthenticated.value && user.value){
    phone.value = user?.value?.phone
  }

  if (savedData) {
    const data = JSON.parse(savedData);
    user_email.value = data.user_email || '';
    user_phone.value = data.user_phone || '';
    select_city.value = data.delivery_city || '';
    delivery_address.value = data.delivery_address || '';
    delivery_method.value = data.delevery_type || '';
    payment_method.value = data.payment_method || 'при получении';
    payment_method_text.value = data.payment_method_text || '';
    items.value = data.items || [];
    order_comment.value = data.order_comment || '';
    // isAuthenticated.value = data.isAuthenticated || false;
    type_order.value = data.type_order || 'fl';
    user_name.value = data.user_name || '';
  }
  await check_cart();
  // await check_null();
  page_loading.value = false;
})

// Следим за изменениями в local_cart
watch(local_cart, async (newValue) => {
  await check_cart(); // Пересчитываем, когда local_cart изменяется
});


const delevery_type = ref('самовывоз')
const toogle_delivery_method = function (dely){


  delivery_method.value = dely
  if (dely == 'самовывоз'){
    delivery_address.value = ''
    select_city.value = ''
    delevery_type.value = 'самовывоз'
  } else {
    delevery_type.value = 'доставка'
  }
}

const toogle_payment_method = function (pays){


  payment_method.value = pays

  if (pays == 'онлайн'){
    payment_method.value = 'онлайн'
  } else {
    payment_method.value = 'при получении'
  }
}
</script>

<style scoped>
.pay_variant{
  border: 1px solid #00000020;
  padding: 20px 20px 20px 20px;
  border-radius: 5px;
  display: flex;
  width: max-content;
  margin: 20px 0px 0px 0px;
  img{
    width: 100%;
    height: 100%;
    object-fit: cover;
    max-height: 90px;
    max-width: 200px;
  }
}
.order_layer{
  display: flex;
  justify-content: space-between;
  gap: 20px;
}
.can_we_help_you{
  background-color: #FFFFFF;
  padding: 40px 40px 40px 40px;
  border-radius: 5px;
  display: flex;
  gap: 20px;
  flex-direction: column;
  width: 435px;
  height: max-content;
  min-width: 290px;

  span{
    display: flex;
    align-items: center;
    gap: 10px;
  }
  p{
    display: flex;
    gap: 10px;
  }
  h2{
    font-size: 30px;
    font-weight: 700;
  }
}

.help_contants{
  display: flex;
  gap: 20px;
  flex-direction: column;
}
.auth_method{
  width: 100%;
  display: flex;
}

.auth_method span{
  background-color: #CE2E411A;
  width: 100%;
  max-width: max-content;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;
  font-weight: 700;
  font-size: 15px;
  gap: 10px;
  padding: 10px 20px 10px 20px;
  cursor: pointer;
}
.user_info{
  display: flex;
  flex-wrap: wrap;
  gap: 2%
}
.input_content{
  display: flex;
  flex-direction: column;
  width: 49%;
  margin: 2% 0px 0px 0px;
  gap: 10px;

  input{
    padding: 10px 10px 10px 10px;
    border-radius: 5px;
    border: 1px solid #00000020;
  }
  
  p{
    font-weight: 700;
  }
}
@media (max-width: 768px){
  .user_info{
    flex-direction: column;
    gap: 20px;

  }
  .input_content{
    width: 100%;
    max-width: 100%;
  }
  .title h1{
    font-size: 30px;
  }
  .new_phone{
    width: 100%!IMPORTANT;
    max-width: 100%!IMPORTANT;
  }
  .alert_ul{
    background: rgb(255, 255, 255)!IMPORTANT;
    border: 1px solid!IMPORTANT;
    display: flex!IMPORTANT;
    padding: 10px!IMPORTANT;
    border-radius: 5px!IMPORTANT;
    gap: 10px!IMPORTANT;
    align-items: center!IMPORTANT;
    width: 100%!IMPORTANT;
    display: inline-grid!IMPORTANT;
    line-height: 20px!IMPORTANT;
    border: none!IMPORTANT;
    background-color: #00000009!IMPORTANT;
    padding: 20px 20px 20px 20px!IMPORTANT;
  }
}
.order_comment{
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 10px;
  
  textarea{
    width: 100%;
    padding: 20px 20px 20px 20px;
    border-radius: 5px;
    border: 1px solid #95959550;
  }
}
.order_section{
  h2{font-size: 30px;font-weight: 700;}
  .pay_order button{
    opacity: 0.5;
  }
  .pay_order button.active{
    opacity: 9;
  }
}
.pay_order{
  button{
    opacity: 0.5;
    cursor: no-drop;
  }
  button.active{
    opacity: 9;
    cursor: pointer;
  }
}
.order_checkbox{
  display: flex;
  align-items: center;
  gap: 10px;

  input{cursor: pointer;}
}
.order_alert{
  display: flex;
  align-items: flex-start;
  flex-direction: column;
  position: relative;
  padding: 10px 10px 10px 50px;
  border-radius: 5px;
  background-color: #CE2E411A;
  justify-content: flex-start;
  text-align: left;
  
  svg{
    position: absolute;
    left: 15px;
    top: 16px;
  }

  span{
    font-weight: 700;
    font-size: 16px;
  }

  p{
    font-size: 13px;
  }
}
.order_price{
  display: flex;
  justify-content: space-between;

  h2{font-size: 30px;font-weight: 700;}
  
  div{
    width: 50%;
    max-width: 220px;
  }
}@media (max-width: 768px){
  .order_price{
    flex-direction: column;
    gap: 20px;
  }
  .cart_info{
    width: 100%!IMPORTANT;
    max-width: 100%!IMPORTANT;
  }
}
.cart_info{
  width: 100%;
}
.cart_info ul{
  gap: 10px;
  display: flex;
  flex-direction: column;
}
.cart_info li{
  width: 100%;
}

.cart_info li span{
  width: 50%;
  display: flex;
  align-items: center;
}
.order_section{
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 20px 20px 20px 20px;
  padding: 40px 40px 40px 40px;
  width: 100%;
  gap: 20px;
  display: flex;
  flex-direction: column;
  margin: 0px 0px 50px 0px;
  margin: 0px 0px 20px 0px;
}
nav{
  margin: 25px auto auto auto;
}
.breadcrumb {
  list-style: none;
  padding: 0;
  display: flex;
  flex-wrap: wrap;
}
.breadcrumb li {
  margin-right: 10px;
}
.breadcrumb li::after {
  content: '>';
  margin-left: 10px;
}
.breadcrumb li:last-child::after {
  content: '';
}
.breadcrumb li:last-child {
  content: '';
  color: #959595;
}
.auth_method{
margin: 20px 0px 20px 0px;}



@media (max-width: 979px){
  .order_layer{
    flex-direction: column;
    margin: 0px 0px 20px 0px;
  }
  .can_we_help_you{
    width: 100%;
  }
}
</style>