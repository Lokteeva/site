<template>
  <section id="business-solutions" class="solutions">
    <UiKitTitleBlock top-text="Готовые решения" title="Решения для бизнеса" />

    <div class="solutions-wrapper">
      <!-- Левая колонка: Иконка + Философия -->
      <div v-reveal class="solutions__aside fade-in">
        <div class="solutions__icon-wrapper">
          <div class="solutions__icon-bg">
            <!-- Сюда лучше вставить SVG вместо эмодзи -->
            <span aria-hidden="true">⚡</span>
          </div>
        </div>
        <h3 class="text-h4 text-heading mt-24">Готовые решения</h3>
        <p class="text-body text-body-subtle mt-12">
          Каждый проект, за который мы беремся, рассчитан на долгосрочный успех
        </p>
      </div>

      <!-- Правая часть: 3 карточки в ряд -->
      <div
        v-reveal
        class="solutions__main fade-in"
        :style="{ '--reveal-delay': '100ms' }"
      >
        <div class="solutions__grid">
          <div
            v-for="(item, index) in solutions"
            :key="item.id"
            v-reveal
            class="solution-card fade-in"
            :class="
              item.variant === 'highlight' ? 'solution-card--highlight' : ''
            "
            :style="{ '--reveal-delay': `\${(index + 1) * 100}ms` }"
          >
            <div class="solution-card__header">
              <h3 class="text-h3 text-heading">{{ item.title }}</h3>
              <span class="solution-card__arrow">
                <!-- Простая стрелка через псевдоэлемент или SVG -->
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                >
                  <line x1="5" y1="12" x2="19" y2="12"></line>
                  <polyline points="12 5 19 12 12 19"></polyline>
                </svg>
              </span>
            </div>

            <p class="text-body text-body-subtle mt-16">
              {{ item.description }}
            </p>

            <!-- Декоративный 3D объект только для выделенной карточки -->
            <div
              v-if="item.variant === 'highlight'"
              class="solution-card__3d-object"
            >
              <!-- Это место под 3D-модель или PNG с прозрачностью -->
              <span aria-hidden="true">🎭</span>
            </div>
          </div>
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
    variant: "default",
  },
  {
    id: 2,
    title: "Услуги",
    description:
      "Комплексные ИТ-решения под задачи вашего бизнеса. Берем на себя полный цикл: от аналитики и архитектуры до внедрения и поддержки.",
    variant: "default",
  },
  {
    id: 3,
    title: "Готовые команды разработки",
    description:
      "Выделенные команды специалистов полного цикла. Быстрый запуск проектов и глубокая интеграция в процессы заказчика.",
    variant: "highlight", // Триггер для синего фона и 3D объекта
  },
];
</script>

<style scoped>
.solutions {
  padding: 0 var(--space-xl);
  margin-top: 200px;
}

.solutions-wrapper {
  display: grid;
  /* 1fr 3fr — чтобы слева было ~25%, справа ~75% под 3 карточки */
  grid-template-columns: 1fr 3fr;
  gap: var(--space-xl);
  align-items: start;
  margin-top: 100px;
}

/* --- Левая колонка (Aside) --- */
.solutions__aside {
  display: flex;
  flex-direction: column;
  padding-top: 40px; /* Подгонка под высоту карточек, если нужно */
  border-right: 1px solid var(--color-border-default);
  padding-right: var(--space-lg);
}

.solutions__icon-wrapper {
  width: 64px;
  height: 64px;
}

.solutions__icon-bg {
  width: 100%;
  height: 100%;
  background: var(--color-bg-neutral-soft);
  border-radius: var(--space-md);
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-heading);
  font-size: 32px;
}

/* --- Правая часть (Main) --- */
.solutions__grid {
  display: grid;
  /* 3 равные колонки */
  grid-template-columns: repeat(3, 1fr);
  gap: var(--space-lg);
}

.solution-card {
  background: var(--color-bg-white);
  border-radius: var(--space-md);
  padding: var(--space-lg);
  display: flex;
  flex-direction: column;
  height: 100%;
  position: relative;
  transition:
    transform 0.2s ease,
    box-shadow 0.2s ease;
}

.solution-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 16px 32px rgba(16, 24, 40, 0.08);
}

.solution-card__header {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: var(--space-md);
}

.solution-card__arrow {
  color: var(--color-text-heading);
  opacity: 0.6;
  transition: opacity 0.2s;
}

.solution-card:hover .solution-card__arrow {
  opacity: 1;
}

.solution-card__3d-object {
  position: absolute;
  bottom: -20px;
  right: -20px;
  width: 120px;
  height: 120px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 48px;
  z-index: 1;
}

/* --- Выделенная карточка (Highlight) --- */
.solution-card--highlight {
  background: linear-gradient(
    135deg,
    #1f2937 0%,
    #0f172a 100%
  ); /* Темно-синий градиент как на макете */
  color: var(--color-text-white);
  border: none;
}

.solution-card--highlight .text-body {
  color: rgba(255, 255, 255, 0.8);
}

.solution-card--highlight .solution-card__arrow svg {
  stroke: var(--color-text-white);
}

/* --- Адаптив --- */
@media (max-width: 1024px) {
  .solutions-wrapper {
    grid-template-columns: 1fr;
    gap: var(--space-lg);
  }

  .solutions__aside {
    border-right: none;
    border-bottom: 1px solid var(--color-border-default);
    padding-bottom: var(--space-lg);
    padding-right: 0;
    padding-top: var(--space-md);
  }

  .solutions__grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

@media (max-width: 640px) {
  .solutions__grid {
    grid-template-columns: 1fr;
  }

  .solution-card--highlight {
    background: var(--color-bg-white);
    color: var(--color-text-heading);
  }

  .solution-card--highlight .text-body {
    color: var(--color-text-body-subtle);
  }

  .solution-card--highlight .solution-card__3d-object {
    display: none; /* На мобильном 3D объект часто мешает верстке */
  }
}
</style>
