<template>
  <section class="catalog-section-custom">
    <div class="container">

      <h2 class="title">
        В каталоге представлены стандартные бытовки для заказа прямо сейчас
      </h2>

      <div class="subtitle">
        <span class="check">✔</span>
        <span>Проектируем и производим любые размеры и наполнение</span>
      </div>

      <div class="grid grid-3">
        <!-- Габариты -->
        <div class="card">
          <h3 class="card-title">Габариты</h3>
          <ul class="list">
            <li>Длина: от 3 до 12 метров</li>
            <li>Ширина: от 2 до 3 метров</li>
            <li>Высота: стандартная или увеличенная (по запросу)</li>
          </ul>
        </div>

        <!-- Комнаты -->
        <div class="card">
          <h3 class="card-title">Количество и тип комнат</h3>
          <ul class="list">
            <li>Однокомнатная, двухкомнатная или многокомнатная планировка</li>
            <li>Наличие перегородок и зон (для офиса, проживания, хранения)</li>
            <li>Возможность установки кухонного блока или санузла</li>
          </ul>
        </div>

        <!-- Окна -->
        <div class="card">
          <h3 class="card-title">Окна и двери</h3>
          <ul class="list">
            <li>Количество окон и дверей</li>
            <li>Материал окон: пластиковые стеклопакеты или деревянные рамы</li>
            <li>Количество входных дверей, наличие тамбура для утепления</li>
          </ul>
        </div>
      </div>

      <div class="grid grid-2 lower-grid">
        <!-- Внутренняя отделка -->
        <div class="card">
          <h3 class="card-title">Внутренняя отделка</h3>
          <ul class="list">
            <li>Материалы: вагонка, ДСП, гипсокартон, пластик</li>
            <li>Наличие внутренних перегородок</li>
            <li>Покрытие пола: линолеум, ДСП, ламинат</li>
          </ul>
        </div>

        <!-- Инженерные системы -->
        <div class="card">
          <h3 class="card-title">Инженерные системы</h3>
          <ul class="list">
            <li>Электричество: Наличие разводки, количество розеток, светильников</li>
            <li>Отопление: Электрическое, печное, наличие радиаторов или конвекторов</li>
            <li>Вентиляция: Приточно-вытяжная система</li>
            <li>Водоснабжение и канализация: Наличие системы водоснабжения и вывода стоков (для санузлов)</li>
          </ul>
        </div>
      </div>

    </div>
  </section>
</template>

<script setup>
// нет JS
</script>

<style scoped>
.catalog-section-custom {
  background: inherit;
  /* padding: 60px 0; */
  width: 100%;
  margin: 0 auto;
  max-width: 100% ! IMPORTANT;
}

.container {
  width: 100%;
  /* max-width: 1280px; */
  margin: 0 auto;
  /* padding: 0 20px; */
}

.title {
  font-size: 34px;
  font-weight: 700;
  margin-bottom: 20px;
  line-height: 1.3;
}

.subtitle {
  display: flex;
  align-items: center;
  gap: 10px;
  margin-bottom: 40px;
  font-size: 18px;
}

.check {
  font-size: 26px;
  color: #28a745;
  line-height: 1;
}

.grid {
  display: grid;
  gap: 20px;
}

.grid-3 {
  grid-template-columns: repeat(3, 1fr);
}

.grid-2 {
  grid-template-columns: repeat(2, 1fr);
}

.lower-grid {
  margin-top: 20px;
}

.card {
  background: #ffffff;
  padding: 30px;
  border-radius: 16px;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.05);
}

.card-title {
  font-size: 22px;
  font-weight: 600;
  margin-bottom: 20px;
}

.list {
  list-style: none;
  padding: 0;
  margin: 0;
}

.list li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  margin-bottom: 12px;
  position: relative;
  padding-left: 20px;
}

.list li::before {
  content: "•";
  color: #28a745;
  font-size: 20px;
  position: absolute;
  left: 0;
  top: 0;
}
  
/* Адаптив */
@media (max-width: 992px) {
  .grid-3 {
    grid-template-columns: 1fr 1fr;
  }
}

@media (max-width: 768px) {
  .grid-2,
  .grid-3 {
    grid-template-columns: 1fr;
  }

  .title {
    font-size: 28px;
  }
}
</style>