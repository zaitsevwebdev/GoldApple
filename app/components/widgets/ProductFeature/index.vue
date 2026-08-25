<script setup lang="ts">
import airpodsImage from '~/assets/images/airpods-pro-3-hero.jpg'
import watchImage from '~/assets/images/apple-watch-ultra-3.png'

interface PromoItem {
  eyebrow: string
  title: string
  description: string
  linkText: string
  link: string
  image: string
  alt: string
  theme: 'light' | 'dark'
}

const promoItems: PromoItem[] = [
  {
    eyebrow: 'Просторовий звук',
    title: 'AirPods Pro',
    description: 'Більше музики. Менше шуму.',
    linkText: 'Детальніше',
    link: '/catalog?category=airpods',
    image: airpodsImage,
    alt: 'AirPods Pro',
    theme: 'light'
  },
  {
    eyebrow: 'Рухайся щодня',
    title: 'Apple Watch',
    description: 'Завжди на зв’язку. Завжди поруч.',
    linkText: 'Детальніше',
    link: '/catalog?category=watch',
    image: watchImage,
    alt: 'Apple Watch',
    theme: 'dark'
  }
]
</script>

<template>
  <section class="dual-promo-widget">
    <div class="dual-promo-widget__container">
      <NuxtLink
        v-for="item in promoItems"
        :key="item.title"
        :to="item.link"
        class="dual-promo-widget__card"
        :class="`dual-promo-widget__card--${item.theme}`"
      >
        <div class="dual-promo-widget__content">
          <span class="dual-promo-widget__eyebrow">
            {{ item.eyebrow }}
          </span>
          <h2 class="dual-promo-widget__title">
            {{ item.title }}
          </h2>
          <p class="dual-promo-widget__description">
            {{ item.description }}
          </p>

          <span class="dual-promo-widget__cta">
            {{ item.linkText }}
            <span class="dual-promo-widget__cta-arrow" aria-hidden="true">
              →
            </span>
          </span>
        </div>

        <div class="dual-promo-widget__visual">
          <img
            :src="item.image"
            :alt="item.alt"
            class="dual-promo-widget__image"
          >
        </div>
      </NuxtLink>
    </div>
  </section>
</template>

<style scoped lang="scss">
.dual-promo-widget {
  width: 100%;
  padding: 64px 24px;

  &__container {
    display: grid;
    grid-template-columns: 1fr;
    gap: 24px;
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
  }

  &__card {
    display: flex;
    flex-direction: column;
    min-height: 520px;
    padding: 40px 24px 20px;
    overflow: hidden;
    color: $color-text;
    text-decoration: none;
    border-radius: 24px;
    transition: transform 0.25s ease;

    &:hover {
      transform: translateY(-3px);
    }

    &--light {
      background-color: $color-surface;
    }

    &--dark {
      color: $color-surface;
      background-color: $color-dark;
    }
  }

  &__content {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
  }

  &__eyebrow {
    @include font(12px, 1.3, $mainFontName, $color-text-secondary, 400);
  }

  &__title {
    margin-top: 18px;
    color: inherit;
    letter-spacing: -1.2px;

    @include font(36px, 1, $mainFontName, inherit, 500);
  }

  &__description {
    max-width: 320px;
    margin-top: 4px;
    color: inherit;
    white-space: pre-line;

    @include font(21px, 1.25, $mainFontName, inherit, 400);
  }

  &__cta {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 5px;
    margin-top: 6px;

    @include font(13px, 1.2, $mainFontName, $color-primary, 500);
  }

  &__cta-arrow {
    transition: transform 0.2s ease;
  }

  &__card:hover &__cta-arrow {
    transform: translateX(3px);
  }

  &__visual {
    display: flex;
    flex: 1;
    align-items: flex-end;
    justify-content: center;
    width: 100%;
    min-height: 260px;
    margin-top: 24px;
  }

  &__image {
    display: block;
    width: 100%;
    max-width: 360px;
    max-height: 310px;
    object-fit: contain;
    object-position: bottom center;
    transition: transform 0.3s ease;
  }

  &__card:hover &__image {
    transform: scale(1.025);
  }

  @include breakpoint($tablet) {
    padding-top: 80px;
    padding-bottom: 80px;

    &__card {
      min-height: 560px;
      padding: 48px 40px 24px;
    }

    &__title {
      font-size: 42px;
    }

    &__description {
      font-size: 23px;
    }

    &__visual {
      min-height: 300px;
    }

    &__image {
      max-width: 400px;
      max-height: 340px;
    }
  }

  @include breakpoint($tabletLandscape) {
    padding-top: 96px;
    padding-bottom: 96px;

    &__container {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }

    &__card {
      min-height: 520px;
      padding: 56px 52px 28px;
    }

    &__visual {
      min-height: 320px;
      margin-top: 18px;
    }

    &__image {
      max-width: 420px;
      max-height: 350px;
    }
  }
}
</style>