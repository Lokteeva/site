<template>
  <div class="colors">
    <section class="colors__section">
      <h2 class="colors__title">UI Colors</h2>
      <div class="colors__grid">
        <div
          v-for="(value, key) in colors"
          :key="key"
          class="color-card"
        >
          <div class="color-card__swatch" :style="{ backgroundColor: value }">
            <span class="color-card__hex">{{ value }}</span>
          </div>
          <div class="color-card__info">
            <div class="color-card__name">{{ key }}</div>
            <div class="color-card__value">{{ value }}</div>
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

.colors__title {
  font-family: 'Onest', sans-serif;
  font-size: 24px;
  font-weight: 500;
  color: #101828;
  margin: 0 0 1.5rem 0;
}

.colors__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1rem;
}

.color-card {
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  overflow: hidden;
  background: #fff;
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
  color: #101828;
}

.color-card__info {
  padding: 0.75rem 1rem;
  border-top: 1px solid #e5e7eb;
}

.color-card__name {
  font-family: 'Onest', sans-serif;
  font-size: 14px;
  font-weight: 600;
  color: #101828;
  margin-bottom: 0.25rem;
}

.color-card__value {
  font-family: 'Onest', sans-serif;
  font-size: 12px;
  color: #6A7282;
}
</style>
