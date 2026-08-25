<script setup lang="ts">
import type { Product } from '~/types/product'

import { products } from '~/data/products'

const ITEMS_COUNT = 10
const SCROLL_DISTANCE = 340

const popularProducts = useState<Product[]>('popular-products', getPopularProducts)
const sliderRef = ref<HTMLElement | null>(null)

function getPopularProducts() {
  const shuffledProducts = [...products]

  for (let index = shuffledProducts.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1))

    ;[shuffledProducts[index], shuffledProducts[randomIndex]] = [
      shuffledProducts[randomIndex]!,
      shuffledProducts[index]!
    ]
  }

  return shuffledProducts.slice(0, ITEMS_COUNT)
}

const handleScrollLeft = () => {
  sliderRef.value?.scrollBy({
    left: -SCROLL_DISTANCE,
    behavior: 'smooth'
  })
}

const handleScrollRight = () => {
  sliderRef.value?.scrollBy({
    left: SCROLL_DISTANCE,
    behavior: 'smooth'
  })
}
</script>

<template>
  <section class="popular-products">
    <div class="popular-products__container">
      <div class="popular-products__header">
        <div class="popular-products__heading">
          <span class="popular-products__eyebrow">Вибір покупців</span>
          <h2 class="popular-products__title">Популярне зараз</h2>
        </div>

        <div class="popular-products__controls">
          <button
            type="button"
            class="popular-products__arrow"
            aria-label="Показати попередні товари"
            @click="handleScrollLeft"
          >
            <span aria-hidden="true">←</span>
          </button>

          <button
            type="button"
            class="popular-products__arrow"
            aria-label="Показати наступні товари"
            @click="handleScrollRight"
          >
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>

      <div ref="sliderRef" class="popular-products__list">
        <CatalogProductCard
          v-for="product in popularProducts"
          :key="product.id"
          :product="product"
          class="popular-products__card"
        />
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.popular-products {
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

  &__controls {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 10px;
  }

  &__arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    background-color: $color-surface;
    border-radius: 50%;
    transition: color .3s ease, border-color .3s ease;

    @include font(18px, 1, $mainFontName, $color-text, 400);

    &:hover {
      color: $color-primary;
      border: 1px solid $color-primary;
    }
  }

  &__list {
    display: flex;
    gap: 14px;
    padding-bottom: 8px;
    overflow-x: auto;
    scrollbar-width: none;
    scroll-behavior: smooth;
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

    &__arrow {
      width: 44px;
      height: 44px;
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