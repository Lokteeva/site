<template>
  <section id="outside" class="outside mt-120">
    <div class="outside__container">
      <UiKitHrTitleBlock
        v-reveal
        class="fade-in"
        top-text="Работаем / общаемся / создаём"
        title="Centicore Group "
        subtitle="за пределами рабочих задач"
        button-text="Подробнее"
        button-href="/outside"
      />

      <!-- Верхний ряд: крупное фото слева, поменьше справа -->
      <div class="outside__top mt-64">
        <figure v-reveal class="outside__item outside__item--sport fade-in">
          <img
            src="/image/img/2.jpg"
            alt="Спортивные активности"
            class="outside__img"
            loading="lazy"
          />
          <figcaption class="outside__caption">
            <h3 class="outside__title">Спортивные активности</h3>
            <span class="outside__city">Москва</span>
          </figcaption>
        </figure>

        <figure
          v-reveal
          class="outside__item outside__item--events fade-in"
          :style="{ '--reveal-delay': '150ms' }"
        >
          <img
            src="/image/img/3.jpg"
            alt="Корпоративные мероприятия"
            class="outside__img"
            loading="lazy"
          />
          <figcaption class="outside__caption">
            <h3 class="outside__title">Корпоративные мероприятия</h3>
            <span class="outside__city">Москва</span>
          </figcaption>
        </figure>
      </div>

      <!-- Нижний ряд: фото по центру с оранжевым значком -->
      <div class="outside__bottom mt-64">
        <div
          v-reveal
          class="outside__badge fade-in"
          :style="{ '--reveal-delay': '200ms' }"
          aria-hidden="true"
        >
          <svg class="outside__badge-icon">
            <use href="#icon-mark-7" />
          </svg>
        </div>

        <figure v-reveal class="outside__item outside__item--social fade-in">
          <img
            src="/image/img/4.jpg"
            alt="Социальные и благотворительные проекты"
            class="outside__img"
            loading="lazy"
          />
          <figcaption class="outside__caption">
            <h3 class="outside__title outside__title--two-lines">
              Социальные<br />и благотворительные проекты
            </h3>
            <span class="outside__city">Москва</span>
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts"></script>

<style scoped>
.outside {
  padding: 0 var(--space-xl);
  background-image: url("/image/bg/bg2.png");
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
}

.outside__container {
  max-width: 1440px;
  margin-inline: auto;
  padding: 0 var(--space-xl);
}

@media (min-width: 1500px) {
  .outside {
    background-size: auto;
  }
}

/* ---------- Верхний ряд ---------- */
.outside__top {
  display: grid;
  grid-template-columns: 1.5fr 1fr;
  gap: var(--space-lg);
  align-items: start;
}

/* ---------- Нижний ряд: центрированный блок ---------- */
.outside__bottom {
  position: relative;
  max-width: 620px;
  margin-left: auto;
  margin-right: auto;
}

/* ---------- Фото и подписи ---------- */
.outside__item {
  margin: 0;
}

.outside__img {
  width: 100%;
  border-radius: var(--radius-xxxl);
  object-fit: cover;
  display: block;
}

.outside__item--sport .outside__img {
  aspect-ratio: 16 / 9;
}

.outside__item--events .outside__img {
  aspect-ratio: 16 / 9;
}

.outside__item--social .outside__img {
  aspect-ratio: 16 / 9;
}

.outside__caption {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-md);
  margin-top: var(--space-md);
}

.outside__title {
  font-family: var(--font-somic);
  font-weight: 400;
  font-size: 32px;
  line-height: 120%;
  letter-spacing: -1.11px;
  color: var(--color-gray-900);
  max-width: 590px;
}

.outside__city {
  font-family: var(--font-somic);
  font-size: 16px;
  text-transform: uppercase;
  letter-spacing: 0;
  color: var(--color-card-graphite);
  white-space: nowrap;
  margin-top: 6px;
}

/* ---------- Оранжевый значок ---------- */
.outside__badge {
  position: absolute;
  top: -90px;
  right: -90px;
  z-index: 1;
  width: 191px;
  height: 191px;
  pointer-events: none;
}

.outside__badge-icon {
  width: 100%;
  height: 100%;
  display: block;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .outside__top {
    grid-template-columns: 1fr;
    gap: var(--space-xxl);
  }

  .outside__bottom {
    max-width: 100%;
  }

  .outside__badge {
    display: none;
  }

  .outside__title {
    font-size: 20px;
  }
}
</style>
