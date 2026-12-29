<template>
  <article class="benefit-card">
    <span class="benefit-card__num text-neo-14 text-brand" aria-hidden="true">
      {{ formattedIndex }}
    </span>

    <h3 class="benefit-card__title text-somic-24">{{ title }}</h3>
    <p class="benefit-card__text text-somic-16">{{ text }}</p>
  </article>
</template>

<script setup lang="ts">
const props = defineProps<{
  index: number;
  title: string;
  text: string;
}>();

const formattedIndex = computed(() => String(props.index).padStart(2, "0"));
</script>

<style scoped>
.benefit-card {
  display: flex;
  flex-direction: column;
  height: 100%;
  padding: 24px;
  background: var(--color-bg-white);
  border-radius: var(--radius-lg);
}

.benefit-card__num {
  align-self: flex-start;
  margin-bottom: auto;
}

.benefit-card__title {
  color: var(--color-text-heading);
  margin: 0 0 8px;
}

.benefit-card__text {
  color: var(--color-text-body);
  margin: 0;
}
</style>
