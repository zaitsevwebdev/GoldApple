<script setup lang="ts">
interface BenefitItem {
  icon: string
  title: string
  description: string
}

const benefits: BenefitItem[] = [
  {
    icon: '✓',
    title: 'Офіційна гарантія',
    description: '12 місяців на всю техніку'
  },
  {
    icon: '↗',
    title: 'Швидка доставка',
    description: '1–2 дні по Україні'
  },
  {
    icon: '⇄',
    title: 'Trade-In',
    description: 'Вигідний обмін пристрою'
  },
  {
    icon: '▣',
    title: 'Оплата частинами',
    description: 'До 24 платежів'
  },
  {
    icon: '↩',
    title: '14 днів на повернення',
    description: 'Просте оформлення повернення'
  },
  {
    icon: '○',
    title: 'Підтримка при покупці',
    description: 'Допоможемо з вибором'
  }
]
</script>

<template>
  <section class="benefits-widget">
    <div class="benefits-widget__container">
      <div class="benefits-widget__header">
        <span class="benefits-widget__eyebrow">
          Сервіс, якому довіряють
        </span>
        <h2 class="benefits-widget__title">Чому GoldApple</h2>
      </div>

      <ul class="benefits-widget__list">
        <li
          v-for="benefit in benefits"
          :key="benefit.title"
          class="benefits-widget__card"
        >
          <span class="benefits-widget__icon" aria-hidden="true">
            {{ benefit.icon }}
          </span>

          <div class="benefits-widget__card-content">
            <h3 class="benefits-widget__card-title">
              {{ benefit.title }}
            </h3>
            <p class="benefits-widget__description">
              {{ benefit.description }}
            </p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>

<style scoped lang="scss">
.benefits-widget {
  width: 100%;
  padding: 64px 24px;

  &__container {
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
  }

  &__header {
    margin-bottom: 40px;
    text-align: center;
  }

  &__eyebrow {
    display: block;
    text-transform: uppercase;
    letter-spacing: 2.5px;

    @include font(11px, 1.2, $mainFontName, $color-primary, 700);
  }

  &__title {
    margin-top: 16px;
    letter-spacing: -1.5px;

    @include font(36px, 1.05, $mainFontName, $color-text, 500);
  }

  &__list {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
    margin: 0;
    padding: 0;
    list-style: none;
  }

  &__card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-width: 0;
    min-height: 150px;
    padding: 20px 18px;
    background-color: $color-surface;
    border-radius: 20px;
    transition: transform 0.2s ease;

    &:hover {
      transform: translateY(-2px);
    }
  }

  &__icon {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 38px;
    height: 38px;
    background-color: rgba($color-primary, 0.08);
    border-radius: 12px;

    @include font(18px, 1, $mainFontName, $color-primary, 400);
  }

  &__card-content {
    margin-top: 28px;
  }

  &__card-title {
    @include font(14px, 1.3, $mainFontName, $color-text, 500);
  }

  &__description {
    margin-top: 8px;

    @include font(12px, 1.4, $mainFontName, $color-text-secondary, 400);
  }

  @include breakpoint($tablet) {
    padding-top: 80px;
    padding-bottom: 80px;

    &__header {
      margin-bottom: 48px;
    }

    &__title {
      font-size: 44px;
    }

    &__list {
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
    }

    &__card {
      min-height: 160px;
      padding: 22px 20px;
    }

    &__card-title {
      font-size: 15px;
    }
  }

  @include breakpoint($tabletLandscape) {
    padding-top: 96px;
    padding-bottom: 96px;

    &__list {
      grid-template-columns: repeat(6, minmax(0, 1fr));
      gap: 12px;
    }

    &__card {
      min-height: 170px;
    }
  }
}
</style>