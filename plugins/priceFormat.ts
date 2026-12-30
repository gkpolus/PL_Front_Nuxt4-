export default defineNuxtPlugin(() => {
  return {
    provide: {
      formatPrice: (value: number) =>
        // new Intl.NumberFormat('ru-RU').format(value) + ' руб'
        new Intl.NumberFormat('ru-RU').format(value)
    }
  };
});