import Lenis from 'lenis'

export default defineNuxtPlugin(() => {
  const lenis = new Lenis({
    duration: 1.2,        // длительность «доводки», 1–1.4 — комфортно
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,    // плавность для колесика мыши
    touchMultiplier: 1.5, // чувствительность на тач-устройствах
  })

  function raf(time: number) {
    lenis.raf(time)
    requestAnimationFrame(raf)
  }
  requestAnimationFrame(raf)

  // аккуратно убираем при уходе со страницы
  if (import.meta.hot) {
    import.meta.hot.dispose(() => lenis.destroy())
  }
})
