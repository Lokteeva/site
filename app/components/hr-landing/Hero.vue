<script setup lang="ts">
interface Card {
  id: number
  title: string
  tag: string
  image: string
}

const cards: Card[] = [
  { id: 1, title: 'Analytics', tag: 'Real-time', image: '/image/img/1.jpg' },
  { id: 2, title: 'Automation', tag: 'AI-driven', image: '/image/img/2.jpg' },
  { id: 3, title: 'Security', tag: 'Enterprise', image: '/image/img/3.jpg' },
  { id: 4, title: 'Workflows', tag: 'Seamless', image: '/image/img/4.jpg' },
  { id: 5, title: 'Integrations', tag: '200+ Apps', image: '/image/img/5.jpg' },
]
</script>

<template>
  <main class="page">
    <UiKitAnimatedBackground />

    <section class="hero">
      <h1 class="hero__title">Заголовок вашего продукта</h1>
      <p class="hero__subtitle">
        Подзаголовок с описанием ключевой ценности платформы.
      </p>

      <div class="hero__carousel">
        <UiKitImageCarousel :duration="25">
          <div v-for="card in cards" :key="card.id" class="card">
            <img
              :src="card.image"
              alt=""
              aria-hidden="true"
              class="card__image"
              loading="lazy"
            />
            <div class="card__glass" />

            <span class="card__tag">{{ card.tag }}</span>
            <h3 class="card__title">{{ card.title }}</h3>
          </div>
        </UiKitImageCarousel>
      </div>
    </section>
  </main>
</template>

<style scoped>
.page {
  position: relative;
  isolation: isolate;
  min-height: 100vh;
  overflow-x: hidden;
  color: #0f172a;
}

.hero {
  display: flex;
  max-width: 72rem;
  margin: 0 auto;
  padding: 7rem 1rem 4rem;
  flex-direction: column;
  align-items: center;
  text-align: center;
}

.hero__title {
  max-width: 48rem;
  font-size: 3.75rem;
  font-weight: 600;
  letter-spacing: -0.025em;
  line-height: 1.1;
}

.hero__subtitle {
  margin-top: 1.5rem;
  max-width: 36rem;
  font-size: 1.125rem;
  color: #475569;
}

.hero__carousel {
  margin-top: 3.5rem;
  width: 100%;
}

/* Карточка со стеклом поверх картинки */
.card {
  position: relative;
  display: flex;
  height: 11rem;
  width: 18rem;
  flex-direction: column;
  justify-content: space-between;
  padding: 1.5rem;
  overflow: hidden;
  border: 1px solid rgba(255, 255, 255, 0.6);
  border-radius: 1rem;
  text-align: left;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
  transition: transform 0.3s ease;
}

.card:hover {
  transform: translateY(-4px);
}

.card__image {
  position: absolute;
  inset: 0;
  height: 100%;
  width: 100%;
  object-fit: cover;
}

.card__glass {
  position: absolute;
  inset: 0;
  background: rgba(255, 255, 255, 0.6);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
}

.card__tag {
  position: relative;
  width: fit-content;
  padding: 0.25rem 0.75rem;
  border-radius: 9999px;
  background: rgba(255, 255, 255, 0.7);
  font-size: 0.75rem;
  font-weight: 500;
  color: #2563eb;
}

.card__title {
  position: relative;
  font-size: 1.25rem;
  font-weight: 500;
  color: #0f172a;
}

/* Планшеты и меньше */
@media (max-width: 768px) {
  .hero__title {
    font-size: 2.5rem;
  }
}
</style>
