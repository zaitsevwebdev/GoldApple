<script setup lang="ts">
useSeoMeta({
  title: 'Кошик | GoldApple',
  description: 'Перегляньте вибрані товари, змініть їх кількість та перейдіть до оформлення замовлення.',
  robots: 'noindex, nofollow'
})
</script>

<template>
  <Cart />
  <div class="cart-page__container">
    <RecentlyViewedProducts class="cart-page__recently-viewed" />
  </div>
</template>

<style scoped lang="scss">
  .cart-page {
    width: 100%;

    &__container {
      width: 100%;
      max-width: $laptop;
      margin: 0 auto;
      padding: 0 16px;
    }

    &__recently-viewed {
      margin: 64px 0 80px;
    }

    @include breakpoint($tablet) {
      &__container {
        padding: 0 24px;
      }

      &__recently-viewed {
        margin-top: 80px;
        margin-bottom: 96px;
      }
    }
  }
</style>