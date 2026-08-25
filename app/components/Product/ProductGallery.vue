<script setup lang="ts">
import type { Product } from '~/types/product'

const props = defineProps<{
  product: Product
}>()

const images = computed(() => {
  return props.product.images?.length
    ? props.product.images
    : [props.product.image]
})

const activeImage = ref(images.value[0] ?? props.product.image)

const handleImageSelect = (image: string) => {
  activeImage.value = image
}

watch(
  () => props.product.id,
  () => {
    activeImage.value = images.value[0] ?? props.product.image
  }
)
</script>

<template>
  <div class="product-gallery">
    <div class="product-gallery__main">
      <img
        :src="activeImage"
        :alt="product.title"
        class="product-gallery__image"
      >
    </div>

    <div v-if="images.length > 1" class="product-gallery__thumbnails">
      <button
        v-for="(image, index) in images"
        :key="`${image}-${index}`"
        type="button"
        class="product-gallery__thumbnail"
        :class="{ 'product-gallery__thumbnail--active': activeImage === image }"
        :aria-label="`Показати зображення ${index + 1}`"
        :aria-pressed="activeImage === image"
        @click="handleImageSelect(image)"
      >
        <img
          :src="image"
          :alt="`${product.title}, зображення ${index + 1}`"
          class="product-gallery__thumbnail-image"
        >
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.product-gallery {
  min-width: 0;

  &__main {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 360px;
    padding: 32px 20px;
    background-color: $color-surface;
    border-radius: 24px;
  }

  &__image {
    display: block;
    width: 100%;
    max-width: 520px;
    max-height: 520px;
    object-fit: contain;
  }

  &__thumbnails {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 10px;
    margin-top: 12px;
    padding-bottom: 4px;
    overflow-x: auto;
    scrollbar-width: none;

    &::-webkit-scrollbar {
      display: none;
    }
  }

  &__thumbnail {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    width: 70px;
    height: 70px;
    padding: 8px;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 12px;

    &--active {
      border-color: $color-text;
    }
  }

  &__thumbnail-image {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @include breakpoint($tablet) {
    &__main {
      min-height: 480px;
      padding: 40px;
    }

    &__thumbnail {
      width: 80px;
      height: 80px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__main {
      min-height: 600px;
      padding: 56px;
    }
  }
}
</style>