<template>
  <div>




    <section>
      <LazyIndexHomeHero></LazyIndexHomeHero>
    </section>

    <LazyIndexHomeBenefits></LazyIndexHomeBenefits>

    <section>
      <LazyIndexHomePopularProducts></LazyIndexHomePopularProducts>
    </section>

    <!-- <section>
      <LazyIndexPopularCategoriesLayer heading="h2" :categories="categories"></LazyIndexPopularCategoriesLayer>
    </section> -->


    
    <section v-if="false" style="max-width: 1320px;margin: 0 auto;">    
      <div class="indexAdvantagesLayout">
      <div class="content indexAdvantages">
      <div class="Advantage">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" rx="5" fill="#CE2E41"/>
          <path d="M30.0737 14.1776C30.045 13.5462 30.045 12.9435 30.045 12.3408C30.045 11.8529 29.6719 11.4798 29.184 11.4798C25.5966 11.4798 22.8701 10.4466 20.6029 8.23677C20.2585 7.92108 19.7419 7.92108 19.3975 8.23677C17.1302 10.4466 14.4038 11.4798 10.8163 11.4798C10.3284 11.4798 9.95535 11.8529 9.95535 12.3408C9.95535 12.9435 9.95535 13.5462 9.92665 14.1776C9.81185 20.2045 9.63965 28.47 19.7132 31.9426L20.0002 32L20.2872 31.9426C30.332 28.47 30.1885 20.2332 30.0737 14.1776ZM19.3114 22.5291C19.1392 22.6726 18.9383 22.7587 18.7087 22.7587H18.68C18.4504 22.7587 18.2208 22.6439 18.0773 22.4717L15.4083 19.5157L16.6997 18.3677L18.7948 20.6924L23.4441 16.2726L24.6208 17.5354L19.3114 22.5291Z" fill="white"/>
        </svg>
        <span>Официальный дистрибьютор</span>
        <p>прямые поставки от заводов-производителей с гарантией качества</p>
        <button>Подробнее →</button>
      </div>
      <div class="Advantage">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" rx="5" fill="#CE2E41"/>
          <g clip-path="url(#clip0_101_2082)">
          <path d="M23.7178 22.887C24.0775 21.2083 25.6363 20.0092 27.4349 20.0092H30.7924V16.412C30.7924 15.6925 30.3128 15.2129 29.5933 15.2129H9.20884C8.48938 15.2129 8.00977 15.6925 8.00977 16.412V30.801C8.00977 31.5205 8.48938 32.0001 9.20884 32.0001H29.5934C30.3128 32.0001 30.7924 31.5205 30.7924 30.801V27.2038H27.1952C25.0368 27.2038 23.2382 25.1653 23.7178 22.887Z" fill="white"/>
          <path d="M27.1952 22.4073C26.4757 22.4073 25.9961 22.8869 25.9961 23.6064C25.9961 24.3258 26.4757 24.8054 27.1952 24.8054H31.9915V22.4072H27.1952V22.4073Z" fill="white"/>
          <path d="M27.1955 9.21731C27.1955 8.37797 26.476 7.8983 25.6367 8.01824L10.4082 12.8146H27.1955V9.21731Z" fill="white"/>
          </g>
          <defs>
          <clipPath id="clip0_101_2082">
          <rect width="24" height="24" fill="white" transform="translate(8 8)"/>
          </clipPath>
          </defs>
        </svg>
        <span>Гибкие условия оплаты</span>
        <p>Наличный и безналичный расчет, банковские карты, рассрочка, возврат НДС</p>
        <button>Подробнее →</button>
      </div>
      <div class="Advantage">
        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg">
          <rect width="40" height="40" rx="5" fill="#CE2E41"/>
          <path d="M8.76658 13.5181C8.34394 13.5181 8 13.1743 8 12.7515V10.1025C8 9.67977 8.34394 9.33594 8.76658 9.33594H18.4668C18.8894 9.33594 19.2334 9.67977 19.2334 10.1025V12.7515C19.2334 13.1743 18.8894 13.5181 18.4668 13.5181H8.76658ZM31.2334 13.5181C31.6561 13.5181 32 13.1743 32 12.7515V10.1025C32 9.67977 31.6561 9.33594 31.2334 9.33594H21.5332C21.1106 9.33594 20.7666 9.67977 20.7666 10.1025V12.7515C20.7666 13.1743 21.1106 13.5181 21.5332 13.5181H31.2334ZM24.8501 19.2333C25.2727 19.2333 25.6166 18.8894 25.6166 18.4667V15.8178C25.6166 15.3951 25.2727 15.0513 24.8501 15.0513H15.1498C14.7272 15.0513 14.3833 15.3951 14.3833 15.8178V18.4668C14.3833 18.8895 14.7272 19.2334 15.1498 19.2334L24.8501 19.2333ZM12.0835 19.2333C12.5063 19.2333 12.8501 18.8895 12.8501 18.4667V15.8178C12.8501 15.3951 12.5063 15.0513 12.0835 15.0513H8.82259C8.39985 15.0513 8.05601 15.3951 8.05601 15.8178V18.4668C8.05601 18.8896 8.39985 19.2334 8.82259 19.2334L12.0835 19.2333ZM31.1774 19.2333C31.6002 19.2333 31.944 18.8895 31.944 18.4667V15.8178C31.944 15.3951 31.6002 15.0513 31.1774 15.0513H27.9165C27.4937 15.0513 27.1499 15.3951 27.1499 15.8178V18.4668C27.1499 18.8896 27.4937 19.2334 27.9165 19.2334L31.1774 19.2333ZM18.4668 24.9486C18.8894 24.9486 19.2334 24.6048 19.2334 24.182V21.5331C19.2334 21.1104 18.8894 20.7665 18.4668 20.7665H8.76658C8.34394 20.7665 8 21.1104 8 21.5331V24.182C8 24.6048 8.34394 24.9486 8.76658 24.9486H18.4668ZM31.2334 24.9486C31.6561 24.9486 32 24.6048 32 24.182V21.5331C32 21.1104 31.6561 20.7665 31.2334 20.7665H21.5332C21.1106 20.7665 20.7666 21.1104 20.7666 21.5331V24.182C20.7666 24.6048 21.1106 24.9486 21.5332 24.9486H31.2334ZM24.8501 30.6639C25.2727 30.6639 25.6166 30.3201 25.6166 29.8974V27.2484C25.6166 26.8256 25.2727 26.4818 24.8501 26.4818H15.1498C14.7272 26.4818 14.3833 26.8256 14.3833 27.2484V29.8974C14.3833 30.3201 14.7272 30.6639 15.1498 30.6639H24.8501ZM12.0835 30.6639C12.5063 30.6639 12.8501 30.3201 12.8501 29.8974V27.2484C12.8501 26.8256 12.5063 26.4818 12.0835 26.4818H8.82259C8.39985 26.4818 8.05601 26.8256 8.05601 27.2484V29.8974C8.05601 30.3201 8.39985 30.6639 8.82259 30.6639H12.0835ZM31.1774 30.6639C31.6002 30.6639 31.944 30.3201 31.944 29.8974V27.2484C31.944 26.8256 31.6002 26.4818 31.1774 26.4818H27.9165C27.4937 26.4818 27.1499 26.8256 27.1499 27.2484V29.8974C27.1499 30.3201 27.4937 30.6639 27.9165 30.6639H31.1774Z" fill="white"/>
        </svg>
        <span>90% товара в наличии</span>
        <p>На собственном складе  1000 м² доставка 1-7 дней</p>
        <button>Подробнее →</button>
      </div>
      </div>


      <div class="gk_slider">
        <img src="~/assets/img/gk_slider.png" alt="">
        <!-- <img src="~/assets/img/test1.jpg" alt=""> -->
      </div>

      </div>
    </section>

    <!-- <section><LazyIndexBetstConditions></LazyIndexBetstConditions></section> -->

    
    <section>
    <!-- <LazyIndexSalesLayout></LazyIndexSalesLayout> -->
    </section>

    
    <section><LazyIndexHitsLayer></LazyIndexHitsLayer></section>
    
    <!-- <section><LazyIndexBetstConditions></LazyIndexBetstConditions></section> -->
    <!-- <section><LazyIndexBetstConditions></LazyIndexBetstConditions></section> -->
    
    <section><LazyIndexHelpMaterialsLayer></LazyIndexHelpMaterialsLayer></section>
    
    <!-- <section><LazyIndexReviews></LazyIndexReviews></section> -->
    
  
    <div class="content" style="padding-top: 75px;">
      <LazyIndexReviewsForm></LazyIndexReviewsForm>
    </div>

    <LazyIndexInfoProducts></LazyIndexInfoProducts>
    <LazyIndexYouPlans></LazyIndexYouPlans>
    <LazyIndexCerificates></LazyIndexCerificates>
    <LazyIndexTrends></LazyIndexTrends>
    <LazyIndexGiveLead></LazyIndexGiveLead>
    <!-- <LazyIndexLoremIpsum></LazyIndexLoremIpsum> -->
  </div>  
</template>
<script lang="ts" setup>
// definePageMeta({
//   ssr: false
// })
const siteUrl = String(useRuntimeConfig().public.siteUrl || 'https://gk-polus.ru').replace(/\/$/, '')
const homeTitle = 'ГК ПОЛЮС | Стройматериалы по оптовым ценам'
const homeDescription = 'Строительные материалы оптом: прямые поставки от производителей, доставка по России.'
const homeOgImage = `${siteUrl}/og-image.png`
useSeoMeta({
  title: homeTitle,
  description: homeDescription,
  ogTitle: homeTitle,
  ogDescription: homeDescription,
  ogType: 'website',
  ogUrl: `${siteUrl}/`,
  ogImage: homeOgImage,
  ogImageSecureUrl: homeOgImage,
  ogImageWidth: 1200,
  ogImageHeight: 630,
  ogImageType: 'image/png',
  twitterCard: 'summary_large_image',
  twitterTitle: homeTitle,
  twitterDescription: homeDescription,
  twitterImage: homeOgImage,
})
useHead({
  link: [{ rel: 'canonical', href: `${siteUrl}/` }],
})
</script>
<style scoped>
.indexBannerLayout{
  width: 100%;
  background-color: ;
  background: rgb(240,240,242);
  background: radial-gradient(circle, rgba(240,240,242,1) 0%, rgba(213,214,216,1) 100%);
  height: 481px;
  align-items: center;
  display: flex;
  position: relative;
}
.IndexBanner{
  z-index: 2;
}
.indexBannerImgLayout{
  position: absolute;
  width: 100%;
  max-width: 1920px;
  margin: 0 auto;
  display: flex;
  align-items: center;
  height: 100%;
  z-index: 1;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
}
.indexBannerImg{
  position: absolute;
  right: 0;
}
.indexBannerTitle{
  width: 100%;
  max-width: 743px;
  z-index: 2;

  && h1{
    font-size: 40px;
    font-weight: 700;
    line-height: 1.2;

    && span{
    color: #CE2E41;
    }
    
  }

  && p{
    font-size: 24px;
    margin: 24px 0px 40px 0px;

    && span{
      color: #CE2E41;
    }
  }
}

.indexBannerDesc{
  width: 100%;
  align-items: center;
  display: flex;
  justify-content: flex-start;
  font-size: 15px;

  && span{
    margin: 0px 1.2vw 0px 0px;
    font-weight: 700;
    width: max-content;
    white-space: wrap;
    display:flex;
    align-items: flex-start;

  & svg{
    margin: 4px 7px 0px 0px;
  }
  }
}

.indexAdvantagesLayout{
  width: 100%;
  position: static;
  margin-top: -35px;
  max-width: 1320px;
  width: calc(100% - 40px)!IMPORTANT;
  width: 100%!IMPORTANT;
    margin: 50px auto 0px auto!IMPORTANT;
    display: flex;
    gap: 16px!IMPORTANT;
    align-items: stretch;
    min-width: 0;

    @media (max-width: 1280px){
      flex-direction: column!IMPORTANT;
      gap: 16px!IMPORTANT;
      min-width: 0!IMPORTANT;
    }

    @media (max-width: 1200px){
      gap: 16px!IMPORTANT;
    }

    @media (max-width: 979px){
      flex-direction: column!IMPORTANT;
      gap: 16px!IMPORTANT;
      min-width: 0!IMPORTANT;
      margin: 20px auto auto auto!IMPORTANT;
    }
    
    @media (max-width: 679px){
      margin: 0px 0px 0px 0px!IMPORTANT;
    }
}

.indexAdvantages{
  display: flex;
  justify-content: space-between;
  padding: 0px 0px 0px 20px;padding: 0px 0px 0px 0px;
  gap: 16px;
  flex: 1 1 0;
  min-width: 0;
  overflow: hidden;

  @media (max-width: 1200px){
    gap: 16px!IMPORTANT;
  }
  @media (max-width: 979px){
    gap: 16px!IMPORTANT;
  }
  @media (max-width: 768px){
    gap: 16px!IMPORTANT;
  }
}

.Advantage{
  width: 100%;
  max-width: 404px;
  border-radius: 20px!IMPORTANT;
  background-color: #FFFFFF;
  padding: 20px 20px 20px 20px!IMPORTANT;
  box-shadow: 0px 0px 9px -7px #0000009d!IMPORTANT;
  position: relative;
  /* height: 121px;
  height: max-content; */
  min-height: 121px!IMPORTANT;
  display: flex;
  flex-direction: column;
  align-items: flex-start!IMPORTANT;
  justify-content: flex-start!IMPORTANT;
  text-align: left!IMPORTANT;
  flex: 1 1 0;
  min-width: 0!IMPORTANT;
  
  button{
    @media (max-width: 679px){
      font-size: 14px!IMPORTANT;
    }
  }

  && span{
    font-weight: 700;
    font-size: 20px;
    margin: 0px 0px 10px 0px;
    display: inline;
    display: flex;
    text-align: left;
    display: flex;
    width: 100%;

    @media (max-width: 1200px){
      font-size: 16px!IMPORTANT;
      text-wrap: wrap!IMPORTANT;
    }
  }

  && p{
    font-size: 16px;
    display: none;
  }

  && svg{
    /* position: absolute; */
    /* left: -20px; */
    /* top: 15px; */
    margin: 0px 0px 10px 0px!IMPORTANT;
    top: 0px!IMPORTANT;
    left: 0px!IMPORTANT;
    position: relative!IMPORTANT;
    float: left!IMPORTANT;
  }
}

.indexBannerImg{
  display: none;
}



.gk_slider{
  flex: 0 1 42%;
  min-width: 0;
  max-width: 560px;
  align-self: center;
  overflow: hidden;
  border-radius: 20px;
  height: auto;

  img{
    display: block;
    width: 100%;
    height: auto;
    max-width: 100%;
    object-fit: contain;
    object-position: left center;
    border-radius: 20px!IMPORTANT;
    box-shadow: 0px 0px 9px -7px #000000;
  }

  @media (max-width: 1280px){
    width: 100%!IMPORTANT;
    max-width: 100%;
    flex: 1 1 auto!IMPORTANT;
    margin: 0 auto;
  }

  @media (max-width: 979px){
    width: calc(100% - 40px)!IMPORTANT;
    max-width: 100%;
    flex: 1 1 auto!IMPORTANT;
    margin: 0 auto;
  }
  
}

.p-tablist-content{
  overflow: hidden!IMPORTANT;
  overflow-y: auto!IMPORTANT;
  overflow-x: auto!IMPORTANT;
}
@media (max-width: 1200px){
  .index-tab{
    min-width: 32%!IMPORTANT
  }
}

@media (max-width: 979px){
  .Advantage.Advantage span{
    font-size: 18px;
  }
  .Advantage.Advantage p{
    font-size: 14px;
  }
  .indexSalesLayout{
    margin: 50px 0px 0px 0px;
  }
  .popularCategoriesLayer{
    margin: 50px 0px 0px 0px;
  }
  .indexBannerLayout{
    height: max-content;
    padding: 50px 0px 100px 0px;
  }
  .indexBannerTitle.indexBannerTitle h1{
    font-size: 25px!IMPORTANT;
  }
  .indexBannerTitle.indexBannerTitle p{
    font-size: 18px!IMPORTANT;
  }

  .hitsLayer{
    margin: 0px 0px 50px 0px;
    padding: 50px 0px;
  }
  .hitsTitles.hitsTitles span{
    font-size: 25px;
  }
  .p-tab{
    font-size: 15px;
  }
  .index-tab{
    min-width: 40%!IMPORTANT
  }
  .betst_сonditions_title{
    font-size: 25px;
    margin: 0px 0px 15px 0px;
  }
  .betst_сonditions_info{
    flex-direction: column;
    width: 100%;
    justify-content: flex-start;
    align-items: flex-start;
  }
  .betst_сonditions_card_navigation{
    flex-direction: column
  }
  .betst_сonditions_card_info.betst_сonditions_card_info span{
    font-size: 20px!IMPORTANT;
  }
  .betst_сonditions_card_navigation{
    margin: 15px 0px 0px 0px;
  }
  .betst_сonditions_card_navigation.betst_сonditions_card_navigation button{
    margin: 0px 0px 15px 0px;
  }
  .betst_сonditions_card_navigation.betst_сonditions_card_navigation span{
    font-size: 13px;
  }
  .small_price_title{
    font-size: 25px;
  }
  .small_price_info_card_title{
    font-size: 20px;
  }
  .small_price.small_price img{
    right: -15%;
  }
  .help_materials_layer{
    margin: 50px 0px 0px 0px;
    padding: 50px 0px 50px 0px;
  }

  .help_materials_info.help_materials_info span{
    font-size: 25px;
    margin: 0px 0px 0px 0px;
  }
  .help_materials{
    flex-direction: column;
  }
  .help_materials_info{
    width: 100%;
    max-width: 100%;
    margin: 0px 0px 20px 0px;
  }

  .help_materials_info_img{
    display: flex;
    justify-content: space-between;
    gap: 0%;
  }

  .small_price{
    padding: 30px 30px 30px 30px;
  }
  .small_price_title{
    margin: 0px 0px 30px 0px;
  }

  .small_price_info_card.small_price_info_card p{
    margin: 0px 0px 20px 0px;
  }
}

@media (max-width: 768px){
  .indexBannerTitle.indexBannerTitle h1{
    font-size: 25px!IMPORTANT;
    max-width: 600px;
  }
  .indexBannerTitle.indexBannerTitle p{
    font-size: 18px!IMPORTANT;
    max-width: 400px;
    margin: 20px 0px 20px 0px;
  }

  .indexBannerLayout{
    height: max-content;
    padding: 50px 0px 100px 0px;
  }

  .indexBannerDesc{
    display: flex;
    flex-direction: column;
    gap: 20px;
    align-items: flex-start;
    justify-content: flex-start;
  }
}

@media (max-width: 679px){
.small_price_info_card{
  width: 100%;
}
  .indexAdvantages{
    flex-direction: column;flex-direction: row;
  }
  .Advantage{
    margin: 12px 0px 0px 0px;
    width: 100%;
    max-width: 100%;
    align-items: flex-start;
  }

  .Advantage.Advantage span{
    font-size: 14px;
  }
  .indexBannerDesc{
    flex-direction: column;
    align-items: flex-start;
  }
  
  .priceButton{
    display: none!IMPORTANT;
  }
  .minimumPay{
    display: none!IMPORTANT;
  }

  .categoryList{
    flex-direction: column;
  }

  .index-tab{
    min-width: 90%!IMPORTANT;
  }

  .betst_сonditions_content{
    flex-direction: column;
  }
  .betst_сonditions_content.betst_сonditions_content img{
    width: 100%;
    margin: 12px 0px 0px 0px;
  }

  .betst_сonditions_card_layer{
    flex-direction: column;
  }

  .betst_сonditions_card{
    width: 100%;
    max-width: 100%;
    margin: 12px 0px 0px 0px;
  }

  .small_price_info{
    flex-direction: column;
  }

  
  .small_price_info_card{
    margin: 20px 0px 0px 0px;
  }

  .small_price.small_price img {
        right: -25%;
        height: 100%;
        width: 100%;
        max-width: 100%;
        max-height: 100%;
        object-fit: cover;
    }

    .help_materials_info_img{
      flex-direction: column;
    }

    .help_materials.help_materials img{
      margin: 12px 0px 0px 0px;
      width: 100%!IMPORTANT;
      max-width: 100%!IMPORTANT;
    }
    .indexBannerDesc.indexBannerDesc span {
      /* white-space: pre-wrap;
      flex-wrap: wrap; */
      width: 100%;
      align-items: flex-start;
      display: flex;
    }
    .indexBannerTitle.indexBannerTitle p{
      margin: 20px 0px 20px 0px;
    }
    .indexBannerDesc{
      gap: 10px;
    }
    .hitsTitles.hitsTitles span{
      font-size: 20px;
    }
}
</style>