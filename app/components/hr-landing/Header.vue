<template>
  <header class="header">
    <div class="header__container">
      <svg width="172" height="48" aria-hidden="true">
        <use href="#icon-logo" />
      </svg>

      <nav class="header__nav">
        <span class="text-caption">Главная</span>
        <span class="text-caption gap-4 align-items-center">
          О нас
          <svg class="svg16" aria-hidden="true">
            <use href="#icon-down" />
          </svg>
        </span>
        <span class="text-caption gap-4 align-items-center"
          >Карьера
          <svg class="svg16" aria-hidden="true">
            <use href="#icon-down" />
          </svg>
        </span>
        <span class="text-caption">События</span>
        <span class="text-caption gap-4 align-items-center">
          Cenricore Group
          <svg class="svg16" aria-hidden="true">
            <use href="#icon-arrow-up" />
          </svg>
        </span>
      </nav>

      <UiKitButton variant="dark">Вакансии
        <svg class="svg16" aria-hidden="true">
            <use href="#icon-arrow-up" />
          </svg>
      </UiKitButton>
    </div>
  </header>
</template>

<style scoped>
/* .header {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 100;
  background: transparent;
}

.header__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin: 0 auto;
  padding: var(--space-xl);
} */

.header {
  position: fixed;
  top: var(--space-sm);
  left: var(--space-sm);
  right: var(--space-sm);
  z-index: 100;
  background: rgba(255, 255, 255, 0.55); /* плотность стекла — 0.5–0.7 */
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);   /* Safari */
  border-radius: var(--radius-pill);
  box-shadow: 0 2px 12px rgba(0, 0, 0, 0.06);
}


.header__container {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  margin: 0 auto;
  padding: 12px var(--space-lg);
}


.header__nav {
  display: flex;
  align-items: center;
  gap: 28px;
}
</style>
