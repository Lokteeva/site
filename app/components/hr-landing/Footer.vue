<template>
  <footer id="footer" class="footer">
    <div v-reveal class="footer__inner fade-in">
      <!-- Верхняя строка: логотип + кнопки -->
      <div class="footer__top">
        <svg class="footer__logo" aria-hidden="true">
          <use href="#icon-logo-white-blue" />
        </svg>

        <div class="footer__top-actions">
          <UiKitButton
            to="https://centicore-group.ru"
            variant="dark-outline"
            class="footer__btn-hide"
          >
            Centicore Group
            <svg class="svg16" aria-hidden="true">
              <use href="#icon-arrow-up" />
            </svg>
          </UiKitButton>

          <!-- десктопная: без иконки, md -->
          <UiKitButton
            to="/vacancies"
            variant="hero"
            size="md"
            class="footer__btn-desktop"
          >
            Вакансии
          </UiKitButton>

          <!-- мобильная: sm + стрелка -->
          <UiKitButton
            class="footer__btn-mobile"
            to="/vacancies"
            variant="white-sm"
            size="sm"
          >
            Вакансии
            <svg class="svg16" aria-hidden="true">
              <use href="#icon-arrow-up" />
            </svg>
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
          <ul class="footer__links">
            <li>
              <a
                href="tel:+74951616111"
                class="footer__link footer__link--contact"
              >
                +7 (495) 161-61-11
              </a>
            </li>
            <li>
              <a
                href="mailto:hr@centicore.ru"
                class="footer__link footer__link--contact"
              >
                hr@centicore.ru
              </a>
            </li>
          </ul>
          <p class="footer__address">
            127015, г. Москва, вн.тер.г. муниципальный округ Беговой, проезд
            Бумажный, д. 19, помещ. 7/38
          </p>
        </div>
      </div>

      <!-- Юридические лица -->
      <div class="footer__legal">
        <h3 class="footer__col-title">Юридические лица</h3>
        <div class="footer__legal-wrapper">
          <div
            v-for="entity in legalEntities"
            :key="entity.inn"
            class="footer__legal-col"
          >
            <p class="footer__legal-name">{{ entity.name }}</p>
            <ul class="footer__legal-details">
              <li
                v-for="item in entity.details"
                :key="item"
                class="footer__legal-text"
              >
                {{ item }}
              </li>
            </ul>
            <p class="footer__legal-compact">{{ entity.compact }}</p>
          </div>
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
          <svg class="footer__social-icon--sk" aria-hidden="true">
            <use href="#icon-sk" />
          </svg>

          <svg
            v-for="cert in certs"
            :key="cert"
            class="footer__cert"
            aria-hidden="true"
          >
            <use :href="`#icon-${cert}`" />
          </svg>
        </div>
      </div>
    </div>

    <!-- Гигантский логотип внизу -->
    <img
      v-reveal
      src="/image/footer/footer-logo.png"
      alt=""
      aria-hidden="true"
      class="footer__watermark fade-in"
      :style="{ '--reveal-delay': '150ms' }"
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

const certs = ["iso1", "iso2", "iso3"];

const legalEntities = [
  {
    inn: "7707804672",
    name: "Общество с ограниченной ответственностью «ОБЪЕДИНЕННАЯ СЕТЕВАЯ КОМПАНИЯ — ЮГ»",
    details: [
      "ИНН: 7707804672",
      "КПП: 771401001",
      "ОКВЭД: 62.01",
      "Код ИТ деятельности 1.01",
      "Код ИТ деятельности 2.01",
    ],
    compact:
      "ООО «Объединенная сетевая компания – Юг»\nИНН 7707804672 · КПП 771401001 · ОКВЭД 62.01 · Код ИТ-деятельности 1.01, 2.01",
  },
  {
    inn: "9709032707",
    name: "Общество с ограниченной ответственностью «СЕНТИКОР СОЛЮШНС»",
    details: [
      "ИНН: 9709032707",
      "КПП: 771401001",
      "ОКВЭД: 62.01",
      "Код ИТ деятельности 1.01",
      "Код ИТ деятельности 2.01",
    ],
    compact:
      "ООО «Сентикор Солюшнс»\nИНН 9709032707 · КПП 771401001 · ОКВЭД 62.01 · Код ИТ-деятельности 1.01, 2.01",
  },
];
</script>

<style scoped>
.footer {
  position: relative;
  background: var(--color-gray-900);
  color: var(--color-bg-white);
  overflow: hidden;
  border-radius: var(--space-l) var(--space-l) 0 0;
}

.footer__inner {
  position: relative;
  z-index: 1;
  max-width: 1440px;
  margin: 0 auto;
  padding: var(--space-l) var(--space-xl) 0;
}

/* ---------- Верхняя строка ---------- */
.footer__top {
  display: flex;
  align-items: center;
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
  align-items: flex-start;
}

.footer__col-title {
  font-family: var(--font-somic);
  font-weight: 500;
  font-size: 22px;
  margin-bottom: var(--space-md);
  color: var(--color-bg-white);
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
  font-size: 14px;
  color: var(--color-grey-light);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer__link:hover {
  color: var(--color-bg-white);
}

.footer__link--contact {
  width: max-content;
  font-weight: 500;
}

.footer__address {
  margin-top: var(--space-md);
  font-family: var(--font-somic);
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-grey-light);
  max-width: 260px;
}

/* ---------- Юридические лица ---------- */
.footer__legal {
  margin-top: var(--space-xxl);
}

.footer__legal-details {
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer__legal-wrapper {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: var(--space-xl);
  margin-top: var(--space-md);
}

/* десктопный вид: название + отдельные строки реквизитов */
.footer__legal-name {
  margin: 0 0 var(--space-xs);
  font-family: var(--font-somic);
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-grey-light);
}

.footer__legal-text {
  font-family: var(--font-somic);
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-grey-light);
  margin-bottom: var(--space-xs);
}

/* ---------- Соцсети и сертификаты ---------- */
.footer__legal-compact {
  display: none;
  margin: 0;
  white-space: pre-line;
  font-family: var(--font-somic);
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-grey-light);
}

/* ---------- Нижняя строка: соцсети и сертификаты ---------- */
.footer__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xl);
  margin-top: 80px;
  margin-bottom: 16px;
  max-height: 54px;
}

.footer__socials {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
  height: 40px;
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

/* Круглые иконки */
.footer__social-icon--tg,
.footer__social-icon--vk {
  width: 40px;
  height: 40px;
}

.footer__social-icon--youtube {
  width: 40px;
  height: auto;
}

/* Текстовые логотипы: ширина своя, высота — auto, чтобы не сжимались */
.footer__social-icon--hh {
  width: 29px;
  height: auto;
}

.footer__social-icon--habr {
  width: 52px;
  height: auto;
}

.footer__social-icon--vc {
  width: 33px;
  height: auto;
}

.footer__social-icon--sk {
  width: 68px;
  height: 51px;
}

.footer__certs {
  display: flex;
  align-items: center;
  gap: 20px;
}

.footer__cert {
  width: 54px;
  height: 54px;
  flex-shrink: 0;
}

/* ---------- Гигантский логотип ---------- */
.footer__watermark {
  display: block;
  width: 100%;
  margin-top: calc(-1 * var(--space-md));
  pointer-events: none;
  user-select: none;
}

.footer__btn-mobile {
  display: none;
}

/* ---------- Планшет и мобилка ---------- */
@media (max-width: 1024px) {
  .footer__btn-hide {
    display: none;
  }

  .footer__btn-desktop {
    display: none;
  }

  .footer__btn-mobile {
    display: inline-flex;
  }

  .footer__nav {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-md);
  }

   /* «События» тоже растворяем */
  .footer__col:nth-child(3) {
    display: contents;
  }

  .footer__col:nth-child(3) .footer__col-title {
    grid-column: 1;
    grid-row: 2;
    margin-bottom: 0;
  }

  .footer__col:nth-child(3) .footer__links {
    grid-column: 1;
    grid-row: 3;
  }

  /* «Контакты» — как раньше */
  .footer__col:nth-child(4) {
    display: contents;
  }

  .footer__col:nth-child(4) .footer__col-title {
    grid-column: 2;
    grid-row: 2;
    margin-bottom: 0;
  }

  .footer__col:nth-child(4) .footer__links {
    grid-column: 2;
    grid-row: 3;
  }

  .footer__address {
    grid-column: 1 / -1;
    grid-row: 4;
    max-width: 100%;
    font-family: var(--font-onest);
    font-size: 12px;
  }

  .footer__link {
    font-family: var(--font-onest);
    font-size: 12px;
  }

  .footer__col-title {
    font-family: var(--font-onest);
    font-size: 18px;
  }

  /* юрлица: одна колонка, компактный текст */
  .footer__legal-wrapper {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .footer__legal-name,
  .footer__legal-text {
    display: none;
  }

  .footer__legal-compact {
    display: block;
  }

  .footer__bottom {
    flex-direction: column;
    align-items: center;
    gap: var(--space-md);
    margin-top: 32px;
    margin-bottom: 45px;
    max-height: none;
  }

  .footer__socials {
    width: 100%;
  }

  .footer__certs {
    width: 100%;
    gap: 42px;
  }

  /* Круглые иконки */
  .footer__social-icon--tg,
  .footer__social-icon--vk {
    width: 32px;
    height: 32px;
  }

  .footer__social-icon--youtube {
    width: 32px;
    height: auto;
  }

  /* Текстовые логотипы: ширина своя, высота — auto, чтобы не сжимались */
  .footer__social-icon--hh {
    width: 24px;
    height: auto;
  }

  .footer__social-icon--habr {
    width: 27px;
    height: auto;
  }

  .footer__social-icon--vc {
    width: 27px;
    height: 24px;
  }

  .footer__social-icon--sk {
    width: 60px;
    height: 45px;
  }

  .footer__cert {
    width: 45px;
    height: 45px;
    flex-shrink: 0;
  }
}

/* ---------- Широкий десктоп ---------- */
@media (min-width: 1441px) {
  .footer {
    width: 100vw;
    margin-left: calc(50% - 50vw);
  }
}
</style>
