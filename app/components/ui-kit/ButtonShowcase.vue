<template>
  <Button to="/site-a" />
  <Button to="/site-a" icon="plus" variant="blue" text="Добавить" />
  <Button to="/about" icon="none" variant="transparent" />
  <Button to="/site-a" icon="arrow" variant="white" icon-only />
  <Button to="/site-a" icon="plus" variant="blue" icon-only />
  <Button to="/site-a" icon="arrow" variant="transparent" icon-only />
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
