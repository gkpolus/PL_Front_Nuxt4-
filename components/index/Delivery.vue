<template>
  <section class="df fd-c section-trends" style="padding: 20px 0px 0px 0px;">
    <div class="delivery_layer">
      <h3>Доставка по всей России
        <button @click="navigateTo('/delivery')" type="button" class="DeliveryButton" v-if="hidden">
          Подробнее
          <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
          <g clip-path="url(#clip0_101_3431)">
          <path d="M3 10.5949L7.58 6.00488L3 1.41488L4.41 0.00488281L10.41 6.00488L4.41 12.0049L3 10.5949Z" fill="#CE2E41"/>
          </g>
          <defs>
          <clipPath id="clip0_101_3431">
          <rect width="12" height="12" fill="white" transform="translate(0 0.00488281)"/>
          </clipPath>
          </defs>
          </svg>
        </button>
      </h3>

      <div class="delivery_numbers">
        <div class="delivery_number">
          <p>Москва и область</p>
          <span>
            <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 4.50488H18V2.50488H16V4.50488H8V2.50488H6V4.50488H5C3.89 4.50488 3.01 5.40488 3.01 6.50488L3 20.5049C3 21.6049 3.89 22.5049 5 22.5049H19C20.1 22.5049 21 21.6049 21 20.5049V6.50488C21 5.40488 20.1 4.50488 19 4.50488ZM19 20.5049H5V10.5049H19V20.5049ZM9 14.5049H7V12.5049H9V14.5049ZM13 14.5049H11V12.5049H13V14.5049ZM17 14.5049H15V12.5049H17V14.5049ZM9 18.5049H7V16.5049H9V18.5049ZM13 18.5049H11V16.5049H13V18.5049ZM17 18.5049H15V16.5049H17V18.5049Z" fill="#CE2E41"/>
            </svg>
            1 день
          </span>
        </div>

        <div class="delivery_number">
          <p>Доставка в другие города</p>
          <span>
            <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19.334 4.00488H18.334V2.00488H16.334V4.00488H8.33398V2.00488H6.33398V4.00488H5.33398C4.22398 4.00488 3.34398 4.90488 3.34398 6.00488L3.33398 20.0049C3.33398 21.1049 4.22398 22.0049 5.33398 22.0049H19.334C20.434 22.0049 21.334 21.1049 21.334 20.0049V6.00488C21.334 4.90488 20.434 4.00488 19.334 4.00488ZM19.334 20.0049H5.33398V10.0049H19.334V20.0049ZM9.33398 14.0049H7.33398V12.0049H9.33398V14.0049ZM13.334 14.0049H11.334V12.0049H13.334V14.0049ZM17.334 14.0049H15.334V12.0049H17.334V14.0049ZM9.33398 18.0049H7.33398V16.0049H9.33398V18.0049ZM13.334 18.0049H11.334V16.0049H13.334V18.0049ZM17.334 18.0049H15.334V16.0049H17.334V18.0049Z" fill="#CE2E41"/>
            </svg>
            2-7 дней
          </span>
        </div>

        <div class="delivery_number">
          <p>Самовывоз</p>
          <span>
            <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19.666 4.50488H18.666V2.50488H16.666V4.50488H8.66602V2.50488H6.66602V4.50488H5.66602C4.55602 4.50488 3.67602 5.40488 3.67602 6.50488L3.66602 20.5049C3.66602 21.6049 4.55602 22.5049 5.66602 22.5049H19.666C20.766 22.5049 21.666 21.6049 21.666 20.5049V6.50488C21.666 5.40488 20.766 4.50488 19.666 4.50488ZM19.666 20.5049H5.66602V10.5049H19.666V20.5049ZM9.66602 14.5049H7.66602V12.5049H9.66602V14.5049ZM13.666 14.5049H11.666V12.5049H13.666V14.5049ZM17.666 14.5049H15.666V12.5049H17.666V14.5049ZM9.66602 18.5049H7.66602V16.5049H9.66602V18.5049ZM13.666 18.5049H11.666V16.5049H13.666V18.5049ZM17.666 18.5049H15.666V16.5049H17.666V18.5049Z" fill="#CE2E41"/>
            </svg>
            6 дней в неделю
          </span>
        </div>

        <div class="delivery_number">
          <p>Срочная доставка</p>
          <span>
            <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M19 4.50488H18V2.50488H16V4.50488H8V2.50488H6V4.50488H5C3.89 4.50488 3.01 5.40488 3.01 6.50488L3 20.5049C3 21.6049 3.89 22.5049 5 22.5049H19C20.1 22.5049 21 21.6049 21 20.5049V6.50488C21 5.40488 20.1 4.50488 19 4.50488ZM19 20.5049H5V10.5049H19V20.5049ZM9 14.5049H7V12.5049H9V14.5049ZM13 14.5049H11V12.5049H13V14.5049ZM17 14.5049H15V12.5049H17V14.5049ZM9 18.5049H7V16.5049H9V18.5049ZM13 18.5049H11V16.5049H13V18.5049ZM17 18.5049H15V16.5049H17V18.5049Z" fill="#CE2E41"/>
            </svg>
            Возможна по согласованию
          </span>
        </div>
      </div>

      <div class="delivery_info_blocks">
        <div class="delivery_infoblock">
          <svg width="58" height="58" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect y="0.00488281" width="58" height="58" rx="5" fill="#CE2E41"/>
          <g clip-path="url(#clip0_101_3458)">
          <path d="M33.25 18.1275V18.119L39.6123 20.9686L46 18.5737L29 12.1987L12 18.5737L29 24.9487L35.3623 22.5624L29 19.9401V19.9337L33.25 18.1275Z" fill="white"/>
          <path d="M12 20.6987V39.8237L27.9375 45.8014V26.6764L12 20.6987ZM20.5 39.8939L16.25 38.3001V36.0327L20.5 37.6265V39.8939Z" fill="white"/>
          <path d="M39.625 23.0894V28.4125L35.375 30.0062V24.6831L30.0625 26.6764V45.8014L46 39.8237V20.6987L39.625 23.0894Z" fill="white"/>
          </g>
          <defs>
          <clipPath id="clip0_101_3458">
          <rect width="34" height="34" fill="white" transform="translate(12 12)"/>
          </clipPath>
          </defs>
          </svg>

          Возможна доставка день в день
        </div>
        <div class="delivery_infoblock">
          <svg width="58" height="58" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect y="0.00488281" width="58" height="58" rx="5" fill="#CE2E41"/>
          <g clip-path="url(#clip0_101_3472)">
          <path d="M37.7501 41.4048V42.9679H35.7579V41.4048H33.8633V45.9978H39.602V41.4048H37.7501Z" fill="white"/>
          <path d="M18.4004 30.2676H39.6012V32.5576H18.4004V30.2676Z" fill="white"/>
          <path d="M30.0178 34.5498V36.1129H28.0256V34.5498H26.1309V39.4126H31.8696V34.5498H30.0178Z" fill="white"/>
          <path d="M18.4004 26.1846H39.6012V28.2752H18.4004V26.1846Z" fill="white"/>
          <path d="M37.7501 36.1129H35.7579V34.5498H33.8633V39.4126H39.602V34.5498H37.7501V36.1129Z" fill="white"/>
          <path d="M46 18.7802L29 12.002L12 18.7802V45.9978H16.4081V24.1926H41.5933V45.9978H46V18.7802ZM33.9812 21.4315H24.0188V19.4393H33.9812V21.4315Z" fill="white"/>
          <path d="M30.0178 41.4048V42.9679H28.0256V41.4048H26.1309V45.9978H31.8696V41.4048H30.0178Z" fill="white"/>
          <path d="M22.2873 41.4048V42.9679H20.2951V41.4048H18.4004V45.9978H24.1392V41.4048H22.2873Z" fill="white"/>
          <path d="M24.1392 34.5498H22.2873V36.1129H20.2951V34.5498H18.4004V39.4126H24.1392V34.5498Z" fill="white"/>
          </g>
          <defs>
          <clipPath id="clip0_101_3472">
          <rect width="34" height="34" fill="white" transform="translate(12 12)"/>
          </clipPath>
          </defs>
          </svg>

          Самовывоз 6 дней в неделю. Склад в Чехове
        </div>

        <div class="delivery_infoblock">
          <svg width="58" height="58" viewBox="0 0 58 58" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect y="0.00488281" width="58" height="58" rx="5" fill="#CE2E41"/>
          <path d="M33.8206 16H13.1022C12.4914 16 12.0117 16.4797 12.0117 17.0904V30.1758C12.0117 30.7754 12.4914 31.2662 13.1022 31.2662H33.8206C34.4203 31.2662 34.911 30.7754 34.911 30.1758V17.0904C34.911 16.4797 34.4204 16 33.8206 16Z" fill="white"/>
          <path d="M12 36.7187C12 37.3183 12.4907 37.8091 13.0904 37.8091H14.2681C14.7261 35.53 16.6017 33.7418 18.9352 33.4474H13.1013C12.7087 33.4474 12.3491 33.3818 12 33.251V36.7187Z" fill="white"/>
          <path d="M43.5582 37.8093H44.9104C45.5101 37.8093 46.0008 37.3185 46.0008 36.7188V27.1666C46.0008 25.4545 41.8244 21.4526 39.5346 21.4526H37.092V30.1762C37.092 31.9753 35.6198 33.4475 33.8207 33.4475H20.3535C22.6872 33.7419 24.5627 35.5301 25.0206 37.8093H32.8064C33.3081 35.3013 35.5217 33.393 38.1824 33.393C40.8321 33.3929 43.0566 35.3011 43.5582 37.8093ZM38.8801 24.135C44.4633 23.8624 44.2344 29.6308 44.2344 29.6308H38.8801V24.135Z" fill="white"/>
          <path d="M38.1779 42.1644C39.9967 42.1644 41.471 40.69 41.471 38.8713C41.471 37.0525 39.9967 35.5781 38.1779 35.5781C36.3592 35.5781 34.8848 37.0525 34.8848 38.8713C34.8848 40.69 36.3592 42.1644 38.1779 42.1644Z" fill="white"/>
          <path d="M19.6388 42.1644C21.4576 42.1644 22.932 40.69 22.932 38.8713C22.932 37.0525 21.4576 35.5781 19.6388 35.5781C17.8201 35.5781 16.3457 37.0525 16.3457 38.8713C16.3457 40.69 17.8201 42.1644 19.6388 42.1644Z" fill="white"/>
          </svg>

          Любые объемы от газели до фуры
        </div>
      </div>
    </div>
  </section>
</template>

<script lang="ts" setup>
const props = defineProps(['hidden'])
</script>

<style scoped>
.payments_methods_info_layers{
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex: 1;
}
.payments_info{
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 424px;
}
.payment_text{
  display: flex;
  align-items: center;
  position: relative;
  padding: 30px 25px 30px 35px;
  background-color: #FFFFFF;
  border-radius: 5px;
  margin: 0px 0px 1px 0px;


  && svg{
    position: absolute;
    top: 15px;
    left: -25px;
  }
}
.payment_text_layer{
  display: flex;
  flex-direction: column;

  && span{
    font-weight: 700;
    font-size: 20px;
  }

  && p{
    font-size: 16px;
    font-weight: 400;
  }
}
.paymet_methods{
  display: flex;
  gap: 20px;
  flex: 1;
  flex-wrap: wrap;
  max-width: 648px;
  width: 100%;
  margin: 0px 0px 0px 0px;
}
.payment_method{
  display: flex;
  align-items: center;
  padding: 25px 25px 25px 25px;
  background-color: #FFFFFF;
  border-radius: 5px;
  width: calc(50% - 25px);
  font-size: 16px;

  && svg{
    min-width: 50px;
    min-height: 50px;
    margin: 0px 15px 0px 0px;
  }
}
.paymets_methods_layout{
  margin: 125px 0px 125px 0px;

  && h4{
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 40px;
    font-weight: 700;
    margin: 0px 0px 30px 0px;

    p{
      font-size: 20px;
      font-weight: 400;
      margin: 10px 0px 0px 0px;
    }
  }

}
.payments_button{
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
    padding: 0px 25px 0px 25px;

    && svg{
      margin: 0px 0px 0px 10px;
    }
}
.delivery_info_blocks{
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex: 1;
}

.delivery_infoblock{
  display: flex;
  align-items: center;
  font-weight: 700;
  font-size: 25px;

  && svg{
    margin: 0px 20px 0px 0px;
    width: 58px;
    height: 58px;
    min-width: 58px;
    min-height: 58px;
  }
}
.delivery_numbers{
  margin: 0px 0px 30px 0px;
  padding: 30px 0px 30px 0px;
  border-bottom: 1px solid #F0F0F0;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex: 1;
}

.delivery_number{
  
  && p{
    font-size: 16px;
    margin: 0px 0px 10px 0px;
  }

  && span{
    display: flex;
    align-items: center;
    font-weight: 700;
    font-size: 25px;
  }

  && svg{
    margin: 0px 10px 0px 0px;
  }
}

.delivery_layer{

  padding: 40px 40px 40px 40px;
  margin: 0px 0px 40px 0px;
  border-radius: 5px;
  background-color: white;

  && h3{
    font-size: 40px;
    font-weight: 700;
    display: flex;
    justify-content: space-between;
    align-items: center;
  }

}

.DeliveryButton{
  background-color: #CE2E411A;
  width: 100%;
  max-width: 215px;
  border-radius: 5px;
  display: flex;
  justify-content: center;
  align-items: center;
  height: 50px;
  font-weight: 700;
  font-size: 15px;

  && svg{
    margin: 0px 0px 0px 10px;
  }
}

.clients_info{
  
  && span{
    font-size: 35px;
    font-weight: 700;
    margin: 0px 0px 20px 0px;
    display: flex;
  }

  && p{
    font-size: 20px;
    font-weight: 500;
  }
}
.trends_layer{
  display: flex;
  flex-direction: column;
  width: 100%;
}
.clients_layer{
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 424px;
  margin: 0px 0px 0px 20px;
}
.clients{
  display: flex;
  width: 100%;
  flex: 1;
  gap: 20px;
  flex-wrap: wrap;
}

.client{
  background-color: #FFFFFF;
  width: 45%;
  padding: 25px 10px 25px 10px;
  border-radius: 5px;
  display: flex;
  align-items: center;
  justify-content: center;

  && img{
    object-fit: contain;
    width: auto;
    height: 100%;
    max-height: 50px;
  }
}
.trends-info{
  
  display: flex;
  justify-content: space-between;
  margin: 0px 0px 125px 0px;
  
  && h2{
    font-size: 35px;
    font-weight: 700;
    margin: 0px 0px 40px 0px;
  }

  && p{
    font-size: 20px;
    margin: 0px 0px 10px 0px;
  }

  && ul{
    margin: 0px 0px 40px 0px;
  }

  && li{
    margin: 0px 0px 5px 0px;
  }

  button{
    max-width: max-content;
    padding: 0px 15px 0px 15px;

    svg{
      margin: 0px 0px 0px 10px;
    }
  }
}



@media (max-width: 960px){
  .trends-info.trends-info h2{
    font-size: 25px;
  }
  .clients{
    max-height: max-content;
  }

  .trends-info.trends-info p{
    font-size: 16px;
  }
  
  .section-trends{
    padding: 0px 0px 0px 0px!IMPORTANT;
  }
  
  .trends-info{
    margin: 0px 0px 50px 0px!IMPORTANT;
  }
  .clients_info.clients_info span{
    font-size: 25px;
  }
  .delivery_layer{
    padding: 20px 20px 20px 20px;
  }
  .delivery_layer.delivery_layer h3{
    font-size: 25px;
  }
  .delivery_number{
    display: flex;
    align-items: center;
    max-width: max-content;
    flex-wrap: wrap;
    width: max-content;
    overflow: hidden;
    align-items: flex-start;
  }
  .delivery_number.delivery_number span{
    font-size: 18px;
    max-width: max-content;
    display: flex;
    align-items: flex-start;
  }
  .delivery_numbers{
    gap: 20px;
    align-items: flex-start;
  }
  .delivery_number.delivery_number p{
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .delivery_infoblock{
    font-size: 16px;
    flex-direction: column;
    justify-content: flex-start;
    text-align: center;
    width: 100%;

  && svg{
    width: 25px!IMPORTANT;
    height: 25px!IMPORTANT;
  }
  }

  .delivery_infoblock svg{
    max-width: 25px!IMPORTANT;
    max-height: 25px!IMPORTANT;
    margin: 0px 0px 15px 0px!IMPORTANT;
  }
  .paymets_methods_layout{
    margin: 50px 0px 50px 0px;
  }

  .paymets_methods_layout.paymets_methods_layout h4{
    font-size: 25px;
  }
  .paymets_methods_layout.paymets_methods_layout h4 p{
    font-size: 16px;
  }
  .payment_method{
    font-size: 14px;

    svg, path{
      min-height: 20px!IMPORTANT;
      min-width: 20px!IMPORTANT;
    }
  }
  .payments_info{
    max-width: 270px;
  }
  .payment_text_layer.payment_text_layer span{
    font-size: 18px;
    margin: 0px 0px 10px 0px;
  }
  .payment_text_layer.payment_text_layer p{
    font-size: 14px;
  }
  .payments_methods_info_layers{
    background-color: #FFFFFF;
    align-items: center;
    padding: 10px 0px 0px 0px;
  }

  .DeliveryButton{
    padding: 0px 20px 0px 20px;
    max-width: max-content;
  }
}

@media (max-width: 679px){
  .trends-info{
    flex-direction: column;
  }

  .delivery_info_blocks{
    flex-direction: column;
  }
  .delivery_numbers{
    flex-direction: column;
  }
  .clients_layer{
    margin: 35px 0px 0px 0px;
  }

  .trends-info button{
    width: 100%;
    max-width: 100%;
  }
  .trends-info.trends-info h2{
    margin: 0px 0px 15px 0px;
  }
  .trends-info.trends-info ul{
    margin: 0px 0px 15px 0px;
  }
  .clients_layer{
    max-width: 100%;
    width: 100%;
  }
  .client{
    width: 47.5%;
    margin: 5% 0% 0% 0%;
  }
  .clients{
    gap: 5%;
  }
  .clients_info.clients_info span{
    margin: 0px 0px 0px 0px;
  }

  .delivery_layer.delivery_layer h3{
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  .delivery_numbers{
    margin: 0px 0px 0px 0px;
  }
  .delivery_number{
    flex-direction: column;
  }
  .delivery_info_blocks{
    align-items: flex-start;
    gap: 15px;
    margin: 15px 0px 0px 0px;
  }
  .delivery_infoblock{
    align-items: center;
    flex-direction: row;
    text-align: left;

    && svg{
      margin: 0px 15px 0px 0px!IMPORTANT;
    }
  }
  .payments_methods_info_layers{
    background-color: inherit;
    flex-direction: column;
  }
  .paymets_methods_layout.paymets_methods_layout h4{
    flex-direction: column;
    align-items: flex-start;
    gap: 15px;
  }
  .paymet_methods{
    flex-direction: column;
    width: 100%;
    max-width: 100%;
  }
  .payment_method{
    width: 100%;
    padding: 10px 10px 10px 10px;

    && svg{
      min-width: 20px!IMPORTANT;
      min-height: 20px!IMPORTANT;
      height: 35px;
      width: 35px;
    }
    
  }
  .payments_info{
    margin: 15px 0px 0px 0px;
    max-width: 100%;
    padding: 0px 0px 0px 25px;
    gap: 15px;
  }
  .payments_button{
    width: 100%;
    max-width: 100%;
  }
  .DeliveryButton{
    width: 100%;
    max-width: 100%;
  }
  
}
</style>