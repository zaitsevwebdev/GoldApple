<script setup lang="ts">
import HeartImage from '~/assets/icons/heart.svg?raw'

const props = withDefaults(
  defineProps<{
    productId: number
    variant?: 'default' | 'action'
  }>(),
  {
    variant: 'default'
  }
)

const { isFavorite, toggleFavorite } = useFavorites()

const isActive = computed(() => {
  return isFavorite(props.productId)
})

const handleFavoriteToggle = () => {
  toggleFavorite(props.productId)
}
</script>

<template>
  <button
    type="button"
    class="favorite-button"
    :class="[
      `favorite-button--${variant}`,
      { 'favorite-button--active': isActive }
    ]"
    :aria-label="isActive ? 'Видалити з обраного' : 'Додати в обране'"
    :aria-pressed="isActive"
    @click.stop.prevent="handleFavoriteToggle"
  >
    <span
      class="favorite-button__icon"
      aria-hidden="true"
      v-html="HeartImage"
    />
  </button>
</template>

<style scoped lang="scss">
.favorite-button {
  display: flex;
  align-items: center;
  justify-content: center;
  color: $color-text;
  background-color: $color-bg;
  border-radius: 50%;
  transition: color 0.2s ease, background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

  &:hover {
    transform: scale(1.04);
  }

  &--default {
    width: 38px;
    height: 38px;
  }

  &--action {
    width: 52px;
    height: 52px;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 12px;

    &:hover {
      background-color: $color-bg;
    }
  }

  &--active {
    color: $color-primary;
    border-color: $color-primary;
  }

  &__icon {
    display: block;
    width: 20px;
    height: 20px;

    :deep(svg) {
      display: block;
      width: 100%;
      height: 100%;
    }
  }
}
</style>