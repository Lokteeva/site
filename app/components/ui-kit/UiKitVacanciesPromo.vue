<template>
  <div class="vacancy-promo">
    <img
      class="vacancy-promo__image"
      src="/image/hr/25.png"
      alt=""
      aria-hidden="true"
    />

    <div class="vacancy-promo__body">
      <h3 class="vacancy-promo__title">Не нашли<br />подходящую<br />вакансию?</h3>
      <p class="vacancy-promo__text">
        Отправьте резюме — мы предложим роль под ваш опыт.
      </p>
      <UiKitButton variant="hero" size="sm" to="#form">
        Отправить резюме
        <svg class="svg16" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
    </div>
  </div>
</template>

<style scoped>
.vacancy-promo {
  position: relative;
  padding: 24px;
  border-radius: var(--radius-xl);
  background:
    radial-gradient(90% 80% at 80% 20%, rgba(37, 80, 254, 0.9), transparent 65%),
    #11192b;
  color: var(--color-bg-white);
  overflow: hidden;
}

.vacancy-promo__image {
  position: absolute;
  top: 0;
  right: 0;
  width: 150px;
  height: 150px;
  object-fit: cover;
  pointer-events: none;
}

.vacancy-promo__title {
  font-family: var(--font-somic);
  font-size: 24px;
  font-weight: 500;
  line-height: 1.2;
}

.vacancy-promo__text {
  margin: 14px 0;
  font-family: var(--font-somic);
  font-size: 14px;
  line-height: 1.4;
  color: rgba(255, 255, 255, 0.75);
  max-width: 70%;
}

@media (max-width: 900px) {
  .vacancy-promo {
    padding: 24px;
  }

  .vacancy-promo__image {
    width: 45%;
    height: auto;
    top: 8%;
  }

  .vacancy-promo__body {
    max-width: 60%;
  }

  .vacancy-promo__text {
    max-width: 100%;
  }
}
</style>
