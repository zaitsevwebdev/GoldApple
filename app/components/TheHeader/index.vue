<script setup lang="ts">
const route = useRoute()

const isMenuOpen = ref(false)

const handleMenuToggle = () => {
  isMenuOpen.value = !isMenuOpen.value
}

const handleMenuClose = () => {
  isMenuOpen.value = false
}

watch(
  () => route.fullPath,
  () => {
    handleMenuClose()
  }
)
</script>

<template>
  <header class="header">
    <div class="header__container">
      <Logo />

      <Navigation class="header__desktop-navigation" />

      <div class="header__actions">
        <Actions />

        <button
          type="button"
          class="header__burger"
          :class="{ 'header__burger--active': isMenuOpen }"
          :aria-label="isMenuOpen ? 'Закрити меню' : 'Відкрити меню'"
          :aria-expanded="isMenuOpen"
          aria-controls="header-mobile-menu"
          @click="handleMenuToggle"
        >
          <span class="header__burger-line" />
          <span class="header__burger-line" />
          <span class="header__burger-line" />
        </button>
      </div>
    </div>

    <Transition name="header-menu">
      <div
        v-if="isMenuOpen"
        id="header-mobile-menu"
        class="header__mobile-menu"
      >
        <Navigation mobile @navigate="handleMenuClose" />
      </div>
    </Transition>
  </header>
</template>

<style scoped lang="scss">
.header {
  position: sticky;
  top: 0;
  z-index: 100;
  width: 100%;
  height: 68px;
  background-color: $color-dark-header;

  &__container {
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 100%;
    height: 100%;
    margin: 0 auto;
    padding: 0 16px;
  }

  &__desktop-navigation {
    display: none;
  }

  &__actions {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 12px;
  }

  &__burger {
    position: relative;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 5px;
    width: 36px;
    height: 36px;
    padding: 8px;
  }

  &__burger-line {
    display: block;
    width: 20px;
    height: 1.5px;
    background-color: $color-surface;
    transition: opacity 0.25s ease, transform 0.25s ease;
  }

  &__burger--active &__burger-line {
    &:nth-child(1) {
      transform: translateY(6.5px) rotate(45deg);
    }

    &:nth-child(2) {
      opacity: 0;
    }

    &:nth-child(3) {
      transform: translateY(-6.5px) rotate(-45deg);
    }
  }

  &__mobile-menu {
    position: absolute;
    top: 68px;
    left: 0;
    width: 100%;
    padding: 20px 16px 28px;
    background-color: $color-dark-header;
    border-top: 1px solid rgba($color-surface, 0.08);
  }

  @include breakpoint($tabletLandscape) {
    &__desktop-navigation {
      display: flex;
    }

    &__burger,
    &__mobile-menu {
      display: none;
    }
  }

  @include breakpoint($laptop) {
    &__container {
      max-width: $laptop;
    }
  }
}

.header-menu-enter-active,
.header-menu-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.header-menu-enter-from,
.header-menu-leave-to {
  opacity: 0;
  transform: translateY(-8px);
}
</style>