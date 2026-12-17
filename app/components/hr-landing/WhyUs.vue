<template>
  <section id="why-us" class="why-us">
    <UiKitHrTitleBlock
      v-reveal
      class="fade-in"
      top-text="Почему выбирают нас"
      title="Больше возможностей"
      subtitle="для твоего развития"
    />

    <div class="why-us__layout">
      <div class="why-us__list">
        <article
          v-for="(item, i) in items"
          :key="item.num"
          v-reveal
          class="why-us__card fade-in"
          role="button"
          tabindex="0"
          :aria-pressed="i === activeIndex"
          @mouseenter="activeIndex = i"
          @keydown.enter="activeIndex = i"
        >
          <!-- Фото, «выезжающее» из-за карточки как из папки -->
          <img
            :src="item.img"
            alt=""
            class="why-us__peek"
            loading="lazy"
            aria-hidden="true"
          />

          <!-- Белая «обложка» папки -->
          <div class="why-us__face">
            <div class="why-us__text">
              <h3 class="why-us__title">{{ item.title }}</h3>
              <p class="why-us__desc">{{ item.desc }}</p>
            </div>
            <span class="why-us__num">{{ item.num }}</span>
          </div>
        </article>
      </div>

      <!-- Фото справа: все кадры лежат стопкой, активный — видимый -->
      <div
        v-reveal
        class="why-us__media fade-in"
        :style="{ '--reveal-delay': '150ms' }"
      >
        <img
          v-for="(item, i) in items"
          :key="item.num"
          :src="item.img"
          :alt="item.title"
          class="why-us__img"
          :class="{ 'is-active': i === activeIndex }"
          loading="lazy"
        />
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const activeIndex = ref(0);

const items = [
  {
    num: "001",
    title: "Профессиональный рост",
    desc: "Развитие экспертизы и освоение новых технологий",
    img: "/image/img/1.jpg",
  },
  {
    num: "002",
    title: "Масштабные проекты",
    desc: "Участие в интересных задачах для крупных компаний",
    img: "/image/img/2.jpg",
  },
  {
    num: "003",
    title: "Сильное окружение",
    desc: "Обмен опытом с профессионалами",
    img: "/image/img/3.jpg",
  },
  {
    num: "006",
    title: "Внутренние возможности",
    desc: "Участие в жизни компании, инициативах и профессиональных сообществах",
    img: "/image/img/4.jpg",
  },
];
</script>

<style scoped>
.why-us {
  padding: 120px var(--space-xl) 0;
}

/* ---------- Две колонки: список карточек + фото ---------- */
.why-us__layout {
  display: grid;
  grid-template-columns: 1fr 26%;
  gap: var(--space-sm);
  align-items: stretch;
  padding-top: 64px;
}

/* ---------- Стопка карточек ---------- */
.why-us__list {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  overflow: visible;
}

/* ---------- Карточка-«папка» ---------- */
.why-us__card {
  position: relative;
  flex: 1;
  cursor: pointer;
  perspective: 800px;
  outline: none;
  z-index: 2;
}

.why-us__card:focus-visible .why-us__face {
  box-shadow: 0 0 0 2px var(--color-bg-brand);
}

.why-us__face {
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xs);
  height: 100%;
  padding: var(--space-md);
  background: var(--color-bg-white);
  border-radius: var(--radius-lg);
  box-shadow: 0 2px 12px rgba(16, 24, 40, 0.04);
  transform-origin: 50% 100%;
  transition:
    transform 0.45s cubic-bezier(0.22, 0.8, 0.24, 1),
    box-shadow 0.45s ease;
}

/* фото, которое откидывается назад за обложкой */
.why-us__peek {
  position: absolute;
  inset: 0;
  z-index: 0;
  width: 100%;
  height: 100%;
  border-radius: var(--radius-lg);
  object-fit: fill;
  transform-origin: 50% 100%;
  transform: rotateX(0deg);
  opacity: 0;
  pointer-events: none;
  transition:
    transform 0.45s cubic-bezier(0.22, 0.8, 0.24, 1),
    opacity 0.3s ease;
  box-shadow: 0 10px 30px rgba(16, 24, 40, 0.18);
}

/* эффект «приоткрытой папки» — только при наведении и фокусе */
.why-us__card:hover .why-us__peek,
.why-us__card:focus-visible .why-us__peek {
  opacity: 1;
  transform: rotateX(-10deg) translateY(-7px);
}

.why-us__card:hover .why-us__face,
.why-us__card:focus-visible .why-us__face {
  transform: rotateX(-20deg) translateY(1px);
  box-shadow: 0 8px 26px rgba(16, 24, 40, 0.12);
}

.why-us__text {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.why-us__title {
  font-family: var(--font-onest);
  font-weight: 700;
  font-size: 28px;
  line-height: 1.15;
  letter-spacing: -0.015em;
  color: var(--color-text-heading);
  transition: color 0.3s ease;
}

.why-us__card:hover .why-us__title {
  color: var(--color-bg-brand);
}

.why-us__desc {
  font-family: var(--font-onest);
  font-size: 16px;
  line-height: 1.5;
  color: var(--color-text-body);
}

.why-us__num {
  font-family: var(--font-neo);
  font-size: 16px;
  color: var(--color-bg-brand);
  flex-shrink: 0;
}

/* ---------- Фото справа ---------- */
.why-us__media {
  position: relative;
  height: 100%;
  overflow: hidden;
  border-radius: var(--radius-lg);
  background: var(--color-bg-surface, #eef2f6);
}

.why-us__img {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  opacity: 0;
  transform: scale(1.04);
  transition:
    opacity 0.5s ease,
    transform 0.6s ease;
}

.why-us__img.is-active {
  opacity: 1;
  transform: scale(1);
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .why-us {
    padding: 56px var(--space-xl) 0;
  }

  .why-us__layout {
    grid-template-columns: 1fr;
    padding-top: 24px;
    gap: 0;
  }

  .why-us__media {
    order: -1;
    height: 300px;
    width: 100%;
    background: none;
  }

  .why-us__card {
    flex: none;
    perspective: none;
  }

  .why-us__peek {
    display: none;
  }

  .why-us__face {
    display: grid;
    grid-template-columns: 1fr auto;
    grid-template-areas:
      "title num"
      "desc  desc";
    align-items: start;
    gap: var(--space-xs);
    height: auto;
    padding: var(--space-md) 0;
    background: none;
    border-radius: 0;
    box-shadow: none;
    transform: none !important;
    transition: none;
  }

  /* разделители: над первым пунктом (под фото) и между пунктами */
  .why-us__card + .why-us__card .why-us__face,
  .why-us__list .why-us__card:first-child .why-us__face {
    border-top: 1px solid rgba(16, 24, 40, 0.1);
  }

  .why-us__text {
    display: contents; /* title и desc раскладываются по зонам face */
  }

  .why-us__title {
    grid-area: title;
    font-size: 18px;
    font-weight: 500;
    line-height: 1.2;
    align-self: center;
  }

  .why-us__num {
    grid-area: num;
    align-self: center;
    font-size: 12px;
  }

  .why-us__desc {
    grid-area: desc;
    font-size: 14px;
    line-height: 1.5;
  }

  .why-us__list {
    gap: 0;
    margin-top: 24px;
  }
}
</style>
