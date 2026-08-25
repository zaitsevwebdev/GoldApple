<script setup lang="ts">
import type { CatalogFilters } from '~/types/catalog'
import type { Product, ProductColor } from '~/types/product'

interface FilterOption {
  id: string
  label: string
  value: string
}

const props = defineProps<{
  products: Product[]
}>()

const filters = defineModel<CatalogFilters>({
  required: true
})

const categoryOptions: FilterOption[] = [
  { id: 'iphone', label: 'iPhone', value: 'iphone' },
  { id: 'mac', label: 'Mac', value: 'mac' },
  { id: 'ipad', label: 'iPad', value: 'ipad' },
  { id: 'watch', label: 'Apple Watch', value: 'watch' },
  { id: 'airpods', label: 'AirPods', value: 'airpods' },
  { id: 'accessories', label: 'Аксесуари', value: 'accessories' }
]

const availabilityOptions: FilterOption[] = [
  { id: 'in-stock', label: 'В наявності', value: 'in_stock' },
  { id: 'preorder', label: 'Під замовлення', value: 'preorder' },
  { id: 'out-of-stock', label: 'Немає в наявності', value: 'out_of_stock' }
]

const conditionOptions: FilterOption[] = [
  { id: 'new', label: 'Нова техніка', value: 'new' },
  { id: 'used', label: 'Б/у техніка', value: 'used' }
]

const colorOptions = computed<ProductColor[]>(() => {
  const colors = new Map<string, ProductColor>()

  props.products.forEach((product) => {
    product.colors?.forEach((color) => {
      if (!colors.has(color.id)) {
        colors.set(color.id, color)
      }
    })
  })

  return [...colors.values()].sort((firstColor, secondColor) => {
    return firstColor.name.localeCompare(secondColor.name)
  })
})

const memoryOptions = computed<string[]>(() => {
  const memories = new Set<string>()

  props.products.forEach((product) => {
    product.memories?.forEach((memory) => {
      memories.add(memory.label)
    })
  })

  return [...memories].sort((firstMemory, secondMemory) => {
    return getMemoryValue(firstMemory) - getMemoryValue(secondMemory)
  })
})

const getMemoryValue = (memory: string) => {
  const numericValue = memory.match(/\d+/)?.[0]

  return numericValue ? Number(numericValue) : Number.MAX_SAFE_INTEGER
}

const handleResetFilters = () => {
  filters.value = {
    categories: [],
    availability: [],
    conditions: [],
    colors: [],
    memories: [],
    minPrice: null,
    maxPrice: null
  }
}
</script>

<template>
  <aside class="catalog-filter">
    <div class="catalog-filter__section">
      <h3 class="catalog-filter__title">Категорії</h3>

      <div class="catalog-filter__options">
        <label
          v-for="option in categoryOptions"
          :key="option.id"
          class="catalog-filter__option"
        >
          <input
            v-model="filters.categories"
            :value="option.value"
            type="checkbox"
            class="catalog-filter__checkbox"
          >
          <span class="catalog-filter__checkbox-view" />
          <span class="catalog-filter__label">{{ option.label }}</span>
        </label>
      </div>
    </div>

    <div class="catalog-filter__section">
      <h3 class="catalog-filter__title">Наявність</h3>

      <div class="catalog-filter__options">
        <label
          v-for="option in availabilityOptions"
          :key="option.id"
          class="catalog-filter__option"
        >
          <input
            v-model="filters.availability"
            :value="option.value"
            type="checkbox"
            class="catalog-filter__checkbox"
          >
          <span class="catalog-filter__checkbox-view" />
          <span class="catalog-filter__label">{{ option.label }}</span>
        </label>
      </div>
    </div>

    <div class="catalog-filter__section">
      <h3 class="catalog-filter__title">Стан</h3>

      <div class="catalog-filter__options">
        <label
          v-for="option in conditionOptions"
          :key="option.id"
          class="catalog-filter__option"
        >
          <input
            v-model="filters.conditions"
            :value="option.value"
            type="checkbox"
            class="catalog-filter__checkbox"
          >
          <span class="catalog-filter__checkbox-view" />
          <span class="catalog-filter__label">{{ option.label }}</span>
        </label>
      </div>
    </div>

    <div v-if="colorOptions.length" class="catalog-filter__section">
      <h3 class="catalog-filter__title">Колір</h3>

      <div class="catalog-filter__options catalog-filter__options--scroll">
        <label
          v-for="color in colorOptions"
          :key="color.id"
          class="catalog-filter__option"
        >
          <input
            v-model="filters.colors"
            :value="color.id"
            type="checkbox"
            class="catalog-filter__checkbox"
          >

          <span class="catalog-filter__color-wrapper">
            <span
              class="catalog-filter__color"
              :style="{ backgroundColor: color.hex }"
            />
          </span>

          <span class="catalog-filter__label">{{ color.name }}</span>
        </label>
      </div>
    </div>

    <div v-if="memoryOptions.length" class="catalog-filter__section">
      <h3 class="catalog-filter__title">Конфігурація</h3>

      <div class="catalog-filter__options catalog-filter__options--scroll">
        <label
          v-for="memory in memoryOptions"
          :key="memory"
          class="catalog-filter__option"
        >
          <input
            v-model="filters.memories"
            :value="memory"
            type="checkbox"
            class="catalog-filter__checkbox"
          >
          <span class="catalog-filter__checkbox-view" />
          <span class="catalog-filter__label">{{ memory }}</span>
        </label>
      </div>
    </div>

    <div class="catalog-filter__section">
      <h3 class="catalog-filter__title">Ціна</h3>

      <div class="catalog-filter__price-range">
        <input
          v-model.number="filters.minPrice"
          type="number"
          min="0"
          placeholder="Від"
          aria-label="Мінімальна ціна"
          class="catalog-filter__price-input"
        >
        <input
          v-model.number="filters.maxPrice"
          type="number"
          min="0"
          placeholder="До"
          aria-label="Максимальна ціна"
          class="catalog-filter__price-input"
        >
      </div>
    </div>

    <button
      type="button"
      class="catalog-filter__reset-button"
      @click="handleResetFilters"
    >
      Скинути фільтри
    </button>
  </aside>
</template>

<style scoped lang="scss">
.catalog-filter {
  width: 100%;
  padding: 24px 20px;
  background-color: $color-surface;
  border-radius: 20px;

  &__section + &__section {
    margin-top: 32px;
  }

  &__title {
    margin-bottom: 16px;

    @include font(14px, 1.2, $mainFontName, $color-text, 600);
  }

  &__options {
    display: flex;
    flex-direction: column;
    gap: 14px;

    &--scroll {
      max-height: 220px;
      padding-right: 4px;
      overflow-y: auto;
      scrollbar-width: thin;
    }
  }

  &__option {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 9px;
    width: fit-content;
    max-width: 100%;
    cursor: pointer;
  }

  &__checkbox {
    position: absolute;
    width: 1px;
    height: 1px;
    opacity: 0;
    pointer-events: none;

    &:checked + .catalog-filter__checkbox-view {
      background-color: $color-primary;
      border-color: $color-primary;

      &::after {
        opacity: 1;
      }
    }

    &:checked + .catalog-filter__color-wrapper {
      border-color: $color-text;
    }
  }

  &__checkbox-view {
    position: relative;
    flex-shrink: 0;
    width: 15px;
    height: 15px;
    border: 1px solid $color-text-secondary;
    border-radius: 4px;
    transition: background-color 0.2s ease, border-color 0.2s ease;

    &::after {
      content: '';
      position: absolute;
      top: 2px;
      left: 4px;
      width: 3px;
      height: 6px;
      border-right: 1.5px solid $color-surface;
      border-bottom: 1.5px solid $color-surface;
      opacity: 0;
      transform: rotate(45deg);
    }
  }

  &__label {
    overflow: hidden;
    text-overflow: ellipsis;

    @include font(13px, 1.4, $mainFontName, $color-text-secondary, 400);
  }

  &__color-wrapper {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 22px;
    padding: 3px;
    border: 1px solid transparent;
    border-radius: 50%;
    transition: border-color 0.2s ease;
  }

  &__color {
    width: 14px;
    height: 14px;
    border: 1px solid $color-border;
    border-radius: 50%;
  }

  &__price-range {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
  }

  &__price-input {
    width: 100%;
    min-width: 0;
    height: 40px;
    padding: 0 10px;
    color: $color-text;
    background-color: $color-bg;
    border: 1px solid $color-border;
    border-radius: 10px;
    outline: none;

    @include font(13px, 1, $mainFontName, $color-text, 400);

    &::placeholder {
      color: $color-text-secondary;
    }

    &:focus {
      border-color: $color-primary;
    }
  }

  &__reset-button {
    margin-top: 32px;
    transition: opacity 0.2s ease;

    @include font(13px, 1.2, $mainFontName, $color-primary, 500);

    &:hover {
      opacity: 0.7;
    }
  }

  @include breakpoint($tabletLandscape) {
    position: sticky;
    top: 120px;
    width: 220px;
  }
}
</style>