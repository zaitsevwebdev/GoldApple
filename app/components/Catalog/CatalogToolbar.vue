<script setup lang="ts">
import type { CatalogFilters, CatalogSort } from '~/types/catalog'

interface Props {
  productsCount: number
  filters: CatalogFilters
  sort: CatalogSort
  searchQuery?: string
}

interface SortOption {
  label: string
  value: CatalogSort
}

const props = defineProps<Props>()

const emit = defineEmits<{
  'update:sort': [value: CatalogSort]
  reset: []
  clearSearch: []
  openFilters: []
  removeCategory: [value: string]
  removeAvailability: [value: string]
  removeCondition: [value: string]
  removeColor: [value: string]
  removeMemory: [value: string]
}>()

const sortOptions: SortOption[] = [
  { label: 'За популярністю', value: 'popular' },
  { label: 'Від дешевих до дорогих', value: 'price-asc' },
  { label: 'Від дорогих до дешевих', value: 'price-desc' }
]

const categoryLabels: Record<string, string> = {
  iphone: 'iPhone',
  mac: 'Mac',
  ipad: 'iPad',
  watch: 'Apple Watch',
  airpods: 'AirPods',
  accessories: 'Аксесуари'
}

const availabilityLabels: Record<string, string> = {
  in_stock: 'В наявності',
  preorder: 'Під замовлення',
  out_of_stock: 'Немає в наявності'
}

const conditionLabels: Record<string, string> = {
  new: 'Нова техніка',
  used: 'Б/у техніка'
}

const isSortOpen = ref(false)

const activeSortLabel = computed(() => {
  return sortOptions.find((option) => option.value === props.sort)?.label
    ?? 'За популярністю'
})

const activeFiltersCount = computed(() => {
  return (
    props.filters.categories.length
    + props.filters.availability.length
    + props.filters.conditions.length
    + props.filters.colors.length
    + props.filters.memories.length
    + Number(props.filters.minPrice !== null)
    + Number(props.filters.maxPrice !== null)
    + Number(Boolean(props.searchQuery))
  )
})

const hasActiveFilters = computed(() => {
  return activeFiltersCount.value > 0
})

const hasPriceFilter = computed(() => {
  return props.filters.minPrice !== null || props.filters.maxPrice !== null
})

const priceLabel = computed(() => {
  const minPrice = props.filters.minPrice
  const maxPrice = props.filters.maxPrice

  if (minPrice !== null && maxPrice !== null) {
    return `${minPrice.toLocaleString('uk-UA')}–${maxPrice.toLocaleString('uk-UA')} ₴`
  }

  if (minPrice !== null) {
    return `Від ${minPrice.toLocaleString('uk-UA')} ₴`
  }

  if (maxPrice !== null) {
    return `До ${maxPrice.toLocaleString('uk-UA')} ₴`
  }

  return ''
})

const handleFiltersOpen = () => {
  emit('openFilters')
}

const handleFiltersReset = () => {
  emit('reset')
}

const handleSearchClear = () => {
  emit('clearSearch')
}

const handleSortToggle = () => {
  isSortOpen.value = !isSortOpen.value
}

const handleSortSelect = (value: CatalogSort) => {
  emit('update:sort', value)
  isSortOpen.value = false
}

const handleCategoryRemove = (value: string) => {
  emit('removeCategory', value)
}

const handleAvailabilityRemove = (value: string) => {
  emit('removeAvailability', value)
}

const handleConditionRemove = (value: string) => {
  emit('removeCondition', value)
}

const handleColorRemove = (value: string) => {
  emit('removeColor', value)
}

const handleMemoryRemove = (value: string) => {
  emit('removeMemory', value)
}
</script>

<template>
  <div class="catalog-toolbar">
    <div class="catalog-toolbar__top">
      <div class="catalog-toolbar__count">
        <strong class="catalog-toolbar__count-value">{{ productsCount }}</strong>
        <span class="catalog-toolbar__count-label">товарів</span>
      </div>

      <div class="catalog-toolbar__actions">
        <button
          type="button"
          class="catalog-toolbar__filter-button"
          @click="handleFiltersOpen"
        >
          <span>Фільтри</span>
          <span
            v-if="activeFiltersCount"
            class="catalog-toolbar__filter-count"
          >
            {{ activeFiltersCount }}
          </span>
        </button>

        <div class="catalog-toolbar__sort">
          <button
            type="button"
            class="catalog-toolbar__sort-button"
            aria-haspopup="listbox"
            :aria-expanded="isSortOpen"
            @click="handleSortToggle"
          >
            <span class="catalog-toolbar__sort-icon" aria-hidden="true">⇅</span>
            <span>{{ activeSortLabel }}</span>
          </button>

          <Transition name="catalog-sort">
            <div
              v-if="isSortOpen"
              class="catalog-toolbar__sort-menu"
              role="listbox"
              aria-label="Сортування товарів"
            >
              <button
                v-for="option in sortOptions"
                :key="option.value"
                type="button"
                role="option"
                class="catalog-toolbar__sort-option"
                :class="{ 'catalog-toolbar__sort-option--active': sort === option.value }"
                :aria-selected="sort === option.value"
                @click="handleSortSelect(option.value)"
              >
                <span>{{ option.label }}</span>
                <span
                  v-if="sort === option.value"
                  class="catalog-toolbar__sort-check"
                  aria-hidden="true"
                >
                  ✓
                </span>
              </button>
            </div>
          </Transition>
        </div>
      </div>
    </div>

    <div v-if="hasActiveFilters" class="catalog-toolbar__active-filters">
      <button
        type="button"
        class="catalog-toolbar__clear-button"
        @click="handleFiltersReset"
      >
        Очистити всі
        <span class="catalog-toolbar__remove-icon" aria-hidden="true">×</span>
      </button>

      <div class="catalog-toolbar__chips">
        <button
          v-if="searchQuery"
          type="button"
          class="catalog-toolbar__chip"
          @click="handleSearchClear"
        >
          Пошук: "{{ searchQuery }}"
          <span class="catalog-toolbar__remove-icon" aria-hidden="true">×</span>
        </button>

        <button
          v-for="category in filters.categories"
          :key="`category-${category}`"
          type="button"
          class="catalog-toolbar__chip"
          @click="handleCategoryRemove(category)"
        >
          {{ categoryLabels[category] ?? category }}
          <span class="catalog-toolbar__remove-icon" aria-hidden="true">×</span>
        </button>

        <button
          v-for="availability in filters.availability"
          :key="`availability-${availability}`"
          type="button"
          class="catalog-toolbar__chip"
          @click="handleAvailabilityRemove(availability)"
        >
          {{ availabilityLabels[availability] ?? availability }}
          <span class="catalog-toolbar__remove-icon" aria-hidden="true">×</span>
        </button>

        <button
          v-for="condition in filters.conditions"
          :key="`condition-${condition}`"
          type="button"
          class="catalog-toolbar__chip"
          @click="handleConditionRemove(condition)"
        >
          {{ conditionLabels[condition] ?? condition }}
          <span class="catalog-toolbar__remove-icon" aria-hidden="true">×</span>
        </button>

        <button
          v-for="color in filters.colors"
          :key="`color-${color}`"
          type="button"
          class="catalog-toolbar__chip"
          @click="handleColorRemove(color)"
        >
          Колір: {{ color }}
          <span class="catalog-toolbar__remove-icon" aria-hidden="true">×</span>
        </button>

        <button
          v-for="memory in filters.memories"
          :key="`memory-${memory}`"
          type="button"
          class="catalog-toolbar__chip"
          @click="handleMemoryRemove(memory)"
        >
          {{ memory }}
          <span class="catalog-toolbar__remove-icon" aria-hidden="true">×</span>
        </button>

        <span
          v-if="hasPriceFilter"
          class="catalog-toolbar__chip catalog-toolbar__chip--static"
        >
          {{ priceLabel }}
        </span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.catalog-toolbar {
  position: relative;
  width: 100%;
  margin-bottom: 24px;

  &__top {
    display: flex;
    flex-direction: column;
    gap: 14px;
  }

  &__count {
    display: flex;
    align-items: baseline;
    gap: 5px;
  }

  &__count-value {
    @include font(15px, 1.2, $mainFontName, $color-text, 600);
  }

  &__count-label {
    @include font(13px, 1.2, $mainFontName, $color-text-secondary, 400);
  }

  &__actions {
    display: flex;
    align-items: center;
    gap: 8px;
  }

  &__filter-button,
  &__sort-button {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 42px;
    padding: 0 16px;
    background-color: $color-surface;
    border-radius: 999px;

    @include font(13px, 1, $mainFontName, $color-text, 500);
  }

  &__filter-button {
    gap: 8px;
  }

  &__filter-count {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 20px;
    height: 20px;
    padding: 0 5px;
    background-color: $color-primary;
    border-radius: 999px;

    @include font(11px, 1, $mainFontName, $color-surface, 600);
  }

  &__sort {
    position: relative;
  }

  &__sort-button {
    gap: 8px;
    white-space: nowrap;
  }

  &__sort-icon {
    color: $color-primary;
    font-size: 16px;
  }

  &__sort-menu {
    position: absolute;
    top: calc(100% + 10px);
    right: 0;
    z-index: 20;
    width: 270px;
    padding: 8px;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 16px;
    box-shadow: 0 10px 30px rgba(0, 0, 0, 0.08);
  }

  &__sort-option {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 46px;
    padding: 0 14px;
    border-radius: 10px;
    transition: color 0.2s ease, background-color 0.2s ease;

    @include font(14px, 1.2, $mainFontName, $color-text, 400);

    &:hover {
      background-color: $color-bg;
    }

    &--active {
      color: $color-primary;
      background-color: rgba($color-primary, 0.06);
    }
  }

  &__sort-check {
    color: $color-primary;
  }

  &__active-filters {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 16px;
  }

  &__clear-button {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-height: 34px;
    padding: 0 12px;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 999px;

    @include font(12px, 1, $mainFontName, $color-text, 500);
  }

  &__chips {
    display: flex;
    flex-wrap: wrap;
    gap: 8px;
    min-width: 0;
  }

  &__chip {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 6px;
    min-height: 34px;
    padding: 0 12px;
    background-color: rgba($color-primary, 0.06);
    border: 1px solid rgba($color-primary, 0.2);
    border-radius: 999px;

    @include font(12px, 1, $mainFontName, $color-primary, 500);

    &--static {
      cursor: default;
    }
  }

  &__remove-icon {
    font-size: 16px;
    line-height: 1;
  }

  @include breakpoint($tablet) {
    &__top {
      flex-direction: row;
      align-items: center;
      justify-content: space-between;
    }

    &__actions {
      flex-shrink: 0;
    }

    &__active-filters {
      flex-direction: row;
      align-items: flex-start;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__filter-button {
      display: none;
    }
  }
}

.catalog-sort-enter-active,
.catalog-sort-leave-active {
  transition: opacity 0.15s ease, transform 0.15s ease;
}

.catalog-sort-enter-from,
.catalog-sort-leave-to {
  opacity: 0;
  transform: translateY(-5px);
}
</style>