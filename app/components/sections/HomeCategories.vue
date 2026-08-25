<script setup lang="ts">
import type { ProductCategory } from '~/types/product'

import accessoriesImage from '~/assets/images/categories/accessories.jpg'
import airpodsImage from '~/assets/images/categories/airpods-pro-3.webp'
import ipadImage from '~/assets/images/categories/ipad-11.webp'
import iphoneImage from '~/assets/images/categories/iphone-16-pro.webp'
import macbookImage from '~/assets/images/categories/macbook-air-m5.webp'
import watchImage from '~/assets/images/categories/watch.webp'

interface CategoryItem {
  title: string
  category: ProductCategory
  image: string
  alt: string
}

const categories: CategoryItem[] = [
  {
    title: 'iPhone',
    category: 'iphone',
    image: iphoneImage,
    alt: 'iPhone'
  },
  {
    title: 'Mac',
    category: 'mac',
    image: macbookImage,
    alt: 'Mac'
  },
  {
    title: 'iPad',
    category: 'ipad',
    image: ipadImage,
    alt: 'iPad'
  },
  {
    title: 'Apple Watch',
    category: 'watch',
    image: watchImage,
    alt: 'Apple Watch'
  },
  {
    title: 'AirPods',
    category: 'airpods',
    image: airpodsImage,
    alt: 'AirPods'
  },
  {
    title: 'Аксесуари',
    category: 'accessories',
    image: accessoriesImage,
    alt: 'Аксесуари'
  }
]

const getCategoryLink = (category: ProductCategory) => {
  return {
    path: '/catalog',
    query: { category }
  }
}
</script>

<template>
  <section class="home-categories">
    <div class="home-categories__container">
      <div class="home-categories__header">
        <div class="home-categories__heading">
          <span class="home-categories__eyebrow">Каталог</span>
          <h2 class="home-categories__title">Оберіть свою техніку</h2>
        </div>

        <NuxtLink to="/catalog" class="home-categories__catalog-link">
          Весь каталог
          <span class="home-categories__catalog-arrow" aria-hidden="true">→</span>
        </NuxtLink>
      </div>

      <div class="home-categories__list">
        <NuxtLink
          v-for="category in categories"
          :key="category.category"
          :to="getCategoryLink(category.category)"
          class="home-categories__card"
        >
          <div class="home-categories__image-wrapper">
            <img
              :src="category.image"
              :alt="category.alt"
              class="home-categories__image"
            >
          </div>

          <div class="home-categories__card-footer">
            <h3 class="home-categories__card-title">
              {{ category.title }}
            </h3>

            <div class="home-categories__card-action">
              <span class="home-categories__card-action-text">
                Дивитися
              </span>
              <span class="home-categories__card-arrow" aria-hidden="true">↗</span>
            </div>
          </div>
        </NuxtLink>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.home-categories {
  width: 100%;
  padding: 64px 0;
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
    letter-spacing: -1.2px;

    @include font(34px, 1.05, $mainFontName, $color-text, 500);
  }

  &__catalog-link {
    display: none;
    text-decoration: none;

    @include font(13px, 1.2, $mainFontName, $color-primary, 500);
  }

  &__catalog-arrow {
    transition: transform 0.2s ease;
  }

  &__catalog-link:hover &__catalog-arrow {
    transform: translateX(3px);
  }

  &__list {
    display: flex;
    gap: 16px;
    padding-bottom: 8px;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  &__card {
    display: flex;
    flex: 0 0 86%;
    flex-direction: column;
    min-height: 320px;
    padding: 20px;
    overflow: hidden;
    text-decoration: none;
    background-color: $color-surface;
    border-radius: 24px;
    transition: transform 0.25s ease, box-shadow 0.25s ease;

    &:hover {
      box-shadow: 0 10px 30px rgba($color-dark, 0.06);
      transform: translateY(-3px);
    }
  }

  &__image-wrapper {
    display: flex;
    flex: 1;
    align-items: center;
    justify-content: center;
    min-height: 220px;
  }

  &__image {
    width: 100%;
    max-width: 260px;
    max-height: 220px;
    object-fit: contain;
    transition: transform 0.3s ease;
  }

  &__card:hover &__image {
    transform: scale(1.03);
  }

  &__card-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 20px;
  }

  &__card-title {
    @include font(18px, 1.2, $mainFontName, $color-text, 500);
  }

  &__card-action {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
  }

  &__card-action-text {
    display: none;

    @include font(12px, 1.2, $mainFontName, $color-text-secondary, 400);
  }

  &__card-arrow {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    background-color: $color-bg;
    border-radius: 50%;

    @include font(13px, 1, $mainFontName, $color-text-secondary, 500);
  }

  @include breakpoint($mobile) {
    &__card-action-text {
      display: inline;
    }
  }

  @include breakpoint($tablet) {
    padding: 80px 0;

    &__header {
      margin-bottom: 40px;
    }

    &__title {
      font-size: 44px;
    }

    &__catalog-link {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 6px;
    }

    &__list {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      overflow: visible;
    }

    &__card {
      flex: initial;
    }

    &__card-title {
      font-size: 20px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__list {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }

  @include breakpoint($laptop) {
    padding: 96px 0;
  }
}
</style>