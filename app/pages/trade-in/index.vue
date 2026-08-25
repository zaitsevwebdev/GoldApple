<script setup lang="ts">
import iphoneImage from '~/assets/images/apple-iphone-16-pro-natural-titanium-1Tb-Front-Back-View.webp'

type DeviceCondition = 'perfect' | 'good' | 'normal'

interface TradeInStep {
  number: string
  title: string
  description: string
}

interface TradeInBenefit {
  title: string
  description: string
}

interface TradeInFaq {
  question: string
  answer: string
}

interface SelectOption {
  value: string
  label: string
}

interface ConditionOption {
  value: DeviceCondition
  label: string
}

const modelOptions: SelectOption[] = [
  { value: 'iphone-16-pro', label: 'iPhone 16 Pro' },
  { value: 'iphone-15-pro', label: 'iPhone 15 Pro' },
  { value: 'iphone-14-pro', label: 'iPhone 14 Pro' }
]

const memoryOptions: SelectOption[] = [
  { value: '128', label: '128 GB' },
  { value: '256', label: '256 GB' },
  { value: '512', label: '512 GB' }
]

const conditionOptions: ConditionOption[] = [
  { value: 'perfect', label: 'Ідеальний' },
  { value: 'good', label: 'Хороший' },
  { value: 'normal', label: 'Із дефектами' }
]

const modelBasePrices: Record<string, number> = {
  'iphone-16-pro': 36000,
  'iphone-15-pro': 29000,
  'iphone-14-pro': 22000
}

const memoryPriceModifiers: Record<string, number> = {
  128: 0,
  256: 2500,
  512: 5500
}

const conditionPriceModifiers: Record<DeviceCondition, number> = {
  perfect: 2500,
  good: 0,
  normal: -3500
}

const steps: TradeInStep[] = [
  {
    number: '01',
    title: 'Оберіть пристрій',
    description: 'Вкажіть модель, памʼять та стан вашого iPhone.'
  },
  {
    number: '02',
    title: 'Отримайте оцінку',
    description: 'Ми попередньо розрахуємо вартість вашого пристрою.'
  },
  {
    number: '03',
    title: 'Передайте пристрій',
    description: 'Менеджер перевірить його стан та підтвердить фінальну оцінку.'
  },
  {
    number: '04',
    title: 'Отримайте знижку',
    description: 'Використайте вартість старого пристрою для покупки нового.'
  }
]

const benefits: TradeInBenefit[] = [
  {
    title: 'Швидка оцінка',
    description: 'Попередню вартість пристрою можна дізнатися за декілька хвилин.'
  },
  {
    title: 'Прозорі умови',
    description: 'Фінальна ціна залежить лише від моделі, комплектації та стану.'
  },
  {
    title: 'Вигідне оновлення',
    description: 'Вартість старого пристрою можна використати як частину оплати нового.'
  }
]

const faqs: TradeInFaq[] = [
  {
    question: 'Які пристрої можна здати в Trade-In?',
    answer: 'Для прикладу сервіс працює з iPhone. Надалі список можна розширити на iPad, Apple Watch, Mac та інші пристрої.'
  },
  {
    question: 'Від чого залежить вартість?',
    answer: 'Від моделі, обсягу памʼяті, зовнішнього стану, працездатності пристрою та стану акумулятора.'
  },
  {
    question: 'Чи збігається онлайн-оцінка з фінальною?',
    answer: 'Онлайн-оцінка є попередньою. Остаточна вартість визначається після перевірки пристрою.'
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
  title: 'Trade-In iPhone - онлайн-оцінка | GoldApple',
  description: 'Оцініть свій iPhone онлайн та використайте його вартість для покупки нового пристрою за програмою GoldApple Trade-In.',
  ogTitle: 'GoldApple Trade-In',
  ogDescription: 'Попередня онлайн-оцінка iPhone та вигідне оновлення пристрою.',
  ogType: 'website',
  ogSiteName: 'GoldApple',
  twitterCard: 'summary_large_image',
  twitterTitle: 'Trade-In iPhone | GoldApple',
  twitterDescription: 'Дізнайтеся орієнтовну вартість свого iPhone онлайн.'
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify(faqStructuredData)
    }
  ]
})

const estimateSectionRef = ref<HTMLElement | null>(null)
const selectedModel = ref('')
const selectedMemory = ref('')
const selectedCondition = ref<DeviceCondition>('good')
const openedFaq = ref<string | null>(null)

const estimatedPrice = computed(() => {
  if (!selectedModel.value || !selectedMemory.value) {
    return null
  }

  const basePrice = modelBasePrices[selectedModel.value] ?? 0
  const memoryModifier = memoryPriceModifiers[selectedMemory.value] ?? 0
  const conditionModifier = conditionPriceModifiers[selectedCondition.value]

  return Math.max(0, basePrice + memoryModifier + conditionModifier)
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('uk-UA').format(price)
}

const getFaqAnswerId = (index: number) => {
  return `trade-in-faq-answer-${index}`
}

const handleEstimateScroll = () => {
  estimateSectionRef.value?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

const handleConditionSelect = (condition: DeviceCondition) => {
  selectedCondition.value = condition
}

const handleFaqToggle = (question: string) => {
  openedFaq.value = openedFaq.value === question ? null : question
}
</script>

<template>
  <main class="trade-in-page">
    <section class="trade-in-page__hero">
      <div class="trade-in-page__container">
        <div class="trade-in-page__hero-inner">
          <div class="trade-in-page__hero-content">
            <span class="trade-in-page__eyebrow">
              GoldApple Trade-In
            </span>
            <h1 class="trade-in-page__hero-title">
              Старий iPhone.
              <br>
              Нова можливість.
            </h1>
            <p class="trade-in-page__hero-description">
              Здайте свій пристрій та використайте його вартість для покупки
              нового.
            </p>

            <button
              type="button"
              class="trade-in-page__hero-button"
              @click="handleEstimateScroll"
            >
              Оцінити пристрій
            </button>
          </div>

          <div class="trade-in-page__hero-visual">
            <span class="trade-in-page__hero-badge">
              до −25 000 ₴
            </span>
            <img
              :src="iphoneImage"
              alt="iPhone для програми Trade-In"
              class="trade-in-page__hero-image"
            >
          </div>
        </div>
      </div>
    </section>

    <section class="trade-in-page__section">
      <div class="trade-in-page__container">
        <div class="trade-in-page__section-heading">
          <span class="trade-in-page__section-label">Як це працює</span>
          <h2 class="trade-in-page__section-title">
            Чотири прості кроки
          </h2>
        </div>

        <div class="trade-in-page__steps">
          <article
            v-for="step in steps"
            :key="step.number"
            class="trade-in-page__step"
          >
            <span class="trade-in-page__step-number">
              {{ step.number }}
            </span>

            <div class="trade-in-page__step-content">
              <h3 class="trade-in-page__step-title">
                {{ step.title }}
              </h3>
              <p class="trade-in-page__step-description">
                {{ step.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section
      id="trade-in-estimate"
      ref="estimateSectionRef"
      class="trade-in-page__estimate-section"
    >
      <div class="trade-in-page__container">
        <div class="trade-in-page__estimate">
          <div class="trade-in-page__estimate-info">
            <span class="trade-in-page__section-label">Онлайн-оцінка</span>
            <h2 class="trade-in-page__estimate-title">
              Скільки коштує ваш iPhone?
            </h2>
            <p class="trade-in-page__estimate-description">
              Оберіть основні параметри пристрою та отримайте приблизну
              вартість Trade-In.
            </p>
            <p class="trade-in-page__estimate-note">
              Фінальна вартість визначається після перевірки пристрою
              менеджером.
            </p>
          </div>

          <div class="trade-in-page__form">
            <label class="trade-in-page__field">
              <span class="trade-in-page__field-label">Модель</span>
              <select
                v-model="selectedModel"
                class="trade-in-page__field-select"
              >
                <option value="">Оберіть модель</option>
                <option
                  v-for="model in modelOptions"
                  :key="model.value"
                  :value="model.value"
                >
                  {{ model.label }}
                </option>
              </select>
            </label>

            <label class="trade-in-page__field">
              <span class="trade-in-page__field-label">Памʼять</span>
              <select
                v-model="selectedMemory"
                class="trade-in-page__field-select"
              >
                <option value="">Оберіть памʼять</option>
                <option
                  v-for="memory in memoryOptions"
                  :key="memory.value"
                  :value="memory.value"
                >
                  {{ memory.label }}
                </option>
              </select>
            </label>

            <div class="trade-in-page__field">
              <span class="trade-in-page__field-label">
                Стан пристрою
              </span>

              <div class="trade-in-page__conditions">
                <button
                  v-for="condition in conditionOptions"
                  :key="condition.value"
                  type="button"
                  class="trade-in-page__condition"
                  :class="{
                    'trade-in-page__condition--active':
                      selectedCondition === condition.value
                  }"
                  :aria-pressed="selectedCondition === condition.value"
                  @click="handleConditionSelect(condition.value)"
                >
                  {{ condition.label }}
                </button>
              </div>
            </div>

            <Transition name="estimate">
              <div
                v-if="estimatedPrice !== null"
                class="trade-in-page__result"
                aria-live="polite"
              >
                <span class="trade-in-page__result-label">
                  Попередня оцінка
                </span>
                <strong class="trade-in-page__result-value">
                  до {{ formatPrice(estimatedPrice) }} ₴
                </strong>
                <p class="trade-in-page__result-description">
                  Точну вартість підтвердимо після огляду.
                </p>
              </div>
            </Transition>
          </div>
        </div>
      </div>
    </section>

    <section class="trade-in-page__section">
      <div class="trade-in-page__container">
        <div class="trade-in-page__section-heading">
          <span class="trade-in-page__section-label">Переваги</span>
          <h2 class="trade-in-page__section-title">
            Простий спосіб оновитися
          </h2>
        </div>

        <div class="trade-in-page__benefits">
          <article
            v-for="(benefit, index) in benefits"
            :key="benefit.title"
            class="trade-in-page__benefit"
          >
            <span class="trade-in-page__benefit-number">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h3 class="trade-in-page__benefit-title">
              {{ benefit.title }}
            </h3>
            <p class="trade-in-page__benefit-description">
              {{ benefit.description }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="trade-in-page__faq-section">
      <div class="trade-in-page__container">
        <div class="trade-in-page__faq-layout">
          <div class="trade-in-page__faq-heading">
            <span class="trade-in-page__section-label">FAQ</span>
            <h2 class="trade-in-page__section-title">
              Поширені питання
            </h2>
          </div>

          <div class="trade-in-page__faq">
            <article
              v-for="(faq, index) in faqs"
              :key="faq.question"
              class="trade-in-page__faq-item"
            >
              <button
                type="button"
                class="trade-in-page__faq-button"
                :aria-expanded="openedFaq === faq.question"
                :aria-controls="getFaqAnswerId(index)"
                @click="handleFaqToggle(faq.question)"
              >
                <span class="trade-in-page__faq-question">
                  {{ faq.question }}
                </span>
                <span
                  class="trade-in-page__faq-plus"
                  :class="{
                    'trade-in-page__faq-plus--active':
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
                class="trade-in-page__faq-answer"
              >
                {{ faq.answer }}
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>

    <section class="trade-in-page__cta-section">
      <div class="trade-in-page__container">
        <div class="trade-in-page__cta">
          <div class="trade-in-page__cta-content">
            <span class="trade-in-page__cta-label">
              GoldApple Trade-In
            </span>
            <h2 class="trade-in-page__cta-title">
              Час оновити свій iPhone
            </h2>
            <p class="trade-in-page__cta-description">
              Дізнайтеся орієнтовну вартість старого пристрою просто зараз.
            </p>
          </div>

          <button
            type="button"
            class="trade-in-page__cta-button"
            @click="handleEstimateScroll"
          >
            Почати оцінку
          </button>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.trade-in-page {
  width: 100%;
  overflow: hidden;
  background-color: $color-bg;

  &__container {
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
    padding: 0 16px;
  }

  &__hero {
    padding: 20px 0 48px;
  }

  &__hero-inner {
    display: flex;
    flex-direction: column;
    min-height: 560px;
    padding: 40px 24px 0;
    overflow: hidden;
    background-color: $color-dark;
    border-radius: 28px;
  }

  &__hero-content {
    position: relative;
    z-index: 2;
    max-width: 610px;
  }

  &__eyebrow,
  &__section-label {
    display: inline-block;

    @include font(12px, 1, $mainFontName, $color-primary, 600);
  }

  &__hero-title {
    margin-top: 18px;
    letter-spacing: -2px;

    @include font(40px, 1.02, $mainFontName, $color-surface, 600);
  }

  &__hero-description {
    max-width: 500px;
    margin-top: 20px;

    @include font(15px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__hero-button {
    min-height: 48px;
    margin-top: 28px;
    padding: 0 20px;
    background-color: $color-primary;
    border-radius: 12px;
    transition: background-color 0.2s ease;

    @include font(14px, 1, $mainFontName, $color-surface, 600);

    &:hover {
      background-color: $color-primary-hover;
    }
  }

  &__hero-visual {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 290px;
    margin-top: 30px;
  }

  &__hero-image {
    position: absolute;
    bottom: -30px;
    width: 82%;
    max-width: 400px;
    object-fit: contain;
  }

  &__hero-badge {
    position: absolute;
    top: 16px;
    right: 0;
    z-index: 2;
    padding: 10px 13px;
    background-color: $color-surface;
    border-radius: 999px;

    @include font(12px, 1, $mainFontName, $color-text, 600);
  }

  &__section {
    padding: 64px 0;
  }

  &__section-heading {
    max-width: 600px;
    margin-bottom: 32px;
  }

  &__section-title {
    margin-top: 12px;
    letter-spacing: -1.3px;

    @include font(32px, 1.05, $mainFontName, $color-text, 600);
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
    min-height: 230px;
    padding: 24px;
    background-color: $color-surface;
    border-radius: 22px;
  }

  &__step-number {
    @include font(13px, 1, $mainFontName, $color-primary, 600);
  }

  &__step-title {
    @include font(18px, 1.2, $mainFontName, $color-text, 600);
  }

  &__step-description {
    margin-top: 10px;

    @include font(13px, 1.5, $mainFontName, $color-text-secondary, 400);
  }

  &__estimate-section {
    padding: 64px 0;
    scroll-margin-top: 100px;
    background-color: $color-dark;
  }

  &__estimate {
    display: grid;
    grid-template-columns: 1fr;
    gap: 40px;
  }

  &__estimate-title {
    margin-top: 12px;
    letter-spacing: -1.3px;

    @include font(34px, 1.05, $mainFontName, $color-surface, 600);
  }

  &__estimate-description {
    max-width: 500px;
    margin-top: 18px;

    @include font(14px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__estimate-note {
    margin-top: 28px;
    padding: 16px;
    border: 1px solid rgba($color-surface, 0.1);
    border-radius: 14px;

    @include font(12px, 1.5, $mainFontName, $color-text-secondary, 400);
  }

  &__form {
    padding: 22px;
    background-color: $color-surface;
    border-radius: 24px;
  }

  &__field {
    display: block;

    & + & {
      margin-top: 22px;
    }
  }

  &__field-label {
    display: block;
    margin-bottom: 9px;

    @include font(12px, 1, $mainFontName, $color-text-secondary, 500);
  }

  &__field-select {
    width: 100%;
    height: 50px;
    padding: 0 14px;
    background-color: $color-bg;
    border: 1px solid $color-border;
    border-radius: 12px;

    @include font(14px, 1, $mainFontName, $color-text, 500);
  }

  &__conditions {
    display: grid;
    grid-template-columns: 1fr;
    gap: 8px;
  }

  &__condition {
    min-height: 44px;
    padding: 0 12px;
    border: 1px solid $color-border;
    border-radius: 10px;

    @include font(12px, 1, $mainFontName, $color-text, 500);

    &--active {
      color: $color-primary;
      background-color: rgba($color-primary, 0.06);
      border-color: $color-primary;
    }
  }

  &__result {
    margin-top: 26px;
    padding: 20px;
    background-color: $color-bg;
    border-radius: 16px;
  }

  &__result-label {
    display: block;

    @include font(11px, 1, $mainFontName, $color-text-secondary, 500);
  }

  &__result-value {
    display: block;
    margin-top: 8px;

    @include font(28px, 1, $mainFontName, $color-text, 700);
  }

  &__result-description {
    margin-top: 10px;

    @include font(11px, 1.4, $mainFontName, $color-text-secondary, 400);
  }

  &__benefits {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  &__benefit {
    min-height: 240px;
    padding: 26px;
    background-color: $color-surface;
    border-radius: 22px;
  }

  &__benefit-number {
    @include font(12px, 1, $mainFontName, $color-primary, 600);
  }

  &__benefit-title {
    margin-top: 56px;

    @include font(20px, 1.2, $mainFontName, $color-text, 600);
  }

  &__benefit-description {
    margin-top: 12px;

    @include font(13px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__faq-section {
    padding: 64px 0 90px;
  }

  &__faq-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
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
    padding: 36px 26px;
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

    @include font(14px, 1, $mainFontName, $color-text, 600);
  }

  @include breakpoint($mobile) {
    &__conditions {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @include breakpoint($tablet) {
    &__container {
      padding: 0 24px;
    }

    &__hero {
      padding: 32px 0 72px;
    }

    &__hero-inner {
      min-height: 520px;
      padding: 56px 56px 0;
    }

    &__hero-title {
      font-size: 58px;
    }

    &__hero-description {
      font-size: 17px;
    }

    &__hero-image {
      max-width: 430px;
    }

    &__section,
    &__estimate-section {
      padding: 90px 0;
    }

    &__section-heading {
      margin-bottom: 44px;
    }

    &__section-title {
      font-size: 46px;
    }

    &__steps {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &__estimate-title {
      font-size: 48px;
    }

    &__form {
      padding: 32px;
    }

    &__benefits {
      grid-template-columns: repeat(3, minmax(0, 1fr));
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
      padding: 50px;
    }

    &__cta-title {
      font-size: 46px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__hero-inner {
      display: grid;
      grid-template-columns: minmax(0, 1fr) minmax(380px, 0.8fr);
      align-items: center;
      min-height: 540px;
      padding: 64px;
    }

    &__hero-visual {
      height: 100%;
      margin-top: 0;
    }

    &__hero-image {
      bottom: -70px;
      width: 100%;
      max-width: 470px;
    }

    &__steps {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    &__estimate {
      grid-template-columns: minmax(0, 0.9fr) minmax(0, 1.1fr);
      gap: 80px;
    }

    &__faq-layout {
      grid-template-columns: 0.8fr 1.2fr;
      gap: 80px;
    }
  }

  @include breakpoint($laptop) {
    &__hero-title {
      font-size: 68px;
    }
  }
}

.estimate-enter-active,
.estimate-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.estimate-enter-from,
.estimate-leave-to {
  opacity: 0;
  transform: translateY(6px);
}
</style>