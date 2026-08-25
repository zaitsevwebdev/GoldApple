<script setup lang="ts">
interface HeaderInfoItem {
  id: number
  text: string
  linkText: string
  link: string
}

const ROTATION_INTERVAL = 5000

const items = [
  {
    id: 1,
    text: 'Безкоштовна доставка по Україні від 3 000 ₴',
    linkText: 'Детальніше',
    link: '/delivery'
  },
  {
    id: 2,
    text: 'Trade-In: обміняйте старий iPhone на новий',
    linkText: 'Оцінити',
    link: '/trade-in'
  },
  {
    id: 3,
    text: 'Оплата частинами до 12 платежів',
    linkText: 'Умови',
    link: '/payment'
  },
  {
    id: 4,
    text: 'Гарантія на техніку до 12 місяців',
    linkText: 'Детальніше',
    link: '/warranty'
  }
] satisfies HeaderInfoItem[]

const activeIndex = ref(0)

let rotationTimer: ReturnType<typeof setInterval> | undefined

const activeItem = computed(() => {
  return items[activeIndex.value] ?? items[0]!
})

const startRotation = () => {
  rotationTimer = setInterval(() => {
    activeIndex.value = (activeIndex.value + 1) % items.length
  }, ROTATION_INTERVAL)
}

const stopRotation = () => {
  if (!rotationTimer) {
    return
  }

  clearInterval(rotationTimer)
  rotationTimer = undefined
}

onMounted(() => {
  startRotation()
})

onBeforeUnmount(() => {
  stopRotation()
})
</script>

<template>
  <div class="header-info">
    <div class="header-info__container">
      <Transition name="header-info" mode="out-in">
        <div
          :key="activeItem.id"
          class="header-info__content"
        >
          <span class="header-info__text">
            {{ activeItem.text }}
          </span>

          <NuxtLink
            :to="activeItem.link"
            class="header-info__link"
          >
            {{ activeItem.linkText }}
            <span class="header-info__arrow" aria-hidden="true">→</span>
          </NuxtLink>
        </div>
      </Transition>
    </div>
  </div>
</template>

<style scoped lang="scss">
.header-info {
  width: 100%;
  background-color: $color-surface;
  border-bottom: 1px solid $color-border;

  &__container {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    max-width: $laptop;
    height: 34px;
    margin: 0 auto;
    padding: 0 16px;
  }

  &__content {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 8px;
    width: 100%;
  }

  &__text {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;

    @include font(11px, 1.3, $mainFontName, $color-text-secondary, 400);
  }

  &__link {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: flex-start;
    gap: 4px;
    text-decoration: none;

    @include font(11px, 1.3, $mainFontName, $color-primary, 500);

    &:hover {
      color: $color-primary-hover;
    }
  }

  &__arrow {
    transition: transform 0.2s ease;
  }

  &__link:hover &__arrow {
    transform: translateX(2px);
  }

  @include breakpoint($mobile) {
    &__text,
    &__link {
      font-size: 12px;
    }
  }

  @include breakpoint($tablet) {
    &__container {
      height: 36px;
    }
  }
}

.header-info-enter-active,
.header-info-leave-active {
  transition: opacity 0.25s ease, transform 0.25s ease;
}

.header-info-enter-from {
  opacity: 0;
  transform: translateY(4px);
}

.header-info-leave-to {
  opacity: 0;
  transform: translateY(-4px);
}
</style>