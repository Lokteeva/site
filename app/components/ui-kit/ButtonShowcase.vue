<template>
  <div class="buttons-demo">
    <UiKitButton variant="ghost" to="/site-a">
      Подробнее
      <svg class="hero__cta-icon svg24" aria-hidden="true">
        <use href="#icon-arrow-up" />
      </svg>
    </UiKitButton>

    <!-- Только иконка без фона-->
    <UiKitButton variant="icon">
      <svg class="hero__cta-icon svg24" aria-hidden="true">
        <use href="#icon-arrow-up" />
      </svg>
    </UiKitButton>

    <!-- Только иконка с фоном-->
    <UiKitButton to="/site-a" variant="icon-white">
      <svg class="svg24" aria-hidden="true">
        <use href="#icon-arrow-up" />
      </svg>
    </UiKitButton>

    <!-- Только текст -->
    <UiKitButton variant="primary">Все вакансии</UiKitButton>

    <!-- С обводкой -->
    <UiKitButton variant="outline">Подробнее</UiKitButton>

    <!-- Белая (для тёмных фонов) -->
    <UiKitButton variant="hero">
      Подробнее
      <svg class="hero__cta-icon svg24" aria-hidden="true">
        <use href="#icon-arrow-up" />
      </svg>
    </UiKitButton>
  </div>
</template>

<style scoped>
.buttons-demo {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
  gap: var(--space-md);
}

.buttons-demo__item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-sm);
  padding: var(--space-md);
  background: var(--color-bg-neutral-soft);
  border-radius: 12px;
}

.buttons-demo__item span {
  font-size: 12px;
  color: var(--color-text-body-subtle);
}
</style>
