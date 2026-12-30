<template>
  <div>
    <BreadCrabms class="content"></BreadCrabms>
    <section class="content title">
      <h1>Отзывы клиентов о ГК «Полюс»</h1>
    </section>
    <section class="content review_layer">



      <div class="review_card" v-for="review in reviews" :key="review?.id">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">{{review?.user?.first_name}}</span>
      <p style="font-size: 15px;">{{review?.text}}</p>
      </div>

      <!-- <div class="review_card">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">Иван</span>
      <p style="font-size: 15px;">Батареи превосходные. Но особо хочу поблагодарить сотрудницу Елену, очень милая девушка, доброжелательная, вежливая, и что очень приятно хорошо разбирается в вопросах отопления и</p>
      </div>

      <div class="review_card">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">Иван</span>
      <p style="font-size: 15px;">Батареи превосходные. Но особо хочу поблагодарить сотрудницу Елену, очень милая девушка, доброжелательная, вежливая, и что очень приятно хорошо разбирается в вопросах отопления и</p>
      </div>

      <div class="review_card">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">Иван</span>
      <p style="font-size: 15px;">Батареи превосходные. Но особо хочу поблагодарить сотрудницу Елену, очень милая девушка, доброжелательная, вежливая, и что очень приятно хорошо разбирается в вопросах отопления и</p>
      </div>

      <div class="review_card">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">Иван</span>
      <p style="font-size: 15px;">Батареи превосходные. Но особо хочу поблагодарить сотрудницу Елену, очень милая девушка, доброжелательная, вежливая, и что очень приятно хорошо разбирается в вопросах отопления и</p>
      </div>

      <div class="review_card">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">Иван</span>
      <p style="font-size: 15px;">Батареи превосходные. Но особо хочу поблагодарить сотрудницу Елену, очень милая девушка, доброжелательная, вежливая, и что очень приятно хорошо разбирается в вопросах отопления и</p>
      </div>

      <div class="review_card">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">Иван</span>
      <p style="font-size: 15px;">Батареи превосходные. Но особо хочу поблагодарить сотрудницу Елену, очень милая девушка, доброжелательная, вежливая, и что очень приятно хорошо разбирается в вопросах отопления и</p>
      </div>

      <div class="review_card">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">Иван</span>
      <p style="font-size: 15px;">Батареи превосходные. Но особо хочу поблагодарить сотрудницу Елену, очень милая девушка, доброжелательная, вежливая, и что очень приятно хорошо разбирается в вопросах отопления и</p>
      </div>

      <div class="review_card">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">Иван</span>
      <p style="font-size: 15px;">Батареи превосходные. Но особо хочу поблагодарить сотрудницу Елену, очень милая девушка, доброжелательная, вежливая, и что очень приятно хорошо разбирается в вопросах отопления и</p>
      </div>

      <div class="review_card">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">Иван</span>
      <p style="font-size: 15px;">Батареи превосходные. Но особо хочу поблагодарить сотрудницу Елену, очень милая девушка, доброжелательная, вежливая, и что очень приятно хорошо разбирается в вопросах отопления и</p>
      </div>

      <div class="review_card">
      <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg" style="position: absolute;right: -10px;top: 0px;">
      <rect y="0.00488281" width="25" height="25" rx="5" fill="#FEF127"/>
      <path d="M6.5 17.5049H9.5L11.5 13.5049V7.50488H5.5V13.5049H8.5L6.5 17.5049ZM14.5 17.5049H17.5L19.5 13.5049V7.50488H13.5V13.5049H16.5L14.5 17.5049Z" fill="black"/>
      </svg>

      <img src="~/assets/img/review_avatar.png" alt="" class="review_avatar_img">
      <span style="font-size: 18px;font-weight: 700;margin: 0px 0px 10px 0px;display: flex;">Иван</span>
      <p style="font-size: 15px;">Батареи превосходные. Но особо хочу поблагодарить сотрудницу Елену, очень милая девушка, доброжелательная, вежливая, и что очень приятно хорошо разбирается в вопросах отопления и</p>
      </div> -->
    </section>
    <!-- <button class="content priceButton"> Показать ещё </button> -->
    <IndexGiveLead></IndexGiveLead>
  </div>
</template>

<script lang="ts" setup>
import { applyListedSeo } from '~/utils/pageSeo'
applyListedSeo('/otzivi')
import { apiConfig } from '~/api/api';

const {data: reviews, error, pending} = useFetch(apiConfig.reviews)
definePageMeta({
  layout: 'page',
  title: 'Отзывы',
  description: 'Отзывы',
  breadcrumbs: [
  {
    title: 'Отзывы',
    url: '/otzivi'
  }
  ],
  breadcrumbsTitle: 'Отзывы',
  breadcrumbsDescription: 'Отзывы'
})
</script>

<style scoped>
.priceButton{
  max-width: 1320px;
  margin: 0px auto 50px auto;
  width: calc(100% - 29px);
}
.review_layer{
  display: flex;
  flex-wrap: wrap;
  width: 100%;
  gap: 20px 4%;
  padding: 0px 0px 25px 25px;
  width: calc(100% - 29px);
  /* justify-content: space-between; */
}
.maz_car{}
.maz_car::-webkit-scrollbar{width: 0!IMPORTANT;height: 0!IMPORTANT;}
.m-carousel__items::-webkit-scrollbar{width: 0!IMPORTANT;height: 0!IMPORTANT;}
.review_avatar_img{
  position: absolute;
  left: -20px;
  top: 10px;
  z-index: 2;
  border-radius: 5px;
}

.m-carousel__header{
  justify-content: space-between!IMPORTANT;
  width: 100%!IMPORTANT;
}

.m-carousel__header__actions{
  width: 100%!IMPORTANT;  
  justify-content: space-between!IMPORTANT;
}

.review_card{
  width: 48%!IMPORTANT;
  /* min-width: 31.2%!IMPORTANT; */
  background-color: #FFFFFF;
  border-radius: 5px;
  padding: 20px 25px 20px 35px;
  position: relative
}
  .reviews_title{
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin: 0px 0px 20px 0px;
    
    && span{
      font-size: 40px;
      font-weight: 700;
      width: 50%;
    }

    && svg{
      margin: 0px 10px 0px 0px;
      position: absolute!IMPORTANT;
      right: 20px!IMPORTANT;
      top: 10px!IMPORTANT;
    }
  }
  .reviews_layer{
    padding: 125px 0px 125px 0px;
  }

  @media (max-width: 979px){
    .review_card{
      width: 46%!IMPORTANT;
    }
    .review_layer{
      gap: 20px 7%;
    }
    .reviews_title.reviews_title span{
      font-size: 25px;
    }
    .reviews_title{
      width: 100%;
      max-width: 100%;
      flex-direction: column;
      align-items: center;

      div{
        width: 100%;
      }
    }
    .reviews_title.reviews_title span{
      max-width: 100%;
      width: 100%;
    }
    .reviews_layer{
      padding: 50px 0px 50px 0px;
    }
    .review_card{
      min-width: 40%!IMPORTANT;
    }
  }
  
  @media (max-width: 679px){
    .review_card{
      min-width: 100%!IMPORTANT;
    }
    .priceButton{
      display: flex!IMPORTANT;
    }
  }
</style>