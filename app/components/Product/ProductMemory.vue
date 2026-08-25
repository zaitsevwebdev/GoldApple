<script setup lang="ts">
import type { ProductMemory } from '~/types/product'

defineProps<{
  memories: ProductMemory[]
}>()

const selectedMemory = defineModel<string>({
  required: true
})

const handleMemorySelect = (memoryId: string) => {
  selectedMemory.value = memoryId
}
</script>

<template>
  <div class="product-memory">
    <span class="product-memory__label">Обсяг памʼяті</span>

    <div class="product-memory__list">
      <button
        v-for="memory in memories"
        :key="memory.id"
        type="button"
        class="product-memory__item"
        :class="{ 'product-memory__item--active': selectedMemory === memory.id }"
        :aria-pressed="selectedMemory === memory.id"
        @click="handleMemorySelect(memory.id)"
      >
        {{ memory.label }}
      </button>
    </div>
  </div>
</template>

<style scoped lang="scss">
.product-memory {
  &__label {
    @include font(13px, 1.3, $mainFontName, $color-text, 400);
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 8px;
    margin-top: 10px;
  }

  &__item {
    min-height: 46px;
    padding: 0 16px;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 10px;
    transition: border-color 0.2s ease, background-color 0.2s ease;

    @include font(14px, 1, $mainFontName, $color-text, 500);

    &:hover {
      border-color: $color-text-secondary;
    }

    &--active {
      border: 2px solid $color-text;
    }
  }

  @include breakpoint($mobile) {
    &__list {
      display: flex;
      flex-wrap: wrap;
    }
  }
}
</style>