<template>
  <div class="animated-bg" aria-hidden="true">
    <!-- Три независимых пятна: каждое живёт по своей траектории -->
    <div class="animated-bg__blob blob-1"></div>
    <div class="animated-bg__blob blob-2"></div>
    <div class="animated-bg__blob blob-3"></div>
  </div>
</template>

<style scoped>
.animated-bg {
  position: absolute;
  inset: 0;
  /* Фон всегда под контентом и галереей */
  z-index: 0;
  overflow: hidden;
  pointer-events: none;
  background:
    radial-gradient(120% 90% at 50% 0%, #f7f9ff 0%, #eef2ff 48%, #f8f9ff 100%);
}

.animated-bg__blob {
  position: absolute;
  display: block;
  border-radius: 50%;
  /* Мягкие, но насыщенные пятна */
  filter: blur(72px) saturate(1.15);
  opacity: 0.8;
  will-change: transform;
  transform: translate3d(0, 0, 0) scale(1);
  animation-timing-function: cubic-bezier(0.45, 0.05, 0.55, 0.95);
  animation-iteration-count: infinite;
  animation-direction: alternate;
}

/* ---------- Большое синее пятно слева сверху ---------- */
.blob-1 {
  top: -18%;
  left: -8%;
  width: 55vw;
  height: 55vw;
  background: radial-gradient(
    circle at 38% 38%,
    rgba(31, 80, 254, 0.75) 0%,
    rgba(31, 80, 254, 0.35) 42%,
    transparent 72%
  );
  animation-name: blob-drift-1;
  animation-duration: 14s;
  animation-delay: -2s;
}

/* ---------- Фиолетово-синее пятно справа ---------- */
.blob-2 {
  top: 4%;
  right: -10%;
  width: 48vw;
  height: 48vw;
  background: radial-gradient(
    circle at 55% 45%,
    rgba(94, 116, 255, 0.65) 0%,
    rgba(120, 160, 255, 0.32) 44%,
    transparent 72%
  );
  animation-name: blob-drift-2;
  animation-duration: 17s;
  animation-delay: -9s;
}

/* ---------- Глубокое синее пятно снизу ---------- */
.blob-3 {
  bottom: -20%;
  left: 28%;
  width: 44vw;
  height: 44vw;
  background: radial-gradient(
    circle at 50% 50%,
    rgba(16, 32, 96, 0.55) 0%,
    rgba(31, 80, 254, 0.26) 46%,
    transparent 74%
  );
  animation-name: blob-drift-3;
  animation-duration: 15s;
  animation-delay: -14s;
}

/* ---------- Траектории: смещения 14–20vw, движение хорошо читается ---------- */
@keyframes blob-drift-1 {
  0% {
    transform: translate3d(0, 0, 0) scale(1);
  }
  50% {
    transform: translate3d(10vw, 8vh, 0) scale(1.12);
  }
  100% {
    transform: translate3d(20vw, -4vh, 0) scale(1.22);
  }
}

@keyframes blob-drift-2 {
  0% {
    transform: translate3d(0, 0, 0) scale(1.05);
  }
  50% {
    transform: translate3d(-10vw, -9vh, 0) scale(0.98);
  }
  100% {
    transform: translate3d(-19vw, 7vh, 0) scale(1.2);
  }
}

@keyframes blob-drift-3 {
  0% {
    transform: translate3d(0, 0, 0) scale(0.95);
  }
  50% {
    transform: translate3d(6vw, -10vh, 0) scale(1.1);
  }
  100% {
    transform: translate3d(16vw, -18vh, 0) scale(1.25);
  }
}

/* На мобильных пятна крупнее относительно экрана, а blur мягче */
@media (max-width: 768px) {
  .animated-bg__blob {
    filter: blur(48px) saturate(1.1);
    opacity: 0.75;
  }

  .blob-1 {
    width: 95vw;
    height: 95vw;
  }

  .blob-2 {
    width: 85vw;
    height: 85vw;
  }

  .blob-3 {
    width: 80vw;
    height: 80vw;
  }
}

@media (prefers-reduced-motion: reduce) {
  .animated-bg__blob {
    animation: none;
  }
}
</style>
