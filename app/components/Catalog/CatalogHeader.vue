<template>
  <header class="catalog-header">
    <h1 class="catalog-header__title">Каталог техніки</h1>
  </header>
</template>

<style scoped lang="scss">
.catalog-header {
  margin-top: 44px;
  margin-bottom: 48px;

  &__title {
    letter-spacing: -2px;

    @include font(42px, 1, $mainFontName, $color-text, 500);
  }

  @include breakpoint($tablet) {
    margin-top: 52px;
    margin-bottom: 56px;

    &__title {
      font-size: 52px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__title {
      font-size: 60px;
    }
  }
}
</style>