<script setup lang="ts">
import type { CatalogFilters, CatalogSort } from '~/types/catalog'
import type { ProductCategory } from '~/types/product'

import { products } from '~/data/products'

const productCategories: ProductCategory[] = [
  'iphone',
  'mac',
  'ipad',
  'watch',
  'airpods',
  'accessories'
]

const categoryLabels: Record<ProductCategory, string> = {
  iphone: 'iPhone',
  mac: 'Mac',
  ipad: 'iPad',
  watch: 'Apple Watch',
  airpods: 'AirPods',
  accessories: 'Аксесуари'
}

const route = useRoute()
const router = useRouter()

const filters = ref<CatalogFilters>({
  categories: [],
  availability: [],
  conditions: [],
  colors: [],
  memories: [],
  minPrice: null,
  maxPrice: null
})

const sort = ref<CatalogSort>('popular')
const isFilterOpen = ref(false)

const searchQuery = computed(() => {
  return typeof route.query.search === 'string'
    ? route.query.search.trim()
    : ''
})

const normalizedSearchQuery = computed(() => {
  return searchQuery.value.toLowerCase()
})

const activeCategory = computed<ProductCategory | undefined>(() => {
  return isProductCategory(route.query.category)
    ? route.query.category
    : undefined
})

const pageHeading = computed(() => {
  if (searchQuery.value) {
    return `Результати пошуку: "${searchQuery.value}"`
  }

  if (activeCategory.value) {
    return categoryLabels[activeCategory.value]
  }

  return 'Каталог техніки'
})

const seoTitle = computed(() => {
  if (searchQuery.value) {
    return `Результати пошуку: "${searchQuery.value}" | GoldApple`
  }

  if (activeCategory.value) {
    return `${categoryLabels[activeCategory.value]} - купити в Україні | GoldApple`
  }

  return 'Каталог техніки Apple | GoldApple'
})

const seoDescription = computed(() => {
  if (searchQuery.value) {
    return `Результати пошуку товарів за запитом "${searchQuery.value}" у каталозі GoldApple.`
  }

  if (activeCategory.value) {
    const categoryName = categoryLabels[activeCategory.value]

    return `Купити ${categoryName} у GoldApple. Актуальні ціни, доступні конфігурації, гарантія та доставка по Україні.`
  }

  return 'Каталог техніки Apple у GoldApple: iPhone, Mac, iPad, Apple Watch, AirPods та аксесуари. Актуальні ціни, гарантія та доставка по Україні.'
})

const filteredProducts = computed(() => {
  const result = products.filter((product) => {
    const searchableText = [
      product.title,
      product.category,
      product.memory,
      product.color,
      product.description,
      product.conditionLabel,
      ...(product.colors?.map((color) => color.name) ?? []),
      ...(product.memories?.map((memory) => memory.label) ?? []),
      ...(product.characteristics?.flatMap((characteristic) => [
        characteristic.label,
        characteristic.value
      ]) ?? [])
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    const matchesSearch = (
      !normalizedSearchQuery.value
      || searchableText.includes(normalizedSearchQuery.value)
    )

    const matchesCategory = (
      !filters.value.categories.length
      || filters.value.categories.includes(product.category)
    )

    const matchesAvailability = (
      !filters.value.availability.length
      || filters.value.availability.includes(product.availability)
    )

    const matchesCondition = (
      !filters.value.conditions.length
      || filters.value.conditions.includes(product.condition)
    )

    const matchesColor = (
      !filters.value.colors.length
      || product.colors?.some((color) => {
        return filters.value.colors.includes(color.id)
      }) === true
    )

    const matchesMemory = (
      !filters.value.memories.length
      || product.memories?.some((memory) => {
        return filters.value.memories.includes(memory.label)
      }) === true
    )

    const matchesMinPrice = (
      filters.value.minPrice === null
      || product.price >= filters.value.minPrice
    )

    const matchesMaxPrice = (
      filters.value.maxPrice === null
      || product.price <= filters.value.maxPrice
    )

    return (
      matchesSearch
      && matchesCategory
      && matchesAvailability
      && matchesCondition
      && matchesColor
      && matchesMemory
      && matchesMinPrice
      && matchesMaxPrice
    )
  })

  if (sort.value === 'price-asc') {
    return [...result].sort((firstProduct, secondProduct) => {
      return firstProduct.price - secondProduct.price
    })
  }

  if (sort.value === 'price-desc') {
    return [...result].sort((firstProduct, secondProduct) => {
      return secondProduct.price - firstProduct.price
    })
  }

  return result
})

useSeoMeta({
  title: () => seoTitle.value,
  description: () => seoDescription.value,
  robots: () => searchQuery.value ? 'noindex, follow' : 'index, follow',
  ogTitle: () => seoTitle.value,
  ogDescription: () => seoDescription.value,
  ogType: 'website',
  ogSiteName: 'GoldApple',
  twitterCard: 'summary',
  twitterTitle: () => seoTitle.value,
  twitterDescription: () => seoDescription.value
})

function isProductCategory(value: unknown): value is ProductCategory {
  return (
    typeof value === 'string'
    && productCategories.some((category) => category === value)
  )
}

const applyCategoryFromQuery = () => {
  filters.value.categories = activeCategory.value
    ? [activeCategory.value]
    : []
}

const resetFilters = () => {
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

const handleSearchClear = async () => {
  const query = { ...route.query }

  delete query.search

  await router.replace({
    path: '/catalog',
    query
  })
}

const handleResetAll = async () => {
  resetFilters()

  await router.replace({
    path: '/catalog'
  })
}

const handleFilterOpen = () => {
  isFilterOpen.value = true
}

const handleFilterClose = () => {
  isFilterOpen.value = false
}

const handleCategoryRemove = async (value: string) => {
  filters.value.categories = filters.value.categories.filter((category) => {
    return category !== value
  })

  const query = { ...route.query }

  if (query.category === value) {
    delete query.category
  }

  await router.replace({
    path: '/catalog',
    query
  })
}

const handleAvailabilityRemove = (value: string) => {
  filters.value.availability = filters.value.availability.filter((item) => {
    return item !== value
  })
}

const handleConditionRemove = (value: string) => {
  filters.value.conditions = filters.value.conditions.filter((item) => {
    return item !== value
  })
}

const handleColorRemove = (value: string) => {
  filters.value.colors = filters.value.colors.filter((item) => {
    return item !== value
  })
}

const handleMemoryRemove = (value: string) => {
  filters.value.memories = filters.value.memories.filter((item) => {
    return item !== value
  })
}

watch(
  () => route.query.category,
  () => {
    applyCategoryFromQuery()
  },
  {
    immediate: true
  }
)
</script>

<template>
  <main class="catalog-page">
    <div class="catalog-page__container">
      <CatalogBreadcrumbs />
      <CatalogHeader :title="pageHeading" />

      <CatalogToolbar
        v-model:sort="sort"
        :products-count="filteredProducts.length"
        :filters="filters"
        :search-query="searchQuery"
        @reset="handleResetAll"
        @clear-search="handleSearchClear"
        @open-filters="handleFilterOpen"
        @remove-category="handleCategoryRemove"
        @remove-availability="handleAvailabilityRemove"
        @remove-condition="handleConditionRemove"
        @remove-color="handleColorRemove"
        @remove-memory="handleMemoryRemove"
      />

      <div class="catalog-page__content">
        <div class="catalog-page__desktop-filter">
          <CatalogFilter
            v-model="filters"
            :products="products"
          />
        </div>

        <CatalogProductGrid :products="filteredProducts" />
      </div>

      <Transition name="catalog-filter">
        <div
          v-if="isFilterOpen"
          class="catalog-page__filter-overlay"
          @click.self="handleFilterClose"
        >
          <div
            class="catalog-page__filter-panel"
            role="dialog"
            aria-modal="true"
            aria-labelledby="catalog-filter-title"
          >
            <div class="catalog-page__filter-header">
              <h2
                id="catalog-filter-title"
                class="catalog-page__filter-title"
              >
                Фільтри
              </h2>

              <button
                type="button"
                class="catalog-page__filter-close-button"
                aria-label="Закрити фільтри"
                @click="handleFilterClose"
              >
                <span aria-hidden="true">×</span>
              </button>
            </div>

            <CatalogFilter
              v-model="filters"
              :products="products"
            />

            <div class="catalog-page__filter-footer">
              <button
                type="button"
                class="catalog-page__filter-reset-button"
                @click="resetFilters"
              >
                Скинути
              </button>

              <button
                type="button"
                class="catalog-page__filter-submit-button"
                @click="handleFilterClose"
              >
                Показати {{ filteredProducts.length }} товарів
              </button>
            </div>
          </div>
        </div>
      </Transition>
    </div>
  </main>
</template>

<style scoped lang="scss">
.catalog-page {
  width: 100%;
  padding: 40px 16px 64px;

  &__container {
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
  }

  &__content {
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 24px;
  }

  &__desktop-filter {
    display: none;
  }

  &__filter-overlay {
    position: fixed;
    inset: 0;
    z-index: 500;
    display: flex;
    align-items: flex-end;
    background-color: rgba($color-dark, 0.35);
  }

  &__filter-panel {
    width: 100%;
    max-height: 90%;
    overflow-y: auto;
    background-color: $color-bg;
    border-radius: 24px 24px 0 0;
  }

  &__filter-header {
    position: sticky;
    top: 0;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: space-between;
    min-height: 64px;
    padding: 0 20px;
    background-color: $color-surface;
    border-bottom: 1px solid $color-border;
  }

  &__filter-title {
    @include font(18px, 1.2, $mainFontName, $color-text, 600);
  }

  &__filter-close-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    color: $color-text;
    font-size: 28px;
  }

  &__filter-footer {
    position: sticky;
    bottom: 0;
    z-index: 3;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 12px;
    padding: 12px 16px;
    background-color: $color-dark;
  }

  &__filter-reset-button,
  &__filter-submit-button {
    min-height: 44px;
    padding: 0 20px;
    border-radius: 10px;

    @include font(14px, 1, $mainFontName, $color-surface, 600);
  }

  &__filter-reset-button {
    flex-shrink: 0;
  }

  &__filter-submit-button {
    flex-grow: 1;
    background-color: $color-primary;
  }

  @include breakpoint($tablet) {
    padding: 48px 24px 80px;
  }

  @include breakpoint($tabletLandscape) {
    padding-top: 56px;
    padding-bottom: 96px;

    &__content {
      grid-template-columns: 220px minmax(0, 1fr);
      align-items: start;
      gap: 32px;
    }

    &__desktop-filter {
      display: block;
    }

    &__filter-overlay {
      display: none;
    }
  }

  @include breakpoint($laptop) {
    &__content {
      gap: 36px;
    }
  }
}

.catalog-filter-enter-active,
.catalog-filter-leave-active {
  transition: opacity 0.2s ease;
}

.catalog-filter-enter-from,
.catalog-filter-leave-to {
  opacity: 0;
}
</style>