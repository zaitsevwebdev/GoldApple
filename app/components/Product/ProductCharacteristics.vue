<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{
  product: Product
}>()
</script>

<template>
  <section class="product-characteristics">
    <span class="product-characteristics__eyebrow">Характеристики</span>

    <h2 class="product-characteristics__title">
      {{ product.characteristicsTitle }}
    </h2>

    <p
      v-if="product.description"
      class="product-characteristics__description"
    >
      {{ product.description }}
    </p>

    <dl
      v-if="product.characteristics?.length"
      class="product-characteristics__list"
    >
      <div
        v-for="characteristic in product.characteristics"
        :key="characteristic.label"
        class="product-characteristics__item"
      >
        <dt class="product-characteristics__label">
          {{ characteristic.label }}
        </dt>
        <dd class="product-characteristics__value">
          {{ characteristic.value }}
        </dd>
      </div>
    </dl>
  </section>
</template>

<style scoped lang="scss">
.product-characteristics {
  margin-top: 72px;

  &__eyebrow {
    text-transform: uppercase;
    letter-spacing: 2px;

    @include font(11px, 1.2, $mainFontName, $color-primary, 700);
  }

  &__title {
    max-width: 700px;
    margin-top: 16px;
    letter-spacing: -1.5px;

    @include font(34px, 1.05, $mainFontName, $color-text, 500);
  }

  &__description {
    max-width: 760px;
    margin-top: 14px;

    @include font(16px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__list {
    margin: 40px 0 0;
    border-top: 1px solid $color-border;
  }

  &__item {
    display: grid;
    grid-template-columns: 1fr;
    gap: 6px;
    padding: 18px 0;
    border-bottom: 1px solid $color-border;
  }

  &__label,
  &__value {
    margin: 0;
  }

  &__label {
    @include font(14px, 1.4, $mainFontName, $color-text-secondary, 400);
  }

  &__value {
    @include font(14px, 1.4, $mainFontName, $color-text, 500);
  }

  @include breakpoint($tablet) {
    margin-top: 96px;

    &__title {
      font-size: 44px;
    }

    &__description {
      font-size: 18px;
    }

    &__item {
      grid-template-columns: 260px minmax(0, 1fr);
      gap: 32px;
    }
  }
}
</style>