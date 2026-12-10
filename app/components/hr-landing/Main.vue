<template>
  <section class="hero-section">
    <!-- 1. ФОН (Blob) -->
    <UiKitAnimatedBackground />

    <!-- 2. КОНТЕНТ (Текст + Кнопка) -->
    <div class="hero-content">
      <h2 class="hero-title">
        Развивайся. Создавай.<br />
        Строй будущее вместе с нами
      </h2>

      <p class="hero-subtitle">
        Centicore Group — команда ИТ-специалистов, которая создаёт
        технологические решения, реализует масштабные проекты и помогает бизнесу
        развиваться.
      </p>

      <button class="hero-btn">Познакомиться с Centicore</button>
    </div>

    <!-- 3. ГАЛЕРЕЯ (Tunnel) -->
    <UiKitImageCarousel :slides="photoSlides" />
  </section>
</template>

<script setup lang="ts">
const photoSlides = [
  { src: "/image/hr-main/1.jpg", alt: "Команда на мероприятии" },
  { src: "/image/hr-main/2.jpg", alt: "Спикер на сцене" },
  { src: "/image/hr-main/3.jpg", alt: "Девушка за столом" },
  { src: "/image/hr-main/4.jpg", alt: "Мерч и буклеты" },
  { src: "/image/hr-main/5.jpg", alt: "Мужчина с коробкой" },
  { src: "/image/hr-main/6.jpg", alt: "Групповое фото" },
  { src: "/image/hr-main/7.jpg", alt: "Групповое фото" },
];
</script>

<style scoped>
.hero-section {
  position: relative;
  /* Важно: секция должна быть высотой во весь первый экран */
  min-height: 100vh;
  display: flex;
  flex-direction: column;
  overflow: hidden; /* Обрезает всё, что вылезает за границы (важно для галереи и фона) */
}

/* Контейнер для текста: центрируем по вертикали и горизонтали */
.hero-content {
  position: relative;
  z-index: 10; /* Поверх фона */
  flex-grow: 1; /* Занимает всё свободное место, прижимая галерею вниз */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 0 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.hero-title {
  font-size: clamp(32px, 4vw, 64px); /* Адаптивный шрифт */
  line-height: 1.1;
  font-weight: 800;
  color: #101828;
  margin-bottom: 24px;
  max-width: 800px;
}

.hero-subtitle {
  font-size: 18px;
  line-height: 1.6;
  color: #475467;
  margin-bottom: 40px;
  max-width: 600px;
}

.hero-btn {
  background-color: #0051a2;
  color: white;
  padding: 16px 48px;
  border-radius: 50px;
  font-weight: 600;
  font-size: 16px;
  border: none;
  cursor: pointer;
  transition: all 0.3s ease;
  box-shadow: 0 10px 20px rgba(0, 81, 162, 0.2);
}

.hero-btn:hover {
  background-color: #003d7a;
  transform: translateY(-2px);
  box-shadow: 0 12px 24px rgba(0, 81, 162, 0.3);
}
</style>
