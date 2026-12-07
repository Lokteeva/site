<template>
  <section id="career" class="landing-section landing-section--alt">
    <div v-reveal class="landing-section__inner fade-in">
      <div class="career__header">
        <h2 class="text-h2 text-heading">Люди — главный капитал компании</h2>
        <p class="text-body text-body-subtle" style="max-width: 800px;">
          Мы верим в то, что сильная компания строится не за счет контроля, а вокруг доверия, компетентности и совместного развития.
        </p>
        <a href="/careers" class="btn btn-outline">
          Карьера Centicore
          <span class="icon-arrow"></span>
        </a>
      </div>

      <!-- Видео-баннер с командой -->
      <div class="career__hero">
        <div class="career__hero-overlay"></div>
        <!-- <video class="career__hero-video" playsinline muted loop poster="/assets/career-poster.jpg"
        >
          <source src="/assets/career-hero.mp4" type="video/mp4">
        </video> -->
       
        <button class="career__play-btn" aria-label="Воспроизвести видео">
          <span class="icon-play"></span>
        </button>
      </div>

      <!-- Блок вакансий -->
      <div class="career__vacancies">
        <div class="career__vacancies-meta">
          <span class="text-body text-body-subtle">Сейчас открыто:</span>
          <span class="text-heading text-h4" style="color: var(--color-primary);">32 вакансии</span>
        </div>

        <div class="career__cards">
          <div v-for="job in jobs" :key="job.id" v-reveal class="career__card fade-in">
            <div class="career__card-header">
              <h4 class="text-h4 text-heading">{{ job.title }}</h4>
              <span class="icon-arrow-up"></span>
            </div>
            <div class="career__card-details">
              <div v-for="detail in job.details" :key="detail.label" class="career__detail-row">
                <span class="text-body text-body-subtle">{{ detail.label }}</span>
                <span class="text-body">{{ detail.value }}</span>
              </div>
            </div>
            <div class="career__card-tags">
              <span v-for="tag in job.tags" :key="tag" class="tag">{{ tag }}</span>
            </div>
          </div>
        </div>

        <div class="career__actions">
          <a href="/vacancies" class="btn btn-primary">Все вакансии</a>
          <button class="btn btn-icon" aria-label="Предыдущая страница">
            <span class="icon-arrow-left"></span>
          </button>
          <button class="btn btn-icon" aria-label="Следующая страница">
            <span class="icon-arrow-right"></span>
          </button>
        </div>
      </div>
    </div>
  </section>
</template>

<script setup lang="ts">
const stats = [
  { value: '100%', label: 'Внимательность' },
  { value: '80%', label: 'Коммуникабельность' },
  { value: '90%', label: 'Системность' },
  { value: '99%', label: 'Интеллект' },
  { value: '100%', label: 'Управление' }
]

const jobs = [
  {
    id: 1,
    title: 'Android-разработчик',
    details: [
      { label: 'Опыт', value: 'от 3 лет' },
      { label: 'График', value: 'Полная занятость' },
      { label: 'Локация', value: 'Удалённо' }
    ],
    tags: ['Android SDK', 'Clean Architecture']
  },
  {
    id: 2,
    title: 'Системный аналитик',
    details: [
      { label: 'Опыт', value: 'от 3 лет' },
      { label: 'Уровень', value: 'Middle / Middle+' },
      { label: 'Формат работы', value: 'Удалённо, РФ / РБ' }
    ],
    tags: ['BPMN', 'UML', 'Agile']
  },
  {
    id: 3,
    title: 'Системный аналитик',
    details: [
      { label: 'Опыт', value: 'от 3 лет' },
      { label: 'Уровень', value: 'Middle / Middle+' },
      { label: 'Формат работы', value: 'Удалённо, РФ / РБ' }
    ],
    tags: ['BPMN', 'UML', 'Agile']
  }
]
</script>

<style scoped>
.career__header {
  margin-top: var(--space-lg);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.career__header .btn {
  width: fit-content;
  padding: var(--space-sm) var(--space-md);
}

.career__hero {
  position: relative;
  margin-top: var(--space-xl);
  border-radius: 16px;
  overflow: hidden;
  aspect-ratio: 16/9;
}

.career__hero-video {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.career__hero-overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(180deg, rgba(15, 23, 42, 0.6) 0%, rgba(15, 23, 42, 0.8) 100%);
}

.career__hero-content {
  position: relative;
  z-index: 1;
  padding: var(--space-xl);
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: var(--space-md);
}

.career__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: var(--space-sm);
  margin-bottom: var(--space-md);
}

.career__stat-item {
  text-align: center;
}

.career__stat-value {
  display: block;
  font-weight: 700;
  font-size: 1.25rem;
  color: #fff;
}

.career__stat-label {
  font-size: 0.75rem;
  color: rgba(255, 255, 255, 0.7);
  text-transform: uppercase;
  letter-spacing: 0.05em;
}

.career__play-btn {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 64px;
  height: 64px;
  border-radius: 50%;
  background: rgba(255, 255, 255, 0.12);
  backdrop-filter: blur(8px);
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  z-index: 2;
}

.career__vacancies {
  margin-top: var(--space-xl);
}

.career__vacancies-meta {
  display: flex;
  align-items: baseline;
  gap: var(--space-sm);
  margin-bottom: var(--space-md);
}

.career__cards {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: var(--space-md);
  margin-bottom: var(--space-xl);
}

.career__card {
  background: #fff;
  border-radius: 12px;
  padding: var(--space-md);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.04);
  display: flex;
  flex-direction: column;
  gap: var(--space-md);
}

.career__card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.career__card-details {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
}

.career__detail-row {
  display: flex;
  justify-content: space-between;
  font-size: 0.875rem;
}

.career__card-tags {
  display: flex;
  flex-wrap: wrap;
  gap: var(--space-xs);
  margin-top: auto;
}

.career__card-tags .tag {
  padding: 4px 8px;
  background: #f5f5f5;
  border-radius: 6px;
  font-size: 0.75rem;
  color: var(--color-text-secondary);
}

.career__actions {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.career__actions .btn-icon {
  width: 40px;
  height: 40px;
  border-radius: 8px;
  background: #f5f5f5;
  border: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-text-primary);
}

@media (max-width: 768px) {
  .career__hero-content {
    padding: var(--space-md);
  }

  .career__stats {
    grid-template-columns: repeat(5, 1fr);
  }

  .career__cards {
    grid-template-columns: 1fr;
  }
}
</style>
