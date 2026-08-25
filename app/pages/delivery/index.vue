<script setup lang="ts">
interface DeliveryOption {
  title: string
  description: string
}

const deliveryOptions: DeliveryOption[] = [
  {
    title: 'Доставка по Києву',
    description: 'Доставимо замовлення курʼєром у зручний для вас час.'
  },
  {
    title: 'Нова пошта',
    description: 'Відправляємо замовлення у відділення та поштомати по всій Україні.'
  },
  {
    title: 'Самовивіз',
    description: 'Заберіть замовлення самостійно після підтвердження менеджером.'
  }
]

useSeoMeta({
  title: 'Доставка техніки по Україні | GoldApple',
  description: 'Умови доставки замовлень GoldApple по Києву та Україні: кур’єрська доставка, Нова пошта й самовивіз.',
  ogTitle: 'Доставка | GoldApple',
  ogDescription: 'Дізнайтеся про доступні способи доставки техніки по Києву та всій Україні.',
  ogType: 'website',
  ogSiteName: 'GoldApple',
  twitterCard: 'summary',
  twitterTitle: 'Доставка | GoldApple',
  twitterDescription: 'Кур’єрська доставка, Нова пошта та самовивіз замовлень GoldApple.'
})
</script>

<template>
  <main class="delivery-page">
    <section class="delivery-page__hero">
      <div class="delivery-page__container">
        <span class="delivery-page__eyebrow">Доставка</span>
        <h1 class="delivery-page__title">
          Отримайте замовлення зручно
        </h1>
        <p class="delivery-page__description">
          Доставка по Києву та Україні. Оберіть спосіб, який підходить саме вам.
        </p>
      </div>
    </section>

    <section
      class="delivery-page__options-section"
      aria-label="Способи доставки"
    >
      <div class="delivery-page__container">
        <div class="delivery-page__options">
          <article
            v-for="(option, index) in deliveryOptions"
            :key="option.title"
            class="delivery-page__option"
          >
            <span class="delivery-page__option-number">
              {{ String(index + 1).padStart(2, '0') }}
            </span>
            <h2 class="delivery-page__option-title">
              {{ option.title }}
            </h2>
            <p class="delivery-page__option-description">
              {{ option.description }}
            </p>
          </article>
        </div>
      </div>
    </section>

    <section class="delivery-page__map-section">
      <div class="delivery-page__container">
        <div class="delivery-page__map-layout">
          <div class="delivery-page__map-info">
            <span class="delivery-page__eyebrow">Київ</span>
            <h2 class="delivery-page__map-title">
              Ми працюємо у Києві
            </h2>
            <p class="delivery-page__map-description">
              Для самовивозу або курʼєрської доставки деталі та адресу
              погоджуйте з менеджером після оформлення замовлення.
            </p>

            <p class="delivery-page__map-note">
              Карта показує Київ як основний регіон роботи магазину.
            </p>
          </div>

          <div class="delivery-page__map">
            <iframe
              src="https://www.google.com/maps?q=Kyiv,Ukraine&output=embed"
              class="delivery-page__map-frame"
              loading="lazy"
              allowfullscreen
              referrerpolicy="no-referrer-when-downgrade"
              title="Регіон роботи GoldApple у Києві"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="delivery-page__info-section">
      <div class="delivery-page__container">
        <div class="delivery-page__info">
          <div class="delivery-page__info-content">
            <span class="delivery-page__eyebrow">Важливо</span>
            <h2 class="delivery-page__info-title">
              Перед відправленням ми підтвердимо замовлення
            </h2>
          </div>

          <p class="delivery-page__info-description">
            Менеджер звʼяжеться з вами, уточнить наявність, спосіб доставки,
            контактні дані та орієнтовний час отримання.
          </p>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.delivery-page {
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
    max-width: 600px;
    margin-top: 18px;

    @include font(15px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__options-section {
    padding-bottom: 64px;
  }

  &__options {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  &__option {
    display: flex;
    flex-direction: column;
    min-height: 220px;
    padding: 24px;
    background-color: $color-surface;
    border-radius: 22px;
  }

  &__option-number {
    @include font(12px, 1, $mainFontName, $color-primary, 600);
  }

  &__option-title {
    margin-top: auto;

    @include font(20px, 1.2, $mainFontName, $color-text, 600);
  }

  &__option-description {
    margin-top: 10px;

    @include font(13px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__map-section {
    padding: 64px 0;
    background-color: $color-dark;
  }

  &__map-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 32px;
  }

  &__map-title {
    margin-top: 12px;
    letter-spacing: -1px;

    @include font(32px, 1.08, $mainFontName, $color-surface, 600);
  }

  &__map-description {
    max-width: 500px;
    margin-top: 18px;

    @include font(14px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__map-note {
    margin-top: 24px;
    padding: 16px;
    border: 1px solid rgba($color-surface, 0.1);
    border-radius: 14px;

    @include font(12px, 1.5, $mainFontName, $color-text-secondary, 400);
  }

  &__map {
    width: 100%;
    height: 320px;
    overflow: hidden;
    background-color: $color-surface;
    border-radius: 24px;
  }

  &__map-frame {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
  }

  &__info-section {
    padding: 64px 0 90px;
  }

  &__info {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    padding: 28px;
    background-color: $color-surface;
    border-radius: 24px;
  }

  &__info-title {
    max-width: 560px;
    margin-top: 12px;

    @include font(28px, 1.1, $mainFontName, $color-text, 600);
  }

  &__info-description {
    @include font(14px, 1.6, $mainFontName, $color-text-secondary, 400);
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

    &__options-section {
      padding-bottom: 90px;
    }

    &__options {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &__map-section {
      padding: 90px 0;
    }

    &__map-title {
      font-size: 44px;
    }

    &__map {
      height: 420px;
    }

    &__info-section {
      padding: 90px 0 120px;
    }

    &__info {
      padding: 40px;
    }

    &__info-title {
      font-size: 38px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__map-layout {
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
      align-items: center;
      gap: 56px;
    }

    &__info {
      grid-template-columns: 1fr 1fr;
      align-items: end;
      gap: 60px;
    }
  }
}
</style>