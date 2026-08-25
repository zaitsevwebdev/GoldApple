<script setup lang="ts">
interface WarrantyItem {
  title: string
  description: string
}

interface WarrantyStep {
  number: string
  title: string
  description: string
}

interface WarrantyCondition {
  number: string
  description: string
}

interface WarrantyFaq {
  question: string
  answer: string
}

const warrantyItems: WarrantyItem[] = [
  {
    title: 'Гарантія на техніку',
    description: 'Гарантійний термін залежить від конкретного товару та зазначається під час покупки.'
  },
  {
    title: 'Оригінальна продукція',
    description: 'Ми продаємо техніку, яка проходить перевірку перед передачею покупцю.'
  },
  {
    title: 'Допомога після покупки',
    description: 'Якщо з пристроєм виникла проблема, менеджер допоможе визначити подальші дії.'
  }
]

const warrantySteps: WarrantyStep[] = [
  {
    number: '01',
    title: 'Звʼяжіться з нами',
    description: 'Опишіть проблему та вкажіть модель пристрою і номер замовлення.'
  },
  {
    number: '02',
    title: 'Передайте пристрій',
    description: 'Менеджер погодить спосіб передачі техніки для діагностики.'
  },
  {
    number: '03',
    title: 'Діагностика',
    description: 'Пристрій буде перевірено, після чого ми повідомимо результат.'
  },
  {
    number: '04',
    title: 'Рішення',
    description: 'Залежно від ситуації буде запропоновано ремонт, заміну або інше рішення.'
  }
]

const warrantyConditions: WarrantyCondition[] = [
  {
    number: '01',
    description: 'Зберігайте інформацію про замовлення протягом гарантійного терміну.'
  },
  {
    number: '02',
    description: 'Не розбирайте пристрій самостійно та не звертайтеся до стороннього сервісу до узгодження з нами.'
  },
  {
    number: '03',
    description: 'Механічні пошкодження та сліди рідини можуть не належати до гарантійних випадків.'
  },
  {
    number: '04',
    description: 'Остаточне рішення приймається після діагностики пристрою.'
  }
]

const warrantyFaqs: WarrantyFaq[] = [
  {
    question: 'Скільки діє гарантія?',
    answer: 'Гарантійний термін залежить від товару. Точна інформація зазначається під час оформлення покупки.'
  },
  {
    question: 'Що потрібно для звернення по гарантії?',
    answer: 'Бажано мати номер замовлення або документ, що підтверджує покупку, а також сам пристрій.'
  },
  {
    question: 'Що не покриває гарантія?',
    answer: 'Гарантія може не поширюватися на механічні пошкодження, сліди рідини, неправильну експлуатацію або стороннє втручання.'
  },
  {
    question: 'Скільки триває діагностика?',
    answer: 'Термін залежить від характеру несправності та моделі пристрою. Після отримання техніки менеджер повідомить орієнтовний строк.'
  }
]

const openedFaq = ref<string | null>(null)

const getFaqAnswerId = (index: number) => `warranty-faq-answer-${index}`

const handleFaqToggle = (question: string) => {
  openedFaq.value = openedFaq.value === question ? null : question
}

useSeoMeta({
  title: 'Гарантія на техніку Apple | GoldApple',
  description: 'Умови гарантії на техніку в GoldApple, порядок звернення, діагностика та допомога після покупки.',
  ogTitle: 'Гарантія та сервіс | GoldApple',
  ogDescription: 'Дізнайтеся про гарантійні умови, діагностику та порядок звернення до GoldApple.',
  ogType: 'website',
  ogSiteName: 'GoldApple',
  twitterCard: 'summary',
  twitterTitle: 'Гарантія та сервіс | GoldApple',
  twitterDescription: 'Гарантійні умови та допомога після покупки техніки в GoldApple.'
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      innerHTML: JSON.stringify({
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: warrantyFaqs.map(faq => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer
          }
        }))
      })
    }
  ]
})
</script>

<template>
  <main class="warranty-page">
    <section class="warranty-page__hero">
      <div class="warranty-page__container">
        <span class="warranty-page__eyebrow">Гарантія</span>

        <h1 class="warranty-page__title">
          Підтримка після покупки
        </h1>

        <p class="warranty-page__description">
          Якщо з пристроєм виникла проблема, ми допоможемо розібратися та підкажемо подальші дії.
        </p>
      </div>
    </section>

    <section class="warranty-page__section">
      <div class="warranty-page__container">
        <div class="warranty-page__cards">
          <article v-for="item in warrantyItems" :key="item.title" class="warranty-page__card">
            <span class="warranty-page__card-line" />

            <h2 class="warranty-page__card-title">
              {{ item.title }}
            </h2>

            <p class="warranty-page__card-description">
              {{ item.description }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="warranty-page__dark-section">
      <div class="warranty-page__container">
        <div class="warranty-page__dark-header">
          <span class="warranty-page__eyebrow">Гарантійний випадок</span>

          <h2 class="warranty-page__dark-title">
            Що робити, якщо виникла проблема
          </h2>
        </div>

        <div class="warranty-page__steps">
          <article v-for="step in warrantySteps" :key="step.number" class="warranty-page__step">
            <span class="warranty-page__step-number">
              {{ step.number }}
            </span>

            <div class="warranty-page__step-content">
              <h3 class="warranty-page__step-title">
                {{ step.title }}
              </h3>

              <p class="warranty-page__step-description">
                {{ step.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="warranty-page__conditions-section">
      <div class="warranty-page__container">
        <div class="warranty-page__conditions">
          <div class="warranty-page__conditions-header">
            <span class="warranty-page__eyebrow">Умови</span>

            <h2 class="warranty-page__conditions-title">
              Важливо знати
            </h2>
          </div>

          <div class="warranty-page__conditions-list">
            <div
              v-for="condition in warrantyConditions"
              :key="condition.number"
              class="warranty-page__condition"
            >
              <span class="warranty-page__condition-number">
                {{ condition.number }}
              </span>

              <p class="warranty-page__condition-description">
                {{ condition.description }}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="warranty-page__faq-section">
      <div class="warranty-page__container">
        <div class="warranty-page__faq-layout">
          <div class="warranty-page__faq-header">
            <span class="warranty-page__eyebrow">FAQ</span>

            <h2 class="warranty-page__section-title">
              Поширені питання
            </h2>
          </div>

          <div class="warranty-page__faq">
            <article v-for="(faq, index) in warrantyFaqs" :key="faq.question" class="warranty-page__faq-item">
              <button
                type="button"
                class="warranty-page__faq-button"
                :aria-expanded="openedFaq === faq.question"
                :aria-controls="getFaqAnswerId(index)"
                @click="handleFaqToggle(faq.question)"
              >
                <span class="warranty-page__faq-question">
                  {{ faq.question }}
                </span>

                <span
                  class="warranty-page__faq-plus"
                  :class="{ 'warranty-page__faq-plus--active': openedFaq === faq.question }"
                  aria-hidden="true"
                >
                  +
                </span>
              </button>

              <div
                v-if="openedFaq === faq.question"
                :id="getFaqAnswerId(index)"
                class="warranty-page__faq-answer"
              >
                {{ faq.answer }}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="warranty-page__cta-section">
      <div class="warranty-page__container">
        <div class="warranty-page__cta">
          <div class="warranty-page__cta-content">
            <span class="warranty-page__cta-label">
              Потрібна допомога?
            </span>

            <h2 class="warranty-page__cta-title">
              Звʼяжіться з нами
            </h2>

            <p class="warranty-page__cta-description">
              Менеджер допоможе перевірити гарантію та підкаже, що робити далі.
            </p>
          </div>

          <NuxtLink to="/contacts" class="warranty-page__cta-button">
            Написати нам
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.warranty-page {
  width: 100%;
  background-color: $color-bg;

  &__container {
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
    padding: 0 16px;
  }

  &__hero {
    padding: 56px 0 48px;
  }

  &__eyebrow {
    display: inline-block;

    @include font(12px, 1, $mainFontName, $color-primary, 600);
  }

  &__title {
    max-width: 780px;
    margin-top: 14px;
    letter-spacing: -1.8px;

    @include font(40px, 1.05, $mainFontName, $color-text, 600);
  }

  &__description {
    max-width: 620px;
    margin-top: 18px;

    @include font(15px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__section {
    padding-bottom: 64px;
  }

  &__cards {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  &__card {
    display: flex;
    flex-direction: column;
    min-height: 220px;
    padding: 24px;
    background-color: $color-surface;
    border-radius: 22px;
  }

  &__card-line {
    width: 38px;
    height: 3px;
    background-color: $color-primary;
    border-radius: 999px;
  }

  &__card-title {
    margin-top: auto;

    @include font(20px, 1.2, $mainFontName, $color-text, 600);
  }

  &__card-description {
    margin-top: 12px;

    @include font(13px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__dark-section {
    padding: 64px 0;
    background-color: $color-dark;
  }

  &__dark-header {
    max-width: 650px;
    margin-bottom: 36px;
  }

  &__dark-title {
    margin-top: 12px;
    letter-spacing: -1.2px;

    @include font(32px, 1.08, $mainFontName, $color-surface, 600);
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

  &__conditions-section {
    padding: 64px 0;
  }

  &__conditions {
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
  }

  &__conditions-title {
    margin-top: 12px;

    @include font(32px, 1.05, $mainFontName, $color-text, 600);
  }

  &__conditions-list {
    border-top: 1px solid $color-border;
  }

  &__condition {
    display: grid;
    grid-template-columns: 40px 1fr;
    gap: 16px;
    padding: 22px 0;
    border-bottom: 1px solid $color-border;
  }

  &__condition-number {
    @include font(11px, 1, $mainFontName, $color-primary, 600);
  }

  &__condition-description {
    @include font(14px, 1.55, $mainFontName, $color-text, 400);
  }

  &__faq-section {
    padding: 64px 0 90px;
  }

  &__faq-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
  }

  &__section-title {
    margin-top: 12px;

    @include font(32px, 1.05, $mainFontName, $color-text, 600);
  }

  &__faq-item {
    border-bottom: 1px solid $color-border;
  }

  &__faq-button {
    width: 100%;
    padding: 22px 0;
    gap: 20px;
    text-align: left;

    @include flex(space-between, center);
    @include font(15px, 1.35, $mainFontName, $color-text, 500);
  }

  &__faq-plus {
    flex-shrink: 0;
    font-size: 24px;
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

    @include font(32px, 1.05, $mainFontName, $color-surface, 600);
  }

  &__cta-description {
    max-width: 520px;
    margin-top: 14px;

    @include font(14px, 1.5, $mainFontName, rgba($color-surface, 0.75), 400);
  }

  &__cta-button {
    flex-shrink: 0;
    min-height: 48px;
    padding: 0 22px;
    background-color: $color-surface;
    border-radius: 12px;
    text-decoration: none;

    @include flexCenter();
    @include font(14px, 1, $mainFontName, $color-text, 600);
  }

  @include breakpoint($tablet) {
    &__container {
      padding: 0 24px;
    }

    &__hero {
      padding: 80px 0 64px;
    }

    &__title {
      font-size: 56px;
    }

    &__description {
      font-size: 17px;
    }

    &__section {
      padding-bottom: 90px;
    }

    &__cards {
      grid-template-columns: repeat(3, 1fr);
    }

    &__dark-section,
    &__conditions-section {
      padding: 90px 0;
    }

    &__dark-title {
      font-size: 46px;
    }

    &__steps {
      grid-template-columns: repeat(2, 1fr);
    }

    &__conditions-title,
    &__section-title,
    &__cta-title {
      font-size: 44px;
    }

    &__faq-section {
      padding: 90px 0 120px;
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
  }

  @include breakpoint($tabletLandscape) {
    &__steps {
      grid-template-columns: repeat(4, 1fr);
    }

    &__conditions,
    &__faq-layout {
      grid-template-columns: 0.8fr 1.2fr;
      gap: 80px;
    }
  }
}
</style>