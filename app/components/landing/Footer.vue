<template>
  <footer v-reveal class="landing-footer fade-in">
    <div class="landing-section__inner">
      <div class="landing-grid footer__inner">
        <!-- Вордмарк: TICORE ↗ CENTICORE на все 4 колонки -->
        <div class="footer__wordmark" aria-hidden="true">
          <span class="footer__wordmark-part footer__wordmark-part--ghost">TICORE</span>
          <svg class="footer__wordmark-arrow" viewBox="0 0 48 48" aria-hidden="true">
            <path
              d="M10 38L38 10M18 10h20v20"
              fill="none"
              stroke="currentColor"
              stroke-width="4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
          <span class="footer__wordmark-part">CENTICORE</span>
        </div>

        <!-- Четыре колонки навигации: по колонке сетки -->
        <nav
          v-for="column in columns"
          :key="column.title"
          class="footer__nav"
          :aria-label="column.title"
        >
          <h3 class="footer__nav-title">{{ column.title }}</h3>
          <ul class="footer__nav-list">
            <li v-for="link in column.links" :key="link.to">
              <NuxtLink :to="link.to" class="footer__nav-link">
                {{ link.label }}
              </NuxtLink>
            </li>
          </ul>
        </nav>

        <!-- Юридические лица: колонки 1–2 -->
        <section class="footer__legal">
          <h3 class="footer__nav-title">Юридические лица</h3>
          <div class="footer__legal-grid">
            <address v-for="entity in entities" :key="entity.inn" class="footer__entity">
              <span class="footer__entity-row">{{ entity.name }}</span>
              <span class="footer__entity-row">ИНН: {{ entity.inn }}</span>
              <span class="footer__entity-row">КПП: {{ entity.kpp }}</span>
              <span class="footer__entity-row">ОКВЭД: {{ entity.okved }}</span>
              <span class="footer__entity-row">Код ИТ деятельности {{ entity.itCode }}</span>
              <span class="footer__entity-row">Код ИТ деятельности {{ entity.itCode2 }}</span>
              <span class="footer__entity-row">{{ entity.address }}</span>
            </address>
          </div>
        </section>

        <!-- Контакты: колонка 3 -->
        <section class="footer__contacts">
          <h3 class="footer__nav-title">Контакты</h3>
          <a :href="`tel:${phoneRaw}`" class="footer__nav-link footer__contacts-phone">
            {{ phone }}
          </a>
          <a :href="`mailto:${email}`" class="footer__nav-link">{{ email }}</a>
        </section>

        <!-- Карьера + CTA-баннер: колонка 4 -->
        <section class="footer__career">
          <h3 class="footer__nav-title">
            <a href="/career" class="footer__career-link">
              Карьера
              <svg class="footer__inline-arrow" viewBox="0 0 16 16" aria-hidden="true">
                <path
                  d="M4 12L12 4M6 4h6v6"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.5"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                />
              </svg>
            </a>
          </h3>
          <ul class="footer__nav-list">
            <li>
              <a href="/vacancies" class="footer__nav-link">Вакансии</a>
            </li>
            <li>
              <a href="/referral" class="footer__nav-link">
                Реферальная программа
                <svg class="footer__inline-arrow" viewBox="0 0 16 16" aria-hidden="true">
                  <path
                    d="M4 12L12 4M6 4h6v6"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="1.5"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                  />
                </svg>
              </a>
            </li>
          </ul>
        </section>

        <!-- CTA-баннер: колонки 3–4 -->
        <div class="footer__cta">
          <p class="footer__cta-text">
            Помогаем вам соответствовать технологическим требованиям завтрашнего дня
          </p>
          <a href="/request" class="footer__cta-btn">
            Оставить заявку
            <svg class="footer__cta-btn-arrow" viewBox="0 0 16 16" aria-hidden="true">
              <path
                d="M4 12L12 4M6 4h6v6"
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </a>
          <!-- Декоративный знак </> — в макете тут 3D-арт, замени при появлении -->
          <svg class="footer__cta-glyph" viewBox="0 0 80 64" aria-hidden="true">
            <path
              d="M22 12L8 32l14 20M58 12l14 20-14 20"
              fill="none"
              stroke="currentColor"
              stroke-width="6"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </svg>
        </div>

        <!-- Нижняя строка: соцсети слева, бейджи справа -->
        <div class="footer__bottom">
          <ul class="footer__social" aria-label="Социальные сети">
            <li v-for="social in socials" :key="social.label">
              <a :href="social.to" class="footer__social-link" :aria-label="social.label">
                {{ social.short }}
              </a>
            </li>
          </ul>
          <div class="footer__badges">
            <span class="footer__badge footer__badge--sk">Sk<br />Участник</span>
            <span v-for="n in 3" :key="n" class="footer__badge">ISO</span>
          </div>
        </div>
      </div>
    </div>
  </footer>
</template>

<script setup lang="ts">
const columns = [
  {
    title: 'О нас',
    links: [
      { to: '/about', label: 'Наша история' },
      { to: '/clients', label: 'Клиенты' },
      { to: '/partners', label: 'Партнёры' },
      { to: '/docs', label: 'Документы' },
      { to: '/accreditation', label: 'ИТ-аккредитация' }
    ]
  },
  {
    title: 'Услуги',
    links: [
      { to: '/services/mobile', label: 'Разработка mob приложений' },
      { to: '/services/erp', label: 'Внедрение 1С' },
      { to: '/services/engineering', label: 'Платформенный инжиниринг' },
      { to: '/services/consulting', label: 'Консалтинг и бизнес-аналитика' },
      { to: '/services/web', label: 'WEB приложения' },
      { to: '/services/support', label: 'Поддержка Обслуживания' },
      { to: '/services/licensing', label: 'Поставка лицензий' },
      { to: '/services/dev-centers', label: 'Выделенные центры разработки' },
      { to: '/services/design', label: 'Проектная разработка' }
    ]
  },
  {
    title: 'Продукты',
    links: [
      { to: '/products/messages', label: 'Шторм Сообщения' },
      { to: '/products/packets', label: 'Шторм Пакеты' },
      { to: '/products/ops', label: 'Штормбай' }
    ]
  },
  {
    title: 'Пресс-центр',
    links: [
      { to: '/blog', label: 'Блог' },
      { to: '/news', label: 'Новости' },
      { to: '/merch', label: 'Медиакит' }
    ]
  }
]

const entities = [
  {
    name: 'Общество с ограниченной ответственностью «ОБЪЕДИНЕННАЯ СЕТЕВАЯ КОМПАНИЯ» — ЮгК',
    inn: '7709304672',
    kpp: '771401001',
    okved: '62.01',
    itCode: '1.01',
    itCode2: '2.01',
    address: '127015, г. МОСКВА, ВН.ТЕР.Г. МУНИЦИПАЛЬНЫЙ ОКРУГ БЕГОВОЙ, ПРОЕЗД БУМАЖНЫЙ, Д. 19, ПОМЕЩ. 7/3В'
  },
  {
    name: 'Общество с ограниченной ответственностью «СЕНТИКОР СОЛЮШНС»',
    inn: '9709032707',
    kpp: '771401001',
    okved: '62.01',
    itCode: '1.01',
    itCode2: '2.01',
    address: '127015, г. МОСКВА, ВН.ТЕР.Г. МУНИЦИПАЛЬНЫЙ ОКРУГ БЕГОВОЙ, ПРОЕЗД БУМАЖНЫЙ, Д. 19, ПОМЕЩ. 7/5В'
  }
]

const phone = '+7 (495) 161-61-11'
const phoneRaw = '+74951616111'
const email = 'hq@centicore.ru'

const socials = [
  { to: 'https://t.me/centicore', label: 'Telegram', short: 'TG' },
  { to: 'https://vk.com/centicore', label: 'VK', short: 'VK' },
  { to: 'https://youtube.com/@centicore', label: 'YouTube', short: 'YT' },
  { to: 'https://hh.ru/employer/centicore', label: 'HeadHunter', short: 'hh' },
  { to: 'https://habr.com/ru/company/centicore', label: 'Habr', short: 'habr' },
  { to: 'https://rt.ru', label: 'РТК', short: 'РТК' }
]
</script>

<style scoped>
.landing-footer {
  background:
    radial-gradient(120% 90% at 80% 0%, rgba(31, 60, 180, 0.35), transparent 60%),
    #05070d;
  color: var(--color-bg-white);
}

/* ---------- Вордмарк ---------- */
.footer__wordmark {
  grid-column: 1 / -1;
  display: flex;
  align-items: baseline;
  gap: clamp(16px, 3vw, 48px);
  overflow: hidden;
  white-space: nowrap;
  line-height: 1;
  margin-bottom: var(--space-xl);
}

.footer__wordmark-part {
  font-family: var(--font-heading, sans-serif);
  font-size: clamp(48px, 8.5vw, 120px);
  font-weight: 800;
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

/* Слева слово уходит в тень — как «TICORE» на макете */
.footer__wordmark-part--ghost {
  -webkit-mask-image: linear-gradient(to right, rgba(0, 0, 0, 0.25), #000 70%);
  mask-image: linear-gradient(to right, rgba(0, 0, 0, 0.25), #000 70%);
}

.footer__wordmark-arrow {
  width: clamp(28px, 4vw, 56px);
  height: auto;
  flex-shrink: 0;
}

/* ---------- Навигация ---------- */
.footer__inner {
  row-gap: var(--space-xl);
}

.footer__nav,
.footer__legal,
.footer__contacts,
.footer__career {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: var(--space-md);
}

.footer__nav-title {
  margin: 0;
  font-family: var(--font-heading, sans-serif);
  font-size: 17px;
  font-weight: 600;
  color: var(--color-bg-white);
}

.footer__nav-list {
  display: flex;
  flex-direction: column;
  gap: var(--space-sm);
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__nav-link {
  color: var(--color-bg-white);
  text-decoration: none;
  font-size: 14px;
  line-height: 1.45;
  opacity: 0.8;
  transition: opacity 0.15s;
}

.footer__nav-link:hover {
  opacity: 1;
}

.footer__inline-arrow {
  width: 12px;
  height: 12px;
  margin-left: 4px;
  vertical-align: -1px;
}

/* ---------- Юрлица ---------- */
.footer__legal {
  grid-column: 1 / 3;
}

.footer__legal-grid {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: var(--space-md);
  width: 100%;
}

.footer__entity {
  display: flex;
  flex-direction: column;
  gap: 6px;
  max-width: 34ch;
  font-style: normal;
}

.footer__entity-row {
  font-size: 12px;
  line-height: 1.4;
  opacity: 0.65;
}

/* ---------- Контакты и карьера ---------- */
.footer__contacts-phone {
  font-size: 15px;
  opacity: 1;
}

.footer__career-link {
  color: inherit;
  text-decoration: none;
  font: inherit;
}

.footer__career-link:hover {
  text-decoration: underline;
}

/* ---------- CTA-баннер ---------- */
.footer__cta {
  grid-column: 3 / -1;
  position: relative;
  padding: var(--space-lg);
  border-radius: 16px;
  background: linear-gradient(140deg, #2a46d4 0%, #101a4a 55%, #0a0f2e 100%);
  overflow: hidden;
}

.footer__cta-text {
  margin: 0;
  max-width: 26ch;
  font-family: var(--font-heading, sans-serif);
  font-size: 20px;
  font-weight: 600;
  line-height: 1.3;
}

.footer__cta-btn {
  margin-top: var(--space-lg);
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: 12px 28px;
  border-radius: 999px;
  background: var(--color-bg-white);
  color: #05070d;
  font-size: 12px;
  font-weight: 700;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  text-decoration: none;
  transition: transform 0.2s ease;
}

.footer__cta-btn:hover {
  transform: translateY(-2px);
}

.footer__cta-btn-arrow {
  width: 14px;
  height: 14px;
}

.footer__cta-glyph {
  position: absolute;
  right: var(--space-lg);
  bottom: var(--space-md);
  width: 110px;
  color: rgba(255, 255, 255, 0.85);
}

/* ---------- Нижняя строка ---------- */
.footer__bottom {
  grid-column: 1 / -1;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
  flex-wrap: wrap;
}

.footer__social {
  display: flex;
  align-items: center;
  gap: var(--space-md);
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__social-link {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  min-width: 32px;
  height: 32px;
  color: inherit;
  text-decoration: none;
  font-size: 11px;
  font-weight: 700;
  opacity: 0.8;
  transition: opacity 0.15s;
}

.footer__social-link:hover {
  opacity: 1;
}

.footer__badges {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.footer__badge {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 52px;
  height: 52px;
  border: 1px solid rgba(255, 255, 255, 0.4);
  border-radius: 50%;
  font-size: 9px;
  font-weight: 700;
  text-align: center;
  line-height: 1.2;
  letter-spacing: 0.04em;
  opacity: 0.8;
}

/* ---------- Мобильная версия ---------- */
@media (max-width: 768px) {
  .footer__wordmark {
    flex-wrap: wrap;
    white-space: normal;
    margin-bottom: var(--space-lg);
  }

  .footer__nav,
  .footer__contacts,
  .footer__career {
    grid-column: 1 / -1;
  }

  .footer__legal {
    grid-column: 1 / -1;
  }

  .footer__legal-grid {
    grid-template-columns: 1fr;
  }

  .footer__cta {
    grid-column: 1 / -1;
  }

  .footer__cta-glyph {
    width: 72px;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}
</style>
