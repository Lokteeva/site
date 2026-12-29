<template>
  <article class="vacancy-card">
    <header class="vacancy-card__header">
      <div class="vacancy-card__badges">
        <span class="badge badge--react">React</span>
        <span class="badge badge--full">Полная занятость</span>
        <span class="badge badge--mid">Москва</span>
      </div>
      <h1 class="vacancy-card__title">
        Senior Frontend-<br />разработчик (React)
      </h1>
      <p class="vacancy-card__company-desc">
        Centicore Group ищет опытного frontend-разработчика в команду, которая создаёт корпоративные веб-продукты для крупного бизнеса и госсектора.
      </p>
      <p class="vacancy-card__project-desc">
        Проекты разнообразные и масштабные: личные кабинеты, внутренние порталы, дашборды и высоконагруженные сервисы. Вы будете влиять на архитектуру интерфейсов и качество кода, а команда поможет быстро погрузиться в контекст.
      </p>
    </header>

    <section class="vacancy-card__content">
      <div class="vacancy-card__block">
        <h3 class="vacancy-card__subtitle">Чем предстоит заниматься</h3>
        <ul class="vacancy-card__list">
          <li>Разрабатывать и развивать интерфейсы на React и TypeScript</li>
          <li>Проектировать архитектуру фронтенда и библиотеку переиспользуемых компонентов</li>
          <li>Работать в связке с дизайнерами, аналитиками и backend-командой</li>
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
          <li>Умение аргументировать технические решения и работать в команде</li>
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
      <UiKitButton variant="hero" @click="handleApply">Откликнуться</UiKitButton>
      <button type="button" class="vacancy-card__share-btn">Поделиться</button>
    </footer>
  </article>
</template>

<script setup lang="ts">
const handleApply = () => {
  // Логика отклика
  console.log('Apply clicked');
};
</script>

<style scoped>
.vacancy-card {
  max-width: 800px;
  margin: 0 auto;
  padding: 0 var(--grid-margin);
}

.vacancy-card__header {
  margin-bottom: 64px;
}

.vacancy-card__badges {
  display: flex;
  gap: 12px;
  margin-bottom: 24px;
  flex-wrap: wrap;
}

.badge {
  padding: 6px 12px;
  border-radius: var(--radius-pill);
  font-family: var(--font-somic);
  font-size: 12px;
  font-weight: 600;
  text-transform: uppercase;
}

.badge--react {
  background: rgba(51, 139, 255, 0.1);
  color: var(--color-bg-brand);
}

.badge--full {
  background: var(--color-bg-neutral-soft);
  color: var(--color-text-heading);
}

.badge--mid {
  background: var(--color-bg-neutral-soft);
  color: var(--color-text-heading);
}

.vacancy-card__title {
  font-family: var(--font-somic);
  font-size: 48px;
  font-weight: 700;
  line-height: 1.1;
  color: var(--color-text-heading);
  margin: 0 0 24px 0;
}

.vacancy-card__company-desc,
.vacancy-card__project-desc {
  font-family: var(--font-somic);
  font-size: 16px;
  line-height: 1.6;
  color: var(--color-text-body);
  margin-bottom: 24px;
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
  color: var(--color-bg-brand);
  position: absolute;
  left: 0;
  top: 2px;
  font-size: 24px;
  line-height: 1;
}

.vacancy-card__actions {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 16px;
}

.vacancy-card__share-btn {
  background: none;
  border: none;
  color: var(--color-text-secondary);
  font-family: var(--font-somic);
  font-size: 14px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 8px;
}

.vacancy-card__share-btn:hover {
  color: var(--color-bg-brand);
}

@media (min-width: 1024px) {
  .vacancy-card__content {
    grid-template-columns: 1fr 1fr;
  }
  .vacancy-card__header {
    margin-bottom: 80px;
  }
  .vacancy-card__title {
    font-size: 56px;
  }
}
</style>
