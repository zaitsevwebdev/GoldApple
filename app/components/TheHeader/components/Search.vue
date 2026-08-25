<script setup lang="ts">
import type { Product } from '~/types/product'

import searchImage from '~/assets/icons/search.svg?raw'
import { products } from '~/data/products'

const emit = defineEmits<{
  'update:open': [value: boolean]
}>()

const route = useRoute()
const router = useRouter()

const isOpen = ref(false)
const searchQuery = ref('')
const desktopInputRef = ref<HTMLInputElement | null>(null)
const mobileInputRef = ref<HTMLInputElement | null>(null)

const normalizedQuery = computed(() => {
  return searchQuery.value.trim().toLowerCase()
})

const isSearchReady = computed(() => {
  return normalizedQuery.value.length >= 2
})

const searchResults = computed(() => {
  if (!isSearchReady.value) {
    return []
  }

  return products
    .filter((product) => {
      const searchableText = [
        product.title,
        product.category,
        product.memory,
        product.color,
        ...(product.colors?.map((color) => color.name) ?? []),
        ...(product.memories?.map((memory) => memory.label) ?? [])
      ]
        .filter(Boolean)
        .join(' ')
        .toLowerCase()

      return searchableText.includes(normalizedQuery.value)
    })
    .slice(0, 6)
})

const formatPrice = (price: number) => {
  return new Intl.NumberFormat('uk-UA').format(price)
}

const getProductVariant = (product: Product) => {
  return [product.memory, product.color].filter(Boolean).join(' · ')
}

const focusSearchInput = async () => {
  await nextTick()

  if (window.innerWidth < 1024) {
    mobileInputRef.value?.focus()
    return
  }

  desktopInputRef.value?.focus()
}

const handleSearchOpen = async () => {
  isOpen.value = true
  emit('update:open', true)

  await focusSearchInput()
}

const handleSearchClose = () => {
  isOpen.value = false
  searchQuery.value = ''
  emit('update:open', false)
}

const handleSearchToggle = () => {
  if (isOpen.value) {
    handleSearchClose()
    return
  }

  void handleSearchOpen()
}

const handleSearchClear = async () => {
  const query = { ...route.query }

  delete query.search

  await router.replace({
    path: '/catalog',
    query
  })
}

const handleShowAllResults = async () => {
  if (!isSearchReady.value || !searchResults.value.length) {
    await focusSearchInput()
    return
  }

  const query = searchQuery.value.trim()

  isOpen.value = false
  emit('update:open', false)

  await router.push({
    path: '/catalog',
    query: { search: query }
  })

  searchQuery.value = ''
}

const handleKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape') {
    handleSearchClose()
    return
  }

  if (event.key === 'Enter' && isOpen.value && isSearchReady.value) {
    void handleShowAllResults()
  }
}

watch(
  () => route.fullPath,
  () => {
    if (isOpen.value) {
      handleSearchClose()
    }
  }
)

onMounted(() => {
  window.addEventListener('keydown', handleKeydown)
})

onBeforeUnmount(() => {
  window.removeEventListener('keydown', handleKeydown)
})
</script>

<template>
  <div class="header-search" role="search">
    <button
      type="button"
      class="header-search__mobile-trigger"
      aria-label="Відкрити пошук"
      @click="handleSearchOpen"
    >
      <span
        class="header-search__search-icon"
        aria-hidden="true"
        v-html="searchImage"
      />
    </button>

    <div class="header-search__desktop">
      <Transition name="header-search-input">
        <div v-if="isOpen" class="header-search__field">
          <span
            class="header-search__field-icon"
            aria-hidden="true"
            v-html="searchImage"
          />

          <input
            ref="desktopInputRef"
            v-model="searchQuery"
            type="search"
            class="header-search__input"
            placeholder="Пошук..."
            aria-label="Пошук товарів"
          >

          <button
            v-if="searchQuery"
            type="button"
            class="header-search__clear-button"
            aria-label="Очистити пошук"
            @click="handleSearchClear"
          >
            <span
              class="header-search__clear-icon"
              aria-hidden="true"
            >
              ×
            </span>
          </button>
        </div>
      </Transition>

      <button
        type="button"
        class="header-search__toggle-button"
        :aria-label="isOpen ? 'Закрити пошук' : 'Відкрити пошук'"
        :aria-expanded="isOpen"
        @click="handleSearchToggle"
      >
        <span
          v-if="isOpen"
          class="header-search__close-icon"
          aria-hidden="true"
        >
          ×
        </span>

        <span
          v-else
          class="header-search__search-icon"
          aria-hidden="true"
          v-html="searchImage"
        />
      </button>

      <Transition name="header-search-results">
        <div
          v-if="isOpen && isSearchReady"
          class="header-search__results"
          aria-live="polite"
        >
          <template v-if="searchResults.length">
            <NuxtLink
              v-for="product in searchResults"
              :key="product.id"
              :to="`/catalog/${product.slug}`"
              class="header-search__result"
            >
              <div class="header-search__result-image-wrapper">
                <img
                  :src="product.image"
                  :alt="product.title"
                  class="header-search__result-image"
                >
              </div>

              <div class="header-search__result-info">
                <strong class="header-search__result-title">
                  {{ product.title }}
                </strong>
                <span class="header-search__result-variant">
                  {{ getProductVariant(product) }}
                </span>
              </div>

              <span class="header-search__result-price">
                {{ formatPrice(product.price) }} ₴
              </span>
            </NuxtLink>

            <button
              type="button"
              class="header-search__all-button"
              @click="handleShowAllResults"
            >
              <span>Показати всі результати</span>
              <span aria-hidden="true">→</span>
            </button>
          </template>

          <div v-else class="header-search__empty">
            Нічого не знайдено
          </div>
        </div>
      </Transition>
    </div>

    <Transition name="mobile-search">
      <div
        v-if="isOpen"
        class="header-search__mobile"
        role="dialog"
        aria-modal="true"
        aria-label="Пошук товарів"
      >
        <div class="header-search__mobile-header">
          <div class="header-search__mobile-field">
            <span
              class="header-search__mobile-icon"
              aria-hidden="true"
              v-html="searchImage"
            />

            <input
              ref="mobileInputRef"
              v-model="searchQuery"
              type="search"
              class="header-search__mobile-input"
              placeholder="Що ви шукаєте?"
              aria-label="Пошук товарів"
            >

            <button
              v-if="searchQuery"
              type="button"
              class="header-search__mobile-clear-button"
              aria-label="Очистити пошук"
              @click="handleSearchClear"
            >
              <span
                class="header-search__mobile-clear-icon"
                aria-hidden="true"
              >
                ×
              </span>
            </button>
          </div>

          <button
            type="button"
            class="header-search__mobile-close-button"
            aria-label="Закрити пошук"
            @click="handleSearchClose"
          >
            <span
              class="header-search__mobile-close-icon"
              aria-hidden="true"
            >
              ×
            </span>
          </button>
        </div>

        <div class="header-search__mobile-content">
          <div class="header-search__mobile-body" aria-live="polite">
            <template v-if="isSearchReady">
              <template v-if="searchResults.length">
                <NuxtLink
                  v-for="product in searchResults"
                  :key="product.id"
                  :to="`/catalog/${product.slug}`"
                  class="header-search__mobile-result"
                >
                  <div class="header-search__mobile-result-image-wrapper">
                    <img
                      :src="product.image"
                      :alt="product.title"
                      class="header-search__mobile-result-image"
                    >
                  </div>

                  <div class="header-search__mobile-result-info">
                    <strong class="header-search__mobile-result-title">
                      {{ product.title }}
                    </strong>
                    <span class="header-search__mobile-result-variant">
                      {{ getProductVariant(product) }}
                    </span>
                    <strong class="header-search__mobile-result-price">
                      {{ formatPrice(product.price) }} ₴
                    </strong>
                  </div>
                </NuxtLink>
              </template>

              <div v-else class="header-search__mobile-empty">
                Нічого не знайдено
              </div>
            </template>

            <div v-else class="header-search__mobile-start">
              Введіть назву товару, модель, колір або памʼять.
            </div>
          </div>

          <div class="header-search__mobile-footer">
            <button
              type="button"
              class="header-search__mobile-all-button"
              :disabled="!isSearchReady || !searchResults.length"
              @click="handleShowAllResults"
            >
              <span>Показати результати</span>
              <span>{{ searchResults.length }}</span>
            </button>
          </div>
        </div>
      </div>
    </Transition>
  </div>
</template>

<style scoped lang="scss">
.header-search {
  position: relative;

  &__search-icon {
    display: block;
    width: 20px;
    height: 20px;

    :deep(svg) {
      display: block;
      width: 100%;
      height: 100%;
    }
  }

  &__close-icon {
    display: block;

    @include font(24px, 1, $mainFontName, $color-surface, 300);
  }

  &__mobile-trigger {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    color: $color-surface;
  }

  &__desktop {
    position: relative;
    display: none;
  }

  &__field {
    position: relative;
    width: 250px;
  }

  &__field-icon {
    position: absolute;
    top: 50%;
    left: 14px;
    width: 17px;
    height: 17px;
    color: $color-text-secondary;
    transform: translateY(-50%);

    :deep(svg) {
      display: block;
      width: 100%;
      height: 100%;
    }
  }

  &__input {
    width: 100%;
    height: 38px;
    padding: 0 38px 0 42px;
    background-color: rgba($color-surface, 0.06);
    border: 1px solid rgba($color-surface, 0.14);
    border-radius: 999px;
    outline: none;

    @include font(13px, 1, $mainFontName, $color-surface, 400);

    &::placeholder {
      color: $color-text-secondary;
    }

    &:focus {
      border-color: rgba($color-surface, 0.3);
    }
  }

  &__clear-button {
    position: absolute;
    top: 50%;
    right: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 24px;
    height: 24px;
    color: $color-text-secondary;
    transform: translateY(-50%);
  }

  &__clear-icon {
    display: block;

    @include font(19px, 1, $mainFontName, inherit, 300);
  }

  &__toggle-button {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    color: $color-surface;
  }

  &__results {
    position: absolute;
    top: calc(100% + 12px);
    right: 0;
    z-index: 200;
    width: 420px;
    padding: 10px;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 16px;
    box-shadow: 0 16px 40px rgba($color-dark, 0.12);
  }

  &__result {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 12px;
    padding: 10px;
    color: inherit;
    text-decoration: none;
    border-radius: 12px;
    transition: background-color 0.2s ease;

    &:hover {
      background-color: $color-bg;
    }
  }

  &__result-image-wrapper {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 52px;
    height: 52px;
    background-color: $color-bg;
    border-radius: 10px;
  }

  &__result-image {
    width: 85%;
    height: 85%;
    object-fit: contain;
  }

  &__result-info {
    display: flex;
    flex-grow: 1;
    flex-direction: column;
    gap: 4px;
    min-width: 0;
  }

  &__result-title,
  &__result-variant {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__result-title {
    @include font(13px, 1.2, $mainFontName, $color-text, 500);
  }

  &__result-variant {
    @include font(11px, 1.2, $mainFontName, $color-text-secondary, 400);
  }

  &__result-price {
    flex-shrink: 0;
    white-space: nowrap;

    @include font(12px, 1, $mainFontName, $color-text, 600);
  }

  &__all-button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 42px;
    margin-top: 8px;
    padding: 0 16px;
    color: $color-surface;
    background-color: $color-dark;
    border-radius: 10px;
    cursor: pointer;

    @include font(12px, 1, $mainFontName, $color-surface, 500);
  }

  &__empty {
    padding: 24px;
    text-align: center;

    @include font(13px, 1.3, $mainFontName, $color-text-secondary, 400);
  }

  &__mobile {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100dvh;
    background-color: $color-surface;
  }

  &__mobile-header {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    width: 100%;
    min-height: 68px;
    padding: 12px 16px;
    border-bottom: 1px solid $color-border;
  }

  &__mobile-field {
    position: relative;
    flex-grow: 1;
    min-width: 0;
  }

  &__mobile-icon {
    position: absolute;
    top: 50%;
    left: 14px;
    width: 18px;
    height: 18px;
    color: $color-text-secondary;
    transform: translateY(-50%);

    :deep(svg) {
      display: block;
      width: 100%;
      height: 100%;
    }
  }

  &__mobile-input {
    width: 100%;
    height: 44px;
    padding: 0 42px;
    background-color: $color-bg;
    border: 1px solid $color-border;
    border-radius: 12px;
    outline: none;

    @include font(16px, 1, $mainFontName, $color-text, 400);

    &::placeholder {
      color: $color-text-secondary;
    }

    &:focus {
      border-color: $color-primary;
    }
  }

  &__mobile-clear-button {
    position: absolute;
    top: 50%;
    right: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 28px;
    height: 28px;
    color: $color-text-secondary;
    transform: translateY(-50%);
  }

  &__mobile-clear-icon {
    display: block;

    @include font(20px, 1, $mainFontName, inherit, 300);
  }

  &__mobile-close-button {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 40px;
    height: 40px;
    color: $color-text;
  }

  &__mobile-close-icon {
    display: block;

    @include font(27px, 1, $mainFontName, inherit, 300);
  }

  &__mobile-content {
    display: flex;
    flex: 1;
    flex-direction: column;
    justify-content: space-between;
    min-height: 0;
  }

  &__mobile-body {
    flex: 1;
    min-height: 0;
    padding: 16px;
    overflow-y: auto;
    overscroll-behavior: contain;
  }

  &__mobile-result {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 14px;
    padding: 12px 0;
    color: inherit;
    text-decoration: none;
    border-bottom: 1px solid $color-border;

    &:first-child {
      padding-top: 0;
    }
  }

  &__mobile-result-image-wrapper {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 72px;
    height: 72px;
    background-color: $color-bg;
    border-radius: 12px;
  }

  &__mobile-result-image {
    width: 85%;
    height: 85%;
    object-fit: contain;
  }

  &__mobile-result-info {
    display: flex;
    flex-grow: 1;
    flex-direction: column;
    gap: 6px;
    min-width: 0;
  }

  &__mobile-result-title,
  &__mobile-result-variant {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  &__mobile-result-title {
    @include font(15px, 1.3, $mainFontName, $color-text, 500);
  }

  &__mobile-result-variant {
    @include font(12px, 1.3, $mainFontName, $color-text-secondary, 400);
  }

  &__mobile-result-price {
    @include font(15px, 1.2, $mainFontName, $color-text, 600);
  }

  &__mobile-footer {
    flex-shrink: 0;
    width: 100%;
    padding: 12px 16px calc(16px + env(safe-area-inset-bottom));
    background-color: $color-surface;
    border-top: 1px solid $color-border;
  }

  &__mobile-all-button {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    min-height: 52px;
    padding: 0 18px;
    background-color: $color-dark;
    border-radius: 14px;
    cursor: pointer;

    @include font(14px, 1, $mainFontName, $color-surface, 500);

    &:disabled {
      cursor: default;
      opacity: 0.35;
    }
  }

  &__mobile-empty,
  &__mobile-start {
    padding: 50px 20px;
    text-align: center;

    @include font(14px, 1.5, $mainFontName, $color-text-secondary, 400);
  }

  @include breakpoint($tabletLandscape) {
    &__mobile-trigger,
    &__mobile {
      display: none;
    }

    &__desktop {
      display: flex;
      align-items: center;
      justify-content: flex-start;
      gap: 8px;
    }
  }
}

.header-search-input-enter-active,
.header-search-input-leave-active {
  transition: width 0.2s ease, opacity 0.2s ease;
}

.header-search-input-enter-from,
.header-search-input-leave-to {
  width: 0;
  opacity: 0;
}

.header-search-results-enter-active,
.header-search-results-leave-active,
.mobile-search-enter-active,
.mobile-search-leave-active {
  transition: opacity 0.2s ease;
}

.header-search-results-enter-from,
.header-search-results-leave-to,
.mobile-search-enter-from,
.mobile-search-leave-to {
  opacity: 0;
}
</style>