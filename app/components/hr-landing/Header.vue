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

      <UiKitButton variant="dark">Вакансии</UiKitButton>
    </div>
  </header>
</template>

<style scoped>
.header {
  position: sticky;
  top: 0;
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
}

.header__nav {
  display: flex;
  align-items: center;
  gap: 28px;
}
</style>
