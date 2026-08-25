<script setup lang="ts">
import type { Product } from '~/types/product'

import { products } from '~/data/products'

const ITEMS_COUNT = 8

const newArrivals: Product[] = [...products]
  .sort((firstProduct, secondProduct) => secondProduct.id - firstProduct.id)
  .slice(0, ITEMS_COUNT)
</script>

<template>
  <section class="new-arrivals">
    <div class="new-arrivals__container">
      <div class="new-arrivals__header">
        <div class="new-arrivals__heading">
          <span class="new-arrivals__eyebrow">Щойно в GoldApple</span>
          <h2 class="new-arrivals__title">Нові надходження</h2>
        </div>

        <NuxtLink to="/catalog" class="new-arrivals__link">
          Дивитися всі
          <span class="new-arrivals__link-arrow" aria-hidden="true">→</span>
        </NuxtLink>
      </div>

      <div class="new-arrivals__list">
        <CatalogProductCard
          v-for="product in newArrivals"
          :key="product.id"
          :product="product"
          class="new-arrivals__card"
        />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.new-arrivals {
  width: 100%;
  padding: 72px 0;
  background-color: $color-bg;

  &__container {
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
    padding: 0 16px;
  }

  &__header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    margin-bottom: 32px;
  }

  &__heading {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  &__eyebrow {
    text-transform: uppercase;
    letter-spacing: 2px;

    @include font(11px, 1.2, $mainFontName, $color-primary, 700);
  }

  &__title {
    letter-spacing: -1.3px;

    @include font(34px, 1.05, $mainFontName, $color-text, 500);
  }

  &__link {
    display: none;
    text-decoration: none;

    @include font(14px, 1.2, $mainFontName, $color-primary, 500);
  }

  &__link-arrow {
    transition: transform 0.2s ease;
  }

  &__link:hover &__link-arrow {
    transform: translateX(3px);
  }

  &__list {
    display: flex;
    gap: 14px;
    padding-bottom: 8px;
    overflow-x: auto;
    scrollbar-width: none;
    scroll-snap-type: x mandatory;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  &__card {
    flex: 0 0 86%;
    scroll-snap-align: start;
  }

  @include breakpoint($mobile) {
    &__card {
      flex-basis: 72%;
    }
  }

  @include breakpoint($tablet) {
    padding: 88px 0;

    &__header {
      margin-bottom: 40px;
    }

    &__title {
      font-size: 44px;
    }

    &__link {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 6px;
    }

    &__list {
      gap: 16px;
    }

    &__card {
      flex-basis: calc(50% - 8px);
    }
  }

  @include breakpoint($tabletLandscape) {
    &__card {
      flex-basis: calc(33.333% - 11px);
    }
  }

  @include breakpoint($laptop) {
    padding: 104px 0;

    &__card {
      flex-basis: calc(25% - 12px);
    }
  }
}
</style>