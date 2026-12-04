<template>
  <div class="typography">
    <section class="typography__section">
      <div class="typography__label">Onest Bold 60px — H1</div>
      <div class="typography__sample typo-h1">Заголовок H1</div>
      <div class="typography__meta">font-family: Onest; font-weight: 700; font-size: 60px</div>
    </section>

    <section class="typography__section">
      <div class="typography__label">Onest Bold 40px — H2</div>
      <div class="typography__sample typo-h2">Заголовок H2</div>
      <div class="typography__meta">font-family: Onest; font-weight: 700; font-size: 40px</div>
    </section>

    <section class="typography__section">
      <div class="typography__label">Onest Medium 32px — H3</div>
      <div class="typography__sample typo-h3">Заголовок H3</div>
      <div class="typography__meta">font-family: Onest; font-weight: 500; font-size: 32px</div>
    </section>

    <section class="typography__section">
      <div class="typography__label">Onest Medium 24px — H4</div>
      <div class="typography__sample typo-h4">Заголовок H4</div>
      <div class="typography__meta">font-family: Onest; font-weight: 500; font-size: 24px</div>
    </section>

    <section class="typography__section">
      <div class="typography__label">Onest Regular 18px — Body</div>
      <div class="typography__sample typo-body">
        Основной текст абзаца. Onest Regular 18px — используется для основного контента, описаний и длинных блоков текста.
      </div>
      <div class="typography__meta">font-family: Onest; font-weight: 400; font-size: 18px</div>
    </section>

    <section class="typography__section">
      <div class="typography__label">NT Somic Regular 16px — Caption</div>
      <div class="typography__sample typo-caption">Подпись и дополнительный текст. NT Somic Regular 16px.</div>
      <div class="typography__meta">font-family: NT Somic; font-weight: 400; font-size: 16px</div>
    </section>

    <section class="typography__section">
      <div class="typography__label">NEOPIXEL 88px — Display Large</div>
      <div class="typography__sample typo-display-lg">Aa</div>
      <div class="typography__meta">font-family: NEOPIXEL; font-weight: 400; font-size: 88px</div>
    </section>

    <section class="typography__section">
      <div class="typography__label">NEOPIXEL 56px — Display Medium</div>
      <div class="typography__sample typo-display-md">Bb</div>
      <div class="typography__meta">font-family: NEOPIXEL; font-weight: 400; font-size: 56px</div>
    </section>
  </div>
</template>

<style scoped>
.typography__section {
  border-bottom: 1px solid #e2e8f0;
  padding-bottom: 2rem;
  margin-bottom: 2rem;
}

.typography__section:last-child {
  border-bottom: none;
  margin-bottom: 0;
}

.typography__label {
  font-family: 'Onest', sans-serif;
  font-size: 12px;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.1em;
  color: #94a3b8;
  margin-bottom: 1rem;
}

.typography__sample {
  margin-bottom: 0.5rem;
}

.typography__meta {
  font-family: 'Onest', sans-serif;
  font-size: 13px;
  color: #6A7282;
}
</style>
