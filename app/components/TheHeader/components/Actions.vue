<script setup lang="ts">
import CartImage from '~/assets/icons/cart.svg?raw'
import HeartImage from '~/assets/icons/heart.svg?raw'

const emit = defineEmits<{
  'update:searchOpen': [value: boolean]
}>()

const { countFavorites } = useFavorites()
const { countCart, loadCart } = useCart()

const handleSearchOpenUpdate = (isOpen: boolean) => {
  emit('update:searchOpen', isOpen)
}

onMounted(() => {
  loadCart()
})
</script>

<template>
  <div class="header-actions">
    <Search @update:open="handleSearchOpenUpdate" />

    <NuxtLink
      to="/favorites"
      class="header-actions__button"
      aria-label="Обране"
    >
      <span
        class="header-actions__icon"
        aria-hidden="true"
        v-html="HeartImage"
      />

      <span
        v-if="countFavorites > 0"
        class="header-actions__count"
      >
        {{ countFavorites }}
      </span>
    </NuxtLink>

    <NuxtLink
      to="/cart"
      class="header-actions__button"
      aria-label="Кошик"
    >
      <span
        class="header-actions__icon"
        aria-hidden="true"
        v-html="CartImage"
      />

      <span v-if="countCart > 0" class="header-actions__count">
        {{ countCart }}
      </span>
    </NuxtLink>
  </div>
</template>

<style scoped lang="scss">
.header-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: 2px;
  color: $color-surface;

  &__button {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    color: inherit;
    text-decoration: none;
    transition: opacity 0.2s ease;

    &:hover {
      opacity: 0.7;
    }
  }

  &__icon {
    display: block;

    :deep(svg) {
      display: block;
    }
  }

  &__count {
    position: absolute;
    top: 1px;
    right: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 16px;
    height: 16px;
    padding: 0 4px;
    background-color: $color-primary;
    border-radius: 999px;

    @include font(10px, 1, $mainFontName, $color-surface, 600);
  }

  @include breakpoint($mobile) {
    gap: 6px;
  }
}
</style>