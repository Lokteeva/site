<template>
  <div class="colors">
    <section class="colors__section">
      <h2 class="text-h4 text-heading">UI Colors</h2>
      <div class="colors__grid">
        <div
          v-for="(value, key) in colors"
          :key="key"
          class="card color-card"
        >
          <div class="color-card__swatch" :style="{ backgroundColor: value }">
            <span class="color-card__hex text-heading">{{ value }}</span>
          </div>
          <div class="color-card__info">
            <div class="color-card__name text-heading">{{ key }}</div>
            <div class="color-card__value text-body-subtle">{{ value }}</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { uiColors } from '~/components/ui-kit/tokens/colors'

const colors = uiColors
</script>

<style scoped>
.colors__section {
  margin-bottom: 3rem;
}

.colors__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}

.color-card__swatch {
  height: 120px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: 0.5rem;
  position: relative;
}

.color-card__hex {
  font-family: 'Onest', sans-serif;
  font-size: 12px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.9);
  padding: 2px 8px;
  border-radius: 4px;
}

.color-card__info {
  padding: 0.75rem 1rem;
  border-top: 1px solid #E5E7EB;
}

.color-card__name {
  font-family: 'Onest', sans-serif;
  font-size: 14px;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.color-card__value {
  font-family: 'Onest', sans-serif;
  font-size: 12px;
}
</style>
