// import { defineStore } from 'pinia';
// import { ref, onMounted } from 'vue';
// const cartKey = 'cart';
// export const useCartStore = defineStore('cart', () => {
//     const local_cart = ref([]);
//     // Функция для загрузки корзины из localStorage
//     const loadCartFromLocalStorage = () => {
//         if (typeof window !== 'undefined') { // Проверяем, что мы на клиенте
//             const storedCart = localStorage.getItem(cartKey);
//             local_cart.value = storedCart ? JSON.parse(storedCart) : [];
//         }
//     };
//     // Функция для сохранения корзины в localStorage
//     const saveCartToLocalStorage = () => {
//         if (typeof window !== 'undefined') { // Проверяем, что мы на клиенте
//             localStorage.setItem(cartKey, JSON.stringify(local_cart.value));
//         }
//     };
//     const addToCart = (product) => {
//         console.log("Попытка добавить продукт в корзину:", product); // Логируем продукт, который пытаемся добавить
//         const existingItem = local_cart.value.find(item => item.id === product.id);
//         if (existingItem) {
//             existingItem.quantity += 1; // Увеличиваем количество, если товар уже в корзине
//             console.log(`Товар "${product.name}" уже в корзине. Увеличиваем количество до ${existingItem.quantity}.`);
//         } else {
//             local_cart.value.push({ ...product, quantity: 1 }); // Добавляем новый товар с количеством 1
//             console.log(`Товар "${product.name}" добавлен в корзину с количеством 1.`);
//         }
//         console.log("Текущая корзина перед сохранением:", local_cart.value); // Логируем текущее состояние корзины перед сохранением
//         saveCartToLocalStorage(); // Сохраняем корзину в localStorage
//         console.log("Корзина сохранена в localStorage:", localStorage.getItem(cartKey)); // Логируем содержимое localStorage
//     };
//     // Загружаем корзину при монтировании
//     onMounted(() => {
//         loadCartFromLocalStorage();
//     });
//     return {
//         local_cart,
//         addToCart,
//         saveCartToLocalStorage,
//     };
// });