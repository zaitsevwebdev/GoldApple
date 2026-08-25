<script setup lang="ts">
interface ProductBenefit {
  id: number
  icon: string
  text: string
}

const benefits: ProductBenefit[] = [
  { id: 1, icon: '⇄', text: 'Trade-In: знижка до 25 000 ₴' },
  { id: 2, icon: '↗', text: 'Доставка Новою поштою 1–2 дні' },
  { id: 3, icon: '✓', text: 'Офіційна гарантія 12 місяців' }
]
</script>

<template>
  <ul class="product-benefits">
    <li
      v-for="benefit in benefits"
      :key="benefit.id"
      class="product-benefits__item"
    >
      <span class="product-benefits__icon" aria-hidden="true">
        {{ benefit.icon }}
      </span>
      <span class="product-benefits__text">{{ benefit.text }}</span>
    </li>
  </ul>
</template>

<style scoped lang="scss">
.product-benefits {
  margin: 0;
  padding: 20px 0 0;
  list-style: none;
  border-top: 1px solid $color-border;

  &__item {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;

    & + & {
      margin-top: 14px;
    }
  }

  &__icon {
    flex-shrink: 0;
    width: 18px;

    @include font(14px, 1, $mainFontName, $color-text-secondary, 400);
  }

  &__text {
    @include font(13px, 1.4, $mainFontName, $color-text-secondary, 400);
  }
}
</style>