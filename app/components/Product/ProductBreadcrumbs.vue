<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{
  product: Product
}>()

const categoryNames: Record<string, string> = {
  iphone: 'iPhone',
  mac: 'Mac',
  ipad: 'iPad',
  watch: 'Apple Watch',
  airpods: 'AirPods',
  accessories: 'Аксесуари'
}
</script>

<template>
  <nav class="product-breadcrumbs" aria-label="Навігаційний шлях">
    <NuxtLink to="/" class="product-breadcrumbs__link">
      Головна
    </NuxtLink>

    <span class="product-breadcrumbs__separator" aria-hidden="true">/</span>

    <NuxtLink
      :to="{ path: '/catalog', query: { category: product.category } }"
      class="product-breadcrumbs__link"
    >
      {{ categoryNames[product.category] ?? product.category }}
    </NuxtLink>

    <span class="product-breadcrumbs__separator" aria-hidden="true">/</span>

    <span class="product-breadcrumbs__current" aria-current="page">
      {{ product.title }}
    </span>
  </nav>
</template>

<style scoped lang="scss">
.product-breadcrumbs {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 5px;
  overflow: hidden;
  white-space: nowrap;

  &__link,
  &__separator,
  &__current {
    flex-shrink: 0;

    @include font(12px, 1.4, $mainFontName, $color-text-secondary, 400);
  }

  &__link {
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: $color-text;
    }
  }

  &__current {
    flex-shrink: 1;
    overflow: hidden;
    text-overflow: ellipsis;
  }
}
</style>