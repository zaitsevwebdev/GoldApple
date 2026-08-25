<template>
  <div class="footer-bottom">
    <span class="footer-bottom__copyright">
      © 2026 GoldApple. Всі права захищені.
    </span>

    <span class="footer-bottom__disclaimer">
      Демонстраційний проєкт. Не є офіційним сайтом Apple Inc.
    </span>
  </div>
</template>

<style scoped lang="scss">
.footer-bottom {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  justify-content: flex-start;
  gap: 10px;
  margin-top: 56px;
  padding-top: 24px;
  border-top: 1px solid rgba($color-surface, 0.1);

  &__copyright,
  &__disclaimer {
    @include font(11px, 1.5, $mainFontName, $color-text-secondary, 400);
  }

  @include breakpoint($tablet) {
    flex-direction: row;
    align-items: center;
    justify-content: space-between;
    margin-top: 64px;
  }
}
</style>