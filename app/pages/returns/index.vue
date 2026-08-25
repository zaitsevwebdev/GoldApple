<script setup lang="ts">
interface ReturnRule {
  title: string
  description: string
}

interface ReturnStep {
  number: string
  title: string
  description: string
}

interface ReturnAttention {
  number: string
  description: string
}

interface ReturnFaq {
  question: string
  answer: string
}

const returnRules: ReturnRule[] = [
  {
    title: 'Товар не використовувався',
    description: 'Пристрій має бути без слідів використання, пошкоджень та стороннього втручання.'
  },
  {
    title: 'Збережена комплектація',
    description: 'Коробка, аксесуари, документація та інші складові комплекту мають бути збережені.'
  },
  {
    title: 'Є підтвердження покупки',
    description: 'Для оформлення повернення знадобиться номер замовлення або інше підтвердження покупки.'
  }
]

const returnSteps: ReturnStep[] = [
  {
    number: '01',
    title: 'Звʼяжіться з нами',
    description: 'Повідомте менеджеру номер замовлення та причину повернення.'
  },
  {
    number: '02',
    title: 'Узгодьте передачу',
    description: 'Менеджер пояснить, як передати товар для перевірки.'
  },
  {
    number: '03',
    title: 'Перевірка товару',
    description: 'Ми перевіримо стан, комплектацію та відповідність умовам повернення.'
  },
  {
    number: '04',
    title: 'Повернення коштів',
    description: 'Після підтвердження повернення кошти будуть повернені погодженим способом.'
  }
]

const returnAttentionItems: ReturnAttention[] = [
  {
    number: '01',
    description: 'Не знімайте захисні плівки та не використовуйте пристрій, якщо плануєте повернення.'
  },
  {
    number: '02',
    description: 'Збережіть оригінальну упаковку, кабелі, документацію та комплектні аксесуари.'
  },
  {
    number: '03',
    description: 'Перед поверненням iPhone або іншого пристрою вийдіть зі свого облікового запису та видаліть особисті дані.'
  },
  {
    number: '04',
    description: 'Якщо товар має дефект, спочатку повідомте менеджера - може знадобитися гарантійна діагностика.'
  }
]

const faqs: ReturnFaq[] = [
  {
    question: 'Протягом якого терміну можна звернутися щодо повернення?',
    answer: 'Точний строк залежить від умов продажу та категорії товару. Перед поверненням рекомендуємо звернутися до менеджера для уточнення деталей.'
  },
  {
    question: 'Чи можна повернути товар після використання?',
    answer: 'Якщо товар має сліди використання, пошкодження або зміни стану, можливість повернення визначається після перевірки.'
  },
  {
    question: 'Що робити, якщо товар має дефект?',
    answer: 'У такому випадку звернення може розглядатися як гарантійне. Менеджер допоможе визначити правильний порядок дій.'
  },
  {
    question: 'Як повертаються кошти?',
    answer: 'Спосіб повернення коштів залежить від способу оплати замовлення та погоджується після прийняття товару.'
  }
]

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer
    }
  }))
}

useSeoMeta({
  title: 'Повернення товару | GoldApple',
  description: 'Умови та порядок повернення товарів у GoldApple: необхідний стан, комплектація, підтвердження покупки й повернення коштів.',
  ogTitle: 'Умови повернення | GoldApple',
  ogDescription: 'Дізнайтеся, як оформити повернення товару та що необхідно підготувати.',
  ogType: 'website',
  ogSiteName: 'GoldApple',
  twitterCard: 'summary',
  twitterTitle: 'Повернення товару | GoldApple',
  twitterDescription: 'Умови, етапи та часті питання щодо повернення товарів.'
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify(faqStructuredData)
    }
  ]
})

const openedFaq = ref<string | null>(null)

const getFaqAnswerId = (index: number) => {
  return `return-faq-answer-${index}`
}

const handleFaqToggle = (question: string) => {
  openedFaq.value = openedFaq.value === question ? null : question
}
</script>

<template>
  <main class="returns-page">
    <section class="returns-page__hero">
      <div class="returns-page__container">
        <span class="returns-page__eyebrow">Повернення</span>
        <h1 class="returns-page__title">
          Простий та зрозумілий процес повернення
        </h1>
        <p class="returns-page__description">
          Якщо товар вам не підійшов, звʼяжіться з нами. Ми перевіримо
          можливість повернення та допоможемо пройти весь процес.
        </p>
      </div>
    </section>

    <section class="returns-page__rules-section">
      <div class="returns-page__container">
        <div class="returns-page__section-heading">
          <span class="returns-page__eyebrow">Основні умови</span>
          <h2 class="returns-page__section-title">
            Що потрібно для повернення
          </h2>
        </div>

        <div class="returns-page__rules">
          <article
            v-for="(rule, index) in returnRules"
            :key="rule.title"
            class="returns-page__rule"
          >
            <span class="returns-page__rule-number">
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <div class="returns-page__rule-content">
              <h3 class="returns-page__rule-title">
                {{ rule.title }}
              </h3>
              <p class="returns-page__rule-description">
                {{ rule.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="returns-page__process-section">
      <div class="returns-page__container">
        <div class="returns-page__process-heading">
          <span class="returns-page__eyebrow">Як це працює</span>
          <h2 class="returns-page__process-title">
            Повернення у чотири кроки
          </h2>
          <p class="returns-page__process-description">
            Перед передачею товару обовʼязково звʼяжіться з менеджером та
            погодьте деталі.
          </p>
        </div>

        <div class="returns-page__steps">
          <article
            v-for="step in returnSteps"
            :key="step.number"
            class="returns-page__step"
          >
            <span class="returns-page__step-number">
              {{ step.number }}
            </span>

            <div class="returns-page__step-content">
              <h3 class="returns-page__step-title">
                {{ step.title }}
              </h3>
              <p class="returns-page__step-description">
                {{ step.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="returns-page__attention-section">
      <div class="returns-page__container">
        <div class="returns-page__attention">
          <div class="returns-page__attention-heading">
            <span class="returns-page__eyebrow">Зверніть увагу</span>
            <h2 class="returns-page__attention-title">
              Стан товару має значення
            </h2>
          </div>

          <div class="returns-page__attention-content">
            <div
              v-for="item in returnAttentionItems"
              :key="item.number"
              class="returns-page__attention-item"
            >
              <span class="returns-page__attention-number">
                {{ item.number }}
              </span>
              <p class="returns-page__attention-description">
                {{ item.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="returns-page__faq-section">
      <div class="returns-page__container">
        <div class="returns-page__faq-layout">
          <div class="returns-page__faq-heading">
            <span class="returns-page__eyebrow">FAQ</span>
            <h2 class="returns-page__faq-title">
              Поширені питання
            </h2>
          </div>

          <div class="returns-page__faq">
            <article
              v-for="(faq, index) in faqs"
              :key="faq.question"
              class="returns-page__faq-item"
            >
              <button
                type="button"
                class="returns-page__faq-button"
                :aria-expanded="openedFaq === faq.question"
                :aria-controls="getFaqAnswerId(index)"
                @click="handleFaqToggle(faq.question)"
              >
                <span class="returns-page__faq-question">
                  {{ faq.question }}
                </span>
                <span
                  class="returns-page__faq-plus"
                  :class="{
                    'returns-page__faq-plus--active':
                      openedFaq === faq.question
                  }"
                  aria-hidden="true"
                >
                  +
                </span>
              </button>

              <div
                v-if="openedFaq === faq.question"
                :id="getFaqAnswerId(index)"
                class="returns-page__faq-answer"
              >
                {{ faq.answer }}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="returns-page__cta-section">
      <div class="returns-page__container">
        <div class="returns-page__cta">
          <div class="returns-page__cta-content">
            <span class="returns-page__cta-label">
              Потрібно оформити повернення?
            </span>
            <h2 class="returns-page__cta-title">
              Напишіть нашому менеджеру
            </h2>
            <p class="returns-page__cta-description">
              Підготуйте номер замовлення, і ми підкажемо подальші кроки.
            </p>
          </div>

          <NuxtLink to="/contacts" class="returns-page__cta-button">
            Звʼязатися з нами
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.returns-page {
  width: 100%;
  background-color: $color-bg;

  &__container {
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
    padding: 0 16px;
  }

  &__eyebrow {
    display: inline-block;

    @include font(12px, 1, $mainFontName, $color-primary, 600);
  }

  &__hero {
    padding: 56px 0 52px;
  }

  &__title {
    max-width: 820px;
    margin-top: 14px;
    letter-spacing: -1.8px;

    @include font(40px, 1.05, $mainFontName, $color-text, 600);
  }

  &__description {
    max-width: 650px;
    margin-top: 18px;

    @include font(15px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__rules-section {
    padding-bottom: 64px;
  }

  &__section-heading {
    max-width: 620px;
    margin-bottom: 32px;
  }

  &__section-title {
    margin-top: 12px;
    letter-spacing: -1.2px;

    @include font(32px, 1.08, $mainFontName, $color-text, 600);
  }

  &__rules {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  &__rule {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 240px;
    padding: 24px;
    background-color: $color-surface;
    border-radius: 22px;
  }

  &__rule-number {
    @include font(12px, 1, $mainFontName, $color-primary, 600);
  }

  &__rule-title {
    @include font(19px, 1.2, $mainFontName, $color-text, 600);
  }

  &__rule-description {
    margin-top: 12px;

    @include font(13px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__process-section {
    padding: 64px 0;
    background-color: $color-dark;
  }

  &__process-heading {
    max-width: 680px;
    margin-bottom: 38px;
  }

  &__process-title {
    margin-top: 12px;
    letter-spacing: -1.2px;

    @include font(32px, 1.08, $mainFontName, $color-surface, 600);
  }

  &__process-description {
    margin-top: 16px;

    @include font(14px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__steps {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  &__step {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 220px;
    padding: 24px;
    border: 1px solid rgba($color-surface, 0.08);
    border-radius: 20px;
  }

  &__step-number {
    @include font(12px, 1, $mainFontName, $color-primary, 600);
  }

  &__step-title {
    @include font(18px, 1.2, $mainFontName, $color-surface, 600);
  }

  &__step-description {
    margin-top: 10px;

    @include font(13px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__attention-section {
    padding: 64px 0;
  }

  &__attention {
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
    padding: 28px;
    background-color: $color-surface;
    border-radius: 26px;
  }

  &__attention-title {
    margin-top: 12px;

    @include font(30px, 1.08, $mainFontName, $color-text, 600);
  }

  &__attention-content {
    border-top: 1px solid $color-border;
  }

  &__attention-item {
    display: grid;
    grid-template-columns: 38px minmax(0, 1fr);
    gap: 14px;
    padding: 20px 0;
    border-bottom: 1px solid $color-border;
  }

  &__attention-number {
    @include font(11px, 1, $mainFontName, $color-primary, 600);
  }

  &__attention-description {
    @include font(14px, 1.55, $mainFontName, $color-text, 400);
  }

  &__faq-section {
    padding: 20px 0 90px;
  }

  &__faq-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
  }

  &__faq-title {
    margin-top: 12px;

    @include font(32px, 1.05, $mainFontName, $color-text, 600);
  }

  &__faq-item {
    border-bottom: 1px solid $color-border;
  }

  &__faq-button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 20px;
    width: 100%;
    padding: 22px 0;
    text-align: left;

    @include font(15px, 1.35, $mainFontName, $color-text, 500);
  }

  &__faq-plus {
    flex-shrink: 0;
    font-size: 24px;
    line-height: 1;
    transition: transform 0.2s ease;

    &--active {
      transform: rotate(45deg);
    }
  }

  &__faq-answer {
    max-width: 620px;
    padding: 0 40px 22px 0;

    @include font(13px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__cta-section {
    padding-bottom: 80px;
  }

  &__cta {
    display: flex;
    flex-direction: column;
    gap: 28px;
    padding: 34px 26px;
    background-color: $color-primary;
    border-radius: 28px;
  }

  &__cta-label {
    @include font(11px, 1, $mainFontName, rgba($color-surface, 0.7), 600);
  }

  &__cta-title {
    margin-top: 10px;

    @include font(31px, 1.06, $mainFontName, $color-surface, 600);
  }

  &__cta-description {
    max-width: 520px;
    margin-top: 14px;

    @include font(14px, 1.55, $mainFontName, rgba($color-surface, 0.75), 400);
  }

  &__cta-button {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 0 22px;
    text-decoration: none;
    background-color: $color-surface;
    border-radius: 12px;

    @include font(14px, 1, $mainFontName, $color-text, 600);
  }

  @include breakpoint($tablet) {
    &__container {
      padding: 0 24px;
    }

    &__hero {
      padding: 80px 0 72px;
    }

    &__title {
      font-size: 56px;
    }

    &__description {
      font-size: 17px;
    }

    &__rules-section {
      padding-bottom: 90px;
    }

    &__section-title {
      font-size: 44px;
    }

    &__rules {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &__process-section,
    &__attention-section {
      padding: 90px 0;
    }

    &__process-title {
      font-size: 46px;
    }

    &__steps {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &__attention {
      padding: 40px;
    }

    &__attention-title {
      font-size: 42px;
    }

    &__faq-section {
      padding: 40px 0 120px;
    }

    &__faq-title {
      font-size: 44px;
    }

    &__cta-section {
      padding-bottom: 110px;
    }

    &__cta {
      flex-direction: row;
      align-items: flex-end;
      justify-content: space-between;
      padding: 48px;
    }

    &__cta-title {
      font-size: 44px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__steps {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    &__attention {
      grid-template-columns: 0.8fr 1.2fr;
      gap: 70px;
    }

    &__faq-layout {
      grid-template-columns: 0.8fr 1.2fr;
      gap: 80px;
    }
  }
}
</style>