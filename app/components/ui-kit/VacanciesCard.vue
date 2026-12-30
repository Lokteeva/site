<template>
  <NuxtLink :to="`/hr/vacancies/${id}`" class="vacancy">
    <div class="vacancy__body">
      <span class="vacancy__title">{{ title }}</span>
      <ul class="vacancy__tags">
        <li v-for="tag in tags" :key="tag">{{ tag }}</li>
      </ul>
    </div>
    <span class="vacancy__arrow">
      <svg class="svg16" aria-hidden="true" style="transform: rotate(-90deg)">
        <use href="#icon-arrow-down"/>
      </svg>
    </span>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  id: string | number;
  title: string;
  tags: string[];
}>();
</script>

<style scoped>
.vacancy {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: var(--space-md) 0;
  border-bottom: 1px solid var(--color-border-default);
}

.vacancy__body {
  min-width: 0;
}

.vacancy__title {
  font-family: var(--font-onest);
  font-size: 22px;
  font-weight: 500;
  color: var(--color-text-heading);
  transition: color 0.2s;
}

.vacancy:hover .vacancy__title {
  color: var(--color-bg-brand);
}

.vacancy__tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 10px;
  list-style: none;
}

.vacancy__tags li {
  padding: 6px 10px;
  border-radius: var(--radius-pill);
  background: var(--color-E5EFF9);
  font-family: var(--font-onest);
  font-size: 10px;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.05em;
  color: var(--color-card-graphite);
}

.vacancy__arrow {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 40px;
  height: 40px;
  border-radius: 50%;
  background: #11192b;
  color: var(--color-bg-white);
  flex-shrink: 0;
  transition: background 0.2s;
}

.vacancy:hover .vacancy__arrow {
  background: linear-gradient(180deg, #11192b 30%, #1f50fe 100%);
}

@media (max-width: 900px) {
  .vacancy__title {
    font-size: 18px;
    line-height: 1.25;
  }

  .vacancy__tags li {
    font-size: 10px;
    padding: 6px 10px;
  }
}
</style>
