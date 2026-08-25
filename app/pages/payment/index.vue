<script setup lang="ts">
interface PaymentMethod {
  title: string
  description: string
  accent?: boolean
}

interface PaymentStep {
  number: string
  title: string
  description: string
}

interface PaymentInfo {
  number: string
  title: string
  description: string
}

interface PaymentFaq {
  question: string
  answer: string
}

const paymentMethods: PaymentMethod[] = [
  {
    title: 'Оплата карткою',
    description: 'Оплачуйте замовлення банківською карткою під час оформлення.'
  },
  {
    title: 'Оплата при отриманні',
    description: 'Для частини замовлень доступна оплата після отримання та перевірки товару.'
  },
  {
    title: 'Оплата частинами',
    description: 'Розділіть вартість покупки на декілька платежів, якщо ця можливість доступна для обраного товару.',
    accent: true
  }
]

const installmentSteps: PaymentStep[] = [
  {
    number: '01',
    title: 'Оберіть товар',
    description: 'Додайте потрібний пристрій до кошика.'
  },
  {
    number: '02',
    title: 'Оберіть спосіб оплати',
    description: 'Під час оформлення оберіть доступний варіант оплати частинами.'
  },
  {
    number: '03',
    title: 'Підтвердьте платіж',
    description: 'Підтвердьте операцію у застосунку вашого банку.'
  },
  {
    number: '04',
    title: 'Отримайте замовлення',
    description: 'Після підтвердження оплати ми підготуємо замовлення до видачі або доставки.'
  }
]

const paymentInfo: PaymentInfo[] = [
  {
    number: '01',
    title: 'Фінальна сума',
    description: 'Перед оплатою ви побачите повну вартість замовлення.'
  },
  {
    number: '02',
    title: 'Підтвердження',
    description: 'Після успішної оплати замовлення буде передано в обробку.'
  },
  {
    number: '03',
    title: 'Підтримка',
    description: 'Якщо виникне проблема з оплатою, менеджер допоможе перевірити статус.'
  }
]

const faqs: PaymentFaq[] = [
  {
    question: 'Які картки можна використовувати для оплати?',
    answer: 'Доступність конкретних карток та банків залежить від обраного способу оплати під час оформлення замовлення.'
  },
  {
    question: 'Чи можна оплатити товар частинами?',
    answer: 'Так, якщо для обраного товару та вашого банку доступна така можливість. Умови та кількість платежів можуть відрізнятися.'
  },
  {
    question: 'Чи можна змінити спосіб оплати після оформлення?',
    answer: 'Якщо замовлення ще не оплачено або не передано на доставку, звʼяжіться з менеджером для уточнення можливості зміни.'
  },
  {
    question: 'Чи безпечно оплачувати замовлення онлайн?',
    answer: 'Платіжні дані обробляються платіжним сервісом. Магазин не зберігає повні реквізити банківської картки.'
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
  title: 'Оплата та оплата частинами | GoldApple',
  description: 'Дізнайтеся про доступні способи оплати замовлень GoldApple: банківська картка, оплата при отриманні та оплата частинами.',
  ogTitle: 'Способи оплати | GoldApple',
  ogDescription: 'Банківська картка, оплата при отриманні та оплата частинами для техніки Apple.',
  ogType: 'website',
  ogSiteName: 'GoldApple',
  twitterCard: 'summary',
  twitterTitle: 'Оплата | GoldApple',
  twitterDescription: 'Умови оплати замовлень та покупки техніки частинами.'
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
  return `payment-faq-answer-${index}`
}

const handleFaqToggle = (question: string) => {
  openedFaq.value = openedFaq.value === question ? null : question
}
</script>

<template>
  <main class="payment-page">
    <section class="payment-page__hero">
      <div class="payment-page__container">
        <div class="payment-page__hero-inner">
          <div class="payment-page__hero-content">
            <span class="payment-page__eyebrow">Оплата</span>
            <h1 class="payment-page__title">
              Оплачуйте так, як зручно вам
            </h1>
            <p class="payment-page__description">
              Банківська картка, оплата при отриманні або покупка частинами -
              оберіть оптимальний спосіб під час оформлення замовлення.
            </p>

            <NuxtLink to="/catalog" class="payment-page__hero-button">
              Перейти до каталогу
            </NuxtLink>
          </div>

          <div class="payment-page__hero-card">
            <span class="payment-page__hero-card-label">
              Оплата частинами
            </span>
            <strong class="payment-page__hero-card-value">
              Від 2 платежів
            </strong>
            <p class="payment-page__hero-card-description">
              Без необхідності оплачувати всю вартість пристрою одразу.
            </p>
            <div class="payment-page__hero-card-footer">
              Умови залежать від банку
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="payment-page__methods-section">
      <div class="payment-page__container">
        <div class="payment-page__section-heading">
          <span class="payment-page__eyebrow">Способи оплати</span>
          <h2 class="payment-page__section-title">
            Оберіть свій варіант
          </h2>
        </div>

        <div class="payment-page__methods">
          <article
            v-for="(method, index) in paymentMethods"
            :key="method.title"
            class="payment-page__method"
            :class="{ 'payment-page__method--accent': method.accent }"
          >
            <span class="payment-page__method-number">
              {{ String(index + 1).padStart(2, '0') }}
            </span>

            <span
              v-if="method.accent"
              class="payment-page__method-badge"
            >
              Популярний варіант
            </span>

            <div class="payment-page__method-content">
              <h3 class="payment-page__method-title">
                {{ method.title }}
              </h3>
              <p class="payment-page__method-description">
                {{ method.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="payment-page__installment-section">
      <div class="payment-page__container">
        <div class="payment-page__installment-heading">
          <span class="payment-page__eyebrow">Оплата частинами</span>
          <h2 class="payment-page__installment-title">
            Велика покупка без великого платежу одразу
          </h2>
          <p class="payment-page__installment-description">
            Якщо для товару доступна оплата частинами, ви зможете обрати її
            під час оформлення замовлення.
          </p>
        </div>

        <div class="payment-page__steps">
          <article
            v-for="step in installmentSteps"
            :key="step.number"
            class="payment-page__step"
          >
            <span class="payment-page__step-number">
              {{ step.number }}
            </span>

            <div class="payment-page__step-content">
              <h3 class="payment-page__step-title">
                {{ step.title }}
              </h3>
              <p class="payment-page__step-description">
                {{ step.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="payment-page__security-section">
      <div class="payment-page__container">
        <div class="payment-page__security">
          <div class="payment-page__security-heading">
            <span class="payment-page__eyebrow">Безпека</span>
            <h2 class="payment-page__security-title">
              Ваші платіжні дані - не наші дані
            </h2>
          </div>

          <div class="payment-page__security-content">
            <p class="payment-page__security-text">
              Під час онлайн-оплати дані банківської картки передаються
              безпосередньо платіжному сервісу.
            </p>
            <p class="payment-page__security-text">
              GoldApple не зберігає повний номер картки, CVV-код або інші
              критичні платіжні реквізити.
            </p>
            <p class="payment-page__security-note">
              Перед підтвердженням платежу завжди перевіряйте суму замовлення.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="payment-page__info-section">
      <div class="payment-page__container">
        <div class="payment-page__info">
          <article
            v-for="item in paymentInfo"
            :key="item.number"
            class="payment-page__info-item"
          >
            <span class="payment-page__info-number">
              {{ item.number }}
            </span>

            <div class="payment-page__info-content">
              <h3 class="payment-page__info-title">
                {{ item.title }}
              </h3>
              <p class="payment-page__info-description">
                {{ item.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="payment-page__faq-section">
      <div class="payment-page__container">
        <div class="payment-page__faq-layout">
          <div class="payment-page__faq-heading">
            <span class="payment-page__eyebrow">FAQ</span>
            <h2 class="payment-page__faq-title">
              Питання про оплату
            </h2>
          </div>

          <div class="payment-page__faq">
            <article
              v-for="(faq, index) in faqs"
              :key="faq.question"
              class="payment-page__faq-item"
            >
              <button
                type="button"
                class="payment-page__faq-button"
                :aria-expanded="openedFaq === faq.question"
                :aria-controls="getFaqAnswerId(index)"
                @click="handleFaqToggle(faq.question)"
              >
                <span class="payment-page__faq-question">
                  {{ faq.question }}
                </span>
                <span
                  class="payment-page__faq-plus"
                  :class="{
                    'payment-page__faq-plus--active':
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
                class="payment-page__faq-answer"
              >
                {{ faq.answer }}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="payment-page__cta-section">
      <div class="payment-page__container">
        <div class="payment-page__cta">
          <div class="payment-page__cta-content">
            <span class="payment-page__cta-label">
              Готові до покупки?
            </span>
            <h2 class="payment-page__cta-title">
              Оберіть свій новий пристрій
            </h2>
            <p class="payment-page__cta-description">
              Спосіб оплати можна буде обрати під час оформлення замовлення.
            </p>
          </div>

          <NuxtLink to="/catalog" class="payment-page__cta-button">
            До каталогу
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.payment-page {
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
    padding: 24px 0 60px;
  }

  &__hero-inner {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 42px;
    min-height: 530px;
    padding: 38px 24px;
    background-color: $color-dark;
    border-radius: 30px;
  }

  &__hero-content {
    max-width: 700px;
  }

  &__title {
    margin-top: 18px;
    letter-spacing: -2px;

    @include font(40px, 1.02, $mainFontName, $color-surface, 600);
  }

  &__description {
    max-width: 570px;
    margin-top: 22px;

    @include font(15px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__hero-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    margin-top: 30px;
    padding: 0 22px;
    text-decoration: none;
    background-color: $color-primary;
    border-radius: 12px;
    transition: background-color 0.2s ease;

    @include font(14px, 1, $mainFontName, $color-surface, 600);

    &:hover {
      background-color: $color-primary-hover;
    }
  }

  &__hero-card {
    padding: 26px;
    background-color: rgba($color-surface, 0.04);
    border: 1px solid rgba($color-surface, 0.1);
    border-radius: 24px;
  }

  &__hero-card-label {
    @include font(11px, 1, $mainFontName, $color-primary, 600);
  }

  &__hero-card-value {
    display: block;
    margin-top: 42px;

    @include font(34px, 1, $mainFontName, $color-surface, 600);
  }

  &__hero-card-description {
    max-width: 300px;
    margin-top: 14px;

    @include font(13px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__hero-card-footer {
    margin-top: 46px;
    padding-top: 16px;
    border-top: 1px solid rgba($color-surface, 0.1);

    @include font(11px, 1, $mainFontName, $color-text-secondary, 400);
  }

  &__methods-section,
  &__installment-section {
    padding: 64px 0;
  }

  &__section-heading {
    max-width: 650px;
    margin-bottom: 36px;
  }

  &__section-title {
    margin-top: 12px;

    @include font(32px, 1.07, $mainFontName, $color-text, 600);
  }

  &__methods {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  &__method {
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 260px;
    padding: 26px;
    background-color: $color-surface;
    border: 1px solid transparent;
    border-radius: 24px;
    transition: border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;

    &:hover {
      box-shadow: 0 14px 35px rgba($color-dark, 0.06);
      transform: translateY(-3px);
    }

    &--accent {
      background-color: rgba($color-primary, 0.05);
      border-color: $color-primary;
    }
  }

  &__method-number {
    @include font(12px, 1, $mainFontName, $color-primary, 600);
  }

  &__method-badge {
    position: absolute;
    top: 18px;
    right: 18px;
    padding: 7px 10px;
    background-color: $color-primary;
    border-radius: 999px;

    @include font(10px, 1, $mainFontName, $color-surface, 600);
  }

  &__method-title {
    @include font(20px, 1.2, $mainFontName, $color-text, 600);
  }

  &__method-description {
    margin-top: 12px;

    @include font(13px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__installment-section {
    background-color: $color-dark;
  }

  &__installment-heading {
    max-width: 720px;
    margin-bottom: 38px;
  }

  &__installment-title {
    margin-top: 12px;

    @include font(32px, 1.08, $mainFontName, $color-surface, 600);
  }

  &__installment-description {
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
    border: 1px solid rgba($color-surface, 0.09);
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

  &__security-section {
    padding: 64px 0;
  }

  &__security {
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
  }

  &__security-title {
    max-width: 520px;
    margin-top: 12px;

    @include font(32px, 1.07, $mainFontName, $color-text, 600);
  }

  &__security-text {
    @include font(15px, 1.7, $mainFontName, $color-text-secondary, 400);

    & + & {
      margin-top: 20px;
    }
  }

  &__security-note {
    margin-top: 26px;
    padding: 18px;
    background-color: $color-surface;
    border-radius: 14px;

    @include font(13px, 1.5, $mainFontName, $color-text, 500);
  }

  &__info-section {
    padding-bottom: 80px;
  }

  &__info {
    display: grid;
    grid-template-columns: 1fr;
    gap: 1px;
    overflow: hidden;
    background-color: $color-border;
    border: 1px solid $color-border;
    border-radius: 24px;
  }

  &__info-item {
    min-height: 180px;
    padding: 24px;
    background-color: $color-surface;
  }

  &__info-number {
    @include font(11px, 1, $mainFontName, $color-primary, 600);
  }

  &__info-title {
    margin-top: 38px;

    @include font(18px, 1.2, $mainFontName, $color-text, 600);
  }

  &__info-description {
    margin-top: 10px;

    @include font(13px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__faq-section {
    padding: 30px 0 90px;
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

    @include font(31px, 1.05, $mainFontName, $color-surface, 600);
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
      padding: 36px 0 90px;
    }

    &__hero-inner {
      padding: 56px;
    }

    &__title {
      font-size: 58px;
    }

    &__description {
      font-size: 17px;
    }

    &__methods-section,
    &__installment-section {
      padding: 90px 0;
    }

    &__section-title,
    &__installment-title {
      font-size: 46px;
    }

    &__methods {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &__steps {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &__security-section {
      padding: 100px 0;
    }

    &__security-title,
    &__faq-title {
      font-size: 44px;
    }

    &__info-section {
      padding-bottom: 110px;
    }

    &__info {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &__faq-section {
      padding: 50px 0 120px;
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
    &__hero-inner {
      display: grid;
      grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.65fr);
      align-items: center;
      gap: 70px;
      min-height: 560px;
      padding: 64px;
    }

    &__steps {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    &__security {
      grid-template-columns: 0.9fr 1.1fr;
      gap: 90px;
    }

    &__faq-layout {
      grid-template-columns: 0.8fr 1.2fr;
      gap: 80px;
    }
  }

  @include breakpoint($laptop) {
    &__title {
      font-size: 66px;
    }
  }
}
</style>