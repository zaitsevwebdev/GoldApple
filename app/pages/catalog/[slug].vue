<script setup lang="ts">
import { products } from '~/data/products'

const route = useRoute()

const productSlug = String(route.params.slug)
const product = products.find((productItem) => productItem.slug === productSlug)

if (!product) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Товар не знайдено'
  })
}

const seoDescription = product.description
  ?? `Купити ${product.title} у GoldApple. Актуальна ціна, доступні кольори, конфігурації, гарантія та доставка по Україні.`

useSeoMeta({
  title: `${product.title} | GoldApple`,
  description: seoDescription,
  ogTitle: product.title,
  ogDescription: seoDescription,
  ogType: 'website',
  ogSiteName: 'GoldApple',
  twitterCard: 'summary_large_image',
  twitterTitle: product.title,
  twitterDescription: seoDescription
})
</script>

<template>
  <main class="product-page">
    <div class="product-page__container">
      <ProductBreadcrumbs :product="product" />

      <div class="product-page__main">
        <ProductGallery :product="product" />
        <ProductInfo :product="product" />
      </div>

      <ProductCharacteristics :product="product" />

      <RecommendedProducts
        :exclude-product-id="product.id"
        class="product-page__recommended"
      />

      <RecentlyViewedProducts
        :exclude-product-id="product.id"
        class="product-page__recently-viewed"
      />
    </div>
  </main>
</template>

<style scoped lang="scss">
.product-page {
  width: 100%;
  padding: 32px 16px 72px;

  &__container {
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
  }

  &__main {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 40px;
    margin-top: 32px;
  }
  &__recommended,
  &__recently-viewed {
    margin-top: 64px;
  }

  @include breakpoint($tablet) {
    &__recommended,
    &__recently-viewed {
      margin-top: 80px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__recommended,
    &__recently-viewed {
      margin-top: 96px;
    }
  }

  @include breakpoint($tablet) {
    padding-top: 40px;
    padding-bottom: 96px;

    &__main {
      margin-top: 40px;
    }
  }

  @include breakpoint($tabletLandscape) {
    padding-top: 48px;

    &__main {
      grid-template-columns: minmax(0, 1.6fr) minmax(360px, 0.9fr);
      align-items: start;
      gap: 56px;
    }
  }

  @include breakpoint($laptop) {
    &__main {
      gap: 64px;
    }
  }
}
</style>