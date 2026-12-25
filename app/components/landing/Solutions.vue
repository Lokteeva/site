<template>
  <section id="business-solutions" class="solutions">
    <UiKitTitleBlock top-text="Готовые решения" title="Решения для бизнеса" />

    <div class="solutions-wrapper">
      <!-- Левая колонка: Иконка + Философия -->
      <div v-reveal class="solutions__aside fade-in">
        <svg aria-hidden="true">
          <use width="180" height="180" href="#icon-mark-2" />
        </svg>

        <p class="text-body text-body-subtle">
          Каждый проект, за который мы беремся, рассчитан на долгосрочный успех
        </p>
      </div>

      <!-- Правая часть: 3 карточки -->
      <div
        v-reveal
        class="solutions__main fade-in"
        :style="{ '--reveal-delay': '100ms' }"
      >
        <div
          v-for="(item, index) in solutions"
          :key="item.id"
          v-reveal
          class="solution-card fade-in"
          :style="{ '--reveal-delay': `${(index + 1) * 100}ms` }"
        >
          <div class="solution-card__header">
            <h3 class="text-somic-40">{{ item.title }}</h3>

            <!-- Стрелка в правом верхнем углу карточки -->
            <UiKitButton variant="icon" class="solution-card__header-arrow">
              <svg class="svg24" aria-hidden="true">
                <use href="#icon-arrow-up" />
              </svg>
            </UiKitButton>
          </div>

          <!-- Картинка: сразу под заголовком, прижата к правому краю -->
          <div class="solution-card__object">
            <img :src="item.image" alt="" loading="lazy" draggable="false" />
          </div>

          <!-- Описание: прижато к низу карточки -->
          <p class="text-body text-body-subtle solution-card__description">
            {{ item.description }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const solutions = [
  {
    id: 1,
    title: "Продукты",
    description:
      "Собственные IT-решения для автоматизации бизнеса и цифровой трансформации. Мы создаем продукты, с которыми компании работают быстрее, безопаснее и эффективнее.",
    image: "/image/main/3.png",
  },
  {
    id: 2,
    title: "Услуги",
    description:
      "Комплексные ИТ-решения под задачи вашего бизнеса. Берем на себя полный цикл: от аналитики и архитектуры до внедрения и поддержки.",
    image: "/image/main/2.png",
  },
  {
    id: 3,
    title: "Готовые команды разработки",
    description:
      "Выделенные команды специалистов полного цикла. Быстрый запуск проектов и глубокая интеграция в процессы заказчика.",
    image: "/image/main/1-1.png",
  },
];
</script>

<style scoped>
.solutions {
  padding: 0 var(--space-xl);
  margin-top: 200px;
}

/* Внутренняя сетка повторяет общую разметку лендинга */
.solutions-wrapper {
  display: grid;
  grid-template-columns: repeat(var(--grid-cols), minmax(0, 1fr));
  align-items: start;
  margin-top: 100px;
}

/* --- Левая колонка --- */
.solutions__aside {
  grid-column: 1 / 2;
  display: flex;
  flex-direction: column;
  justify-content: flex-end; /* текст прижат к низу */
  gap: 140px;
  height: 100%;
}

/* --- Правая часть --- */
.solutions__main {
  grid-column: 2 / -1;
  display: grid;
  grid-template-columns: subgrid;
  column-gap: 10px;
  height: 100%;
}

@supports not (grid-template-columns: subgrid) {
  .solutions__main {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

/* --- Карточка --- */
.solution-card {
  background: var(--color-bg-white);
  border-radius: var(--radius-lg);
  padding: 24px;
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  overflow: hidden; /* скругления обрезают картинку и фон */
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.solution-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(16, 24, 40, 0.1);
}

/* Синий фон при наведении: через ::before, чтобы анимировать opacity */
.solution-card::before {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: url("/image/bg/bg5.jpg") center / cover no-repeat;
  opacity: 0;
  transition: opacity 0.3s ease;
  pointer-events: none;
}

.solution-card:hover::before {
  opacity: 1;
}

/* Контент — над синим фоном */
.solution-card__header,
.solution-card__object,
.solution-card__description {
  position: relative;
  z-index: 1;
}

/* --- Шапка карточки: заголовок слева, стрелка в правом верхнем углу --- */
.solution-card__header {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-md);
  color: var(--color-gray-900);
  transition: color 0.3s ease;
}

/* Заголовок — сжимаемый: занимает всё место, но уступает стрелке */
.solution-card__header h3 {
  flex: 1 1 auto;
  min-width: 0;
  overflow-wrap: break-word;
  font-size: clamp(32px, 1vw, 40px);
  line-height: 1.2;
}

.solution-card:hover .solution-card__header h3 {
  color: var(--color-bg-white);
}

/* --- Стрелка: без ховера карточки — тёмная (variant="icon"),
     при ховере карточки — белая (как icon-dark).
     Белый круг при ховере самой кнопки даёт родной ховер variant="icon". */
.solution-card__header-arrow {
  flex-shrink: 0;
  color: var(--color-gray-900);
}

.solution-card:hover .solution-card__header-arrow {
  color: var(--color-bg-white);
}

/* Ховер самой кнопки при активном ховере карточки:
   как icon-dark — белый круг, тёмная стрелка */
.solution-card:hover .solution-card__header-arrow:hover {
  color: var(--color-text-heading);
}

/* --- Картинка: абсолют в правом нижнем углу, вплотную к краю --- */
.solution-card__object {
  position: absolute;
  right: 0;
  top: 70px;
  width: 35%;
  max-width: 200px;
  pointer-events: none;
  opacity: 0.35;
  filter: saturate(0.3) brightness(1.05);
  transition:
    opacity 0.3s ease,
    filter 0.3s ease;
}

.solution-card:hover .solution-card__object {
  opacity: 1;
  filter: none;
}

.solution-card__object img {
  display: block;
  width: 100%;
  height: auto;
}

/* --- Описание: прижато к низу карточки, не наезжает на картинку --- */
.solution-card__description {
  margin-top: auto;
  padding-top: var(--space-md);
  color: var(--color-text-body-subtle);
  transition: color 0.3s ease;
}

.solution-card:hover .solution-card__description {
  color: rgba(255, 255, 255, 0.8);
}

/* --- Тело текста --- */
.text-body {
  font-size: 16px;
  line-height: 1.5;
}

@media (max-width: 1024px) {
  .solutions {
    margin-top: 88px;
  }

  .solutions-wrapper {
    gap: 0;
    margin-top: 44px;
  }

  .solutions__aside {
    display: none;
  }

  .solutions__main {
    grid-column: 1 / -1;
    row-gap: 10px;
  }

  .solution-card {
    grid-column: 1 / -1;
  }

  .solution-card__object {
    width: 30%;
  }

  .solution-card__description {
    padding-right: 25%;
    padding-top: 65px;
  }
}
</style>
