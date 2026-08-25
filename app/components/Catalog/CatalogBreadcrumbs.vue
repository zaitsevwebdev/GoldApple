<template>
  <nav class="catalog-breadcrumbs" aria-label="Навігаційний шлях">
    <NuxtLink to="/" class="catalog-breadcrumbs__link">
      Головна
    </NuxtLink>

    <span class="catalog-breadcrumbs__separator" aria-hidden="true">/</span>
    <span class="catalog-breadcrumbs__current" aria-current="page">Каталог</span>
  </nav>
</template>

<style scoped lang="scss">
.catalog-breadcrumbs {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 5px;

  &__link,
  &__separator,
  &__current {
    @include font(12px, 1.4, $mainFontName, $color-text-secondary, 400);
  }

  &__link {
    text-decoration: none;
    transition: color 0.2s ease;

    &:hover {
      color: $color-text;
    }
  }
}
</style>