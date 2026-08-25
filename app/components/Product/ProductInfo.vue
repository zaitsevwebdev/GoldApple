<script setup lang="ts">
import type { Product } from '~/types/product'

const { addRecentlyViewed } = useRecentlyViewed()

const props = defineProps<{
  product: Product
}>()

const selectedColor = ref(
  props.product.colors?.find((color) => color.name === props.product.color)?.id
  ?? props.product.colors?.[0]?.id
  ?? ''
)

const selectedMemory = ref(
  props.product.memories?.find((memory) => memory.label === props.product.memory)?.id
  ?? props.product.memories?.[0]?.id
  ?? ''
)

const activeColor = computed(() => {
  return props.product.colors?.find((color) => color.id === selectedColor.value)
})

const activeMemory = computed(() => {
  return props.product.memories?.find((memory) => memory.id === selectedMemory.value)
})

const activePrice = computed(() => {
  return activeMemory.value?.price ?? props.product.price
})

const activeOldPrice = computed(() => {
  return activeMemory.value?.oldPrice ?? props.product.oldPrice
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

const availabilityModifier = computed(() => {
  return `product-info__availability--${props.product.availability.replaceAll('_', '-')}`
})

const isAvailableForPurchase = computed(() => {
  return ['in_stock', 'preorder'].includes(props.product.availability)
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('uk-UA').format(price)
}

watch(
  () => props.product.id,
  productId => {
    addRecentlyViewed(productId)
  },
  {
    immediate: true
  }
)

onMounted(() => {
  addRecentlyViewed(props.product.id)
})
</script>

<template>
  <div class="product-info">
    <span v-if="product.badge" class="product-info__badge">
      {{ product.badge }}
    </span>

    <h1 class="product-info__title">{{ product.title }}</h1>

    <span
      v-if="activeColor?.name || product.color"
      class="product-info__color-name"
    >
      {{ activeColor?.name ?? product.color }}
    </span>

    <span
      class="product-info__availability"
      :class="availabilityModifier"
    >
      <span class="product-info__availability-dot" aria-hidden="true" />
      {{ availabilityLabel }}
    </span>

    <div class="product-info__price">
      <strong class="product-info__current-price">
        {{ formatPrice(activePrice) }} ₴
      </strong>

      <span v-if="activeOldPrice" class="product-info__old-price">
        {{ formatPrice(activeOldPrice) }} ₴
      </span>
    </div>

    <ProductColors
      v-if="product.colors?.length"
      v-model="selectedColor"
      :colors="product.colors"
      class="product-info__colors"
    />

    <ProductMemory
      v-if="product.memories?.length"
      v-model="selectedMemory"
      :memories="product.memories"
      class="product-info__memory"
    />

    <ProductActions
      :product="product"
      :memory-id="selectedMemory"
      :color-id="selectedColor"
      :available="isAvailableForPurchase"
      class="product-info__actions"
    />

    <ProductBenefits class="product-info__benefits" />
  </div>
</template>

<style scoped lang="scss">
.product-info {
  min-width: 0;

  &__badge {
    display: inline-flex;
    padding: 7px 10px;
    background-color: rgba($color-primary, 0.08);
    border-radius: 999px;

    @include font(11px, 1, $mainFontName, $color-primary, 600);
  }

  &__title {
    margin-top: 20px;
    letter-spacing: -1.8px;

    @include font(36px, 1.05, $mainFontName, $color-text, 500);
  }

  &__color-name {
    display: block;
    margin-top: 18px;

    @include font(15px, 1.3, $mainFontName, $color-text-secondary, 400);
  }

  &__availability {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 6px;
    margin-top: 7px;

    @include font(12px, 1, $mainFontName, $color-text-secondary, 500);

    &--in-stock {
      color: $color-success;
    }

    &--preorder {
      color: $color-primary;
    }

    &--out-of-stock {
      color: $color-danger;
    }
  }

  &__availability-dot {
    flex-shrink: 0;
    width: 6px;
    height: 6px;
    background-color: currentColor;
    border-radius: 50%;
  }

  &__price {
    display: flex;
    flex-direction: column;
    gap: 7px;
    margin-top: 30px;
  }

  &__current-price {
    @include font(30px, 1.1, $mainFontName, $color-text, 700);
  }

  &__old-price {
    width: fit-content;
    text-decoration: line-through;

    @include font(14px, 1.2, $mainFontName, $color-text-secondary, 400);
  }

  &__colors {
    margin-top: 32px;
  }

  &__memory {
    margin-top: 26px;
  }

  &__actions {
    margin-top: 22px;
  }

  &__benefits {
    margin-top: 24px;
  }

  @include breakpoint($tablet) {
    &__title {
      font-size: 42px;
    }

    &__current-price {
      font-size: 34px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__title {
      font-size: 48px;
    }
  }
}
</style>