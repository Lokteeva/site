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

            <!-- Закрытый вид: заголовок ровно как в исходном триггере -->
            <Transition name="advantages-fade">
              <span v-if="openId !== item.id" class="advantages__name">
                {{ item.title }}
              </span>
            </Transition>

            <!-- Открытый вид: тот же ряд, вместо заголовка -->
            <Transition name="advantages-fade">
              <div v-if="openId === item.id" class="advantages__open">
                <div class="advantages__star" aria-hidden="true">
                  <img
                    src="/image/main/1.png"
                    alt=""
                    loading="lazy"
                    draggable="false"
                  />
                </div>
                <div class="advantages__text">
                  <h3 class="text-h3 text-heading text-somic-30">
                    {{ item.title }}
                  </h3>
                  <p class="text-body text-body-subtle text-somic-16">
                    {{ item.description }}
                  </p>
                </div>
              </div>
            </Transition>

            <Transition name="advantages-fade">
              <div
                v-if="openId === item.id && item.tags.length"
                class="advantages__tags"
              >
                <span class="text-somic-12 advantages__tags-label"
                  >Направления</span
                >
                <div class="advantages__tags-grid">
                  <UiKitTag v-for="tag in item.tags" :key="tag" variant="white">
                    {{ tag }}
                  </UiKitTag>
                </div>
              </div>
            </Transition>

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
    tags: ["DevOps-инженеры", "Менеджеры", "UI/UX-дизайнеры"],
  },
  {
    id: "reliability",
    title: "Ответственность и надежность",
    description: "Описание преимущества.",
    tags: ["Разработчики", "Тестировщики", "DevOps-инженеры"],
  },
  {
    id: "people",
    title: "Люди прежде всего",
    description: "Описание преимущества.",
    tags: ["Разработчики", "Тестировщики"],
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

/* Единый ряд для обоих состояний.
   Колонки: номер | контент | тэги | кнопка */
.advantages__row {
  display: grid;
  grid-template-columns: 64px minmax(0, 1.5fr) minmax(0, 1fr) 46px;
  gap: var(--space-md);
  align-items: center;
  padding: var(--space-md) 0;
  cursor: pointer;
}

/* В раскрытом состоянии контент прижат к верху, кнопка — по центру строки */
.advantages__item--open .advantages__row {
  align-items: start;
}

.advantages__item--open .advantages__control {
  align-self: center;
}

/* Закрытый заголовок — точная копия исходного триггера:
   Onest, наследуемый размер, semibold, тянется на ширину контента и тэгов */
.advantages__name {
  grid-column: 2 / 4;
  font-family: var(--font-onest);
  font-size: inherit;
  font-weight: 600;
  text-align: left;
}

/* Раскрытый контент: звезда + заголовок + описание в колонке контента */
.advantages__open {
  display: flex;
  gap: var(--space-lg);
  align-items: flex-start;
}

.advantages__star {
  flex-shrink: 0;
}

.advantages__star img {
  display: block;
  width: 100px;
  height: auto;
}

.advantages__text {
  min-width: 0;
}

.advantages__tags {
  min-width: 0;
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

/* Плавное появление/исчезновение */
.advantages-fade-enter-active,
.advantages-fade-leave-active {
  transition: opacity 0.25s ease;
}

.advantages-fade-enter-from,
.advantages-fade-leave-to {
  opacity: 0;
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

  /* закрытый заголовок — только в колонке контента */
  .advantages__name {
    grid-column: 2 / 3;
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
