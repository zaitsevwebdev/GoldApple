<script setup lang="ts">
import type { ProductCategory } from '~/types/product'

import macbookImage from '~/assets/images/macbook-air-m5.png'

interface ProductPromo {
  eyebrow: string
  title: string
  description: string
  price: string
  linkText: string
  category: ProductCategory
  image: string
  alt: string
}

const productPromo: ProductPromo = {
  eyebrow: 'Легкий. Потужний.',
  title: 'MacBook Air',
  description: 'Для роботи. Навчання. І більшого.',
  price: '44 999 ₴',
  linkText: 'Дивитися Mac',
  category: 'mac',
  image: macbookImage,
  alt: 'MacBook Air'
}

const productPromoLink = {
  path: '/catalog',
  query: {
    category: productPromo.category
  }
}
</script>

<template>
  <section class="product-promo-widget">
    <div class="product-promo-widget__container">
      <div class="product-promo-widget__content">
        <span class="product-promo-widget__eyebrow">
          {{ productPromo.eyebrow }}
        </span>

        <h2 class="product-promo-widget__title">
          {{ productPromo.title }}
        </h2>

        <p class="product-promo-widget__description">
          {{ productPromo.description }}
        </p>

        <p class="product-promo-widget__price">
          Від
          <strong class="product-promo-widget__price-value">
            {{ productPromo.price }}
          </strong>
        </p>

        <NuxtLink
          :to="productPromoLink"
          class="product-promo-widget__link"
        >
          {{ productPromo.linkText }}
          <span
            class="product-promo-widget__link-arrow"
            aria-hidden="true"
          >
            →
          </span>
        </NuxtLink>
      </div>

      <div class="product-promo-widget__visual">
        <img
          :src="productPromo.image"
          :alt="productPromo.alt"
          class="product-promo-widget__image"
        >
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.product-promo-widget {
  width: 100%;
  padding: 0 24px;

  &__container {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
    overflow: hidden;
    background-color: #eaf4fc;
    border-radius: 24px;
  }

  &__content {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    padding: 36px 24px;
  }

  &__eyebrow {
    text-transform: uppercase;
    letter-spacing: 2px;

    @include font(11px, 1.2, $mainFontName, $color-text-secondary, 700);
  }

  &__title {
    margin-top: 24px;
    letter-spacing: -1.5px;

    @include font(38px, 1, $mainFontName, $color-text, 500);
  }

  &__description {
    max-width: 320px;
    margin-top: 20px;

    @include font(22px, 1.3, $mainFontName, $color-text-secondary, 400);
  }

  &__price {
    margin-top: 28px;

    @include font(16px, 1.4, $mainFontName, $color-text, 400);
  }

  &__price-value {
    font-weight: 700;
  }

  &__link {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 6px;
    margin-top: 28px;
    text-decoration: none;

    @include font(15px, 1.2, $mainFontName, $color-primary, 600);
  }

  &__link-arrow {
    transition: transform 0.2s ease;
  }

  &__link:hover &__link-arrow {
    transform: translateX(3px);
  }

  &__visual {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 280px;
    padding: 0 24px 36px;
  }

  &__image {
    display: block;
    width: 100%;
    height: auto;
    max-height: 260px;
    object-fit: contain;
  }

  @include breakpoint($tablet) {
    &__content {
      padding: 48px 40px;
    }

    &__title {
      font-size: 48px;
    }

    &__description {
      font-size: 26px;
    }

    &__visual {
      min-height: 340px;
      padding: 0 40px 48px;
    }

    &__image {
      max-height: 280px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__container {
      flex-direction: row;
      min-height: 440px;
    }

    &__content {
      justify-content: center;
      width: 40%;
      padding: 64px 56px;
    }

    &__visual {
      width: 60%;
      min-height: 440px;
      padding: 48px 56px;
    }

    &__image {
      max-height: 260px;
    }
  }
}
</style>