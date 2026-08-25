<script setup lang="ts">
import type { Product } from '~/types/product'

const props = withDefaults(
  defineProps<{
    product: Product
    memoryId?: string
    colorId?: string
    variant?: 'card' | 'primary'
  }>(),
  {
    variant: 'primary'
  }
)

const { addToCart } = useCart()

const isDisabled = computed(() => {
  return props.product.availability === 'out_of_stock'
})

const buttonText = computed(() => {
  return isDisabled.value ? 'Немає в наявності' : 'Додати в кошик'
})

const handleAddToCart = () => {
  if (isDisabled.value) {
    return
  }

  const memoryId = props.memoryId
    ?? props.product.memories?.find((memory) => memory.label === props.product.memory)?.id
    ?? props.product.memories?.[0]?.id

  const colorId = props.colorId
    ?? props.product.colors?.find((color) => color.name === props.product.color)?.id
    ?? props.product.colors?.[0]?.id

  addToCart(props.product.id, memoryId, colorId)
}
</script>

<template>
  <button
    type="button"
    class="add-to-cart"
    :class="`add-to-cart--${variant}`"
    :disabled="isDisabled"
    @click.stop.prevent="handleAddToCart"
  >
    {{ buttonText }}
  </button>
</template>

<style scoped lang="scss">
.add-to-cart {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  transition: opacity 0.2s ease, background-color 0.2s ease;

  &:disabled {
    cursor: default;
    opacity: 0.4;
  }

  &--card {
    min-height: 44px;
    padding: 0 16px;
    background-color: $color-dark;
    border-radius: 12px;

    @include font(13px, 1, $mainFontName, $color-surface, 600);

    &:hover:not(:disabled) {
      opacity: 0.85;
    }
  }

  &--primary {
    min-height: 52px;
    padding: 0 20px;
    background-color: $color-primary;
    border-radius: 12px;

    @include font(15px, 1, $mainFontName, $color-surface, 600);

    &:hover:not(:disabled) {
      background-color: $color-primary-hover;
    }
  }
}
</style>