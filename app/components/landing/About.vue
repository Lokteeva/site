<template>
  <section id="about" class="about">
    <div class="about__inner">
      <UiKitTitleBlock
        top-text="О нас"
        title="Мы больше,"
        subtitle="чем просто команда"
        description="Мы помогаем компаниям внедрять современные технологии, автоматизировать процессы и создавать цифровые продукты, которые приносят реальную бизнес-ценность. Наш опыт в системной интеграции, разработке программного обеспечения и управлении ИТ-проектами позволяет решать задачи любой сложности — от локальной автоматизации до масштабной цифровой трансформации."
        icon="icon-mark-1"
        icon-second="icon-mark-1-text"
        animation="rotate"
        button-text="Подробнее"
        button-href="/about"
        button-uppercase
      />

      <div class="about__button mt-24">
        <UiKitButton variant="outline" uppercase> Подробнее </UiKitButton>
      </div>

      <UiKitStats />
    </div>
  </section>
</template>

<style scoped>
.about {
  padding: var(--space-xl) 0;
}

.about__inner {
  padding: 0 var(--space-xl);
}

.about__button {
  display: none;
}

@media (max-width: 1024px) {
  .about {
    padding: 84px 0 0;
  }

  .about__button {
    display: block;
  }
}
</style>
