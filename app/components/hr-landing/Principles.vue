<template>
  <section id="principles" class="principles mt-120">
    <UiKitHrTitleBlock
      v-reveal
      class="fade-in"
      top-text="Принципы"
      title="Наши ценности"
      subtitle="- основа каждого решения"
      icon="icon-mark-2"
      animation="rotate"
      button-text="Подробнее"
      button-href="/principles"
    />

    <div class="values mt-120">
      <div
        v-for="(item, i) in items"
        :key="item.num"
        v-reveal
        class="values__col fade-in"
        :style="{ '--stagger': i, '--reveal-delay': `${i * 30}ms` }"
      >
        <span class="values__num">{{ item.num }}</span>

        <div class="values__card">
          <img
            :src="item.image"
            :alt="item.title"
            class="values__img"
            loading="lazy"
          />
        </div>

        <h3 class="values__title">{{ item.title }}</h3>
        <p class="values__text">{{ item.text }}</p>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const items = [
  {
    num: "001",
    image: "/image/hr/12-1.png",
    title: "Забота",
    text: "Забота — внимание к людям, их потребностям и благополучию",
  },
  {
    num: "002",
    image: "/image/hr/13.png",
    title: "Уважение",
    text: "Доверие, открытость и признание вклада каждого",
  },
  {
    num: "003",
    image: "/image/hr/18-1.png",
    title: "Инновации",
    text: "Интерес к новым технологиям и нестандартным решениям",
  },
  {
    num: "004",
    image: "/image/hr/22-1.png",
    title: "Развитие",
    text: "Постоянное движение вперёд и стремление становиться лучше",
  },
];
</script>

<style scoped>
.principles {
  padding: 0 var(--space-xl);
}

/* ---------- Ценности: 4 колонки со ступенчатым смещением ---------- */
.values {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-xs);
}

.values__col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  /* ступенька: каждая следующая колонка ниже предыдущей */
  margin-top: calc(var(--stagger) * 48px);
}

.values__num {
  font-family: var(--font-neo);
  font-size: 18px;
  color: var(--color-text-body-subtle);
  margin-bottom: var(--space-xs);
}

.values__card {
  width: 100%;
  aspect-ratio: 26 / 33;
  background: var(--color-bg-white);
  border-radius: var(--radius-lg);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 10%;
  box-shadow: 0 2px 12px rgba(16, 24, 40, 0.04);
}

.values__img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
}

.values__title {
  margin-top: var(--space-md);
  font-family: var(--font-somic);
  font-weight: 700;
  font-size: 32px;
  line-height: 1.15;
  color: var(--color-text-heading);
}

.values__text {
  margin-top: var(--space-xs);
  font-family: var(--font-somic);
  font-size: 18px;
  line-height: 1.5;
  color: var(--color-text-body);
  max-width: 250px;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .values {
    grid-template-columns: 1fr;
    gap: var(--space-sm);
  }

  .values__col {
    margin-top: 0;
    display: block;
    position: relative;
    background: var(--color-bg-neutral-soft);
    border-radius: var(--radius-lg);
    padding: var(--space-md);
    box-shadow: 0 2px 12px rgba(16, 24, 40, 0.04);
  }

  .values__num {
    font-size: 12px;
    margin-bottom: var(--space-xs);
  }

  .values__card {
    aspect-ratio: auto;
    background: none;
    padding: 0;
    box-shadow: none;
    display: block;
  }

  .values__img {
    position: absolute;
    right: var(--space-md);
    top: 50%;
    transform: translateY(-50%);
    width: 10%;
    max-width: none;
    max-height: none;
    height: auto;
    object-fit: contain;
  }

  .values__title {
    margin-top: var(--space-sm);
    font-size: 20px;
  }

  .values__text {
    font-size: 14px;
    line-height: 1.5;
    max-width: none;
    padding-right: 35%;
  }

  @media (max-width: 920px) {
    .values__img {
      width: 13%;
    }
  }

  @media (max-width: 740px) {
    .values__img {
      width: 20%;
    }
  }

  @media (max-width: 500px) {
    .values__img {
      width: 30%;
    }
  }
}
</style>
