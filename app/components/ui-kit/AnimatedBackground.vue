<template>
  <div class="animated-bg">
    <div class="animated-bg__inner">
      <div class="blob blob-1" />
      <div class="blob blob-2" />
      <div class="blob blob-3" />
      <div class="blob blob-4" />
    </div>

    <!-- Лёгкий шум против полос на градиенте -->
    <div
      class="animated-bg__noise"
      style="background-image: url('data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.8%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E');"
    />
  </div>
</template>

<style scoped>
.animated-bg {
  position: fixed;
  inset: 0;
  z-index: -10;
  overflow: hidden;
  pointer-events: none;
}

.animated-bg__inner {
  position: relative;
  height: 100%;
  width: 100%;
}

.blob {
  position: absolute;
  border-radius: 50%;
  will-change: transform;
  transform: translate3d(0, 0, 0);
}

.blob-1 {
  top: -10%;
  left: -10%;
  height: 55vw;
  width: 55vw;
  max-height: 700px;
  max-width: 700px;
  background: rgba(59, 130, 246, 0.3);
  filter: blur(110px);
  animation: float-1 18s ease-in-out infinite alternate;
}

.blob-2 {
  top: 20%;
  right: -5%;
  height: 50vw;
  width: 50vw;
  max-height: 650px;
  max-width: 650px;
  background: rgba(56, 189, 248, 0.35);
  filter: blur(100px);
  animation: float-2 22s ease-in-out infinite alternate;
}

.blob-3 {
  bottom: -15%;
  left: 20%;
  height: 60vw;
  width: 60vw;
  max-height: 750px;
  max-width: 750px;
  background: rgba(129, 140, 248, 0.25);
  filter: blur(120px);
  animation: float-3 25s ease-in-out infinite alternate;
}

.blob-4 {
  top: 30%;
  left: 25%;
  height: 45vw;
  width: 45vw;
  max-height: 550px;
  max-width: 550px;
  background: rgba(255, 255, 255, 0.8);
  filter: blur(90px);
  animation: float-4 16s ease-in-out infinite alternate;
}

.animated-bg__noise {
  position: absolute;
  inset: 0;
  opacity: 0.03;
  mix-blend-mode: overlay;
}

@keyframes float-1 {
  0% { transform: translate3d(0, 0, 0) scale(1); }
  50% { transform: translate3d(12%, 18%, 0) scale(1.1); }
  100% { transform: translate3d(-5%, 25%, 0) scale(0.95); }
}

@keyframes float-2 {
  0% { transform: translate3d(0, 0, 0) scale(1.05); }
  50% { transform: translate3d(-15%, 10%, 0) scale(0.9); }
  100% { transform: translate3d(-8%, -15%, 0) scale(1.12); }
}

@keyframes float-3 {
  0% { transform: translate3d(0, 0, 0) scale(0.95); }
  50% { transform: translate3d(10%, -15%, 0) scale(1.08); }
  100% { transform: translate3d(-12%, -8%, 0) scale(1); }
}

@keyframes float-4 {
  0% { transform: translate3d(0, 0, 0) scale(1); }
  100% { transform: translate3d(15%, -10%, 0) scale(1.2); }
}
</style>
