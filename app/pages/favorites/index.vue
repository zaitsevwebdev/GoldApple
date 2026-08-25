<script setup lang="ts">
import heartImage from '~/assets/icons/heart.svg?raw'
import { products } from '~/data/products'

useSeoMeta({
  title: 'Обране | GoldApple',
  description: 'Збережені товари GoldApple, до яких ви можете швидко повернутися пізніше.',
  robots: 'noindex, nofollow'
})

const { favoriteIds } = useFavorites()

const favoriteProducts = computed(() => {
  return products.filter((product) => {
    return favoriteIds.value.includes(product.id)
  })
})
</script>

<template>
  <div class="favorites-page">
    <div class="favorites-page__container">
      <nav
        class="favorites-page__breadcrumbs"
        aria-label="Навігаційний шлях"
      >
        <NuxtLink to="/" class="favorites-page__breadcrumb-link">
          Головна
        </NuxtLink>
        <span
          class="favorites-page__breadcrumb-separator"
          aria-hidden="true"
        >
          /
        </span>
        <span
          class="favorites-page__breadcrumb-current"
          aria-current="page"
        >
          Обране
        </span>
      </nav>

      <h1 class="favorites-page__title">Обране</h1>

      <div
        v-if="favoriteProducts.length === 0"
        class="favorites-page__empty"
      >
        <span
          class="favorites-page__empty-icon"
          aria-hidden="true"
          v-html="heartImage"
        />

        <h2 class="favorites-page__empty-title">
          Тут поки порожньо
        </h2>

        <p class="favorites-page__empty-description">
          Зберігайте товари, щоб швидко повернутися до них пізніше.
        </p>

        <NuxtLink
          to="/catalog"
          class="favorites-page__empty-button"
        >
          Перейти до каталогу
        </NuxtLink>
      </div>

      <div v-else class="favorites-page__content">
        <CatalogProductGrid :products="favoriteProducts" />
      </div>
    </div>
    <RecentlyViewedProducts class="favorites-page__recently-viewed" />
  </div>
</template>

<style scoped lang="scss">
.favorites-page {
  width: 100%;
  padding: 48px 16px 80px;

  &__container {
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
  }

  &__breadcrumbs {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 6px;
  }

  &__breadcrumb-link,
  &__breadcrumb-separator,
  &__breadcrumb-current {
    @include font(13px, 1.2, $mainFontName, $color-text-secondary, 400);
  }

  &__breadcrumb-link {
    text-decoration: none;
  }

  &__title {
    margin-top: 24px;
    margin-bottom: 36px;
    letter-spacing: -1.4px;

    @include font(40px, 1.05, $mainFontName, $color-text, 500);
  }

  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 340px;
    padding: 32px 20px;
    text-align: center;
    background-color: $color-surface;
    border-radius: 28px;
  }

  &__empty-icon {
    width: 44px;
    height: 44px;
    margin-bottom: 24px;
    color: $color-text;

    :deep(svg) {
      display: block;
      width: 100%;
      height: 100%;
    }
  }

  &__empty-title {
    @include font(24px, 1.2, $mainFontName, $color-text, 500);
  }

  &__empty-description {
    max-width: 500px;
    margin-top: 12px;

    @include font(16px, 1.5, $mainFontName, $color-text-secondary, 400);
  }

  &__empty-button {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 44px;
    margin-top: 24px;
    padding: 0 20px;
    text-decoration: none;
    background-color: $color-dark;
    border-radius: 12px;

    @include font(14px, 1, $mainFontName, $color-surface, 600);
  }

  &__content {
    width: 100%;
  }
  
  &__recently-viewed {
    margin-top: 64px;
  }

  @include breakpoint($tablet) {
    &__recently-viewed {
      margin-top: 80px;
    }
  }

  @include breakpoint($tablet) {
    padding: 56px 24px 96px;

    &__title {
      font-size: 52px;
    }

    &__empty {
      min-height: 420px;
      padding: 40px;
    }
  }
}
</style>