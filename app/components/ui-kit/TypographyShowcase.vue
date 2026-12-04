<template>
  <div class="typography">
    <section class="typography__section">
      <div class="text-label text-body-subtle">Onest Bold 60px — H1</div>
      <div class="typography__sample text-h1">Заголовок H1</div>
      <div class="text-caption text-body-subtle">font-family: Onest; font-weight: 700; font-size: 60px</div>
    </section>

    <section class="typography__section">
      <div class="text-label text-body-subtle">Onest Bold 40px — H2</div>
      <div class="typography__sample text-h2">Заголовок H2</div>
      <div class="text-caption text-body-subtle">font-family: Onest; font-weight: 700; font-size: 40px</div>
    </section>

    <section class="typography__section">
      <div class="text-label text-body-subtle">Onest Medium 32px — H3</div>
      <div class="typography__sample text-h3">Заголовок H3</div>
      <div class="text-caption text-body-subtle">font-family: Onest; font-weight: 500; font-size: 32px</div>
    </section>

    <section class="typography__section">
      <div class="text-label text-body-subtle">Onest Medium 24px — H4</div>
      <div class="typography__sample text-h4">Заголовок H4</div>
      <div class="text-caption text-body-subtle">font-family: Onest; font-weight: 500; font-size: 24px</div>
    </section>

    <section class="typography__section">
      <div class="text-label text-body-subtle">Onest Regular 18px — Body</div>
      <div class="typography__sample text-body">
        Основной текст абзаца. Onest Regular 18px — используется для основного контента, описаний и длинных блоков текста.
      </div>
      <div class="text-caption text-body-subtle">font-family: Onest; font-weight: 400; font-size: 18px</div>
    </section>

    <section class="typography__section">
      <div class="text-label text-body-subtle">NT Somic Regular 16px — Caption</div>
      <div class="typography__sample text-caption">Подпись и дополнительный текст. NT Somic Regular 16px.</div>
      <div class="text-caption text-body-subtle">font-family: NT Somic; font-weight: 400; font-size: 16px</div>
    </section>

    <section class="typography__section">
      <div class="text-label text-body-subtle">NEOPIXEL 88px — Display Large</div>
      <div class="typography__sample typo-display-lg">Aa</div>
      <div class="text-caption text-body-subtle">font-family: NEOPIXEL; font-weight: 400; font-size: 88px</div>
    </section>

    <section class="typography__section">
      <div class="text-label text-body-subtle">NEOPIXEL 56px — Display Medium</div>
      <div class="typography__sample typo-display-md">Bb</div>
      <div class="text-caption text-body-subtle">font-family: NEOPIXEL; font-weight: 400; font-size: 56px</div>
    </section>
  </div>
</template>

<style scoped>
.typography__section {
  border-bottom: 1px solid var(--color-border-default);
  padding-bottom: var(--space-lg);
  margin-bottom: var(--space-lg);
}

.typography__section:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.typography__sample {
  margin-bottom: var(--space-xs);
}
</style>
