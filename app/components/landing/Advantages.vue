<template>
  <section
    id="advantages"
    class="landing-section landing-section--full section--dark"
  >
    <div v-reveal class="landing-section__inner fade-in">
      <header class="advantages__header">
        <span class="section-label">
          <svg
            class="section-label__icon"
            viewBox="0 0 16 16"
            aria-hidden="true"
          >
            <path
              d="M8 1l1.8 5.2L15 8l-5.2 1.8L8 15l-1.8-5.2L1 8l5.2-1.8L8 1z"
              fill="currentColor"
            />
          </svg>
          Преимущества
        </span>
        <h2 class="text-h2 text-heading advantages__title">
          Почему нас выбирают
        </h2>
      </header>

      <ul class="advantages__list">
        <li
          v-for="(item, index) in items"
          :key="item.id"
          class="advantages__item"
          :class="{ 'advantages__item--open': openId === item.id }"
        >
          <button
            type="button"
            class="advantages__trigger"
            :aria-expanded="openId === item.id"
            :aria-controls="`advantages-panel-${item.id}`"
            @click="toggle(item.id)"
          >
            <span class="advantages__number">{{ pad(index + 1) }}</span>
            <span class="advantages__name">{{ item.title }}</span>
            <span class="advantages__control" aria-hidden="true">
              <svg viewBox="0 0 16 16">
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
            </span>
          </button>

          <div
            :id="`advantages-panel-${item.id}`"
            class="advantages__panel"
            :class="{ 'advantages__panel--open': openId === item.id }"
          >
            <div class="advantages__panel-inner">
              <div class="advantages__star" aria-hidden="true">
                <svg viewBox="0 0 64 64">
                  <path
                    d="M32 4l7 21 21 7-21 7-7 21-7-21-21-7 21-7 7-21z"
                    fill="url(#star-gradient)"
                  />
                  <defs>
                    <linearGradient
                      id="star-gradient"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="1"
                    >
                      <stop offset="0%" stop-color="#f4f6fa" />
                      <stop offset="100%" stop-color="#8a93a6" />
                    </linearGradient>
                  </defs>
                </svg>
              </div>
              <div>
                <h3 class="text-h3 text-heading advantages__item-title">
                  {{ item.title }}
                </h3>
                <p class="text-body text-body-subtle advantages__text">
                  {{ item.description }}
                </p>
              </div>
              <div v-if="item.tags.length" class="advantages__tags">
                <span class="advantages__tags-label">Направления</span>
                <ul class="chips">
                  <li v-for="tag in item.tags" :key="tag" class="chip">
                    {{ tag }}
                  </li>
                </ul>
              </div>
            </div>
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
.advantages__header {
  display: flex;
  align-items: baseline;
  gap: var(--space-lg);
}

.advantages__title {
  margin: 0;
  font-size: clamp(32px, 5vw, 64px);
}

.advantages__list {
  margin-top: var(--space-lg);
  padding: 0;
  list-style: none;
}

.advantages__item {
  border-top: 1px solid var(--color-border-on-dark);
}

.advantages__item:last-child {
  border-bottom: 1px solid var(--color-border-on-dark);
}

.advantages__trigger {
  display: grid;
  grid-template-columns: 64px 1fr auto;
  align-items: center;
  gap: var(--space-md);
  width: 100%;
  padding: var(--space-md) 0;
  background: none;
  border: 0;
  color: inherit;
  font-family: var(--font-onest);
  font-size: inherit;
  font-weight: 600;
  text-align: left;
  cursor: pointer;
}

.advantages__number {
  font-family: var(--font-somic);
  font-size: 12px;
  letter-spacing: 0.08em;
  color: var(--color-text-body-subtle);
}

.advantages__control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  transition: background-color 0.2s ease;
}

.advantages__control svg {
  width: 16px;
  height: 16px;
}

.advantages__trigger:hover .advantages__control {
  background-color: rgba(255, 255, 255, 0.1);
}

/* Плавное раскрытие через grid-template-rows: анимируется без JS-измерения высоты */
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
  display: grid;
  grid-template-columns: 64px minmax(0, 1.2fr) minmax(0, 1fr);
  gap: var(--space-md);
  align-items: start;
  padding-bottom: 0;
  transition: padding-bottom 0.3s ease;
}

.advantages__panel--open .advantages__panel-inner {
  padding-bottom: var(--space-lg);
}

.advantages__star {
  width: 72px;
  margin-top: var(--space-xs);
}

.advantages__star svg {
  display: block;
  width: 100%;
  height: auto;
}

.advantages__item-title {
  margin: 0;
  font-size: 28px;
}

.advantages__text {
  margin-top: var(--space-sm);
  max-width: 52ch;
}

.advantages__tags {
  justify-self: end;
  max-width: 320px;
}

.advantages__tags-label {
  display: block;
  margin-bottom: var(--space-sm);
  font-size: 13px;
  color: var(--color-text-body-subtle);
}

@media (max-width: 900px) {
  .advantages__header {
    flex-direction: column;
    gap: var(--space-sm);
  }

  .advantages__panel-inner {
    grid-template-columns: 1fr;
  }

  .advantages__trigger {
    grid-template-columns: 40px 1fr auto;
  }

  .advantages__star {
    display: none;
  }

  .advantages__tags {
    justify-self: start;
  }
}
</style>
