<script setup lang="ts">
import type { ProductCategory } from '~/types/product'

interface NavigationItem {
  label: string
  category?: ProductCategory
  to?: string
  highlighted?: boolean
}

withDefaults(
  defineProps<{
    mobile?: boolean
  }>(),
  {
    mobile: false
  }
)

const emit = defineEmits<{
  navigate: []
}>()

const navigationItems: NavigationItem[] = [
  { label: 'iPhone', category: 'iphone' },
  { label: 'Mac', category: 'mac' },
  { label: 'iPad', category: 'ipad' },
  { label: 'Apple Watch', category: 'watch' },
  { label: 'AirPods', category: 'airpods' },
  { label: 'Аксесуари', category: 'accessories' },
  { label: 'Trade-In', to: '/trade-in', highlighted: true }
]

const getNavigationLink = (item: NavigationItem) => {
  if (item.category) {
    return {
      path: '/catalog',
      query: { category: item.category }
    }
  }

  return item.to ?? '/'
}

const handleNavigation = () => {
  emit('navigate')
}
</script>

<template>
  <nav
    class="navigation"
    :class="{ 'navigation--mobile': mobile }"
    aria-label="Основна навігація"
  >
    <NuxtLink
      v-for="item in navigationItems"
      :key="item.label"
      :to="getNavigationLink(item)"
      class="navigation__link"
      :class="{ 'navigation__link--highlighted': item.highlighted }"
      @click="handleNavigation"
    >
      {{ item.label }}
    </NuxtLink>
  </nav>
</template>

<style scoped lang="scss">
.navigation {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;

  &__link {
    position: relative;
    text-decoration: none;
    transition: color 0.2s ease;

    @include font(13px, 1, $mainFontName, $color-text-secondary, 400);

    &:hover {
      color: $color-surface;
    }

    &--highlighted {
      color: $color-primary;

      &:hover {
        color: $color-primary-light;
      }
    }
  }

  &--mobile {
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    width: 100%;
  }

  &--mobile &__link {
    width: 100%;
    padding: 16px 4px;
    border-bottom: 1px solid rgba($color-surface, 0.08);

    @include font(16px, 1.2, $mainFontName, $color-surface, 400);

    &:last-child {
      border-bottom: 0;
    }

    &--highlighted {
      color: $color-primary;

      &:hover {
        color: $color-primary-light;
      }
    }
  }
}
</style>