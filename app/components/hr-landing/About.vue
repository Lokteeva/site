<template>
  <section class="about">
    <UiKitHrTitleBlock
      top-text="О нас"
      title="Мы больше,"
      subtitle="чем просто команда"
      icon="icon-mark-6"
      animation="rotate"
      button-text="Наша компания"
      button-href="/about"
    />

    <div>
      <img
        src="/image/bg/video.jpg"
        alt="video"
        class="about__img-video w100 mt-64"
      />
    </div>

    <HrLandingStats />
  </section>
</template>

<style scoped>
.about {
  padding: 0 var(--space-xl);
}

.about__img-video {
  border-radius: 25px;
}
</style>
