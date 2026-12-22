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
          <button
            type="button"
            class="advantages__trigger"
            :aria-expanded="openId === item.id"
            :aria-controls="`advantages-panel-${item.id}`"
            @click="toggle(item.id)"
          >
            <span class="section-label">{{ pad(index + 1) }}</span>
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
                <img
                  class=""
                  src="/image/main/1.png"
                  alt="иконка зведы"
                  loading="lazy"
                  draggable="false"
                />
              </div>
              <div>
                <h3 class="text-h3 text-heading text-somic-30">
                  {{ item.title }}
                </h3>
                <p class="text-body text-body-subtle text-somic-16">
                  {{ item.description }}
                </p>
              </div>
              <div v-if="item.tags.length" class="advantages__tags">
                <span class="text-somic-12 advantages__tags-label">Направления</span>
                <div class="advantages__tags-grid">
                  <UiKitTag variant="white" v-for="tag in item.tags" :key="tag">
                      {{ tag }}
                  </UiKitTag>
                  
                </div>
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
/* full-bleed: фон от края до края экрана */
.landing-section--full {
  position: relative;
  width: 100vw;
  margin-left: calc(50% - 50vw);
  overflow-x: clip; /* гасит горизонтальный скролл от 100vw */
  background: url("/image/bg/bg4.jpg") center / cover no-repeat;
  margin-top: 120px;
}

.advantages__header {
  display: flex;
  align-items: baseline;
  gap: var(--space-lg);
  margin-top: 80px;
}

.advantages__list {
  margin-top: var(--space-lg);
  padding: 0;
  list-style: none;
}

.advantages__item {
  border-top: 1px solid rgba(255, 255, 255, 0.1);
}

.advantages__item:last-child {
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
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

.advantages__control {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 46px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  transition: background-color 0.2s ease;
}

.advantages__control svg {
  height: 28px;
  width: 28px;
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
  width: 100px;
  margin-top: var(--space-xs);
}

.advantages__star img {
  display: block;
  width: 100px;
  height: auto;
}

.advantages__text {
  margin-top: var(--space-sm);
  max-width: 52ch;
}

.advantages__tags {
  justify-self: end;
  max-width: 320px;
}

.advantages__tags-grid {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.advantages__tags-label {
  display: block;
  margin-bottom: var(--space-sm);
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
