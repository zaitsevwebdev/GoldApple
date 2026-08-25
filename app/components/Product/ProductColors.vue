<script setup lang="ts">
import type { ProductColor } from '~/types/product'

const props = defineProps<{
  colors: ProductColor[]
}>()

const selectedColor = defineModel<string>({
  required: true
})

const selectedColorName = computed(() => {
  return props.colors.find((color) => color.id === selectedColor.value)?.name ?? ''
})

const handleColorSelect = (colorId: string) => {
  selectedColor.value = colorId
}
</script>

<template>
  <div class="product-colors">
    <span class="product-colors__label">
      Колір:
      <strong class="product-colors__selected-name">
        {{ selectedColorName }}
      </strong>
    </span>

    <div class="product-colors__list">
      <button
        v-for="color in colors"
        :key="color.id"
        type="button"
        class="product-colors__item"
        :class="{ 'product-colors__item--active': selectedColor === color.id }"
        :aria-label="`Обрати колір ${color.name}`"
        :aria-pressed="selectedColor === color.id"
        @click="handleColorSelect(color.id)"
      >
        <span
          class="product-colors__color"
          :style="{ backgroundColor: color.hex }"
          aria-hidden="true"
        />
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.product-colors {
  &__label {
    @include font(13px, 1.4, $mainFontName, $color-text, 400);
  }

  &__selected-name {
    font-weight: 500;
  }

  &__list {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 8px;
    margin-top: 10px;
  }

  &__item {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 34px;
    height: 34px;
    border: 1px solid $color-border;
    border-radius: 50%;
    transition: border-color 0.2s ease;

    &--active {
      border: 2px solid $color-text;
    }
  }

  &__color {
    width: 24px;
    height: 24px;
    border: 1px solid $color-border;
    border-radius: 50%;
  }
}
</style>