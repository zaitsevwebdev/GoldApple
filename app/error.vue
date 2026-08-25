<script setup lang="ts">
import type { NuxtError } from '#app'

const props = defineProps<{
  error: NuxtError
}>()

const statusCode = computed(() => props.error.statusCode || 500)

const errorTitle = computed(() => {
  return statusCode.value === 404
    ? 'Схоже, ця сторінка загубилася'
    : 'Щось пішло не за планом'
})

const errorDescription = computed(() => {
  return statusCode.value === 404
    ? 'Можливо, її вже додали в кошик, перемістили до обраного або вона просто вирішила трохи відпочити.'
    : 'Наші цифрові генії вже дивляться в бік проблеми. А поки можна повернутися на головну.'
})

const handleGoHome = async () => {
  await clearError({ redirect: '/' })
}

useSeoMeta({
  title: () => `${statusCode.value} - ${errorTitle.value} | GoldApple`,
  description: () => errorDescription.value,
  robots: 'noindex, nofollow'
})
</script>

<template>
  <main class="error-page">
    <div class="error-page__background">
      <span class="error-page__circle error-page__circle--first" />
      <span class="error-page__circle error-page__circle--second" />
      <span class="error-page__circle error-page__circle--third" />
    </div>

    <div class="error-page__container">
      <Logo class="error-page__logo" />

      <div class="error-page__visual" aria-hidden="true">
        <span class="error-page__code">
          {{ statusCode }}
        </span>

        <div class="error-page__device">
          <div class="error-page__device-screen">
            <span class="error-page__device-face">
              <span class="error-page__device-eye" />
              <span class="error-page__device-eye" />
              <span class="error-page__device-mouth" />
            </span>
          </div>

          <span class="error-page__device-button" />
        </div>
      </div>

      <div class="error-page__content">
        <span class="error-page__eyebrow">
          Упс, технічна пауза
        </span>

        <h1 class="error-page__title">
          {{ errorTitle }}
        </h1>

        <p class="error-page__description">
          {{ errorDescription }}
        </p>

        <div class="error-page__actions">
          <button type="button" class="error-page__button error-page__button--primary" @click="handleGoHome">
            На головну
          </button>

          <NuxtLink to="/catalog" class="error-page__button error-page__button--secondary">
            Перейти до каталогу
          </NuxtLink>
        </div>

        <p class="error-page__hint">
          Помилка {{ statusCode }}. Жоден iPhone не постраждав.
        </p>
      </div>
    </div>
  </main>
</template>

<style scoped lang="scss">
.error-page {
  position: relative;
  display: flex;
  width: 100%;
  min-height: 100vh;
  overflow: hidden;
  padding: 32px 16px;
  background-color: $color-bg;

  &__background {
    position: absolute;
    inset: 0;
    overflow: hidden;
    pointer-events: none;
  }

  &__circle {
    position: absolute;
    border-radius: 50%;
    background-color: rgba($color-primary, 0.08);
    filter: blur(2px);

    &--first {
      top: -140px;
      right: -100px;
      width: 340px;
      height: 340px;
    }

    &--second {
      bottom: -180px;
      left: -140px;
      width: 420px;
      height: 420px;
      background-color: rgba($color-primary-light, 0.12);
    }

    &--third {
      top: 48%;
      left: 12%;
      width: 80px;
      height: 80px;
      background-color: rgba($color-primary, 0.06);
    }
  }

  &__container {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: $laptop;
    min-height: calc(100vh - 64px);
    margin: 0 auto;
  }

  &__logo {
    align-self: flex-start;
  }

  &__visual {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 260px;
    margin-top: auto;
  }

  &__code {
    position: absolute;
    color: rgba($color-text, 0.05);
    letter-spacing: -14px;
    user-select: none;

    @include font(180px, 0.8, $mainFontName, rgba($color-text, 0.05), 700);
  }

  &__device {
    position: relative;
    width: 132px;
    height: 220px;
    padding: 8px;
    background-color: $color-dark;
    border-radius: 30px;
    box-shadow: 0 24px 60px rgba($color-dark, 0.2);
    transform: rotate(5deg);
    animation: error-device-float 4s ease-in-out infinite;
  }

  &__device-screen {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    height: 100%;
    background: linear-gradient(145deg, $color-surface, $color-bg);
    border-radius: 23px;
  }

  &__device-face {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: space-between;
    width: 58px;
    height: 42px;
  }

  &__device-eye {
    width: 8px;
    height: 8px;
    background-color: $color-text;
    border-radius: 50%;
    animation: error-eye-blink 4s infinite;
  }

  &__device-mouth {
    position: absolute;
    bottom: 2px;
    left: 50%;
    width: 20px;
    height: 8px;
    border-top: 2px solid $color-text;
    border-radius: 50%;
    transform: translateX(-50%);
  }

  &__device-button {
    position: absolute;
    top: 62px;
    right: -3px;
    width: 3px;
    height: 34px;
    background-color: $color-dark;
    border-radius: 0 3px 3px 0;
  }

  &__content {
    max-width: 620px;
    margin: 36px auto auto;
    text-align: center;
  }

  &__eyebrow {
    text-transform: uppercase;
    letter-spacing: 2px;

    @include font(11px, 1.2, $mainFontName, $color-primary, 700);
  }

  &__title {
    margin-top: 14px;
    letter-spacing: -1.8px;

    @include font(36px, 1.05, $mainFontName, $color-text, 600);
  }

  &__description {
    max-width: 540px;
    margin: 18px auto 0;

    @include font(15px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__actions {
    display: flex;
    flex-direction: column;
    gap: 10px;
    margin-top: 28px;
  }

  &__button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 50px;
    padding: 0 24px;
    border-radius: 13px;
    text-decoration: none;
    transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

    @include font(14px, 1, $mainFontName, $color-text, 600);

    &:hover {
      transform: translateY(-1px);
    }

    &--primary {
      color: $color-surface;
      background-color: $color-primary;

      &:hover {
        background-color: $color-primary-hover;
      }
    }

    &--secondary {
      background-color: $color-surface;
      border: 1px solid $color-border;

      &:hover {
        border-color: $color-text-secondary;
      }
    }
  }

  &__hint {
    margin-top: 20px;

    @include font(11px, 1.4, $mainFontName, $color-text-secondary, 400);
  }

  @include breakpoint($mobile) {
    &__actions {
      flex-direction: row;
      justify-content: center;
    }

    &__button {
      width: auto;
      min-width: 170px;
    }
  }

  @include breakpoint($tablet) {
    padding: 40px 24px;

    &__container {
      min-height: calc(100vh - 80px);
    }

    &__visual {
      min-height: 300px;
    }

    &__code {
      font-size: 240px;
    }

    &__device {
      width: 150px;
      height: 250px;
    }

    &__title {
      font-size: 48px;
    }

    &__description {
      font-size: 17px;
    }
  }
}

@keyframes error-device-float {
  0%,
  100% {
    transform: translateY(0) rotate(5deg);
  }

  50% {
    transform: translateY(-10px) rotate(2deg);
  }
}

@keyframes error-eye-blink {
  0%,
  44%,
  48%,
  100% {
    transform: scaleY(1);
  }

  46% {
    transform: scaleY(0.1);
  }
}

@media (prefers-reduced-motion: reduce) {
  .error-page__device,
  .error-page__device-eye {
    animation: none;
  }
}
</style>