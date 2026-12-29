<template>
  <div class="buttons-demo">
    <!-- Ghost: текст + иконка, без фона -->
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="ghost" to="/site-b">
        Подробнее
        <svg class="svg24" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>60px<br />variant="ghost"</span>
    </div>

    <!-- Только иконка без фона -->
    <div class="buttons-demo__item">
      <UiKitButton variant="icon">
        <svg class="svg24" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>44×44<br />variant="icon"</span>
    </div>

    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="icon-dark">
        <svg class="svg24" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>44×44<br />variant="icon-dark"</span>
    </div>

    <!-- Только иконка с белым фоном -->
    <div class="buttons-demo__item">
      <UiKitButton to="/site-b" variant="icon-white">
        <svg class="svg24" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>44×44<br />variant="icon-white"</span>
    </div>

    <!-- Только текст -->
    <div class="buttons-demo__item">
      <UiKitButton variant="primary">Все вакансии</UiKitButton>
      <span>60px<br />variant="primary"</span>
    </div>

    <!-- С обводкой -->
    <div class="buttons-demo__item">
      <UiKitButton variant="outline">Подробнее</UiKitButton>
      <span>60px<br />variant="outline"</span>
    </div>

    <!-- Белая (для тёмных фонов) -->
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="hero">
        Подробнее
        <svg class="svg14" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>60px<br />variant="hero"</span>
    </div>

    <!-- Dark: md по умолчанию -->
    <div class="buttons-demo__item">
      <UiKitButton variant="dark" to="/site-a">Подробнее</UiKitButton>
      <span>40px<br />variant="dark"</span>
    </div>

    <!-- Dark с иконкой -->
    <div class="buttons-demo__item">
      <UiKitButton variant="dark" to="/site-a">
        Подробнее
        <svg class="svg14" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>40px<br />variant="dark"</span>
    </div>

    <!-- Dark: sm -->
    <div class="buttons-demo__item">
      <UiKitButton variant="dark" size="sm" to="/site-a">
        Подробнее
      </UiKitButton>
      <span>38px<br />variant="dark" size="sm"</span>
    </div>

    <div class="buttons-demo__item">
      <UiKitButton variant="dark" size="sm" to="/site-a">
        Подробнее
        <svg class="svg14" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>38px<br />variant="dark" size="sm"</span>
    </div>

    <!-- Dark с обводкой: md по умолчанию -->
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="dark-outline" to="/site-a">Подробнее</UiKitButton>
      <span>40px<br />variant="dark-outline"</span>
    </div>

    <!-- Dark с обводкой + иконка -->
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="dark-outline" to="/site-a">
        Подробнее
        <svg class="svg14" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>40px<br />variant="dark-outline"</span>
    </div>

    <!-- Dark с обводкой: sm -->
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton variant="dark-outline" size="sm" to="/site-a">
        Подробнее
      </UiKitButton>
      <span>38px<br />variant="dark-outline" size="sm"</span>
    </div>

    <!-- Круглая тёмная иконка -->
    <div class="buttons-demo__item">
      <UiKitButton variant="dark-icon" aria-label="Открыть">
        <svg aria-hidden="true"><use href="#icon-menu" /></svg>
      </UiKitButton>
      <span>40×40<br />variant="dark-icon" aria-label="…"</span>
    </div>

    <!-- Белая sm -->
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitButton to="/vacancies" variant="white-sm" size="sm">
        Подробнее
        <svg class="svg16" aria-hidden="true">
          <use href="#icon-arrow-up" />
        </svg>
      </UiKitButton>
      <span>38px<br />variant="white-sm"</span>
    </div>

    <!-- Dark с апперкейсом -->
    <div class="buttons-demo__item">
      <UiKitButton variant="dark" uppercase>Подробнее</UiKitButton>
      <span>40px<br />variant="dark" uppercase</span>
    </div>

    <div class="buttons-demo__item">
      <UiKitButton variant="dark" uppercase size="lg">Подробнее</UiKitButton>
      <span>48px<br />variant="dark" uppercase size="lg"</span>
    </div>
  </div>

  <!-- tags -->
  <div class="mt-64 flex gap-16">
    <div class="buttons-demo__item">
      <UiKitTag variant="dark">Я тэг</UiKitTag>
      variant="dark"
    </div>
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitTag variant="light">Я тэг</UiKitTag>
      variant="light"
    </div>
    <div class="buttons-demo__item buttons-demo__item--dark">
      <UiKitTag variant="white">Я тэг</UiKitTag>
      variant="white"
    </div>

    <div class="buttons-demo__item">
      <UiKitTag variant="grey">Я тэг </UiKitTag>
      variant="grey"
    </div>

    <div class="buttons-demo__item">
      <UiKitTag variant="brand">Я тэг </UiKitTag>
      variant="grey"
    </div>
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
  border-radius: var(--radius-md);
  border: 1px solid var(--color-card-gray);
  color: var(--color-text-body);
  background: none;
}

.buttons-demo__item span {
  font-size: 18px;
}

.buttons-demo__item--dark {
  color: var(--color-bg-white);
  background: var(--color-card-gray);
}
</style>
