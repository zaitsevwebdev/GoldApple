<script setup lang="ts">
import { products } from '~/data/products'
import type { Product } from '~/types/product'

const props = defineProps<{
  excludeProductId?: number
}>()

const { recentlyViewedIds, loadRecentlyViewed } = useRecentlyViewed()

const sliderRef = ref<HTMLElement | null>(null)
const canScrollLeft = ref(false)
const canScrollRight = ref(false)

const recentlyViewedProducts = computed<Product[]>(() => {
  return recentlyViewedIds.value
    .filter(productId => productId !== props.excludeProductId)
    .map(productId => products.find(product => product.id === productId))
    .filter((product): product is Product => product !== undefined)
    .slice(0, 8)
})

const updateNavigationState = () => {
  const slider = sliderRef.value

  if (!slider) {
    return
  }

  const maximumScrollLeft = slider.scrollWidth - slider.clientWidth

  canScrollLeft.value = slider.scrollLeft > 1
  canScrollRight.value = slider.scrollLeft < maximumScrollLeft - 1
}

const handleScroll = (direction: 'left' | 'right') => {
  const slider = sliderRef.value

  if (!slider) {
    return
  }

  const firstCard = slider.firstElementChild as HTMLElement | null
  const scrollDistance = (firstCard?.offsetWidth ?? 320) + 16

  slider.scrollBy({
    left: direction === 'left' ? -scrollDistance : scrollDistance,
    behavior: 'smooth'
  })
}

const handlePrevious = () => {
  handleScroll('left')
}

const handleNext = () => {
  handleScroll('right')
}

onMounted(async () => {
  loadRecentlyViewed()
  await nextTick()

  updateNavigationState()
  window.addEventListener('resize', updateNavigationState)
})

onBeforeUnmount(() => {
  window.removeEventListener('resize', updateNavigationState)
})

watch(
  recentlyViewedProducts,
  async () => {
    await nextTick()
    updateNavigationState()
  },
  {
    flush: 'post'
  }
)
</script>

<template>
  <section v-if="recentlyViewedProducts.length" class="recently-viewed">
    <div class="recently-viewed__header">
      <div class="recently-viewed__heading">
        <span class="recently-viewed__eyebrow">
          Ви вже дивилися
        </span>

        <h2 class="recently-viewed__title">
          Переглянуті товари
        </h2>
      </div>

      <div class="recently-viewed__controls">
        <button
          type="button"
          class="recently-viewed__control"
          :disabled="!canScrollLeft"
          aria-label="Попередні переглянуті товари"
          @click="handlePrevious"
        >
          <span aria-hidden="true">←</span>
        </button>

        <button
          type="button"
          class="recently-viewed__control"
          :disabled="!canScrollRight"
          aria-label="Наступні переглянуті товари"
          @click="handleNext"
        >
          <span aria-hidden="true">→</span>
        </button>
      </div>
    </div>

    <div
      ref="sliderRef"
      class="recently-viewed__list"
      @scroll.passive="updateNavigationState"
    >
      <CatalogProductCard
        v-for="product in recentlyViewedProducts"
        :key="product.id"
        :product="product"
        class="recently-viewed__card"
      />
    </div>
  </section>
</template>

<style scoped lang="scss">
.recently-viewed {
  width: 100%;
  max-width: $laptop;
  margin: 0 auto;

  &__header {
    display: flex;
    align-items: flex-end;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 28px;
  }

  &__heading {
    min-width: 0;
  }

  &__eyebrow {
    text-transform: uppercase;
    letter-spacing: 2px;

    @include font(11px, 1.2, $mainFontName, $color-primary, 700);
  }

  &__title {
    margin-top: 12px;
    letter-spacing: -1.2px;

    @include font(32px, 1.05, $mainFontName, $color-text, 500);
  }

  &__controls {
    display: none;
    flex-shrink: 0;
    gap: 10px;
  }

  &__control {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 44px;
    height: 44px;
    color: $color-text;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 50%;
    transition: color 0.2s ease, border-color 0.2s ease, opacity 0.2s ease;

    &:hover:not(:disabled) {
      color: $color-primary;
      border-color: $color-primary;
    }

    &:disabled {
      cursor: default;
      opacity: 0.35;
    }
  }

  &__list {
    display: flex;
    gap: 14px;
    overflow-x: auto;
    padding-bottom: 8px;
    scroll-behavior: smooth;
    scroll-snap-type: x mandatory;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  &__card {
    flex: 0 0 86%;
    scroll-snap-align: start;
  }

  @include breakpoint($mobile) {
    &__card {
      flex-basis: 72%;
    }
  }

  @include breakpoint($tablet) {
    &__header {
      margin-bottom: 36px;
    }

    &__title {
      font-size: 42px;
    }

    &__list {
      gap: 16px;
    }

    &__card {
      flex-basis: calc(50% - 8px);
    }
  }

  @include breakpoint($tabletLandscape) {
    &__controls {
      display: flex;
    }

    &__card {
      flex-basis: calc(33.333% - 11px);
    }
  }

  @include breakpoint($laptop) {
    &__card {
      flex-basis: calc(25% - 12px);
    }
  }
}
</style>