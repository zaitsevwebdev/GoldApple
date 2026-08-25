<script setup lang="ts">
import type { Product } from '~/types/product'

defineProps<{
  index: number
  product: Product
  memoryId?: string
  colorId?: string
  quantity: number
  price: number
  oldPrice?: number
}>()

const { updateQuantity, updateMemory, updateColor, removeFromCart } = useCart()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('uk-UA').format(price)
}

const handleRemove = (index: number) => {
  removeFromCart(index)
}

const handleMemoryChange = (index: number, memoryId: string) => {
  updateMemory(index, memoryId)
}

const handleColorChange = (index: number, colorId: string) => {
  updateColor(index, colorId)
}

const handleQuantityChange = (index: number, quantity: number) => {
  updateQuantity(index, quantity)
}
</script>

<template>
  <article class="cart-item">
    <NuxtLink :to="`/catalog/${product.slug}`" class="cart-item__image-link">
      <img
        :src="product.image"
        :alt="product.title"
        class="cart-item__image"
      >
    </NuxtLink>

    <div class="cart-item__body">
      <div class="cart-item__header">
        <div class="cart-item__info">
          <span class="cart-item__availability">В наявності</span>

          <NuxtLink :to="`/catalog/${product.slug}`" class="cart-item__title">
            {{ product.title }}
          </NuxtLink>
        </div>

        <button
          type="button"
          class="cart-item__remove-button"
          aria-label="Видалити товар"
          @click="handleRemove(index)"
        >
          <span class="cart-item__remove-icon" aria-hidden="true">×</span>
        </button>
      </div>

      <div v-if="product.memories?.length" class="cart-item__option">
        <span class="cart-item__option-label">Конфігурація</span>

        <div class="cart-item__memory-list">
          <button
            v-for="memory in product.memories"
            :key="memory.id"
            type="button"
            class="cart-item__memory-button"
            :class="{ 'cart-item__memory-button--active': memoryId === memory.id }"
            @click="handleMemoryChange(index, memory.id)"
          >
            {{ memory.label }}
          </button>
        </div>
      </div>

      <div v-if="product.colors?.length" class="cart-item__option">
        <span class="cart-item__option-label">Колір</span>

        <div class="cart-item__color-list">
          <button
            v-for="color in product.colors"
            :key="color.id"
            type="button"
            class="cart-item__color-button"
            :class="{ 'cart-item__color-button--active': colorId === color.id }"
            :aria-label="color.name"
            @click="handleColorChange(index, color.id)"
          >
            <span
              class="cart-item__color-preview"
              :style="{ backgroundColor: color.hex }"
            />
          </button>
        </div>
      </div>

      <div class="cart-item__footer">
        <div class="cart-item__quantity">
          <button
            type="button"
            class="cart-item__quantity-button"
            aria-label="Зменшити кількість"
            @click="handleQuantityChange(index, quantity - 1)"
          >
            <span aria-hidden="true">−</span>
          </button>

          <span class="cart-item__quantity-value">{{ quantity }}</span>

          <button
            type="button"
            class="cart-item__quantity-button"
            aria-label="Збільшити кількість"
            @click="handleQuantityChange(index, quantity + 1)"
          >
            <span aria-hidden="true">+</span>
          </button>
        </div>

        <div class="cart-item__price">
          <span v-if="oldPrice" class="cart-item__old-price">
            {{ formatPrice(oldPrice) }} ₴
          </span>

          <strong class="cart-item__current-price">
            {{ formatPrice(price * quantity) }} ₴
          </strong>
        </div>
      </div>
    </div>
  </article>
</template>

<style scoped lang="scss">
  .cart-item {
    display: flex;
    align-items: flex-start;
    gap: 18px;
    width: 100%;
    padding: 20px;
    background-color: $color-surface;
    border-radius: 24px;

    &__image-link {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      width: 105px;
      height: 125px;
      background-color: $color-bg;
      border-radius: 18px;
    }

    &__image {
      width: 88%;
      height: 88%;
      object-fit: contain;
    }

    &__body {
      flex: 1;
      min-width: 0;
    }

    &__header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 12px;
    }

    &__availability {
      display: block;
      margin-bottom: 7px;

      @include font(11px, 1.2, $mainFontName, $color-success, 500);

      &::before {
        content: '';
        display: inline-block;
        width: 6px;
        height: 6px;
        margin-right: 6px;
        background-color: $color-success;
        border-radius: 50%;
      }
    }

    &__title {
      color: $color-text;
      text-decoration: none;

      @include font(17px, 1.3, $mainFontName, $color-text, 500);
    }

    &__remove-button {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      justify-content: center;
      width: 34px;
      height: 34px;
      color: $color-text-secondary;
      background-color: $color-bg;
      border-radius: 50%;
    }

    &__remove-icon {
      font-size: 20px;
      line-height: 1;
    }

    &__option {
      margin-top: 18px;
    }

    &__option-label {
      display: block;
      margin-bottom: 9px;

      @include font(12px, 1.2, $mainFontName, $color-text-secondary, 400);
    }

    &__memory-list {
      display: flex;
      flex-wrap: wrap;
      gap: 7px;
    }

    &__memory-button {
      min-height: 34px;
      padding: 0 11px;
      border: 1px solid $color-border;
      border-radius: 9px;

      @include font(12px, 1, $mainFontName, $color-text, 400);

      &--active {
        color: $color-primary;
        border-color: $color-primary;
      }
    }

    &__color-list {
      display: flex;
      gap: 8px;
    }

    &__color-button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 30px;
      height: 30px;
      padding: 3px;
      border: 1px solid $color-border;
      border-radius: 50%;

      &--active {
        border-color: $color-text;
      }
    }

    &__color-preview {
      width: 100%;
      height: 100%;
      border-radius: 50%;
    }

    &__footer {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 16px;
      margin-top: 22px;
    }

    &__quantity {
      display: flex;
      align-items: center;
      height: 38px;
      overflow: hidden;
      border: 1px solid $color-border;
      border-radius: 10px;
    }

    &__quantity-button,
    &__quantity-value {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 38px;
      height: 100%;
    }

    &__quantity-button {
      font-size: 18px;
    }

    &__quantity-value {
      @include font(13px, 1, $mainFontName, $color-text, 500);
    }

    &__price {
      display: flex;
      flex-direction: column;
      gap: 4px;
      text-align: right;
    }

    &__old-price {
      text-decoration: line-through;

      @include font(12px, 1, $mainFontName, $color-text-secondary, 400);
    }

    &__current-price {
      @include font(19px, 1.2, $mainFontName, $color-text, 600);
    }

    @include breakpoint($tablet) {
      gap: 28px;
      padding: 24px;

      &__image-link {
        width: 170px;
        height: 190px;
      }

      &__title {
        font-size: 20px;
      }
    }

    @include breakpointMax($mobile) {
      flex-direction: column;

      &__image-link {
        width: 100%;
        height: 190px;
      }
    }
  }
</style>