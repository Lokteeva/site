<template>
  <section id="main" class="landing-main">
    <div v-reveal class="landing-main__grid fade-in">
      <!-- Hero -->
      <div class="hero">
        <div class="hero__logo">
          <!-- <span class="hero__logo-name"
            >CENTIC<span class="hero__logo-orb">⊙</span>RE</span
          >
          <span class="hero__logo-sub">GROUP</span> -->
          <svg class="hero__cta-icon" width="580" aria-hidden="true">
              <use href="#icon-logo-white" />
            </svg>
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
          <UiKitButton variant="hero" uppercase>
            Подробнее
            <svg class="hero__cta-icon svg24" aria-hidden="true">
              <use href="#icon-arrow-up" />
            </svg>
          </UiKitButton>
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
            <UiKitButton to="/hr" variant="icon-white">
              <svg class="svg24" aria-hidden="true">
                <use href="#icon-arrow-up" />
              </svg>
            </UiKitButton>
            <img
              class="side-card__img"
              src="~/assets/img/megaphone.png"
              alt=""
              aria-hidden="true"
            />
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
  padding: 0 var(--space-xl);
  margin-top: 32px;
}

.landing-main__grid {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  margin-top: 70px;
}

/* ---------- Hero ---------- */
.hero {
  position: relative;
  border-radius: 16px;
  padding: 60px;
  margin-right: 10px;
  min-height: 640px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  color: var(--color-bg-white);
  overflow: hidden;
  background:
    radial-gradient(
      120% 90% at 20% 110%,
      var(--color-bg-brand) 0%,
      rgba(31, 80, 254, 0.55) 35%,
      rgba(31, 80, 254, 0) 65%
    ),
    radial-gradient(100% 80% at 80% 100%, #0a2fb8 0%, rgba(10, 47, 184, 0) 60%),
    linear-gradient(
      180deg,
      var(--color-gray-900) 0%,
      #071433 55%,
      #0a2fb8 100%
    );

  grid-column: 1 / 4;
}

.hero__logo {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-xs);
}

.hero__logo-name {
  font-family: var(--font-onest);
  font-size: 56px;
  font-weight: 700;
  letter-spacing: 0.06em;
}

.hero__logo-orb {
  display: inline-block;
  transform: translateY(-2px);
}

.hero__logo-sub {
  font-family: var(--font-onest);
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
  font-family: var(--font-onest);
  font-size: 40px;
  font-weight: 600;
  line-height: 1.15;
  text-transform: uppercase;
  margin: 0 0 var(--space-md) 0;
}

.hero__desc {
  font-family: var(--font-onest);
  font-size: 16px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.85);
  max-width: 480px;
  margin: 0;
}

/* ---------- Side column ---------- */
.side {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.side-card {
  flex: 1;
  border-radius: 16px;
  padding: 30px;
  background: var(--color-bg-brand);
  color: var(--color-bg-white);
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: var(--space-sm);
}

.side-card--feature {
  position: relative;
  flex: 1.4;
  background: linear-gradient(160deg, var(--color-bg-brand) 0%, #0a2fb8 100%);
}

.side-card__img {
  position: absolute;
  bottom: 0;
  right: 0;
  width: 140px;
  height: auto;
  pointer-events: none;
  z-index: 0;
}

.side-card__title {
  font-family: var(--font-onest);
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
  font-family: var(--font-onest);
  font-size: 14px;
  line-height: 1.5;
  color: rgba(255, 255, 255, 0.8);
  margin: 0;
}

.side-card__footer {
  display: flex;
  align-items: end;
  height: 140px;
}

@media (max-width: 1024px) {
  .landing-main__grid {
    grid-template-columns: 1fr;
  }

  .hero {
    margin-right: 0;
    margin-bottom: 10px;
  }

  .hero__logo {
    display: none;
  }

  .hero__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
