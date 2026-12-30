<template>
  <aside class="vacancy-sidebar">
    <div class="vacancy-sidebar__other">
      <h3 class="vacancy-sidebar__title">Другие вакансии</h3>

      <ul class="vacancy-sidebar__list">
        <li
          v-for="vac in otherVacancies"
          :key="vac.title"
          class="vacancy-sidebar__item"
        >
          <NuxtLink :to="vac.link" class="vacancy-sidebar__link">
            {{ vac.title }}
            <svg
              class="vacancy-sidebar__arrow svg16"
              aria-hidden="true"
              style="transform: rotate(-90deg)"
            >
              <use href="#icon-arrow-down" />
            </svg>
          </NuxtLink>
        </li>
      </ul>

      <UiKitButton
        variant="outline"
        size="sm"
        to="/hr/vacancies"
        class="vacancy-sidebar__all-btn"
      >
        Все вакансии
      </UiKitButton>
    </div>

    <div class="vacancy-sidebar__recruiter">
      <div class="vacancy-sidebar__recruiter-header">
        <div class="vacancy-sidebar__avatar">
          <img
            src="/image/img/avatar-1.jpg"
            :alt="recruiter.name"
            class="vacancy-sidebar__avatar-img"
            loading="lazy"
          />
        </div>
        <div class="vacancy-sidebar__recruiter-info">
          <h4 class="vacancy-sidebar__name">{{ recruiter.name }}</h4>
          <p class="vacancy-sidebar__role">{{ recruiter.role }}</p>
        </div>
      </div>

      <p class="vacancy-sidebar__recruiter-desc">
        Отвечу на вопросы о вакансии, команде и этапах отбора.
      </p>

      <UiKitButton
        variant="dark"
        size="sm"
        class="vacancy-sidebar__tg-btn"
        @click="openTelegram"
      >
        Написать в Telegram
      </UiKitButton>
    </div>
  </aside>
</template>

<script setup lang="ts">
const otherVacancies = [
  { title: "Middle Java-разработчик", link: "/hr/vacancies/java" },
  { title: "Python-разработчик (Backend)", link: "/hr/vacancies/python" },
  { title: "DevOps-инженер (Kubernetes)", link: "/hr/vacancies/devops" },
  { title: "QA-инженер (автотесты)", link: "/hr/vacancies/qa" },
  { title: "Продуктовый дизайнер", link: "/hr/vacancies/design" },
];

const recruiter = {
  name: "Анна Смирнова",
  role: "HR-партнёр направления «Разработка»",
};

const openTelegram = () => {
  window.open("https://t.me/hr_anna", "_blank", "noopener");
};
</script>

<style scoped>
.vacancy-sidebar {
  display: flex;
  flex-direction: column;
  gap: 24px;
}

/* ---------- Другие вакансии ---------- */
.vacancy-sidebar__other {
  padding: 24px;
  border-radius: var(--radius-xl);
  background: var(--color-bg-white);
}

.vacancy-sidebar__title {
  font-family: var(--font-somic);
  font-size: 24px;
  font-weight: 500;
  line-height: 1.2;
  color: var(--color-gray-900);
  margin: 0 0 16px;
}

.vacancy-sidebar__list {
  list-style: none;
}

.vacancy-sidebar__item {
  border-top: 1px solid var(--color-border-default);
}

.vacancy-sidebar__link {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  padding: 14px 0;
  font-family: var(--font-somic);
  font-size: 16px;
  line-height: 1.3;
  color: var(--color-gray-900);
  transition: color 0.2s;
}

.vacancy-sidebar__link:hover {
  color: var(--color-bg-brand);
}

.vacancy-sidebar__arrow {
  flex-shrink: 0;
  color: var(--color-bg-brand);
  transition: transform 0.2s;
}

.vacancy-sidebar__link:hover .vacancy-sidebar__arrow {
  transform: translateX(4px);
}

.vacancy-sidebar__all-btn {
  margin-top: 16px;
}

/* ---------- Рекрутер ---------- */
.vacancy-sidebar__recruiter {
  padding: 24px;
  border-radius: var(--radius-xl);
  border: 1px solid
    color-mix(in srgb, var(--color-text-heading) 10%, transparent);
}

.vacancy-sidebar__recruiter-header {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 12px;
}

.vacancy-sidebar__avatar {
  width: 52px;
  height: 52px;
  border-radius: 50%;
  overflow: hidden;
  flex-shrink: 0;
  background: var(--color-bg-white);
  display: flex;
  align-items: center;
  justify-content: center;
}

.vacancy-sidebar__avatar-img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.vacancy-sidebar__name {
  font-family: var(--font-somic);
  font-size: 24px;
  font-weight: 500;
  line-height: 1.2;
  color: var(--color-gray-900);
  margin: 0 0 4px;
}

.vacancy-sidebar__role {
  font-family: var(--font-somic);
  font-size: 12px;
  line-height: 1.3;
  color: var(--color-text-body-subtle);
  margin: 0;
}

.vacancy-sidebar__recruiter-desc {
  font-family: var(--font-somic);
  font-size: 14px;
  line-height: 1.4;
  color: var(--color-text-body);
  margin: 0 0 16px;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .vacancy-sidebar {
    width: 100%;
  }
  
  .vacancy-sidebar__recruiter {
    order: -1;
  }
}
</style>
