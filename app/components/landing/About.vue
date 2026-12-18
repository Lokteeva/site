<template>
  <section id="about" class="landing-section">
    <div class="landing-section__inner">
      <div class="about">
        <!-- Левая колонка: лейбл сверху, кнопка снизу -->
        <div v-reveal class="about__side fade-in">
          <div class="text-label text-heading about__label">
            <span class="about__label-icon" aria-hidden="true">◈</span>
            О нас
          </div>
          <NuxtLink to="/about" class="btn btn--outline">Подробнее</NuxtLink>
        </div>

        <!-- Центр: заголовок и текст -->
        <div class="about__content">
          <h2 v-reveal class="text-h2 text-heading fade-in">
            Надежные решения<br />
            <span class="text-body-subtle">для вашего бизнеса</span>
          </h2>
          <p
            v-reveal
            class="text-body text-body mt-16 fade-in"
            style="--reveal-delay: 150ms"
          >
            Мы помогаем компаниям внедрять современные технологии,
            автоматизировать процессы и создавать цифровые продукты, которые
            приносят реальную бизнес-ценность. Наш опыт в системной интеграции,
            разработке программного обеспечения и управлении ИТ-проектами
            позволяет решать задачи любой сложности — от локальной автоматизации
            до масштабной цифровой трансформации.
          </p>
        </div>

        <!-- Правая колонка: круглый логотип -->
        <div v-reveal class="about__logo fade-in" style="--reveal-delay: 300ms">
          <svg
            viewBox="0 0 200 200"
            class="about__logo-svg"
            role="img"
            aria-label="Centicore Group"
          >
            <circle cx="100" cy="100" r="100" fill="var(--color-bg-brand)" />
            <defs>
              <path
                id="about-logo-ring"
                d="M 100,100 m -74,0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0"
              />
            </defs>
            <text class="about__logo-text" fill="var(--color-bg-white)">
              <textPath href="#about-logo-ring">
                CENTICORE GROUP • CENTICORE GROUP •
              </textPath>
            </text>
            <!-- фирменный знак: заглушка из окружностей -->
            <circle
              cx="100"
              cy="100"
              r="36"
              fill="none"
              stroke="var(--color-bg-white)"
              stroke-width="2"
            />
            <circle
              cx="100"
              cy="100"
              r="18"
              fill="none"
              stroke="var(--color-bg-white)"
              stroke-width="2"
            />
          </svg>
        </div>
      </div>
      <UiKitTitleBlock
        top-text="О нас"
        title="Мы больше,"
        subtitle="чем просто команда"
        icon="icon-mark-6"
        icon-second="icon-mark-6.1"
        animation="rotate"
        button-text="Наша компания"
        button-href="/about"
      />
      <UiKitStats />
    </div>
  </section>
</template>

<style scoped>
.landing-section__inner {
  padding: 0 var(--space-xl);
}

.about {
  display: grid;
  grid-template-columns: 200px 1fr 200px;
  gap: var(--space-lg);
  align-items: stretch;
  padding: var(--space-xl) 0;
}

.about__side {
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  align-items: flex-start;
  gap: var(--space-md);
}

.about__label {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
}

.about__label-icon {
  color: var(--color-bg-brand);
  font-size: 14px;
}

.about__content {
  max-width: 700px;
}

.about__logo-svg {
  width: 180px;
  height: 180px;
  display: block;
  margin-left: auto;
}

.about__logo-text {
  font-family: var(--font-somic);
  font-size: 15px;
  font-weight: 600;
  letter-spacing: 0.35em;
}

@media (max-width: 1024px) {
  .about {
    grid-template-columns: 1fr;
  }

  .about__side {
    flex-direction: row;
    justify-content: space-between;
  }

  .about__logo-svg {
    margin: 0 auto;
  }
}
</style>
