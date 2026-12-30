import { ref, computed } from 'vue'
import { defineStore } from 'pinia'
import { useCookie } from 'nuxt/app';
import axios from 'axios';
import { authAxios } from "@/composables/authAxiosSettings";
import { apiConfig } from '~/api/api';
const cartKey = 'cart';
const newAxios = authAxios();

export const useAuthStore = defineStore('auth', () => {
    const accessToken = useCookie("accessToken");
    const refreshToken = useCookie("refreshToken");
    const isAuthenticated = ref(!!accessToken.value);
    const user = ref(null)
    const user_id = useCookie("id")
    const loadUser = ref(true)
    const auth_user_type = useCookie('user_type')
    const user_number = useCookie('user_number')
    const categories = ref([]);
    const auth_form = ref(false)
    const load_add_to_cart = ref(false)
    const contacts = ref(null)
    // Состояние модалки
    const showRecommendationsModal = ref(false)
    const addedProductForModal = ref(null)
    const recommendationsForModal = ref([])

        const closeAuthForm = () => {
            auth_form.value = false;
            if (typeof window !== 'undefined') {
                const html = document.querySelector('html');
                if (!html) return;
                html.style.overflow = '';
                html.style.paddingRight = '';
            }
        };

        const toggleAuthForm = () => {
            auth_form.value = !auth_form.value; // Изменяем состояние
            if (typeof window !== 'undefined') {
                const html = document.querySelector('html');
                if (!html) return;
                if (auth_form.value) {
                    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
                    html.style.overflow = 'hidden';
                    html.style.paddingRight = scrollbarWidth ? `${scrollbarWidth}px` : '6px';
                } else {
                    html.style.overflow = '';
                    html.style.paddingRight = '';
                }
            }
        };

    // Загружаем корзину при монтировании
    onMounted(async () => {

        if (!accessToken.value && !isAuthenticated.value){
            loadCartFromLocalStorage();
        } else {
            return
        }        
    });
    

    const local_cart = ref([]);
    
    const cartItemCount = computed(() => {   
        return local_cart.value.reduce((total, item) => total + item.quantity, 0);
    });  
    

    // Функция для уменьшения количества товара
    const decrementItemCount = (itemId) => {
        const item = local_cart.value.find(item => item.id === itemId);
        if (item && item.quantity > 0) {
            item.quantity--; // Уменьшаем количество на 1
        }
    };
        // Функция для уменьшения количества товара
    const incrementItemCount = (itemId) => {
        const item = local_cart.value.find(item => item.id === itemId);
        if (item && item.quantity > 0) {
            item.quantity++; // Уменьшаем количество на 1
        }
    };




    // Функция для загрузки корзины из localStorage
    const loadCartFromLocalStorage = () => {
        if (typeof window !== 'undefined') { // Проверяем, что мы на клиенте
            const storedCart = localStorage.getItem(cartKey);
            local_cart.value = storedCart ? JSON.parse(storedCart) : [];
        }
    };    

    const addToCart = async (product, count_item, recommendation=false) => {      
        load_add_to_cart.value = true
        if (!isAuthenticated.value && !accessToken.value){
        //console.log("Попытка добавить продукт в корзину:", product); // Логируем продукт, который пытаемся добавить
        const existingItem = local_cart.value.find(item => item.id === product.id);
        if (existingItem) {
            existingItem.quantity = count_item; // Увеличиваем количество, если товар уже в корзине
            //console.log(`Товар "${product.name}" уже в корзине. Увеличиваем количество до ${existingItem.quantity}.`);
        } else {
            local_cart.value.push({ ...product, quantity: count_item }); // Добавляем новый товар с количеством 1
            //console.log(`Товар "${product.name}" добавлен в корзину с количеством 1.`);
        }
        //console.log("Текущая корзина перед сохранением:", local_cart.value); // Логируем текущее состояние корзины перед сохранением
        saveCartToLocalStorage(); // Сохраняем корзину в localStorage
        //console.log("Корзина сохранена в localStorage:", localStorage.getItem(cartKey)); // Логируем содержимое localStorage
        } else {
            try {
            const response = await newAxios.post('carts/add/', {
                id: product.id,
                quantity: count_item
            });

            //console.log('Данные на обновление корзины отправлены')

            if (response.data) {
                        local_cart.value = response.data.items.map(cartItem => {
                        const { id, quantity, info } = cartItem; // Извлекаем id, quantity и info
                                return {
                                    id,
                                    quantity,
                                    // image: `${window.location.origin}${info.image}`,
                                    ...info // Распаковываем все поля из info
                                    };
                           });      
                //console.log(`Данные корзины с сервера${response.data.items}`)                
            };
            
            } catch (error){
                //console.error("Ошибка при обновлении корзины", error);
            }
        }

        // if (!recommendation){
        //     // Запрашиваем рекомендации
        //     const rec = await fetch(`${apiConfig.recommendations}${product.id}`)
        //     .then(r => r.json())
        //     .catch(() => [])
      
        //     // Заполняем данные для модалки
        //     addedProductForModal.value = { ...product, quantity: count_item }
        //     recommendationsForModal.value = rec
        //     showRecommendationsModal.value = true

        //   }


          if (!recommendation) {
    load_add_to_cart.value = true;
    
    try {
        // Запрашиваем рекомендации
        const response = await fetch(`${apiConfig.recommendations}${product.id}`);
        
        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const rec = await response.json();
        
        // Заполняем данные для модалки
        addedProductForModal.value = { ...product, quantity: count_item };
        recommendationsForModal.value = rec;
        showRecommendationsModal.value = true;
        
    } catch (error) {
        console.error('Error fetching recommendations:', error);
        recommendationsForModal.value = [];
    } finally {
        load_add_to_cart.value = false;
    }
}

     };

    const closeRecommendationsModal = () => {
    showRecommendationsModal.value = false
    addedProductForModal.value = null
    recommendationsForModal.value = []
    }
    // const saveCartToLocalStorage = () => {
//     if (typeof window !== 'undefined') {
//     localStorage.setItem('cart', JSON.stringify(local_cart.value));
// }
// };

    // Функция для сохранения корзины в localStorage
    const saveCartToLocalStorage = () => {
        if (typeof window !== 'undefined') { // Проверяем, что мы на клиенте
            localStorage.setItem(cartKey, JSON.stringify(local_cart.value));
        }
    };

    const transferCartToDatabase = async () => {
        try {
            const response = await newAxios.post('carts/update/', {
                cart: local_cart.value,
            });

            //console.log('Данные на обновление корзины отправлены')

            if (response.data) {
                localStorage.removeItem('cart');
                local_cart.value = response.data.items.map(cartItem => {
                    const { id, quantity, info } = cartItem; // Извлекаем id, quantity и info
                        return {
                            id,
                            quantity,
                            // image: `${window.location.origin}${info.image}`,
                            ...info // Распаковываем все поля из info
                            };
                           });  
                
                
            };

            } catch (error){
            //console.error("Ошибка при обновлении корзины", error);
            }
        };

        const fetch_Cart = async () => {
        try {

            if (isAuthenticated.value && accessToken.value){
                const localCart = localStorage.getItem('cart');
                if (localCart){
                    await transferCartToDatabase();
                } else {
                    const response = await newAxios.get('carts/');
                    if (response.data) {
                        local_cart.value = response.data.items.map(cartItem => {
                        const { id, quantity, info } = cartItem; // Извлекаем id, quantity и info
                                return {
                                    id,
                                    quantity,
                                    // image: `${window.location.origin}${info.image}`,
                                    ...info // Распаковываем все поля из info
                                    };
                           });         
                        //console.log(`Корзина ${local_cart.value}`)                
                        };
                    }      
                };

            } catch (error){
                //console.error("Ошибка при обновлении корзины", error);
            }
        };

        const favoritesCount = ref(0);

        const refreshFavoritesCount = async () => {
            if (!isAuthenticated.value || !accessToken.value) {
                favoritesCount.value = 0;
                return;
            }
            try {
                const response = await newAxios.get('favorites/');
                const data = response.data;
                const list = Array.isArray(data) ? data : (data?.results ?? []);
                favoritesCount.value = Array.isArray(list) ? list.length : 0;
            } catch {
                favoritesCount.value = 0;
            }
        };

    //     try {
    //         const response = await fetch(apiConfig., {
    //             method: 'POST',
    //             headers: {
    //                 'Content-Type': 'application/json',
    //             },
    //             body: JSON.stringify({
    //                 userId,
    //                 cart: local_cart.value,
    //             }),
    //         });
    //         if (response.ok) {
    //             // Если успешно, очищаем localStorage
    //             localStorage.removeItem('cart');
    //             local_cart.value = []; // Или загрузите данные из базы данных
    //         }
    //     } catch (error) {
    //         console.error("Ошибка при переносе корзины в базу данных:", error);
    //     }
  
    const removeFromCart = async (productId) => {
        
        if(!isAuthenticated.value && !accessToken.value){
        //console.log("Попытка удалить продукт из корзины с ID:", productId); // Логируем ID товара, который пытаемся удалить
        const itemIndex = local_cart.value.findIndex(item => item.id === productId); // Находим индекс товара в корзине
        if (itemIndex !== -1) {
            const removedItem = local_cart.value[itemIndex]; // Сохраняем удаляемый товар для логирования
            local_cart.value.splice(itemIndex, 1); // Удаляем товар из корзины
            //console.log(`Товар "${removedItem.name}" удален из корзины.`);
        } else {
            //console.log(`Товар с ID ${productId} не найден в корзине.`);
        }
        //console.log("Текущая корзина перед сохранением:", local_cart.value); // Логируем текущее состояние корзины перед сохранением
        saveCartToLocalStorage(); // Сохраняем обновленную корзину в localStorage
        //console.log("Корзина сохранена в localStorage:", localStorage.getItem(cartKey)); // Логируем содержимое localStorage
        } else{
            const itemIndex = local_cart.value.findIndex(item => item.id === productId); 
            try {
                const response = await newAxios.post('carts/delete/', {
                    id: productId,
                });
                if (response.data){
                    if (itemIndex !== -1) {
                        const removedItem = local_cart.value[itemIndex]; // Сохраняем удаляемый товар для логирования
                        local_cart.value.splice(itemIndex, 1); // Удаляем товар из корзины
                        //console.log(`Товар "${removedItem.name}" удален из корзины.`);
                    } else {
                        //console.log(`Товар с ID ${productId} не найден в корзине.`);
                    }
                }
            } catch(error) {
                
            }
        }




    };
    // const cartCookie = useCookie('cart');
    // Инициализация корзины
    // const coockie_cart = ref([]);
    // Функция для сохранения корзины в куки
    // const saveCartToCookies = () => {
    //     cartCookie.value = JSON.stringify(coockie_cart.value);
    // };
    // Загрузка корзины при монтировании
    // onMounted(() => {
    //     // Проверяем значение куки перед парсингом
    //     if (cartCookie.value && cartCookie.value !== '%5B%5D') {
    //         try {
    //             const parsedCart = JSON.parse(cartCookie.value);
    //             coockie_cart.value = Array.isArray(parsedCart) ? parsedCart : [];
    //         } catch (error) {
    //             console.error("Ошибка при разборе корзины из куки:", error);
    //             coockie_cart.value = []; // Инициализируем пустым массивом в случае ошибки
    //         }
    //     }
    // });
// Функция добавления товара в корзину
// const addToCart = (product) => {
//     console.log("Попытка добавить продукт в корзину:", product); // Логируем продукт, который пытаемся добавить
//     const existingItem = coockie_cart.value.find(item => item.id === product.id);
//     if (existingItem) {
//         existingItem.quantity += 1; // Увеличиваем количество, если товар уже в корзине
//         console.log(`Товар "${product.name}" уже в корзине. Увеличиваем количество до ${existingItem.quantity}.`);
//     } else {
//         coockie_cart.value.push({ ...product, quantity: 1 }); // Добавляем новый товар с количеством 1
//         console.log(`Товар "${product.name}" добавлен в корзину с количеством 1.`);
//     }
//     saveCartToCookies(); // Сохраняем корзину в куки
//     console.log("Текущая корзина:", coockie_cart.value); // Логируем текущее состояние корзины
// };
// Функция удаления товара из корзины
// const removeFromCart = (productId) => {
//     coockie_cart.value = coockie_cart.value.filter(item => item.id !== productId);
//     saveCartToCookies(); // Сохраняем корзину в куки
// };
// Обновление корзины при изменении куки
// watch(cartCookie, (newValue) => {
//     if (newValue && newValue !== '%5B%5D') {
//         try {
//             const parsedCart = JSON.parse(newValue);
//             coockie_cart.value = Array.isArray(parsedCart) ? parsedCart : [];
//         } catch (error) {
//             console.error("Ошибка при разборе корзины из куки:", error);
//             coockie_cart.value = []; // Инициализируем пустым массивом в случае ошибки
//         }
//     }
// });
    // onMounted(async () => {
    //     if (isAuthenticated.value === true && user.value === null) {
    //       isAuthenticated.value = true
    //         try {
    //             await fetchUser();
                
    //         } catch (error) {
    //             console.error("Error fetching user on mount:", error);
    //             isAuthenticated.value = false;
    //             user.value = null;
    //         } finally {
    //             loadUser.value = false;
    //         }
    //     }
    //     else {
    //       user.value = user.value
    //     }
    //   });

    async function login(access, refresh) {
        //console.log(`В сторе в логине получили токены: ${access}, ${refresh}`)
        accessToken.value = access; // Устанавливаем куки
        refreshToken.value = refresh; // Устанавливаем куки
        isAuthenticated.value = !!accessToken.value;
        await transferCartToDatabase();
        // navigateTo('/')
        await fetchUser();
        if (import.meta.client) {
            const { useCompareStore } = await import('~/stores/compare')
            await useCompareStore().syncAfterLogin()
        }
    }

    async function finishSocialLogin(access: string, refresh: string, userType?: string | null) {
        if (userType !== undefined) {
            auth_user_type.value = userType;
        }
        closeAuthForm();
        await login(access, refresh);
        if (typeof window !== 'undefined') {
            window.location.href = '/';
        }
    }

    function logout() {
        accessToken.value = null; // Удаляем куки
        refreshToken.value = null; // Удаляем куки
        accessToken.value = null;
        refreshToken.value = null;
        isAuthenticated.value = false;
        favoritesCount.value = 0;
        user_id.value = null
        user.value = null
        user_number.value = null;
        auth_user_type.value = null;
        if (typeof window !== 'undefined') {
            localStorage.removeItem('compare')
        }
        // Перезагрузка страницы
        window.location.reload();
    }

    async function fetchUser() {
      let res = null; // Создаем переменную для хранения результата
      
      try {
          const response = await newAxios.get('/profile-info/');
          if (response.data) {
              res = response.data; // Сохраняем данные в переменную
              //console.log(`ПОЛУЧАЕМ ИНФОРМАЦИЮ ПО ЮЗЕРУ ${response.data}`)
          } else {
              //console.warn("No user data found");
              //console.log("No user data found");

          }
      } catch (error) {
          //console.error("Error fetching user data:", error);
          //console.log("Error fetching user data:", error);
          throw error; // Пробрасываем ошибку дальше
      } finally {
          // Здесь мы обновляем переменные только если res не null
          if (res) {
              //console.log(res)
              user_id.value = res.id;
              user.value = res; // Обновляем данные пользователя
              loadUser.value = false
              auth_user_type.value = res.type;
              fetch_Cart();
              refreshFavoritesCount();
          } else {
            logout()
            navigateTo('/')
          }
      }
  }
    




  const ticket_tender = ref(false)
  const selection = ref(false)
  const wholesale_prices = ref(false)
  const opt_price = ref(false)
  const favorable_conditions = ref(false)
  const get_opt = ref(false)
  const price_list = ref(false)
  const cost_analysis = ref(false)
  const callback = ref(false)

  const serch_mob = ref(false)
  const catalog_mob = ref(false)
  
  function serch_mob_func(){
    serch_mob.value = !serch_mob.value
    catalog_mob.value = false
  }

  function catalog_mob_func(){
    catalog_mob.value = !catalog_mob.value
    serch_mob.value = false
  }




  const mobile_catalog = ref(false)
  const mobile_search = ref(false)

  function toogle_mobile(src){
    if(src == 'search'){
        if(mobile_search.value){
            mobile_catalog.value = false
            mobile_search.value = false
        } else{
            mobile_catalog.value = false
            mobile_search.value = true
        }
    }
    else if(src == 'catalog'){
        if(mobile_catalog.value){
            mobile_search.value = false
            mobile_catalog.value = false            
        } else{
            mobile_search.value = false
            mobile_catalog.value = true
        }
    }
    else if(src == 'site'){
        mobile_catalog.value = false
        mobile_search.value = false
    }
    else if (src == 'cart'){
        mobile_catalog.value = false
        mobile_search.value = false
    }
  }


  return {
    isAuthenticated,
    login,
    logout,
    accessToken,
    refreshToken,
    user,
    user_id,
    fetchUser,
    loadUser,
    auth_user_type,
    user_number,
    local_cart,
    cartItemCount,
    addToCart,
    transferCartToDatabase,
    removeFromCart,
    fetch_Cart,
    favoritesCount,
    refreshFavoritesCount,
    decrementItemCount,
    incrementItemCount,
    categories,
    auth_form,
    closeAuthForm,
    toggleAuthForm,
    finishSocialLogin,
    ticket_tender,
    selection,
    wholesale_prices,
    opt_price,
    favorable_conditions,
    get_opt,
    price_list,
    cost_analysis,
    callback,
    showRecommendationsModal,
    addedProductForModal,
    recommendationsForModal,
    closeRecommendationsModal,
    serch_mob,
    catalog_mob,
    serch_mob_func,
    catalog_mob_func,
    toogle_mobile,
    mobile_catalog,
    mobile_search,
    load_add_to_cart,
    contacts
    // coockie_cart,
    // saveCartToCookies,
    // addToCart,
    // removeFromCart,
    // cartCookie
  }
})