<template>
  <NuxtLink to="/" class="logo" aria-label="GoldApple — головна">
    <span class="logo__mark" aria-hidden="true">
      <svg class="logo__symbol" viewBox="0 0 40 40" fill="none">
        <rect
          class="logo__symbol-background"
          x="1"
          y="1"
          width="38"
          height="38"
          rx="12"
        />

        <path
          class="logo__symbol-letter"
          d="M28.5 14.5a10.5 10.5 0 1 0 .5 11V21h-8"
        />

        <path
          class="logo__symbol-leaf"
          d="M24.5 9.5c1.2-2.5 3.3-3.8 6-3.5-.5 2.7-2.3 4.5-5.2 5"
        />
      </svg>
    </span>

    <span class="logo__wordmark">
      <span class="logo__wordmark-main">Gold</span>
      <span class="logo__wordmark-accent">Apple</span>
    </span>
  </NuxtLink>
</template>

<style scoped lang="scss">
.logo {
  display: inline-flex;
  align-items: center;
  gap: 10px;
  width: fit-content;
  color: $color-surface;
  white-space: nowrap;
  text-decoration: none;

  &__mark {
    display: block;
    flex-shrink: 0;
    width: 36px;
    height: 36px;
  }

  &__symbol {
    display: block;
    width: 100%;
    height: 100%;
  }

  &__symbol-background {
    fill: rgba($color-surface, 0.06);
    stroke: rgba($color-surface, 0.18);
    stroke-width: 1.5px;
  }

  &__symbol-letter {
    stroke: currentColor;
    stroke-width: 2.8px;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  &__symbol-leaf {
    stroke: $color-primary-light;
    stroke-width: 2.2px;
    stroke-linecap: round;
    stroke-linejoin: round;
  }

  &__wordmark {
    display: inline-flex;
    align-items: baseline;
    letter-spacing: -0.7px;

    @include font(19px, 1, $mainFontName, currentColor, 600);
  }

  &__wordmark-main {
    font-weight: 700;
  }

  &__wordmark-accent {
    color: $color-primary-light;
    font-weight: 500;
  }
}
</style>