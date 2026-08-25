<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{
  product: Product
}>()

const visibleColors = computed(() => {
  return props.product.colors?.slice(0, 4) ?? []
})

const hiddenColorsCount = computed(() => {
  const colorsCount = props.product.colors?.length ?? 0

  return Math.max(0, colorsCount - 4)
})

const availabilityLabel = computed(() => {
  if (props.product.availability === 'in_stock') {
    return 'В наявності'
  }

  if (props.product.availability === 'preorder') {
    return 'Під замовлення'
  }

  return 'Немає в наявності'
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('uk-UA').format(price)
}
</script>

<template>
  <article class="product-card">
    <div class="product-card__top">
      <div class="product-card__labels">
        <span
          class="product-card__availability"
          :class="{
            'product-card__availability--preorder': product.availability === 'preorder',
            'product-card__availability--out-of-stock': product.availability === 'out_of_stock'
          }"
        >
          {{ availabilityLabel }}
        </span>

        <span
          v-if="product.condition === 'used'"
          class="product-card__condition"
        >
          Б/у
        </span>
      </div>

      <FavoriteButton :product-id="product.id" />
    </div>

    <NuxtLink
      :to="`/catalog/${product.slug}`"
      class="product-card__link"
    >
      <div class="product-card__visual">
        <img
          :src="product.image"
          :alt="product.title"
          class="product-card__image"
        >
      </div>

      <div class="product-card__content">
        <h2 class="product-card__title">{{ product.title }}</h2>

        <div class="product-card__variant">
          <span v-if="product.memory" class="product-card__variant-value">
            {{ product.memory }}
          </span>
          <span
            v-if="product.memory && product.color"
            class="product-card__variant-separator"
            aria-hidden="true"
          >
            ·
          </span>
          <span v-if="product.color" class="product-card__variant-value">
            {{ product.color }}
          </span>
        </div>

        <div v-if="visibleColors.length" class="product-card__colors">
          <span
            v-for="color in visibleColors"
            :key="color.id"
            class="product-card__color"
            :style="{ backgroundColor: color.hex }"
            :title="color.name"
          />

          <span
            v-if="hiddenColorsCount"
            class="product-card__colors-more"
          >
            +{{ hiddenColorsCount }}
          </span>
        </div>

        <div
          v-if="product.condition === 'used' && product.batteryHealth"
          class="product-card__battery"
        >
          Battery Health {{ product.batteryHealth }}%
        </div>

        <div class="product-card__price">
          <span
            v-if="product.oldPrice"
            class="product-card__old-price"
          >
            {{ formatPrice(product.oldPrice) }} ₴
          </span>

          <strong class="product-card__current-price">
            {{ formatPrice(product.price) }} ₴
          </strong>
        </div>
      </div>
    </NuxtLink>

    <div class="product-card__actions">
      <AddToCartButton :product="product" variant="card" />
    </div>
  </article>
</template>

<style scoped lang="scss">
.product-card {
  display: flex;
  flex-direction: column;
  min-width: 0;
  padding: 16px;
  background-color: $color-surface;
  border-radius: 20px;

  &__top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    min-height: 38px;
  }

  &__labels {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }

  &__availability,
  &__condition {
    padding: 7px 9px;
    border-radius: 999px;

    @include font(10px, 1, $mainFontName, $color-primary, 600);
  }

  &__availability {
    background-color: rgba($color-primary, 0.08);

    &--preorder {
      color: $color-text-secondary;
      background-color: $color-bg;
    }

    &--out-of-stock {
      color: $color-danger;
      background-color: rgba($color-danger, 0.08);
    }
  }

  &__condition {
    color: $color-text-secondary;
    background-color: $color-bg;
  }

  &__link {
    display: flex;
    flex-grow: 1;
    flex-direction: column;
    min-width: 0;
    color: inherit;
    text-decoration: none;
  }

  &__visual {
    display: flex;
    align-items: center;
    justify-content: center;
    height: 200px;
    margin-top: 12px;
  }

  &__image {
    display: block;
    width: 100%;
    max-width: 240px;
    height: 100%;
    object-fit: contain;
    transition: transform 0.25s ease;
  }

  &__link:hover &__image {
    transform: scale(1.025);
  }

  &__content {
    margin-top: 18px;
  }

  &__title {
    @include font(17px, 1.3, $mainFontName, $color-text, 600);
  }

  &__variant {
    min-height: 18px;
    margin-top: 7px;

    @include font(12px, 1.4, $mainFontName, $color-text-secondary, 400);
  }

  &__colors {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 7px;
    min-height: 24px;
    margin-top: 12px;
  }

  &__color {
    flex-shrink: 0;
    width: 18px;
    height: 18px;
    border: 2px solid $color-surface;
    border-radius: 50%;
    box-shadow: 0 0 0 1px $color-border;
  }

  &__colors-more {
    margin-left: 2px;

    @include font(11px, 1, $mainFontName, $color-text-secondary, 500);
  }

  &__battery {
    margin-top: 10px;

    @include font(11px, 1.3, $mainFontName, $color-text-secondary, 400);
  }

  &__price {
    display: flex;
    flex-direction: column;
    justify-content: flex-end;
    gap: 4px;
    min-height: 48px;
    margin-top: 16px;
  }

  &__old-price {
    text-decoration: line-through;

    @include font(12px, 1.2, $mainFontName, $color-text-secondary, 400);
  }

  &__current-price {
    @include font(20px, 1.2, $mainFontName, $color-text, 700);
  }

  &__actions {
    margin-top: 18px;
  }

  @include breakpoint($tablet) {
    &__visual {
      height: 230px;
    }

    &__title {
      font-size: 18px;
    }
  }
}
</style>