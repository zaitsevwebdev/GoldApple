<template>
  <div class="footer-brand">
    <Logo class="footer-brand__logo" />

    <p class="footer-brand__description">
      Техніка, що надихає.<br>
      Сервіс, якому довіряють.
    </p>

    <a href="tel:0800330116" class="footer-brand__phone">
      0 800 330 116
    </a>

    <span class="footer-brand__schedule">Щодня, 09:00–21:00</span>
  </div>
</template>

<style scoped lang="scss">
.footer-brand {
  display: flex;
  grid-column: 1 / -1;
  flex-direction: column;
  align-items: flex-start;

  &__logo {
    color: $color-surface;
  }

  &__description {
    margin-top: 28px;

    @include font(13px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__phone {
    margin-top: 24px;
    text-decoration: none;

    @include font(20px, 1.2, $mainFontName, $color-surface, 700);
  }

  &__schedule {
    margin-top: 8px;

    @include font(12px, 1.4, $mainFontName, $color-text-secondary, 400);
  }

  @include breakpoint($tablet) {
    grid-column: auto;
  }
}
</style>