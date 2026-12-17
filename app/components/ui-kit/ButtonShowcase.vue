<template>
  <div class="buttons-demo">
    <!-- Ghost: текст + иконка, без фона -->
    <div class="buttons-demo__item">
      <UiKitButton variant="ghost" to="/site-b">
        Подробнее
        <svg class="svg24" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>ghost</span>
    </div>

    <!-- Только иконка без фона -->
    <div class="buttons-demo__item">
      <UiKitButton variant="icon">
        <svg class="svg24" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>icon · 44×44</span>
    </div>

    <!-- Только иконка с белым фоном -->
    <div class="buttons-demo__item">
      <UiKitButton to="/site-b" variant="icon-white">
        <svg class="svg24" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>icon-white · 44×44</span>
    </div>

    <!-- Только текст -->
    <div class="buttons-demo__item">
      <UiKitButton variant="primary">Все вакансии</UiKitButton>
      <span>primary · lg 60px</span>
    </div>

    <!-- С обводкой -->
    <div class="buttons-demo__item">
      <UiKitButton variant="outline">Подробнее</UiKitButton>
      <span>outline · lg 60px</span>
    </div>

    <!-- Белая (для тёмных фонов) -->
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="hero">
        Подробнее
        <svg class="svg14" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>hero · lg 60px</span>
    </div>

    <!-- Dark: по умолчанию md (40px, обычный регистр) -->
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="dark" to="/site-a">Подробнее</UiKitButton>
      <span>dark · md 40px</span>
    </div>

    <!-- Dark с иконкой -->
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="dark" to="/site-a">
        Подробнее
        <svg class="svg14" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>dark · md 40px</span>
    </div>

    <!-- Dark: sm (38px, uppercase) -->
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="dark" size="sm" to="/site-a">
        Подробнее
      </UiKitButton>
      <span>dark · sm 38px</span>
    </div>

    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="dark" size="sm" to="/site-a">
        Подробнее
        <svg class="svg14" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>dark · sm 38px</span>
    </div>

    <!-- Dark с обводкой: по умолчанию md (40px) -->
    <div class="buttons-demo__item">
      <UiKitButton variant="dark-outline" to="/site-a">Подробнее</UiKitButton>
      <span>dark-outline · md 40px</span>
    </div>

    <!-- Dark с обводкой + иконка -->
    <div class="buttons-demo__item">
      <UiKitButton variant="dark-outline" to="/site-a">
        Подробнее
        <svg class="svg14" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>dark-outline + icon · md 40px</span>
    </div>

    <!-- Dark с обводкой: sm (38px) -->
    <div class="buttons-demo__item">
      <UiKitButton variant="dark-outline" size="sm" to="/site-a">
        Подробнее
      </UiKitButton>
      <span>dark-outline · sm 38px</span>
    </div>

    <div class="buttons-demo__item">
      <UiKitButton variant="dark-icon" aria-label="Открыть">
        <svg aria-hidden="true"><use href="#icon-menu" /></svg>
      </UiKitButton>
      <span>dark-icon · sm 38px</span>
    </div>

    <div class="buttons-demo__item">
      <UiKitButton to="/vacancies" variant="white-sm" size="sm">
        Подробнее
        <svg class="svg16" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>white-sm · sm 38px</span>
    </div>
  </div>

  Тэг
  <UiKitTag variant="dark">Я тэг</UiKitTag>
  <UiKitTag variant="light">Я тэг</UiKitTag>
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
  border-radius: var(--radius-md);
  border: 1px solid var(--color-card-gray);
}

.buttons-demo__item span {
  font-size: 12px;
  color: var(--color-text-body);
}
</style>
