<template>
  <section
    id="advantages"
    class="landing-section landing-section--full section--dark"
  >
    <div v-reveal class="landing-section__inner fade-in">
      <header class="advantages__header">
        <UiKitTitleBlock
          top-text="Преимущества"
          title="Почему нас выбирают"
          white
        />
      </header>

      <ul class="advantages__list">
        <li
          v-for="(item, index) in items"
          :key="item.id"
          class="advantages__item"
          :class="{ 'advantages__item--open': openId === item.id }"
        >
          <div class="advantages__row" @click="toggle(item.id)">
            <span class="section-label">{{ pad(index + 1) }}</span>

            <div class="advantages__body">
              <!-- Звезда: закрывается в ноль по ширине и высоте -->
              <div class="advantages__star" aria-hidden="true">
                <img
                  src="/image/main/1.png"
                  alt=""
                  loading="lazy"
                  draggable="false"
                />
              </div>

              <div class="advantages__text">
                <h3
                  class="text-heading advantages__title"
                  :class="
                    openId === item.id ? 'text-somic-30' : 'text-somic-22'
                  "
                >
                  {{ item.title }}
                </h3>

                <!-- Описание: один ребёнок внутри клипа — 0fr сворачивает его целиком -->
                <div
                  class="advantages__panel"
                  :class="{ 'advantages__panel--open': openId === item.id }"
                >
                  <div class="advantages__panel-inner">
                    <p
                      class="text-body text-body-subtle text-somic-16 advantages__description"
                    >
                      {{ item.description }}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <!-- Тэги: у клипа ровно один ребёнок -->
            <div
              class="advantages__tags"
              :class="{ 'advantages__tags--open': openId === item.id }"
            >
              <div class="advantages__tags-clip">
                <div class="advantages__tags-content">
                  <span class="text-somic-12 advantages__tags-label"
                    >Направления</span
                  >
                  <div class="advantages__tags-grid">
                    <UiKitTag
                      v-for="tag in item.tags"
                      :key="tag"
                      variant="white"
                    >
                      {{ tag }}
                    </UiKitTag>
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              class="advantages__control"
              :aria-expanded="openId === item.id"
              :aria-label="item.title"
              @click.stop="toggle(item.id)"
            >
              <svg viewBox="0 0 16 16" aria-hidden="true">
                <line
                  x1="3"
                  y1="8"
                  x2="13"
                  y2="8"
                  stroke="currentColor"
                  stroke-width="1.5"
                />
                <line
                  v-if="openId !== item.id"
                  x1="8"
                  y1="3"
                  x2="8"
                  y2="13"
                  stroke="currentColor"
                  stroke-width="1.5"
                />
              </svg>
            </button>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup lang="ts">
import { ref } from "vue";

interface Advantage {
  id: string;
  title: string;
  description: string;
  tags: string[];
}

const items: Advantage[] = [
  {
    id: "team",
    title: "Эффективная команда",
    description:
      "Сформированные команды специалистов для быстрого запуска и реализации проектов. Единая команда, интегрированная в процессы заказчика.",
    tags: [
      "Аналитика",
      "Разработчики",
      "Тестировщики",
      "DevOps-инженеры",
      "Менеджеры",
      "UI/UX-дизайнеры",
    ],
  },
  {
    id: "client",
    title: "Ориентация на клиента",
    description: "Описание преимущества.",
    tags: [],
  },
  {
    id: "reliability",
    title: "Ответственность и надежность",
    description: "Описание преимущества.",
    tags: [],
  },
  {
    id: "people",
    title: "Люди прежде всего",
    description: "Описание преимущества.",
    tags: [],
  },
];

// Первый пункт раскрыт по умолчанию, как в макете.
const openId = ref<string | null>(items[0]?.id ?? null);

function toggle(id: string) {
  openId.value = openId.value === id ? null : id;
}

function pad(index: number) {
  return String(index).padStart(3, "0");
}
</script>

<style scoped>
/* full-bleed: фон от края до края экрана */
.landing-section--full {
  position: relative;
  width: 100vw;
  margin-left: calc(50% - 50vw);
  overflow-x: clip;
  background: url("/image/bg/bg4.jpg") center / cover no-repeat;
  margin-top: 150px;
}

.advantages__header {
  display: flex;
  align-items: baseline;
  gap: var(--space-lg);
  margin-top: 80px;
}

.advantages__list {
  margin-top: 80px;
  margin-bottom: 40px;
  padding: 0;
  list-style: none;
}

.section-label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-neo);
  font-size: 16px;
  font-weight: 400;
  color: var(--color-text-body-subtle);
}

.section-label__icon {
  width: 18px;
  height: 18px;
  color: var(--color-bg-brand);
}

.advantages__item {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.advantages__item:first-child {
  border-top: none;
}

.advantages__item:last-child {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
}

/* Единая сетка для обоих состояний: колонки не меняются */
.advantages__row {
  display: grid;
  grid-template-columns: minmax(0, 0.3fr) minmax(0, 1.2fr) minmax(0, 1fr) 46px;
  gap: var(--space-md);
  align-items: center;
  padding: var(--space-md) 0;
  cursor: pointer;
}

/* Раскрытый пункт — контент по верхнему краю, кнопка по центру строки */
.advantages__item--open .advantages__row {
  align-items: start;
}

.advantages__item--open .advantages__control {
  align-self: center;
}

.advantages__body {
  display: flex;
  align-items: flex-start;
}

.advantages__item--open .advantages__body {
  gap: var(--space-lg);
}

/* Звезда: закрыта — ноль по ширине и высоте, раскрыта — 100px */
.advantages__star {
  width: 0;
  height: 0;
  max-height: 0;
  opacity: 0;
  overflow: hidden;
  flex-shrink: 0;
  transition:
    width 0.3s ease,
    max-height 0.3s ease,
    opacity 0.25s ease;
}

.advantages__item--open .advantages__star {
  width: 100px;
  height: auto;
  max-height: 140px;
  opacity: 1;
}

.advantages__star img {
  display: block;
  width: 100px;
  height: auto;
}

.advantages__text {
  min-width: 0;
}

/* Заголовок живёт в ряду всегда, плавно меняет размер */
.advantages__title {
  transition: font-size 0.3s ease;
}

/* Описание: тот же трюк, что в исходной панели */
.advantages__panel {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}

.advantages__panel--open {
  grid-template-rows: 1fr;
}

.advantages__panel-inner {
  overflow: hidden;
  min-height: 0;
}

.advantages__description {
  max-width: 46ch;
}

.advantages__panel--open .advantages__description {
  padding-top: var(--space-xs);
}

/* Тэги: клип сворачивается одним треком, потому что внутри один ребёнок */
.advantages__tags {
  align-self: start;
  min-width: 0;
}

.advantages__tags-clip {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}

.advantages__tags--open .advantages__tags-clip {
  grid-template-rows: 1fr;
}

.advantages__tags-content {
  overflow: hidden;
  min-height: 0;
  opacity: 0;
  transition: opacity 0.25s ease;
}

.advantages__tags--open .advantages__tags-content {
  opacity: 1;
}

.advantages__tags-label {
  display: block;
  margin-bottom: var(--space-sm);
  color: var(--color-text-body-subtle);
}

.advantages__tags-grid {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.advantages__control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  padding: 0;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  background: none;
  color: inherit;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.advantages__control svg {
  height: 28px;
  width: 28px;
}

.advantages__row:hover .advantages__control {
  background-color: rgba(255, 255, 255, 0.1);
}

@media (prefers-reduced-motion: reduce) {
  .advantages__star,
  .advantages__title,
  .advantages__panel,
  .advantages__tags-clip,
  .advantages__tags-content {
    transition: none;
  }
}

@media (max-width: 900px) {
  .advantages__header {
    flex-direction: column;
    gap: var(--space-sm);
  }

  .advantages__row {
    grid-template-columns: 40px 1fr 46px;
    row-gap: var(--space-sm);
  }

  /* тэги уходят на вторую строку, под контент */
  .advantages__tags {
    grid-column: 2 / 3;
    grid-row: 2;
  }

  .advantages__control {
    grid-column: 3 / 4;
    grid-row: 1;
  }

  .advantages__star {
    display: none;
  }
}
</style>
