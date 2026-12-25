<template>
  <footer id="footer" class="footer-hr">
    <div v-reveal class="footer-hr__inner fade-in">
      <!-- Верхняя строка: логотип + кнопки -->
      <div class="footer-hr__top">
        <svg class="footer-hr__logo" aria-hidden="true">
          <use href="#icon-logo-white-blue" />
        </svg>

        <div class="footer-hr__top-actions">
          <UiKitButton
            to="https://centicore-group.ru"
            variant="dark-outline"
            class="footer-hr__btn-hide"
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
            class="footer-hr__btn-desktop"
          >
            Вакансии
          </UiKitButton>

          <!-- мобильная: sm + стрелка -->
          <UiKitButton
            class="footer-hr__btn-mobile"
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
      <div class="footer-hr__nav">
        <div class="footer-hr__col">
          <h3 class="footer-hr__col-title">О нас</h3>
          <ul class="footer-hr__links">
            <li>
              <NuxtLink to="/about" class="footer-hr__link"
                >Наши ценности</NuxtLink
              >
            </li>
            <li>
              <NuxtLink to="/life" class="footer-hr__link"
                >Работа и жизнь</NuxtLink
              >
            </li>
          </ul>
        </div>

        <div class="footer-hr__col">
          <h3 class="footer-hr__col-title">Карьера</h3>
          <ul class="footer-hr__links">
            <li>
              <NuxtLink to="/vacancies" class="footer-hr__link">Вакансии</NuxtLink>
            </li>
            <li>
              <NuxtLink to="/referral" class="footer-hr__link">
                Реферальная программа
              </NuxtLink>
            </li>
          </ul>
        </div>

        <div class="footer-hr__col">
          <h3 class="footer-hr__col-title">События</h3>
          <ul class="footer-hr__links">
            <li>
              <NuxtLink to="/events" class="footer-hr__link">Все события</NuxtLink>
            </li>
          </ul>
        </div>

        <div class="footer-hr__col">
          <h3 class="footer-hr__col-title">Контакты</h3>
          <ul class="footer-hr__links">
            <li>
              <a
                href="tel:+74951616111"
                class="footer-hr__link footer-hr__link--contact"
              >
                +7 (495) 161-61-11
              </a>
            </li>
            <li>
              <a
                href="mailto:hr@centicore.ru"
                class="footer-hr__link footer-hr__link--contact"
              >
                hr@centicore.ru
              </a>
            </li>
          </ul>
          <p class="footer-hr__address">
            127015, г. Москва, вн.тер.г. муниципальный округ Беговой, проезд
            Бумажный, д. 19, помещ. 7/38
          </p>
        </div>
      </div>

      <!-- Юридические лица -->
      <div class="footer-hr__legal">
        <h3 class="footer-hr__col-title">Юридические лица</h3>
        <div class="footer-hr__legal-wrapper">
          <div
            v-for="entity in legalEntities"
            :key="entity.inn"
            class="footer-hr__legal-col"
          >
            <p class="footer-hr__legal-name">{{ entity.name }}</p>
            <ul class="footer-hr__legal-details">
              <li
                v-for="item in entity.details"
                :key="item"
                class="footer-hr__legal-text"
              >
                {{ item }}
              </li>
            </ul>
            <p class="footer-hr__legal-compact">{{ entity.compact }}</p>
          </div>
        </div>
      </div>

      <!-- Нижняя строка: соцсети + сертификаты -->
      <div class="footer-hr__bottom">
        <ul class="footer-hr__socials">
          <li v-for="social in socials" :key="social.icon">
            <a
              :href="social.href"
              target="_blank"
              rel="noopener"
              :aria-label="social.label"
              class="footer-hr__social"
            >
              <svg :class="social.iconClass" aria-hidden="true">
                <use :href="`#${social.icon}`" />
              </svg>
            </a>
          </li>
        </ul>

        <div class="footer-hr__certs">
          <svg class="footer-hr__social-icon--sk" aria-hidden="true">
            <use href="#icon-sk" />
          </svg>

          <svg
            v-for="cert in certs"
            :key="cert"
            class="footer-hr__cert"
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
      class="footer-hr__watermark fade-in"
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
    iconClass: "footer-hr__social-icon--tg",
  },
  {
    icon: "icon-vk",
    href: "https://vk.com/centicore",
    label: "ВКонтакте",
    iconClass: "footer-hr__social-icon--vk",
  },
  {
    icon: "icon-vk-video",
    href: "https://vk-video.com/@centicore",
    label: "vk-video",
    iconClass: "footer-hr__social-icon--vk-video",
  },
  {
    icon: "icon-hh",
    href: "https://hh.ru/employer/centicore",
    label: "HeadHunter",
    iconClass: "footer-hr__social-icon--hh",
  },
  {
    icon: "icon-habr",
    href: "https://habr.com/ru/companies/centicore/",
    label: "Хабр",
    iconClass: "footer-hr__social-icon--habr",
  },
  {
    icon: "icon-vc",
    href: "https://vc.ru/u/centicore",
    label: "VC.ru",
    iconClass: "footer-hr__social-icon--vc",
  },
];

const certs = ["iso1", "iso2", "iso3"];

const legalEntities = [
  {
    inn: "7707804672",
    name: "ООО «ОСК — ЮГ»",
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
    name: "ООО «СЕНТИКОР СОЛЮШНС»",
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
.footer-hr {
  position: relative;
  background: var(--color-gray-900);
  color: var(--color-bg-white);
  overflow: hidden;
  border-radius: var(--space-l) var(--space-l) 0 0;
}

.footer-hr__inner {
  position: relative;
  z-index: 1;
  max-width: 1440px;
  margin: 0 auto;
  padding: var(--space-l) var(--space-xl) 0;
}

/* ---------- Верхняя строка ---------- */
.footer-hr__top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-md);
}

.footer-hr__logo {
  width: 130px;
  height: 40px;
}

.footer-hr__top-actions {
  display: flex;
  align-items: center;
  gap: var(--space-sm);
}

/* ---------- Навигация ---------- */
.footer-hr__nav {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-lg);
  margin-top: var(--space-xxl);
}

.footer-hr__col {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
}

.footer-hr__col-title {
  font-family: var(--font-somic);
  font-weight: 500;
  font-size: 22px;
  margin-bottom: var(--space-md);
  color: var(--color-bg-white);
}

.footer-hr__links {
  display: flex;
  flex-direction: column;
  gap: var(--space-xs);
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-hr__link {
  font-family: var(--font-somic);
  font-size: 14px;
  color: var(--color-grey-light);
  text-decoration: none;
  transition: color 0.2s ease;
}

.footer-hr__link:hover {
  color: var(--color-bg-white);
}

.footer-hr__link--contact {
  width: max-content;
  font-weight: 500;
}

.footer-hr__address {
  margin-top: var(--space-md);
  font-family: var(--font-somic);
  font-size: 14px;
  line-height: 1.5;
  color: var(--color-grey-light);
  max-width: 260px;
}

/* ---------- Юридические лица ---------- */
.footer-hr__legal {
  margin-top: var(--space-xxl);
}

.footer-hr__legal-details {
  margin: 0;
  padding: 0;
  list-style: none;
}

.footer-hr__legal-wrapper {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: var(--space-xl);
  margin-top: var(--space-md);
}

/* десктопный вид: название + отдельные строки реквизитов */
.footer-hr__legal-name {
  margin: 0 0 var(--space-xs);
  font-family: var(--font-somic);
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-grey-light);
}

.footer-hr__legal-text {
  font-family: var(--font-somic);
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-grey-light);
  margin-bottom: var(--space-xs);
}

/* ---------- Соцсети и сертификаты ---------- */
.footer-hr__legal-compact {
  display: none;
  margin: 0;
  white-space: pre-line;
  font-family: var(--font-somic);
  font-size: 12px;
  line-height: 1.5;
  color: var(--color-grey-light);
}

/* ---------- Нижняя строка: соцсети и сертификаты ---------- */
.footer-hr__bottom {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-xl);
  margin-top: 80px;
  margin-bottom: 16px;
  max-height: 54px;
}

.footer-hr__socials {
  display: flex;
  align-items: center;
  gap: 20px;
  margin: 0;
  padding: 0;
  list-style: none;
  height: 40px;
}

.footer-hr__social {
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--color-bg-white);
  transition: opacity 0.2s ease;
}

.footer-hr__social:hover {
  opacity: 0.7;
}

/* Круглые иконки */
.footer-hr__social-icon--tg,
.footer-hr__social-icon--vk {
  width: 34px;
  height: 34px;
}

.footer-hr__social-icon--vk-video {
  width: 34px;
  height: auto;
}

/* Текстовые логотипы: ширина своя, высота — auto, чтобы не сжимались */
.footer-hr__social-icon--hh {
  width: 25px;
  height: auto;
}

.footer-hr__social-icon--habr {
  width: 48px;
  height: auto;
}

.footer-hr__social-icon--vc {
  width: 30px;
  height: auto;
}

.footer-hr__social-icon--sk {
  width: 68px;
  height: 51px;
}

.footer-hr__certs {
  display: flex;
  align-items: center;
  gap: 20px;
}

.footer-hr__cert {
  width: 54px;
  height: 54px;
  flex-shrink: 0;
}

/* ---------- Гигантский логотип ---------- */
.footer-hr__watermark {
  display: block;
  width: 100%;
  margin-top: calc(-1 * var(--space-md));
  pointer-events: none;
  user-select: none;
}

.footer-hr__btn-mobile {
  display: none;
}

/* ---------- Планшет и мобилка ---------- */
@media (max-width: 1024px) {
  .footer-hr__btn-hide {
    display: none;
  }

  .footer-hr__btn-desktop {
    display: none;
  }

  .footer-hr__btn-mobile {
    display: inline-flex;
  }

  .footer-hr__nav {
    grid-template-columns: repeat(2, 1fr);
    gap: var(--space-md);
  }

  /* «События» тоже растворяем */
  .footer-hr__col:nth-child(3) {
    display: contents;
  }

  .footer-hr__col:nth-child(3) .footer-hr__col-title {
    grid-column: 1;
    grid-row: 2;
    margin-bottom: 0;
  }

  .footer-hr__col:nth-child(3) .footer-hr__links {
    grid-column: 1;
    grid-row: 3;
  }

  /* «Контакты» — как раньше */
  .footer-hr__col:nth-child(4) {
    display: contents;
  }

  .footer-hr__col:nth-child(4) .footer-hr__col-title {
    grid-column: 2;
    grid-row: 2;
    margin-bottom: 0;
  }

  .footer-hr__col:nth-child(4) .footer-hr__links {
    grid-column: 2;
    grid-row: 3;
  }

  .footer-hr__address {
    grid-column: 1 / -1;
    grid-row: 4;
    max-width: 100%;
    font-family: var(--font-onest);
    font-size: 12px;
  }

  .footer-hr__link {
    font-family: var(--font-onest);
    font-size: 12px;
  }

  .footer-hr__col-title {
    font-family: var(--font-onest);
    font-size: 18px;
  }

  /* юрлица: одна колонка, компактный текст */
  .footer-hr__legal-wrapper {
    grid-template-columns: 1fr;
    gap: 24px;
  }

  .footer-hr__legal-name,
  .footer-hr__legal-text {
    display: none;
  }

  .footer-hr__legal-compact {
    display: block;
  }

  .footer-hr__bottom {
    flex-direction: column;
    align-items: center;
    gap: var(--space-md);
    margin-top: 32px;
    margin-bottom: 45px;
    max-height: none;
  }

  .footer-hr__socials {
    width: 100%;
  }

  .footer-hr__certs {
    width: 100%;
    gap: 42px;
  }

  /* Круглые иконки */
  .footer-hr__social-icon--tg,
  .footer-hr__social-icon--vk {
    width: 32px;
    height: 32px;
  }

  .footer-hr__social-icon--vk-video {
    width: 32px;
    height: auto;
  }

  /* Текстовые логотипы: ширина своя, высота — auto, чтобы не сжимались */
  .footer-hr__social-icon--hh {
    width: 24px;
    height: auto;
  }

  .footer-hr__social-icon--habr {
    width: 27px;
    height: auto;
  }

  .footer-hr__social-icon--vc {
    width: 27px;
    height: 24px;
  }

  .footer-hr__social-icon--sk {
    width: 60px;
    height: 45px;
  }

  .footer-hr__cert {
    width: 45px;
    height: 45px;
    flex-shrink: 0;
  }
}

/* ---------- Широкий десктоп ---------- */
@media (min-width: 1441px) {
  .footer-hr {
    width: 100vw;
    margin-left: calc(50% - 50vw);
  }
}
</style>
