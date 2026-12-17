<template>
  <section id="vacancies" class="vacancies mt-120">
    <UiKitHrTitleBlock
      v-reveal
      class="fade-in"
      top-text="Вакансии"
      title="Возможно,"
      subtitle="мы ищем именно тебя"
      icon="icon-mark-4"
      animation="rotate"
    />

    <!-- Фильтры-чипы -->
    <div v-reveal class="vacancies__filters mt-64 fade-in">
      <button
        v-for="filter in filters"
        :key="filter"
        class="vacancies__filter"
        :class="{ 'vacancies__filter--active': filter === activeFilter }"
        @click="activeFilter = filter"
      >
        {{ filter }}
      </button>
    </div>

    <!-- Список вакансий -->
    <ul class="vacancies__list">
      <li v-for="(vacancy, i) in filteredVacancies" :key="vacancy.id">
        <NuxtLink :to="vacancy.href" class="vacancies__card">
          <div class="vacancies__info">
            <span class="vacancies__category">{{ vacancy.category }}</span>
            <h3 class="vacancies__title">{{ vacancy.title }}</h3>
            <ul class="vacancies__tags">
              <li v-for="tag in vacancy.tags" :key="tag" class="vacancies__tag">
                {{ tag }}
              </li>
            </ul>
          </div>

          <div class="vacancies__badges">
            <span
              v-for="badge in vacancy.badges"
              :key="badge"
              class="vacancies__badge"
            >
              {{ badge }}
            </span>
          </div>

          <span class="vacancies__arrow" aria-hidden="true">
            <svg class="svg24">
              <use href="#icon-arrow-up" />
            </svg>
          </span>
        </NuxtLink>
      </li>
    </ul>

    <NuxtLink to="/vacancies" class="vacancies__all"> Все вакансии </NuxtLink>
  </section>
</template>

<script setup lang="ts">
interface Vacancy {
  id: number;
  category: string;
  title: string;
  tags: string[];
  badges: string[];
  href: string;
}

const filters = [
  "Все",
  "Разработка",
  "DevOps и инфраструктура",
  "Управление проектами",
  "Тестирование",
  "Аналитика",
  "Дизайн",
];

const activeFilter = ref("Все");

const vacancies: Vacancy[] = [
  {
    id: 1,
    category: "Разработка",
    title: "Senior Frontend-разработчик",
    tags: ["Frontend", "Mobile", "React"],
    badges: ["Senior", "Гибрид", "Москва"],
    href: "/vacancies/1",
  },
  {
    id: 2,
    category: "DevOps и инфраструктура",
    title: "DevOps-инженер",
    tags: ["Kubernetes", "CI/CD"],
    badges: ["Middle", "Удалённо", "Москва"],
    href: "/vacancies/2",
  },
  {
    id: 3,
    category: "Управление проектами",
    title: "Проектный менеджер",
    tags: ["Agile", "Scrum"],
    badges: ["Senior", "Гибрид", "Москва"],
    href: "/vacancies/3",
  },
  {
    id: 4,
    category: "Тестирование",
    title: "QA-инженер",
    tags: ["Manual", "Autotests"],
    badges: ["Middle", "Гибрид", "Сочи"],
    href: "/vacancies/4",
  },
  {
    id: 5,
    category: "Аналитика",
    title: "Системный аналитик",
    tags: ["UML", "SQL"],
    badges: ["Junior", "Удалённо", "Москва"],
    href: "/vacancies/5",
  },
];

const filteredVacancies = computed(() =>
  activeFilter.value === "Все"
    ? vacancies
    : vacancies.filter((v) => v.category === activeFilter.value),
);
</script>

<style scoped>
.vacancies {
  padding: 0 var(--space-xl);
}

/* ---------- Фильтры ---------- */
.vacancies__filters {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.vacancies__filter {
  padding: 10px 20px;
  border: none;
  border-radius: var(--radius-pill);
  background: var(--color-bg-white);
  font-family: var(--font-onest);
  font-size: 13px;
  font-weight: 500;
  letter-spacing: 0.02em;
  text-transform: uppercase;
  color: var(--color-text-heading);
  cursor: pointer;
  transition:
    background 0.3s ease,
    color 0.3s ease;
}

.vacancies__filter--active,
.vacancies__filter:hover {
  background: var(--color-gray-900);
  color: var(--color-bg-white);
}

/* ---------- Список ---------- */
.vacancies__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  margin: var(--space-xxl) 0 0;
  padding: 0;
  list-style: none;
}

.vacancies__card {
  display: grid;
  grid-template-columns: 1fr auto 24px;
  align-items: center;
  gap: var(--space-lg);
  padding: var(--space-md) var(--space-md);
  background: rgba(255, 255, 255, 0.6);
  border-radius: var(--radius-lg);
  transition: background 0.2s;
}

.vacancies__card:hover {
  background: var(--color-bg-white);
}

/* ---------- Левый блок: категория, название, теги ---------- */
.vacancies__info {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  align-items: flex-start;
}

.vacancies__category {
  font-family: var(--font-onest);
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: var(--color-bg-brand);
}

.vacancies__title {
  font-family: var(--font-onest);
  font-weight: 700;
  font-size: 24px;
  line-height: 1.2;
  letter-spacing: -0.01em;
  text-transform: uppercase;
  color: var(--color-text-heading);
}

.vacancies__tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin: 0;
  padding: 0;
  list-style: none;
}

.vacancies__tag {
  padding: 5px 14px;
  border-radius: var(--radius-pill);
  background: rgba(16, 24, 40, 0.05);
  font-family: var(--font-somic);
  font-size: 13px;
  color: var(--color-text-body);
}

/* ---------- Бейджи справа от названия ---------- */
.vacancies__badges {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
}

.vacancies__badge {
  padding: 5px 14px;
  border: 1px solid var(--color-bg-brand);
  border-radius: var(--radius-pill);
  font-family: var(--font-somic);
  font-size: 13px;
  color: var(--color-bg-brand);
}

/* ---------- Стрелка ---------- */
.vacancies__arrow {
  color: var(--color-text-heading);
  transition: transform 0.2s;
}

.vacancies__card:hover .vacancies__arrow {
  transform: translate(2px, -2px);
}

/* ---------- Кнопка «Все вакансии» ---------- */
.vacancies__all {
  display: flex;
  align-items: center;
  justify-content: center;
  margin-top: var(--space-xxl);
  padding: 16px 24px;
  border-radius: var(--radius-pill);
  background: var(--color-gray-900);
  font-family: var(--font-onest);
  font-size: 14px;
  font-weight: 500;
  color: var(--color-bg-white);
  transition: opacity 0.15s;
}

.vacancies__all:hover {
  opacity: 0.85;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .vacancies__card {
    grid-template-columns: 1fr 24px;
    grid-template-areas:
      "info arrow"
      "badges arrow";
    border: 1px solid rgba(var(--color-text-heading-rgb), 0.1);
  }

  .vacancies__info {
    grid-area: info;
  }

  .vacancies__badges {
    grid-area: badges;
  }

  .vacancies__arrow {
    grid-area: arrow;
    align-self: start;
  }

  .vacancies__title {
    font-size: 18px;
  }

  .vacancies__filters {
    flex-wrap: nowrap;
    overflow-x: auto;
    scrollbar-width: none;
  }

  .vacancies__filters::-webkit-scrollbar {
    display: none;
  }

  .vacancies__filter {
    padding: 9px 14px;
    background: none;
    border: 1px solid rgba(var(--color-text-heading-rgb), 0.12);
    font-family: var(--font-onest);
    font-size: 12px;
    white-space: nowrap;
    flex-shrink: 0;
  }

  .vacancies__filter--active,
  .vacancies__filter:hover {
    background: var(--color-gray-900);
    color: var(--color-bg-white);
  }
  .vacancies__category {
    font-weight: 500;
  }
}
</style>
