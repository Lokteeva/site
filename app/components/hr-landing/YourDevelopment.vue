<template>
  <section id="development" class="development">
    <UiKitLavaBlob class="development__bg" />

    <div v-reveal class="development__content fade-in">
      <!-- Декор: сердечко -->
      <img
        src="/image/hr/11.png"
        alt=""
        aria-hidden="true"
        class="development__deco development__deco--heart"
      />

      <!-- Декор: маленькая искра -->
      <img
        src="/image/hr/20.png"
        alt=""
        aria-hidden="true"
        class="development__deco development__deco--spark-small"
      />

      <!-- Декор: большая искра справа -->
      <img
        src="/image/hr/17.png"
        alt=""
        aria-hidden="true"
        class="development__deco development__deco--spark-big"
      />

      <p class="development__label">
        <svg class="svg18" aria-hidden="true">
          <use href="#icon-logo-small" />
        </svg>
        Твоё развитие начинается здесь
      </p>

      <h1 class="development__title">Создавай будущее</h1>
      <p class="development__title-grey">вместе с Centicore</p>

      <p class="development__subtitle">
        Присоединяйся к команде, где ценят экспертизу, поддерживают инициативу и
        открывают возможности для развития.
      </p>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
.development {
  padding: 200px var(--space-xl) 160px;
  display: flex;
  justify-content: center;
  overflow: hidden;
}

.development__bg {
  position: absolute;
  inset: 0;
}

/* ---------- Декор ---------- */
.development__deco {
  position: absolute;
  pointer-events: none;
  z-index: 0;
}

.development__deco--heart {
  top: -20%;
  left: 0;
  width: 50px;
  transform: rotate(-30deg);
}

.development__deco--spark-small {
  top: -50%;
  left: 50%;
  width: 24px;
  /* transform: rotate(10deg); */
}

.development__deco--spark-big {
  top: -20%;
  right: 0;
  width: 42px;
  transform: rotate(30deg);
}

/* ---------- Контент ---------- */
.development__content {
  position: relative;
  z-index: 1;
  text-align: center;
  max-width: 640px;
}

/* ---------- Метка ---------- */
.development__label {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  font-family: var(--font-neo);
  font-size: 18px;
  line-height: 22.4px;
  letter-spacing: -0.64px;
  color: var(--color-text-heading);
}

/* ---------- Заголовок ---------- */
/* Заголовок — Onest Bold по аналогии с text-h2 */
.development__title {
  font-family: var(--font-somic);
  font-weight: 700;
  font-size: clamp(36px, 5vw, 60px);
  color: var(--color-grey-900);
  margin: 0;
}

/* Подзаголовок — тот же кегль, но приглушённым цветом */
.development__title-grey {
  font-family: var(--font-somic);
  font-weight: 700;
  font-size: clamp(36px, 5vw, 60px);
  color: var(--color-text-body-subtle);
  margin: 0;
}

/* ---------- Подзаголовок ---------- */
.development__subtitle {
  margin: var(--space-md) auto 0;
  max-width: 675px;
  font-family: var(--font-somic);
  font-size: 16px;
  line-height: 22.4px;
  color: var(--color-gray-900);
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .development__title {
    font-size: 40px;
  }

  .development__deco--heart {
    left: 12%;
  }

  .development__deco--spark-big {
    right: 10%;
  }
}
</style>
