<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{
  product: Product
  memoryId?: string
  colorId?: string
  available: boolean
}>()

const router = useRouter()
const { addToCart } = useCart()

const handleBuyNow = async () => {
  if (!props.available) {
    return
  }

  addToCart(props.product.id, props.memoryId, props.colorId)
  await router.push('/cart')
}
</script>

<template>
  <div class="product-actions">
    <div class="product-actions__main">
      <AddToCartButton
        :product="product"
        :memory-id="memoryId"
        :color-id="colorId"
        variant="primary"
      />

      <FavoriteButton
        :product-id="product.id"
        variant="action"
      />
    </div>

    <button
      type="button"
      class="product-actions__buy-button"
      :disabled="!available"
      @click="handleBuyNow"
    >
      Купити зараз
    </button>
  </div>
</template>

<style scoped lang="scss">
.product-actions {
  display: flex;
  flex-direction: column;
  gap: 10px;
  margin-top: 18px;

  &__main {
    display: grid;
    grid-template-columns: minmax(0, 1fr) 52px;
    gap: 10px;
  }

  &__buy-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 52px;
    padding: 0 20px;
    color: $color-text;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 12px;
    transition: opacity 0.2s ease, background-color 0.2s ease;

    @include font(15px, 1, $mainFontName, $color-text, 600);

    &:hover:not(:disabled) {
      background-color: $color-bg;
    }

    &:disabled {
      cursor: default;
      opacity: 0.4;
    }
  }
}
</style>