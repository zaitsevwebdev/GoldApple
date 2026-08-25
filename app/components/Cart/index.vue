<script setup lang="ts">
import CartImage from '~/assets/icons/cart.svg?raw'

const router = useRouter()
const { resolvedItems, countCart, subtotal, total, loadCart } = useCart()

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('uk-UA').format(price)
}

const handleCheckout = async () => {
  if (!resolvedItems.value.length) {
    return
  }

  await router.push('/checkout')
}

onMounted(() => {
  loadCart()
})
</script>

<template>
  <main class="cart-page">
    <div class="cart-page__container">
      <nav class="cart-page__breadcrumbs" aria-label="Навігаційний шлях">
        <NuxtLink to="/" class="cart-page__breadcrumb-link">
          Головна
        </NuxtLink>

        <span class="cart-page__breadcrumb-separator" aria-hidden="true">/</span>
        <span class="cart-page__breadcrumb-current">Кошик</span>
      </nav>

      <h1 class="cart-page__title">Ваш кошик</h1>

      <div v-if="resolvedItems.length" class="cart-page__layout">
        <div class="cart-page__products">
          <Item
            v-for="item in resolvedItems"
            :key="`${item.product.id}-${item.cartItem.memoryId}-${item.cartItem.colorId}`"
            :index="item.index"
            :product="item.product"
            :memory-id="item.cartItem.memoryId"
            :color-id="item.cartItem.colorId"
            :quantity="item.cartItem.quantity"
            :price="item.price"
            :old-price="item.oldPrice"
          />
        </div>

        <aside class="cart-page__summary">
          <h2 class="cart-page__summary-title">Разом</h2>

          <div class="cart-page__summary-row">
            <span class="cart-page__summary-label">{{ countCart }} товарів</span>
            <span class="cart-page__summary-value">
              {{ formatPrice(subtotal) }} ₴
            </span>
          </div>

          <div class="cart-page__summary-row">
            <span class="cart-page__summary-label">Доставка</span>
            <span class="cart-page__summary-value">Безкоштовно</span>
          </div>

          <div class="cart-page__divider" />

          <div class="cart-page__summary-row cart-page__summary-row--total">
            <strong class="cart-page__total-label">До сплати</strong>
            <strong class="cart-page__total-value">
              {{ formatPrice(total) }} ₴
            </strong>
          </div>

          <button
            type="button"
            class="cart-page__checkout-button"
            @click="handleCheckout"
          >
            Оформити замовлення
          </button>
        </aside>
      </div>

      <div v-else class="cart-page__empty">
        <div
          class="cart-page__empty-icon"
          aria-hidden="true"
          v-html="CartImage"
        />

        <h2 class="cart-page__empty-title">Ваш кошик порожній</h2>

        <p class="cart-page__empty-description">
          Додайте товари з каталогу, щоб оформити замовлення.
        </p>

        <NuxtLink to="/catalog" class="cart-page__empty-link">
          Перейти до каталогу
        </NuxtLink>
      </div>
    </div>
  </main>
</template>

<style scoped lang="scss">
  .cart-page {
    width: 100%;
    padding: 44px 16px 0;
    background-color: $color-bg;

    &__container {
      width: 100%;
      max-width: $laptop;
      margin: 0 auto;
    }

    &__breadcrumbs {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 6px;
    }

    &__breadcrumb-link,
    &__breadcrumb-separator,
    &__breadcrumb-current {
      text-decoration: none;

      @include font(12px, 1.2, $mainFontName, $color-text-secondary, 400);
    }

    &__title {
      margin-top: 28px;
      margin-bottom: 36px;
      letter-spacing: -1.5px;

      @include font(38px, 1.05, $mainFontName, $color-text, 500);
    }

    &__layout {
      display: grid;
      grid-template-columns: 1fr;
      gap: 24px;
    }

    &__products {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    &__summary {
      padding: 24px;
      background-color: $color-surface;
      border-radius: 24px;
    }

    &__summary-title {
      margin-bottom: 20px;

      @include font(16px, 1.2, $mainFontName, $color-text, 500);
    }

    &__summary-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 20px;
      margin-top: 16px;
    }

    &__summary-label,
    &__summary-value {
      @include font(14px, 1.2, $mainFontName, $color-text-secondary, 400);
    }

    &__total-label,
    &__total-value {
      @include font(18px, 1.2, $mainFontName, $color-text, 600);
    }

    &__divider {
      width: 100%;
      height: 1px;
      margin: 22px 0;
      background-color: $color-border;
    }

    &__checkout-button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      min-height: 52px;
      margin-top: 26px;
      background-color: $color-primary;
      border-radius: 13px;
      transition: background-color 0.2s ease;

      @include font(14px, 1, $mainFontName, $color-surface, 500);

      &:hover {
        background-color: $color-primary-hover;
      }
    }

    &__empty {
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      min-height: 380px;
      padding: 30px;
      text-align: center;
      background-color: $color-surface;
      border-radius: 26px;
    }

    &__empty-icon {
      width: 42px;
      height: 42px;

      :deep(svg) {
        width: 100%;
        height: 100%;
      }
    }

    &__empty-title {
      margin-top: 20px;

      @include font(24px, 1.2, $mainFontName, $color-text, 500);
    }

    &__empty-description {
      margin-top: 10px;

      @include font(14px, 1.5, $mainFontName, $color-text-secondary, 400);
    }

    &__empty-link {
      display: flex;
      align-items: center;
      justify-content: center;
      min-height: 44px;
      margin-top: 22px;
      padding: 0 20px;
      text-decoration: none;
      background-color: $color-dark;
      border-radius: 11px;

      @include font(13px, 1, $mainFontName, $color-surface, 500);
    }

    @include breakpoint($tablet) {
      padding: 56px 24px 0;

      &__title {
        font-size: 50px;
      }
    }

    @include breakpoint($tabletLandscape) {
      &__layout {
        grid-template-columns: minmax(0, 1fr) 330px;
        align-items: start;
      }

      &__summary {
        position: sticky;
        top: 100px;
      }
    }
  }
</style>