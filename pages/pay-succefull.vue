<template>
    <Head>
      <Title>ГК ПОЛЮС | Платеж не прошел. Заказ сохранен в личном кабинете.</Title>
      <Meta name="description" content="" />
      </Head>
<section class="content">
    <svg width="90" height="90" viewBox="0 0 90 90" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M42.0026 0.833496C19.0026 0.833496 0.335938 19.5002 0.335938 42.5002C0.335938 65.5002 19.0026 84.1668 42.0026 84.1668C65.0026 84.1668 83.6693 65.5002 83.6693 42.5002C83.6693 19.5002 65.0026 0.833496 42.0026 0.833496ZM42.0026 75.8335C23.6276 75.8335 8.66927 60.8752 8.66927 42.5002C8.66927 24.1252 23.6276 9.16683 42.0026 9.16683C60.3776 9.16683 75.3359 24.1252 75.3359 42.5002C75.3359 60.8752 60.3776 75.8335 42.0026 75.8335ZM61.1276 24.0835L33.6693 51.5418L22.8776 40.7918L17.0026 46.6668L33.6693 63.3335L67.0026 30.0002L61.1276 24.0835Z" fill="#CE2E41"/>
    </svg>
    <h1 v-if="loading">Проверка платежа..</h1>
    <h1 v-if="!loading && !order_status">Платеж не прошел. Заказ сохранен в личном кабинете.</h1>
    <h1 v-if="!loading && order_status">
        <!-- Благодарим, заявка принята -->
        Ваш заказ принят!
    </h1>
    <p v-if="!loading && order_status">
        
        <!-- В течение  15 минут свяжется эксперт по строительным материалам -->
        В течение 15 минут с вами свяжется менеджер, согласует детали заказа, оплаты, доставки.
    </p>
</section>
<section class="content">

    <div class="message-info">
        <h2>Если вопрос срочный</h2>
        <div class="info-contacts">
            <div>Позвоните на телефон
                <p>
                    <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.62 11.29C8.06 14.12 10.38 16.43 13.21 17.88L15.41 15.68C15.68 15.41 16.08 15.32 16.43 15.44C17.55 15.81 18.76 16.01 20 16.01C20.55 16.01 21 16.46 21 17.01V20.5C21 21.05 20.55 21.5 20 21.5C10.61 21.5 3 13.89 3 4.5C3 3.95 3.45 3.5 4 3.5H7.5C8.05 3.5 8.5 3.95 8.5 4.5C8.5 5.75 8.7 6.95 9.07 8.07C9.18 8.42 9.1 8.81 8.82 9.09L6.62 11.29Z" fill="#CE2E41"/>
</svg>

                    <span @click="window.location.href = 'tel:+7 (901) 469-19-10';">+7 (901) 469-19-10
</span>
                </p>
            </div>
            <div>Напишите в мессенджеры
                <p>
<NuxtLink to="https://t.me/gk_polus" target="_blank" rel="noopener noreferrer nofollow"><svg width="30" height="31" viewBox="0 0 30 31" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect y="0.5" width="30" height="30" rx="5" fill="#2AABEE"/>
<path fill-rule="evenodd" clip-rule="evenodd" d="M6.79173 15.3414C11.1645 13.4363 14.0804 12.1803 15.5394 11.5734C19.7051 9.84081 20.5706 9.53983 21.1348 9.52989C21.2589 9.52771 21.5364 9.55846 21.7161 9.70429C21.8678 9.82742 21.9096 9.99376 21.9296 10.1105C21.9495 10.2273 21.9744 10.4932 21.9546 10.701C21.7289 13.0729 20.7521 18.8287 20.2552 21.4852C20.0449 22.6093 19.6309 22.9862 19.2301 23.0231C18.359 23.1033 17.6976 22.4474 16.8539 21.8944C15.5337 21.029 14.7879 20.4903 13.5064 19.6458C12.0254 18.6698 12.9855 18.1335 13.8295 17.2568C14.0503 17.0274 17.8883 13.5365 17.9626 13.2198C17.9719 13.1802 17.9805 13.0326 17.8928 12.9546C17.8051 12.8766 17.6757 12.9033 17.5822 12.9245C17.4498 12.9546 15.3408 14.3485 11.2552 17.1065C10.6565 17.5175 10.1143 17.7178 9.62847 17.7073C9.09289 17.6958 8.06266 17.4045 7.29678 17.1556C6.35741 16.8502 5.61081 16.6888 5.67582 16.1702C5.70968 15.9001 6.08165 15.6238 6.79173 15.3414Z" fill="white"/>
</svg>
</NuxtLink>
<NuxtLink to="https://wa.me/79060590110" target="_blank" rel="noopener noreferrer nofollow">
    <svg width="30" height="31" viewBox="0 0 30 31" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect y="0.5" width="30" height="30" rx="5" fill="#2CD44A"/>
<path d="M15.254 7.61865H15.2502C11.0448 7.61865 7.625 11.0394 7.625 15.2458C7.625 16.9142 8.16271 18.4606 9.07701 19.7162L8.12648 22.5497L11.0582 21.6125C12.2642 22.4115 13.7029 22.8729 15.254 22.8729C19.4594 22.8729 22.8792 19.4512 22.8792 15.2458C22.8792 11.0404 19.4594 7.61865 15.254 7.61865ZM19.6921 18.3891C19.5081 18.9087 18.7778 19.3396 18.1952 19.4655C17.7967 19.5503 17.2762 19.618 15.5238 18.8915C13.2824 17.9629 11.839 15.6853 11.7265 15.5375C11.6188 15.3897 10.8208 14.3315 10.8208 13.237C10.8208 12.1425 11.3766 11.6095 11.6006 11.3807C11.7846 11.1929 12.0888 11.1071 12.3805 11.1071C12.4749 11.1071 12.5597 11.1119 12.636 11.1157C12.8601 11.1252 12.9726 11.1386 13.1203 11.4923C13.3043 11.9356 13.7524 13.0301 13.8058 13.1426C13.8602 13.2551 13.9145 13.4076 13.8382 13.5554C13.7667 13.708 13.7038 13.7756 13.5913 13.9053C13.4788 14.035 13.372 14.1341 13.2595 14.2733C13.1566 14.3944 13.0403 14.5241 13.1699 14.7481C13.2996 14.9674 13.7477 15.6986 14.4074 16.2859C15.2588 17.0439 15.949 17.286 16.196 17.389C16.38 17.4653 16.5993 17.4471 16.7337 17.3041C16.9043 17.1201 17.115 16.8151 17.3296 16.5147C17.4821 16.2993 17.6747 16.2726 17.8768 16.3488C18.0827 16.4203 19.1725 16.959 19.3965 17.0706C19.6206 17.1831 19.7683 17.2365 19.8227 17.3308C19.8761 17.4252 19.8761 17.8685 19.6921 18.3891Z" fill="white"/>
</svg>

</NuxtLink>
                </p>
            </div>
        </div>
    </div>

</section>
<div class="header_layer" style="width: 100%;height: 90px;display: flex;"></div>
</template>
<style scoped>
img,svg{
    width: 79px;height: 79px;object-fit: cover;padding: 0px;
}
section{
    justify-content: center;display: flex;flex-direction: column;align-items: center;padding: 90px 0px 0px 0px;gap: 15px;
}
h1{
    font-size: 40px;font-weight: 700;
}
p{
    font-size: 16px;font-weight: 400;
}
.message-info{    display: flex;
    justify-content: center;
    width: 95%;
    max-width: 500px;
    margin: 0 auto;
    background-color: #FFFFFF;
    border-radius: 5px;
    padding: 40px 40px 40px 40px;
flex-direction: column;
h2{
    font-size: 30px;font-weight: 700;margin: 0px 0px 20px 0px;
}}
    .info-contacts{
        display: flex;
    justify-content: space-between;


        p{
            display: flex;
            align-items: center;
            gap: 10px;
        }

        svg{
            width: 20px;height: 20px;
        }


    div{
        width: 50%;display: flex;flex-direction: column;gap:10px;
    }
    }</style>
<script setup>
import axios from 'axios';
import { useAuthStore } from "@/stores/auth";
import { apiConfig } from '~/api/api';
const store = useAuthStore();
const {local_cart, isAuthenticated, user} = storeToRefs(store)
const router = useRouter();

// const statusResponse = await axios.get(`/api/payments/payment-status/${orderId}/`);

const order_status = ref(false);
const loading = ref(true)

 const CheckStatus = async () => {
    loading.value = true;
    const orderId = localStorage.getItem('last_order_id');

    if (orderId) {
        // Проверяем статус платежа
        fetch(`${apiConfig.order_status}${orderId}/`)
            .then(response => response.json())
            .then(data => {
                if (data.status === 'оплачен') {
                    localStorage.removeItem('last_order_id');
                    localStorage.removeItem('cart');
                    localStorage.removeItem('order_form_data');
                    local_cart.value = [];
                    order_status.value = true;
                    loading.value = false;
                }
                else if (data.payment_method === 'при получении'){
                    localStorage.removeItem('last_order_id');
                    localStorage.removeItem('cart');
                    localStorage.removeItem('order_form_data');
                    local_cart.value = [];
                    order_status.value = true;
                    loading.value = false;
                }                 
                else {
                    // Если платеж не успешен, перенаправляем на страницу оплаты
                    if (data.status !== 'оплачен' && data.payment_method === 'онлайн' && !isAuthenticated.value) {
                        loading.value = false;
                        order_status.value = false;
                        // window.location.href = `/orders`;
                        window.location.href = `/order`;
                    } if (data.status !== 'оплачен' && data.payment_method === 'онлайн' && isAuthenticated.value) {
                        local_cart.value = [];
                        localStorage.removeItem('last_order_id');
                        localStorage.removeItem('cart');
                        localStorage.removeItem('order_form_data');
                        loading.value = false;
                        order_status.value = false
                        window.location.href = `/profile/orders`;
                    }
                }
            });
    } else(
        router.push('/')
    )
 }

onMounted(() => {
    CheckStatus();
});

</script>