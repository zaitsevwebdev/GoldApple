<script setup lang="ts">
import tradeInImage from '~/assets/images/apple-iphone-16-pro-natural-titanium-1Tb-Front-Back-View.webp'

interface TradeInPromo {
  eyebrow: string
  title: string
  description: string
  buttonText: string
  link: string
  image: string
  alt: string
  badge: string
}

const tradeInPromo: TradeInPromo = {
  eyebrow: 'GoldApple Trade-In',
  title: 'Оновитися стало простіше',
  description: 'Здай старий iPhone та отримай знижку на новий. Швидка оцінка, прозорі умови.',
  buttonText: 'Оцінити пристрій',
  link: '/trade-in',
  image: tradeInImage,
  alt: 'iPhone Trade-In',
  badge: 'до −25 000 ₴'
}
</script>

<template>
  <section class="trade-in-widget">
    <div class="trade-in-widget__container">
      <div class="trade-in-widget__content">
        <span class="trade-in-widget__eyebrow">
          {{ tradeInPromo.eyebrow }}
        </span>
        <h2 class="trade-in-widget__title">
          {{ tradeInPromo.title }}
        </h2>
        <p class="trade-in-widget__description">
          {{ tradeInPromo.description }}
        </p>

        <NuxtLink
          :to="tradeInPromo.link"
          class="trade-in-widget__button"
        >
          {{ tradeInPromo.buttonText }}
        </NuxtLink>
      </div>

      <div class="trade-in-widget__visual">
        <div class="trade-in-widget__phone">
          <span class="trade-in-widget__badge">
            {{ tradeInPromo.badge }}
          </span>

          <img
            :src="tradeInPromo.image"
            :alt="tradeInPromo.alt"
            class="trade-in-widget__image"
          >
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped lang="scss">
.trade-in-widget {
  width: 100%;
  padding: 64px 24px;

  &__container {
    display: flex;
    flex-direction: column;
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
    overflow: hidden;
    background-color: $color-surface;
    border-radius: 24px;
  }

  &__content {
    position: relative;
    z-index: 2;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    width: 100%;
    padding: 40px 24px 28px;
  }

  &__eyebrow {
    text-transform: uppercase;
    letter-spacing: 2px;

    @include font(11px, 1.2, $mainFontName, $color-primary, 700);
  }

  &__title {
    max-width: 460px;
    margin-top: 24px;
    letter-spacing: -1.5px;

    @include font(38px, 1.05, $mainFontName, $color-text, 500);
  }

  &__description {
    max-width: 520px;
    margin-top: 24px;

    @include font(18px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__button {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 50px;
    margin-top: 28px;
    padding: 0 26px;
    text-decoration: none;
    background-color: $color-primary;
    border-radius: 999px;
    transition: background-color 0.2s ease, transform 0.2s ease;

    @include font(16px, 1, $mainFontName, $color-surface, 600);

    &:hover {
      background-color: $color-primary-hover;
      transform: translateY(-1px);
    }
  }

  &__visual {
    position: relative;
    display: flex;
    align-items: flex-start;
    justify-content: center;
    width: 100%;
    height: 280px;
    overflow: hidden;
  }

  &__phone {
    position: relative;
    width: 82%;
  }

  &__badge {
    position: absolute;
    top: 18px;
    right: 0;
    z-index: 2;
    padding: 12px 20px;
    white-space: nowrap;
    background-color: $color-dark;
    border-radius: 999px;

    @include font(13px, 1, $mainFontName, $color-surface, 500);
  }

  &__image {
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
  }

  @include breakpoint($tablet) {
    padding-top: 80px;
    padding-bottom: 80px;

    &__content {
      padding: 48px 40px 32px;
    }

    &__title {
      font-size: 48px;
    }

    &__description {
      font-size: 20px;
    }

    &__visual {
      height: 380px;
    }

    &__phone {
      width: 78%;
    }
  }

  @include breakpoint($tabletLandscape) {
    padding-top: 96px;
    padding-bottom: 96px;

    &__container {
      flex-direction: row;
      height: 490px;
      max-height: 490px;
    }

    &__content {
      justify-content: center;
      width: 50%;
      height: 490px;
      padding: 56px 64px;
    }

    &__visual {
      width: 50%;
      height: 490px;
      padding: 56px 64px 0;
    }

    &__phone {
      width: 125%;
      margin-right: -64px;
    }

    &__badge {
      top: 20px;
      right: 5%;
    }
  }

  @include breakpoint($laptop) {
    &__phone {
      width: 132%;
    }

    &__badge {
      top: 22px;
      right: 6%;
    }
  }
}
</style>