<script setup lang="ts">
import type { Product } from '~/types/product'

const ITEMS_PER_PAGE = 12

const props = defineProps<{
  products: Product[]
}>()

const currentPage = ref(1)

const totalPages = computed(() => {
  return Math.ceil(props.products.length / ITEMS_PER_PAGE)
})

const paginatedProducts = computed(() => {
  const startIndex = (currentPage.value - 1) * ITEMS_PER_PAGE
  const endIndex = startIndex + ITEMS_PER_PAGE

  return props.products.slice(startIndex, endIndex)
})

const visiblePages = computed(() => {
  const startPage = Math.max(1, currentPage.value - 2)
  const endPage = Math.min(totalPages.value, currentPage.value + 2)

  return Array.from(
    { length: endPage - startPage + 1 },
    (_, index) => startPage + index
  )
})

const firstVisiblePage = computed(() => {
  return visiblePages.value[0]
})

const lastVisiblePage = computed(() => {
  return visiblePages.value.at(-1)
})

const scrollToCatalog = () => {
  if (!import.meta.client) {
    return
  }

  document.querySelector('.catalog-product-grid')?.scrollIntoView({
    behavior: 'smooth',
    block: 'start'
  })
}

const handlePageChange = (page: number) => {
  if (page < 1 || page > totalPages.value || page === currentPage.value) {
    return
  }

  currentPage.value = page
  scrollToCatalog()
}

watch(
  () => props.products,
  () => {
    currentPage.value = 1
  }
)
</script>

<template>
  <section class="catalog-product-grid">
    <div v-if="paginatedProducts.length" class="catalog-product-grid__list">
      <CatalogProductCard
        v-for="product in paginatedProducts"
        :key="product.id"
        :product="product"
      />
    </div>

    <div v-else class="catalog-product-grid__empty">
      <h2 class="catalog-product-grid__empty-title">Товарів не знайдено</h2>
      <p class="catalog-product-grid__empty-description">
        Спробуйте змінити параметри фільтрації.
      </p>
    </div>

    <nav
      v-if="totalPages > 1"
      class="catalog-product-grid__pagination"
      aria-label="Пагінація каталогу"
    >
      <button
        type="button"
        class="catalog-product-grid__pagination-button"
        :disabled="currentPage === 1"
        aria-label="Попередня сторінка"
        @click="handlePageChange(currentPage - 1)"
      >
        <span aria-hidden="true">←</span>
      </button>

      <button
        v-if="firstVisiblePage && firstVisiblePage > 1"
        type="button"
        class="catalog-product-grid__pagination-page"
        aria-label="Перейти на сторінку 1"
        @click="handlePageChange(1)"
      >
        1
      </button>

      <span
        v-if="firstVisiblePage && firstVisiblePage > 2"
        class="catalog-product-grid__pagination-dots"
        aria-hidden="true"
      >
        …
      </span>

      <button
        v-for="page in visiblePages"
        :key="page"
        type="button"
        class="catalog-product-grid__pagination-page"
        :class="{ 'catalog-product-grid__pagination-page--active': page === currentPage }"
        :aria-label="`Перейти на сторінку ${page}`"
        :aria-current="page === currentPage ? 'page' : undefined"
        @click="handlePageChange(page)"
      >
        {{ page }}
      </button>

      <span
        v-if="lastVisiblePage && lastVisiblePage < totalPages - 1"
        class="catalog-product-grid__pagination-dots"
        aria-hidden="true"
      >
        …
      </span>

      <button
        v-if="lastVisiblePage && lastVisiblePage < totalPages"
        type="button"
        class="catalog-product-grid__pagination-page"
        :aria-label="`Перейти на сторінку ${totalPages}`"
        @click="handlePageChange(totalPages)"
      >
        {{ totalPages }}
      </button>

      <button
        type="button"
        class="catalog-product-grid__pagination-button"
        :disabled="currentPage === totalPages"
        aria-label="Наступна сторінка"
        @click="handlePageChange(currentPage + 1)"
      >
        <span aria-hidden="true">→</span>
      </button>
    </nav>
  </section>
</template>

<style scoped lang="scss">
.catalog-product-grid {
  min-width: 0;

  &__list {
    display: grid;
    grid-template-columns: 1fr;
    gap: 16px;
  }

  &__empty {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    min-height: 320px;
    padding: 40px 24px;
    text-align: center;
    background-color: $color-surface;
    border-radius: 20px;
  }

  &__empty-title {
    @include font(24px, 1.2, $mainFontName, $color-text, 600);
  }

  &__empty-description {
    margin-top: 10px;

    @include font(14px, 1.5, $mainFontName, $color-text-secondary, 400);
  }

  &__pagination {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: center;
    gap: 8px;
    margin-top: 40px;
  }

  &__pagination-button,
  &__pagination-page {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 10px;
    transition: color 0.2s ease, border-color 0.2s ease, background-color 0.2s ease;

    @include font(13px, 1, $mainFontName, $color-text, 500);

    &:hover:not(:disabled) {
      border-color: $color-text;
    }

    &:disabled {
      cursor: default;
      opacity: 0.35;
    }
  }

  &__pagination-page {
    &--active {
      color: $color-surface;
      background-color: $color-dark;
      border-color: $color-dark;
    }
  }

  &__pagination-dots {
    padding: 0 4px;

    @include font(14px, 1, $mainFontName, $color-text-secondary, 400);
  }

  @include breakpoint($mobile) {
    &__list {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @include breakpoint($tablet) {
    &__pagination {
      margin-top: 48px;
    }
  }

  @include breakpoint($laptop) {
    &__list {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }
  }
}
</style>