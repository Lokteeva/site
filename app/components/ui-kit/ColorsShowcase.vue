<template>
  <div class="colors">
    <section class="colors__section">
      <h2 class="text-h4 text-heading">UI Colors</h2>
      <div class="colors__grid">
        <div
          v-for="color in colorList"
          :key="color.key"
          class="card color-card"
        >
          <div class="color-card__swatch" :style="{ backgroundColor: `var(--color-${color.var})` }">
            <span class="color-card__hex text-heading">{{ color.value }}</span>
          </div>
          <div class="color-card__info">
            <div class="color-card__name text-heading">{{ color.label }}</div>
            <div class="color-card__value text-body-subtle">var(--color-{{ color.var }})</div>
          </div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
const colorList = [
  { key: 'textHeading', var: 'text-heading', label: 'textHeading', value: '#101828' },
  { key: 'textBody', var: 'text-body', label: 'textBody', value: '#4A5565' },
  { key: 'textBodySubtle', var: 'text-body-subtle', label: 'textBodySubtle', value: '#6A7282' },
  { key: 'bgBrand', var: 'bg-brand', label: 'bgBrand', value: '#1F50FE' },
  { key: 'orange500', var: 'orange-500', label: 'orange500', value: '#FF5A1F' },
  { key: 'gray900', var: 'gray-900', label: 'gray900', value: '#101828' },
  { key: 'bgWhite', var: 'bg-white', label: 'bgWhite', value: '#FFFFFF' },
  { key: 'borderDefault', var: 'border-default', label: 'borderDefault', value: '#E5E7EB' },
  { key: 'cardGraphite', var: 'card-graphite', label: 'cardGraphite', value: '#5D5D5D' },
  { key: 'cardGray', var: 'card-gray', label: 'cardGray', value: '#797979' },
  { key: 'bgNeutralSecondarySoft', var: 'bg-neutral-soft', label: 'bgNeutralSecondarySoft', value: '#F9FAFB' },
]
</script>

<style scoped>
.colors__section {
  margin-bottom: var(--space-xl);
}

.colors__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: var(--space-md);
}

.color-card__swatch {
  height: 120px;
  display: flex;
  align-items: flex-end;
  justify-content: center;
  padding: var(--space-xs);
  position: relative;
}

.color-card__hex {
  font-family: var(--font-heading);
  font-size: 12px;
  font-weight: 700;
  background: rgba(255, 255, 255, 0.9);
  padding: 2px 8px;
  border-radius: 4px;
}

.color-card__info {
  padding: var(--space-sm) var(--space-md);
  border-top: 1px solid var(--color-border-default);
}

.color-card__name {
  font-family: var(--font-heading);
  font-size: 14px;
  font-weight: 600;
  margin-bottom: var(--space-xs);
}

.color-card__value {
  font-family: var(--font-heading);
  font-size: 12px;
}
</style>
