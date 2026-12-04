<template>
  <div class="icons">
    <section class="icons__section">
      <h2 class="text-h4 text-heading">SVG-иконки</h2>
      <div class="icons__grid">
        <div
          v-for="name in iconNames"
          :key="name"
          class="card icon-card"
        >
          <svg class="icon-card__svg" viewBox="0 0 24 24">
            <use :href="`#icon-${name}`" />
          </svg>
          <div class="icon-card__name text-body-subtle">{{ name }}</div>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup lang="ts">
import { iconsSprite, iconNames } from '~/components/ui-kit/tokens/icons'

onMounted(() => {
  const container = document.createElement('div')
  container.innerHTML = iconsSprite
  document.body.appendChild(container)
})
</script>

<style scoped>
.icons__section {
  margin-bottom: 3rem;
}

.icons__grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(120px, 1fr));
  gap: 1rem;
}

.icon-card {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.75rem;
  padding: 1.5rem;
  transition: box-shadow 0.15s;
}

.icon-card:hover {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.08);
}

.icon-card__svg {
  width: 32px;
  height: 32px;
  color: #101828;
}

.icon-card__name {
  font-family: 'Onest', sans-serif;
  font-size: 12px;
  text-align: center;
  word-break: break-word;
}
</style>
