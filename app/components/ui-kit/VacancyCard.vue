<template>
  <article class="vacancy-card">
    <p class="vacancy-card__company-desc">
      Centicore Group ищет опытного frontend-разработчика в команду, которая
      создаёт корпоративные веб-продукты для крупного бизнеса и госсектора.
    </p>
    <p class="vacancy-card__project-desc">
      Проекты разнообразные и масштабные: личные кабинеты, внутренние порталы,
      дашборды и высоконагруженные сервисы. Вы будете влиять на архитектуру
      интерфейсов и качество кода, а команда поможет быстро погрузиться в
      контекст.
    </p>

    <section class="vacancy-card__content">
      <div class="vacancy-card__block">
        <h3 class="vacancy-card__subtitle">Чем предстоит заниматься</h3>
        <ul class="vacancy-card__list">
          <li>Разрабатывать и развивать интерфейсы на React и TypeScript</li>
          <li>
            Проектировать архитектуру фронтенда и библиотеку переиспользуемых
            компонентов
          </li>
          <li>
            Работать в связке с дизайнерами, аналитиками и backend-командой
          </li>
          <li>Проводить код-ревью и помогать коллегам расти</li>
          <li>Улучшать производительность и доступность интерфейсов</li>
        </ul>
      </div>

      <div class="vacancy-card__block">
        <h3 class="vacancy-card__subtitle">Что мы ожидаем</h3>
        <ul class="vacancy-card__list">
          <li>Опыт коммерческой разработки на React от 3 лет</li>
          <li>Уверенное знание TypeScript, HTML и CSS</li>
          <li>Опыт работы с REST / GraphQL API и state-менеджерами</li>
          <li>Понимание принципов чистой архитектуры и SOLID</li>
          <li>
            Умение аргументировать технические решения и работать в команде
          </li>
        </ul>
      </div>

      <div class="vacancy-card__block">
        <h3 class="vacancy-card__subtitle">Будет плюсом</h3>
        <ul class="vacancy-card__list">
          <li>Опыт с Next.js и SSR</li>
          <li>Знание дизайн-систем и Storybook</li>
          <li>Опыт настройки CI/CD и тестирования (Jest, Playwright)</li>
        </ul>
      </div>
    </section>

    <footer class="vacancy-card__actions">
      <UiKitButton variant="outline">Назад</UiKitButton>
      <UiKitButton @click="handleApply">
        Откликнуться
        <svg class="svg24" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
    </footer>
  </article>
</template>

<script setup lang="ts">
const handleApply = () => {
  console.log("Apply clicked");
};
</script>

<style scoped>
.vacancy-card {
  width: 100%;
}

/* ---------- Описания ---------- */
.vacancy-card__company-desc,
.vacancy-card__project-desc {
  font-family: var(--font-somic);
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text-body);
  margin: 0 0 24px 0;
}

.vacancy-card__content {
  display: grid;
  grid-template-columns: 1fr;
  gap: 48px;
  margin-bottom: 64px;
}

.vacancy-card__block {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.vacancy-card__subtitle {
  font-family: var(--font-somic);
  font-size: 24px;
  font-weight: 700;
  color: var(--color-text-heading);
  margin: 0;
}

.vacancy-card__list {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.vacancy-card__list li {
  font-family: var(--font-somic);
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text-body);
  position: relative;
  padding-left: 24px;
}

.vacancy-card__list li::before {
  content: "•";
  position: absolute;
  left: 0;
  top: 0;
  font-size: 24px;
  line-height: 1;
}

/* ---------- Нижние кнопки ---------- */
.vacancy-card__actions {
  display: flex;
  gap: 16px;
  margin-top: 64px;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .vacancy-card__project-desc {
    margin: 0 0 32px 0;
  }

  .vacancy-card__content {
    gap: 32px;
    margin-bottom: 0;
  }

  .vacancy-card__actions {
    margin-top: 32px;
  }
}

@media (max-width: 768px) {
  .vacancy-card__actions {
    flex-direction: column;
    align-items: stretch;
    gap: 12px;
  }

  .vacancy-card__actions > * {
    width: 100%;
  }
}
</style>
