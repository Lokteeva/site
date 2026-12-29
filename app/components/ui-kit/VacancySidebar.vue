<template>
  <aside class="vacancy-sidebar">
    <div class="vacancy-sidebar__other">
      <h3 class="vacancy-sidebar__title">Другие вакансии</h3>
      <ul class="vacancy-sidebar__list">
        <li v-for="vac in otherVacancies" :key="vac.title" class="vacancy-sidebar__item">
          <RouterLink :to="vac.link" class="vacancy-sidebar__link">
            {{ vac.title }}
            <svg class="vacancy-sidebar__arrow" width="16" height="16" fill="none" viewBox="0 0 16 16">
              <path d="M10.5 3.5L14 7L10.5 10.5" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
          </RouterLink>
        </li>
      </ul>
      <RouterLink to="/vacancies" class="vacancy-sidebar__all-link">Все вакансии</RouterLink>
    </div>

    <div class="vacancy-sidebar__recruiter">
      <div class="vacancy-sidebar__recruiter-header">
        <div class="vacancy-sidebar__avatar">
          <!-- Заглушка, сюда можно подставить img или svg -->
          <div class="vacancy-sidebar__avatar-text">АС</div>
        </div>
        <div class="vacancy-sidebar__recruiter-info">
          <h4 class="vacancy-sidebar__name">Анна Смирнова</h4>
          <p class="vacancy-sidebar__role">HR-менеджер направления Frontend</p>
        </div>
      </div>
      <p class="vacancy-sidebar__recruiter-desc">
        Отвечу на вопросы о вакансии, команде и этапах отбора.
      </p>
      <UiKitButton variant="outline" size="sm" class="vacancy-sidebar__tg-btn" @click="openTelegram">
        Написать в Telegram
      </UiKitButton>
    </div>
  </aside>
</template>

<script setup lang="ts">
const otherVacancies = [
  { title: "Middle Java-разработчик", link: "/vacancies/java" },
  { title: "Python-разработчик (Backend)", link: "/vacancies/python" },
  { title: "DevOps-инженер (Kubernetes)", link: "/vacancies/devops" },
  { title: "QA-инженер (автотесты)", link: "/vacancies/qa" },
  { title: "Продуктовый дизайнер", link: "/vacancies/design" },
];

const openTelegram = () => {
  window.open('https://t.me/hr_anna', '_blank');
};
</script>

<style scoped>
.vacancy-sidebar {
  width: 320px;
  flex-shrink: 0;
  display: flex;
  flex-direction: column;
  gap: 48px;
}

.vacancy-sidebar__other {
  background: var(--color-bg-white);
  padding: 24px;
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 16px rgba(16, 24, 40, 0.04);
}

.vacancy-sidebar__title {
  font-family: var(--font-somic);
  font-size: 18px;
  font-weight: 700;
  color: var(--color-text-heading);
  margin: 0 0 16px 0;
}

.vacancy-sidebar__list {
  list-style: none;
  padding: 0;
  margin: 0 0 16px 0;
}

.vacancy-sidebar__item {
  margin-bottom: 12px;
}

.vacancy-sidebar__link {
  display: flex;
  justify-content: space-between;
  align-items: center;
  text-decoration: none;
  color: var(--color-text-heading);
  font-family: var(--font-somic);
  font-size: 14px;
  font-weight: 500;
  transition: color 0.2s;
}

.vacancy-sidebar__link:hover {
  color: var(--color-bg-brand);
}

.vacancy-sidebar__arrow {
  color: var(--color-text-secondary);
  transition: transform 0.2s;
}

.vacancy-sidebar__link:hover .vacancy-sidebar__arrow {
  color: var(--color-bg-brand);
  transform: translateX(4px);
}

.vacancy-sidebar__all-link {
  display: inline-block;
  text-decoration: none;
  color: var(--color-bg-brand);
  font-family: var(--font-somic);
  font-size: 14px;
  font-weight: 600;
  padding-top: 8px;
}

.vacancy-sidebar__recruiter {
  background: var(--color-bg-white);
  padding: 24px;
  border-radius: var(--radius-lg);
  box-shadow: 0 4px 16px rgba(16, 24, 40, 0.04);
}

.vacancy-sidebar__recruiter-header {
  display: flex;
  gap: 12px;
  margin-bottom: 12px;
}

.vacancy-sidebar__avatar {
  width: 48px;
  height: 48px;
  border-radius: 50%;
  background: var(--color-bg-neutral-soft);
  display: flex;
  align-items: center;
  justify-content: center;
}

.vacancy-sidebar__avatar-text {
  color: var(--color-text-heading);
  font-weight: 700;
  font-size: 18px;
}

.vacancy-sidebar__name {
  font-family: var(--font-somic);
  font-size: 16px;
  font-weight: 700;
  color: var(--color-text-heading);
  margin: 0;
}

.vacancy-sidebar__role {
  font-family: var(--font-somic);
  font-size: 12px;
  color: var(--color-text-secondary);
  margin: 0;
}

.vacancy-sidebar__recruiter-desc {
  font-family: var(--font-somic);
  font-size: 13px;
  line-height: 1.5;
  color: var(--color-text-body);
  margin: 0 0 16px 0;
}

.vacancy-sidebar__tg-btn {
  width: 100%;
  justify-content: center;
}

@media (max-width: 1024px) {
  .vacancy-sidebar {
    width: 100%;
    flex-shrink: 0;
    order: -1; /* В мобильном можно поставить выше или ниже, зависит от макета */
  }
}
</style>
