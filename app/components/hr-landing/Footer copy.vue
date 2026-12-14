<template>
  <footer class="footer">
    <div class="footer__inner">
      <!-- Верхняя строка: логотип + кнопки -->
      <div class="footer__top">
        <svg class="footer__logo" aria-hidden="true">
          <use href="#icon-logo-white-blue" />
        </svg>

        <div class="footer__top-actions">
          <UiKitButton to="https://centicore-group.ru" variant="dark-outline">
            Centicore Group
            <svg class="svg16 footer__arrow" aria-hidden="true">
              <use href="#icon-arrow-up" />
            </svg>
          </UiKitButton>

          <UiKitButton to="/vacancies" variant="hero" size="md">
            Вакансии
          </UiKitButton>
        </div>
      </div>

      <!-- Колонки навигации -->
      <div class="footer__nav">
        <div class="footer__col">
          <h3 class="footer__col-title">О нас</h3>
          <ul class="footer__links">
            <li>
              <NuxtLink to="/about" class="footer__link"
                >Наши ценности</NuxtLink
              >
            </li>
            <li>
              <NuxtLink to="/life" class="footer__link"
                >Работа и жизнь</NuxtLink
              >
            </li>
          </ul>
        </div>

        <div class="footer__col">
          <h3 class="footer__col-title">Карьера</h3>
          <ul class="footer__links">
            <li>
              <NuxtLink to="/vacancies" class="footer__link">Вакансии</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/referral" class="footer__link">
                Реферальная программа
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="footer__col">
          <h3 class="footer__col-title">События</h3>
          <ul class="footer__links">
            <li>
              <NuxtLink to="/events" class="footer__link">Все события</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="footer__col">
          <h3 class="footer__col-title">Контакты</h3>
          <a href="tel:+74951616111" class="footer__link footer__link--contact">
            +7 (495) 161-61-11
          </a>
          <a
            href="mailto:hr@centicore.ru"
            class="footer__link footer__link--contact"
          >
            hr@centicore.ru
          </a>
          <p class="footer__address">
            127015, г. Москва, вн.тер.г. муниципальный округ Беговой, проезд
            Бумажный, д. 19, помещ. 7/38
          </p>
        </div>
      </div>

      <!-- Юридические лица -->
      <div class="footer__legal">
        <h3 class="footer__col-title mt-24">Юридические лица</h3>

        <div class="footer__legal-col">
          <p class="footer__legal-text">
            Общество с ограниченной ответственностью «ОБЪЕДИНЕННАЯ СЕТЕВАЯ
            КОМПАНИЯ — ЮГ»
          </p>
          <p class="footer__legal-text">ИНН: 7707804672</p>
          <p class="footer__legal-text">КПП: 771401001</p>
          <p class="footer__legal-text">ОКВЭД: 62.01</p>
          <p class="footer__legal-text">Код ИТ деятельности 1.01</p>
          <p class="footer__legal-text">Код ИТ деятельности 2.01</p>
        </div>

        <div class="footer__legal-col">
          <p class="footer__legal-text">
            Общество с ограниченной ответственностью «СЕНТИКОР СОЛЮШНС»
          </p>
          <p class="footer__legal-text">ИНН: 9709032707</p>
          <p class="footer__legal-text">КПП: 771401001</p>
          <p class="footer__legal-text">ОКВЭД: 62.01</p>
          <p class="footer__legal-text">Код ИТ деятельности 1.01</p>
          <p class="footer__legal-text">Код ИТ деятельности 2.01</p>
        </div>
      </div>

      <!-- Нижняя строка: соцсети + сертификаты -->
      <div class="footer__bottom">
        <ul class="footer__socials">
          <li v-for="social in socials" :key="social.icon">
            <a
              :href="social.href"
              target="_blank"
              rel="noopener"
              :aria-label="social.label"
              class="footer__social"
            >
              <svg :class="social.iconClass" aria-hidden="true">
                <use :href="`#${social.icon}`" />
              </svg>
            </a>
          </li>
        </ul>

        <div class="footer__certs">
               <svg class="svg18 apply__label-icon" aria-hidden="true">
            <use href="#icon-sk" />
          </svg>
          <img
            v-for="cert in certs"
            :key="cert"
            :src="`/image/footer/${cert}.png`"
            alt=""
            class="footer__cert"
            loading="lazy"
          />
        </div>
      </div>
    </div>

    <!-- Гигантский логотип внизу -->
    <img
      src="/image/footer/footer-logo.png"
      alt=""
      aria-hidden="true"
      class="footer__watermark"
    />
  </footer>
</template>

<script setup lang="ts">
interface Social {
  icon: string;
  href: string;
  label: string;
  iconClass: string;
}

const socials: Social[] = [
  {
    icon: "icon-tg",
    href: "https://t.me/centicore",
    label: "Telegram",
    iconClass: "footer__social-icon--tg",
  },
  {
    icon: "icon-vk",
    href: "https://vk.com/centicore",
    label: "ВКонтакте",
    iconClass: "footer__social-icon--vk",
  },
  {
    icon: "icon-youtube",
    href: "https://youtube.com/@centicore",
    label: "YouTube",
    iconClass: "footer__social-icon--youtube",
  },
  {
    icon: "icon-hh",
    href: "https://hh.ru/employer/centicore",
    label: "HeadHunter",
    iconClass: "footer__social-icon--hh",
  },
  {
    icon: "icon-habr",
    href: "https://habr.com/ru/companies/centicore/",
    label: "Хабр",
    iconClass: "footer__social-icon--habr",
  },
  {
    icon: "icon-vc",
    href: "https://vc.ru/u/centicore",
    label: "VC.ru",
    iconClass: "footer__social-icon--vc",
  },
];


const certs = ["iso", "iso", "iso2"];
</script>

<style scoped>
.footer {
  position: relative;
  margin-top: var(--space-xxl);
  background: var(--color-gray-900);
  color: var(--color-bg-white);
  overflow: hidden;
  border-radius: var(--space-l) var(--space-l) 0 0;
}

.footer__inner {
  position: relative;
  z-index: 1;
  max-width: 1280px;
  margin: 0 auto;
  padding: var(--space-l) var(--space-l) 0;
}

/* ---------- Верхняя строка ---------- */
.footer__top {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: var(--space-md);
}

.footer__logo {
  width: 130px;
  height: 40px;
}

.footer__top-actions {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

.footer__group-link {
  display: inline-flex;
  align-items: center;
  gap: var(--space-xs);
  padding: 10px 18px;
  border: 1px solid rgba(255, 255, 255, 0.3);
  border-radius: var(--radius-pill);
  font-family: var(--font-somic);
  font-size: 14px;
  color: var(--color-bg-white);
  text-decoration: none;
  transition: border-color 0.25s ease;
}

.footer__group-link:hover {
  border-color: var(--color-bg-white);
}

.footer__group-link svg {
  transform: rotate(45deg); /* стрелка вверх → ↗ */
}

/* ---------- Навигация ---------- */
.footer__nav {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
  margin-top: var(--space-xxl);
}

.footer__col {
  display: flex;
  flex-direction: column;
}

.footer__col-title {
  font-family: var(--font-somic);
  font-weight: 500;
  font-size: 16px;
  margin-bottom: var(--space-md);
}

.footer__links {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__link {
  font-family: var(--font-somic);
  font-size: 13px;
  color: var(--color-grey-light);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__link:hover {
  color: var(--color-bg-white);
}

.footer__link--contact {
  width: max-content;
}

.footer__address {
  margin-top: var(--space-md);
  font-family: var(--font-somic);
  font-size: 13px;
  line-height: 1.5;
  color: var(--color-grey-light);
  max-width: 260px;
}

/* ---------- Юрлица ---------- */
.footer__legal {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-sm) var(--space-lg);
}

/* заголовок — в первой ячейке */
.footer__legal > .footer__col-title {
  grid-column: 1;
  grid-row: 1;
}

/* обе колонки — во второй строке, стартуют на одной линии */
.footer__legal-col {
  grid-row: 2;
}

.footer__legal-col:nth-child(2) {
  grid-column: 1;
  max-width: 280px;
}

.footer__legal-col:nth-child(3) {
  grid-column: 2;
  max-width: 280px;
}

.footer__legal-text {
  font-family: var(--font-somic);
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-grey-light);
  margin-bottom: var(--space-xs);
}

/* ---------- Соцсети и сертификаты ---------- */
.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-lg);
  margin-top: 80px;
}

.footer__socials {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__social {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-bg-white);
  transition: opacity 0.2s ease;
}

.footer__social:hover {
  opacity: 0.7;
}

.footer__social-icon--circle {
  width: 36px;
  height: 36px;
}

.footer__social-icon--text {
  width: 40px;
  height: 20px;
}

.footer__certs {
  display: flex;
  align-items: center;
  gap: var(--space-md);
}

.footer__cert {
  width: 44px;
  height: 44px;
  object-fit: contain;
}

/* ---------- Гигантский логотип ---------- */
.footer__watermark {
  display: block;
  width: 100%;
  margin-top: calc(
    -1 * var(--space-md)
  ); /* подтянуть к контенту, подгони по макету */
  pointer-events: none;
  user-select: none;
}

/* ---------- Адаптив ---------- */
@media (max-width: 1024px) {
  .footer__nav,
  .footer__legal {
    grid-template-columns: repeat(2, 1fr);
  }

  .footer__top {
    flex-direction: column;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: flex-start;
  }
}

@media (max-width: 640px) {
  .footer__nav,
  .footer__legal {
    grid-template-columns: 1fr;
  }
}
</style>
