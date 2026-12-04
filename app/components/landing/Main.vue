<template>
  <section id="main" class="landing-main">
    <div v-reveal class="landing-main__grid fade-in">
      <!-- Hero -->
      <div class="hero">
        <div class="hero__logo">
          <span class="hero__logo-name"
            >CENTIC<span class="hero__logo-orb">⊙</span>RE</span
          >
          <span class="hero__logo-sub">GROUP</span>
        </div>

        <div class="hero__bottom">
          <div class="hero__text">
            <h1 class="hero__title">ИТ-решения<br />для вашего бизнеса</h1>
            <p class="hero__desc">
              Centicore Group — компания по разработке программного обеспечения.
              Мы создаем индивидуальные решения для автоматизации
              бизнес-процессов, разработки мобильных приложений и интеграции
              систем.
            </p>
          </div>
          <NuxtLink to="/site-a" class="hero__cta">
            Подробнее
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M7 17L17 7" />
              <path d="M7 7h10v10" />
            </svg>
          </NuxtLink>
        </div>
      </div>

      <!-- Right column -->
      <div class="side">
        <article class="side-card side-card--feature">
          <h3 class="side-card__title">
            Centicore Group на конференции Analyst Days 2026
          </h3>
          <p class="side-card__desc">
            Centicore Group приняла участие в 22-ой международной конференции
            Analyst Days по системному и бизнес-анализу в Санкт-Петербурге.
          </p>
          <div class="side-card__footer">
            <span class="side-card__circle" aria-hidden="true">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M7 17L17 7" />
                <path d="M7 7h10v10" />
              </svg>
            </span>
          </div>
        </article>

        <article class="side-card">
          <h3 class="side-card__title side-card__title--sm">
            Centicore Group заняла 2 место в премии CX WORLD AWARDS
          </h3>
        </article>

        <article class="side-card">
          <h3 class="side-card__title side-card__title--sm">
            Четвертое место в рейтинге работодателей Хабр Карьеры
          </h3>
        </article>
      </div>
    </div>
  </section>
</template>

<style scoped>
.landing-main {
  padding: var(--space-sm);
}

.landing-main__grid {
  display: grid;
  grid-template-columns: 1fr 300px;
  gap: var(--space-sm);
}

/* ---------- Hero ---------- */
.hero {
  position: relative;
  border-radius: 16px;
  padding: var(--space-xl);
  min-height: 640px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: #fff;
  overflow: hidden;
  background:
    radial-gradient(
      120% 90% at 20% 110%,
      #1f50fe 0%,
      rgba(31, 80, 254, 0.55) 35%,
      rgba(31, 80, 254, 0) 65%
    ),
    radial-gradient(100% 80% at 80% 100%, #0a2fb8 0%, rgba(10, 47, 184, 0) 60%),
    linear-gradient(180deg, #05070d 0%, #071433 55%, #0a2fb8 100%);
}

.hero__logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.hero__logo-name {
  font-family: "Onest", sans-serif;
  font-size: 56px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.hero__logo-orb {
  display: inline-block;
  transform: translateY(-2px);
}

.hero__logo-sub {
  font-family: "Onest", sans-serif;
  font-size: 22px;
  font-weight: 500;
  letter-spacing: 0.6em;
  margin-right: -0.6em; /* компенсация трекинга, чтобы слово центрировалось */
}

.hero__bottom {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: var(--space-lg);
}

.hero__title {
  font-family: "Onest", sans-serif;
  font-size: 40px;
  font-weight: 600;
  line-height: 1.15;
  text-transform: uppercase;
  margin: 0 0 var(--space-md) 0;
}

.hero__desc {
  font-family: "Onest", sans-serif;
  font-size: 16px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.85);
  max-width: 480px;
  margin: 0;
}

.hero__cta {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  flex-shrink: 0;
  padding: 18px 32px;
  border-radius: 999px;
  background: #fff;
  color: #0a0f1e;
  font-family: "Onest", sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease;
}

.hero__cta:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 32px rgba(0, 0, 0, 0.35);
}

/* ---------- Side column ---------- */
.side {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
}

.side-card {
  flex: 1;
  border-radius: 16px;
  padding: var(--space-lg);
  background: #1f50fe;
  color: #fff;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-sm);
}

.side-card--feature {
  flex: 1.4;
  background: linear-gradient(160deg, #1f50fe 0%, #0a2fb8 100%);
}

.side-card__title {
  font-family: "Onest", sans-serif;
  font-size: 18px;
  font-weight: 700;
  line-height: 1.3;
  text-transform: uppercase;
  margin: 0;
}

.side-card__title--sm {
  font-size: 18px;
}

.side-card__desc {
  font-family: "Onest", sans-serif;
  font-size: 14px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.side-card__footer {
  display: flex;
  justify-content: flex-start;
}

.side-card__circle {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #fff;
  color: #0a0f1e;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .landing-main__grid {
    grid-template-columns: 1fr;
  }

  .hero__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
