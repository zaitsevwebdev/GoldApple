<script setup lang="ts">
interface FaqItem {
  question: string
  answer: string
}

interface FaqCategory {
  id: string
  title: string
  items: FaqItem[]
}

const categories: FaqCategory[] = [
  {
    id: 'orders',
    title: 'Замовлення',
    items: [
      {
        question: 'Як оформити замовлення?',
        answer: 'Оберіть товар, додайте його до кошика та перейдіть до оформлення замовлення. Після цього менеджер звʼяжеться з вами для підтвердження деталей.'
      },
      {
        question: 'Чи можна змінити замовлення після оформлення?',
        answer: 'Так, якщо замовлення ще не передано на доставку. Для цього звʼяжіться з менеджером та повідомте номер замовлення.'
      },
      {
        question: 'Як дізнатися статус замовлення?',
        answer: 'Після оформлення замовлення менеджер повідомить актуальний статус та орієнтовний час отримання.'
      }
    ]
  },
  {
    id: 'delivery',
    title: 'Доставка',
    items: [
      {
        question: 'Де доступна доставка?',
        answer: 'Ми доставляємо замовлення по Києву та відправляємо товари по Україні через служби доставки.'
      },
      {
        question: 'Скільки коштує доставка?',
        answer: 'Вартість залежить від способу доставки та населеного пункту. Точну суму менеджер повідомить під час підтвердження замовлення.'
      },
      {
        question: 'Чи є самовивіз?',
        answer: 'Так, можливість самовивозу можна погодити з менеджером після оформлення замовлення.'
      }
    ]
  },
  {
    id: 'payment',
    title: 'Оплата',
    items: [
      {
        question: 'Які способи оплати доступні?',
        answer: 'Доступні способи оплати залежать від конкретного замовлення. Менеджер повідомить доступні варіанти під час підтвердження.'
      },
      {
        question: 'Чи можна оплатити частинами?',
        answer: 'Якщо для конкретного товару доступна оплата частинами, це буде зазначено під час оформлення або підтвердження замовлення.'
      }
    ]
  },
  {
    id: 'warranty',
    title: 'Гарантія',
    items: [
      {
        question: 'Чи є гарантія на техніку?',
        answer: 'Так. Гарантійний термін залежить від конкретного товару та повідомляється під час покупки.'
      },
      {
        question: 'Що робити у випадку несправності?',
        answer: 'Звʼяжіться з нами, повідомте модель пристрою та номер замовлення. Менеджер пояснить подальший порядок дій.'
      },
      {
        question: 'Що може не покриватися гарантією?',
        answer: 'Механічні пошкодження, сліди контакту з рідиною, неправильна експлуатація та стороннє втручання можуть не належати до гарантійних випадків.'
      }
    ]
  },
  {
    id: 'returns',
    title: 'Повернення',
    items: [
      {
        question: 'Чи можна повернути товар?',
        answer: 'Можливість повернення залежить від стану товару, його комплектації та умов продажу.'
      },
      {
        question: 'Що потрібно для повернення?',
        answer: 'Необхідно зберегти товар, комплектацію та підтвердження покупки. Перед поверненням звʼяжіться з менеджером.'
      },
      {
        question: 'Як повертаються кошти?',
        answer: 'Повернення коштів здійснюється після перевірки товару та залежить від способу початкової оплати.'
      }
    ]
  },
  {
    id: 'trade-in',
    title: 'Trade-In',
    items: [
      {
        question: 'Як працює Trade-In?',
        answer: 'Ви передаєте старий пристрій на оцінку, після чого його вартість можна використати як частину оплати нового пристрою.'
      },
      {
        question: 'Від чого залежить оцінка?',
        answer: 'Від моделі, обсягу памʼяті, зовнішнього стану, працездатності та стану акумулятора.'
      },
      {
        question: 'Онлайн-оцінка є остаточною?',
        answer: 'Ні. Онлайн-оцінка є попередньою. Остаточна сума визначається після фізичної перевірки пристрою.'
      }
    ]
  }
]

const faqStructuredData = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: categories.flatMap((category) => {
    return category.items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer
      }
    }))
  })
}

useSeoMeta({
  title: 'Часті питання про замовлення та доставку | GoldApple',
  description: 'Відповіді на часті питання про оформлення замовлень, доставку, оплату, гарантію, повернення та Trade-In у GoldApple.',
  ogTitle: 'Часті питання | GoldApple',
  ogDescription: 'Дізнайтеся більше про замовлення, доставку, оплату, гарантію, повернення та Trade-In.',
  ogType: 'website',
  ogSiteName: 'GoldApple',
  twitterCard: 'summary',
  twitterTitle: 'Часті питання | GoldApple',
  twitterDescription: 'Відповіді на часті питання покупців GoldApple.'
})

useHead({
  script: [
    {
      type: 'application/ld+json',
      textContent: JSON.stringify(faqStructuredData)
    }
  ]
})

const searchQuery = ref('')
const openedFaq = ref<string | null>(null)

const normalizedSearch = computed(() => {
  return searchQuery.value.trim().toLowerCase()
})

const filteredCategories = computed(() => {
  if (!normalizedSearch.value) {
    return categories
  }

  return categories
    .map((category) => ({
      ...category,
      items: category.items.filter((item) => {
        const searchableText = [
          item.question,
          item.answer,
          category.title
        ]
          .join(' ')
          .toLowerCase()

        return searchableText.includes(normalizedSearch.value)
      })
    }))
    .filter((category) => category.items.length > 0)
})

const getFaqKey = (categoryId: string, question: string) => {
  return `${categoryId}:${question}`
}

const getAnswerId = (categoryId: string, index: number) => {
  return `faq-answer-${categoryId}-${index}`
}

const isFaqOpened = (categoryId: string, question: string) => {
  return openedFaq.value === getFaqKey(categoryId, question)
}

const handleFaqToggle = (categoryId: string, question: string) => {
  const faqKey = getFaqKey(categoryId, question)

  openedFaq.value = openedFaq.value === faqKey ? null : faqKey
}

const handleSearchClear = () => {
  searchQuery.value = ''
}
</script>

<template>
  <main class="faq-page">
    <section class="faq-page__hero">
      <div class="faq-page__container">
        <span class="faq-page__eyebrow">FAQ</span>
        <h1 class="faq-page__title">Чим можемо допомогти?</h1>
        <p class="faq-page__description">
          Відповіді на найпоширеніші питання про замовлення, доставку,
          гарантію, повернення та Trade-In.
        </p>

        <div class="faq-page__search">
          <input
            v-model="searchQuery"
            type="search"
            class="faq-page__search-input"
            placeholder="Знайти відповідь"
            aria-label="Пошук у FAQ"
          >

          <button
            v-if="searchQuery"
            type="button"
            class="faq-page__search-clear"
            aria-label="Очистити пошук"
            @click="handleSearchClear"
          >
            <span class="faq-page__search-clear-icon" aria-hidden="true">
              ×
            </span>
          </button>
        </div>
      </div>
    </section>

    <section class="faq-page__content-section">
      <div class="faq-page__container">
        <div v-if="filteredCategories.length" class="faq-page__layout">
          <aside class="faq-page__sidebar">
            <span class="faq-page__sidebar-label">Категорії</span>

            <nav class="faq-page__navigation" aria-label="Категорії питань">
              <a
                v-for="category in filteredCategories"
                :key="category.id"
                :href="`#${category.id}`"
                class="faq-page__navigation-link"
              >
                <span class="faq-page__navigation-title">
                  {{ category.title }}
                </span>
                <span class="faq-page__navigation-count">
                  {{ category.items.length }}
                </span>
              </a>
            </nav>
          </aside>

          <div class="faq-page__categories">
            <section
              v-for="category in filteredCategories"
              :id="category.id"
              :key="category.id"
              class="faq-page__category"
            >
              <div class="faq-page__category-header">
                <h2 class="faq-page__category-title">
                  {{ category.title }}
                </h2>
                <span class="faq-page__category-count">
                  {{ category.items.length }}
                </span>
              </div>

              <div class="faq-page__questions">
                <article
                  v-for="(item, index) in category.items"
                  :key="item.question"
                  class="faq-page__item"
                >
                  <button
                    type="button"
                    class="faq-page__question"
                    :aria-expanded="isFaqOpened(category.id, item.question)"
                    :aria-controls="getAnswerId(category.id, index)"
                    @click="handleFaqToggle(category.id, item.question)"
                  >
                    <span class="faq-page__question-text">
                      {{ item.question }}
                    </span>
                    <span
                      class="faq-page__plus"
                      :class="{
                        'faq-page__plus--active': isFaqOpened(
                          category.id,
                          item.question
                        )
                      }"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </button>

                  <div
                    v-if="isFaqOpened(category.id, item.question)"
                    :id="getAnswerId(category.id, index)"
                    class="faq-page__answer"
                  >
                    {{ item.answer }}
                  </div>
                </article>
              </div>
            </section>
          </div>
        </div>

        <div v-else class="faq-page__empty">
          <span class="faq-page__empty-title">Нічого не знайдено</span>
          <p class="faq-page__empty-description">
            Спробуйте змінити пошуковий запит або переглянути всі питання.
          </p>
          <button
            type="button"
            class="faq-page__empty-button"
            @click="handleSearchClear"
          >
            Показати всі питання
          </button>
        </div>
      </div>
    </section>

    <section class="faq-page__cta-section">
      <div class="faq-page__container">
        <div class="faq-page__cta">
          <div class="faq-page__cta-content">
            <span class="faq-page__cta-label">
              Не знайшли відповідь?
            </span>
            <h2 class="faq-page__cta-title">Ми допоможемо</h2>
            <p class="faq-page__cta-description">
              Напишіть нам, і менеджер відповість на ваше питання.
            </p>
          </div>

          <NuxtLink to="/contacts" class="faq-page__cta-button">
            Звʼязатися з нами
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.faq-page {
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
    max-width: 760px;
    margin-top: 14px;
    letter-spacing: -1.8px;

    @include font(40px, 1.05, $mainFontName, $color-text, 600);
  }

  &__description {
    max-width: 640px;
    margin-top: 18px;

    @include font(15px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__search {
    position: relative;
    width: 100%;
    max-width: 620px;
    margin-top: 32px;
  }

  &__search-input {
    width: 100%;
    height: 56px;
    padding: 0 52px 0 18px;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 16px;
    outline: none;
    transition: border-color 0.2s ease;

    @include font(14px, 1, $mainFontName, $color-text, 400);

    &:focus {
      border-color: $color-primary;
    }

    &::placeholder {
      color: $color-text-secondary;
    }
  }

  &__search-clear {
    position: absolute;
    top: 50%;
    right: 8px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    border-radius: 50%;
    transform: translateY(-50%);
  }

  &__search-clear-icon {
    color: $color-text-secondary;
    font-size: 24px;
    line-height: 1;
  }

  &__content-section {
    padding-bottom: 90px;
  }

  &__layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 40px;
  }

  &__sidebar {
    display: none;
  }

  &__sidebar-label {
    display: block;
    margin-bottom: 14px;

    @include font(11px, 1, $mainFontName, $color-text-secondary, 600);
  }

  &__navigation {
    display: flex;
    flex-direction: column;
  }

  &__navigation-link {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 0;
    text-decoration: none;
    border-bottom: 1px solid $color-border;
    transition: color 0.2s ease;

    @include font(13px, 1.2, $mainFontName, $color-text, 500);

    &:hover {
      color: $color-primary;
    }
  }

  &__navigation-count {
    color: $color-text-secondary;
  }

  &__categories {
    min-width: 0;
  }

  &__category {
    scroll-margin-top: 110px;

    & + & {
      margin-top: 52px;
    }
  }

  &__category-header {
    display: flex;
    justify-content: space-between;
    gap: 20px;
    padding-bottom: 16px;
    border-bottom: 1px solid $color-border;
  }

  &__category-title {
    @include font(22px, 1.2, $mainFontName, $color-text, 600);
  }

  &__category-count {
    @include font(12px, 1, $mainFontName, $color-text-secondary, 500);
  }

  &__item {
    border-bottom: 1px solid $color-border;
  }

  &__question {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    width: 100%;
    padding: 22px 0;
    text-align: left;

    @include font(15px, 1.4, $mainFontName, $color-text, 500);
  }

  &__plus {
    flex-shrink: 0;
    font-size: 25px;
    font-weight: 300;
    line-height: 1;
    transition: transform 0.2s ease;

    &--active {
      transform: rotate(45deg);
    }
  }

  &__answer {
    max-width: 720px;
    padding: 0 44px 22px 0;

    @include font(13px, 1.65, $mainFontName, $color-text-secondary, 400);
  }

  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 300px;
    padding: 40px 24px;
    text-align: center;
    background-color: $color-surface;
    border-radius: 24px;
  }

  &__empty-title {
    @include font(22px, 1.2, $mainFontName, $color-text, 600);
  }

  &__empty-description {
    max-width: 460px;
    margin-top: 10px;

    @include font(14px, 1.5, $mainFontName, $color-text-secondary, 400);
  }

  &__empty-button {
    min-height: 44px;
    margin-top: 22px;
    padding: 0 18px;
    background-color: $color-dark;
    border-radius: 11px;

    @include font(13px, 1, $mainFontName, $color-surface, 600);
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
      padding: 80px 0 70px;
    }

    &__title {
      font-size: 56px;
    }

    &__description {
      font-size: 17px;
    }

    &__content-section {
      padding-bottom: 120px;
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
    &__layout {
      grid-template-columns: 220px minmax(0, 1fr);
      align-items: start;
      gap: 60px;
    }

    &__sidebar {
      position: sticky;
      top: 100px;
      display: block;
    }
  }
}
</style>