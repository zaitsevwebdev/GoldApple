<script setup lang="ts">
import Iphone16ProImage from '@/assets/images/Apple-iphone-16-pro-natural-titanium-1Tb-Front-Back-View.webp'
import MacAirM5Image from '@/assets/images/macbook-air-m5.png'

interface HeroSlide {
  id: string
  eyebrow: string
  title: string
  subtitle: string
  price: string
  image: string
  imageAlt: string
  link: string
  theme: 'titanium' | 'dark' | 'light'
}

const AUTOPLAY_DELAY = 6000

const slides: HeroSlide[] = [
  {
    id: 'iphone-17-pro',
    eyebrow: 'Новий флагман',
    title: 'iPhone 17 Pro',
    subtitle: 'Нова ера потужності. Створений для Pro.',
    price: 'Від 59 999 ₴',
    image: Iphone16ProImage,
    imageAlt: 'iPhone 17 Pro',
    link: '/catalog?category=iphone',
    theme: 'titanium'
  },
  {
    id: 'macbook-air',
    eyebrow: 'Легкий. Потужний.',
    title: 'MacBook Air',
    subtitle: 'Для роботи. Навчання. І більшого.',
    price: 'Від 44 999 ₴',
    image: MacAirM5Image,
    imageAlt: 'MacBook Air',
    link: '/catalog?category=mac',
    theme: 'light'
  },
  {
    id: 'iphone-16-pro',
    eyebrow: 'Перевірений Pro',
    title: 'iPhone 16 Pro',
    subtitle: 'Титанова міцність. Професійні можливості.',
    price: 'Від 49 999 ₴',
    image: Iphone16ProImage,
    imageAlt: 'iPhone 16 Pro Natural Titanium',
    link: '/catalog?category=iphone',
    theme: 'dark'
  }
]

const activeSlideIndex = ref(0)
const isAutoplayPaused = ref(false)

let autoplayTimer: ReturnType<typeof setInterval> | undefined

const activeSlide = computed(() => {
  return slides[activeSlideIndex.value] ?? slides[0]!
})

const stopAutoplay = () => {
  if (!autoplayTimer) {
    return
  }

  clearInterval(autoplayTimer)
  autoplayTimer = undefined
}

const startAutoplay = () => {
  stopAutoplay()

  if (isAutoplayPaused.value) {
    return
  }

  autoplayTimer = setInterval(() => {
    activeSlideIndex.value = (activeSlideIndex.value + 1) % slides.length
  }, AUTOPLAY_DELAY)
}

const handlePreviousSlide = () => {
  activeSlideIndex.value = (
    activeSlideIndex.value - 1 + slides.length
  ) % slides.length

  startAutoplay()
}

const handleNextSlide = () => {
  activeSlideIndex.value = (activeSlideIndex.value + 1) % slides.length
  startAutoplay()
}

const handleSlideSelect = (index: number) => {
  activeSlideIndex.value = index
  startAutoplay()
}

const handleAutoplayToggle = () => {
  isAutoplayPaused.value = !isAutoplayPaused.value

  if (isAutoplayPaused.value) {
    stopAutoplay()
    return
  }

  startAutoplay()
}

const handleMouseEnter = () => {
  stopAutoplay()
}

const handleMouseLeave = () => {
  startAutoplay()
}

onMounted(() => {
  startAutoplay()
})

onBeforeUnmount(() => {
  stopAutoplay()
})
</script>

<template>
  <section
    class="home-hero"
    :class="`home-hero--${activeSlide.theme}`"
    aria-label="Головні пропозиції"
    aria-roledescription="слайдер"
    @mouseenter="handleMouseEnter"
    @mouseleave="handleMouseLeave"
  >
    <Transition name="home-hero-slide" mode="out-in">
      <div :key="activeSlide.id" class="home-hero__container">
        <div class="home-hero__content">
          <span class="home-hero__eyebrow">
            {{ activeSlide.eyebrow }}
          </span>

          <h1 class="home-hero__title">
            {{ activeSlide.title }}
          </h1>

          <p class="home-hero__subtitle">
            {{ activeSlide.subtitle }}
          </p>

          <p class="home-hero__price">
            {{ activeSlide.price }}
          </p>

          <div class="home-hero__actions">
            <NuxtLink
              :to="activeSlide.link"
              class="home-hero__button home-hero__button--primary"
            >
              Купити
            </NuxtLink>

            <NuxtLink
              :to="activeSlide.link"
              class="home-hero__button home-hero__button--secondary"
            >
              Детальніше
            </NuxtLink>
          </div>
        </div>

        <div class="home-hero__visual">
          <div class="home-hero__glow" />

          <img
            :src="activeSlide.image"
            :alt="activeSlide.imageAlt"
            class="home-hero__image"
          >
        </div>
      </div>
    </Transition>

    <div class="home-hero__navigation">
      <button
        type="button"
        class="home-hero__arrow"
        aria-label="Попередній слайд"
        @click="handlePreviousSlide"
      >
        <span aria-hidden="true">←</span>
      </button>

      <div class="home-hero__pagination">
        <button
          v-for="(slide, index) in slides"
          :key="slide.id"
          type="button"
          class="home-hero__pagination-button"
          :class="{ 'home-hero__pagination-button--active': index === activeSlideIndex }"
          :aria-label="`Показати ${slide.title}`"
          :aria-current="index === activeSlideIndex ? 'true' : undefined"
          @click="handleSlideSelect(index)"
        />
      </div>

      <button
        type="button"
        class="home-hero__arrow"
        aria-label="Наступний слайд"
        @click="handleNextSlide"
      >
        <span aria-hidden="true">→</span>
      </button>

      <button
        type="button"
        class="home-hero__autoplay-button"
        :aria-label="isAutoplayPaused ? 'Продовжити слайдер' : 'Зупинити слайдер'"
        @click="handleAutoplayToggle"
      >
        <span aria-hidden="true">
          {{ isAutoplayPaused ? '▶' : 'Ⅱ' }}
        </span>
      </button>
    </div>
  </section>
</template>

<style scoped lang="scss">
.home-hero {
  position: relative;
  width: 100%;
  height: 900px;
  overflow: hidden;
  background-color: $color-dark;
  transition: background-color 0.4s ease;

  @include breakpoint($tablet) {
    height: 960px;
  }

  @include breakpoint($tabletLandscape) {
    height: 720px;
  }

  &--titanium {
    background:
      radial-gradient(
        circle at 70% 45%,
        rgba($color-primary-light, 0.18) 0%,
        rgba($color-dark, 0) 40%
      ),
      $color-dark;
  }

  &--dark {
    background:
      radial-gradient(
        circle at 72% 45%,
        rgba($color-surface, 0.1) 0%,
        rgba($color-dark, 0) 38%
      ),
      $color-dark;
  }

  &--light {
    background:
      radial-gradient(
        circle at 70% 45%,
        rgba($color-primary, 0.18) 0%,
        rgba($color-dark, 0) 42%
      ),
      $color-dark;
  }

  &__container {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    width: 100%;
    max-width: $laptop;
    height: 100%;
    margin: 0 auto;
    padding: 56px 20px 112px;
  }

  &__content {
    position: relative;
    z-index: 2;
    width: 100%;
    max-width: 520px;
    text-align: center;
  }

  &__eyebrow {
    display: inline-block;
    margin-bottom: 18px;
    text-transform: uppercase;
    letter-spacing: 3px;

    @include font(11px, 1.2, $mainFontName, $color-primary-light, 700);
  }

  &__title {
    margin: 0;
    letter-spacing: -2px;

    @include font(42px, 1, $mainFontName, $color-surface, 500);
  }

  &__subtitle {
    max-width: 460px;
    margin: 16px auto 0;
    letter-spacing: -0.8px;

    @include font(24px, 1.15, $mainFontName, $color-text-secondary, 600);
  }

  &__price {
    margin-top: 28px;

    @include font(18px, 1.4, $mainFontName, $color-surface, 700);
  }

  &__actions {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    margin-top: 32px;
  }

  &__button {
    display: flex;
    align-items: center;
    justify-content: center;
    min-width: 124px;
    height: 48px;
    padding: 0 24px;
    text-decoration: none;
    border-radius: 999px;
    transition: background-color 0.2s ease, border-color 0.2s ease, transform 0.2s ease;

    @include font(15px, 1, $mainFontName, $color-surface, 500);

    &:hover {
      transform: translateY(-1px);
    }

    &--primary {
      background-color: $color-primary;

      &:hover {
        background-color: $color-primary-hover;
      }
    }

    &--secondary {
      background-color: transparent;
      border: 1px solid rgba($color-surface, 0.3);

      &:hover {
        background-color: rgba($color-surface, 0.04);
        border-color: rgba($color-surface, 0.55);
      }
    }
  }

  &__visual {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    max-width: 420px;
    margin-top: 44px;
  }

  &__glow {
    position: absolute;
    top: 50%;
    left: 50%;
    width: 85%;
    aspect-ratio: 1;
    background-color: rgba($color-primary-light, 0.14);
    border-radius: 50%;
    filter: blur(70px);
    transform: translate(-50%, -50%);
  }

  &__image {
    position: relative;
    z-index: 1;
    display: block;
    width: 100%;
    height: auto;
    object-fit: contain;
  }

  &__navigation {
    position: absolute;
    bottom: 28px;
    left: 50%;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
    transform: translateX(-50%);
  }

  &__arrow,
  &__autoplay-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 36px;
    height: 36px;
    color: $color-surface;
    background-color: rgba($color-surface, 0.08);
    border: 1px solid rgba($color-surface, 0.16);
    border-radius: 50%;
    transition: background-color 0.2s ease, border-color 0.2s ease;

    &:hover {
      background-color: rgba($color-surface, 0.14);
      border-color: rgba($color-surface, 0.3);
    }
  }

  &__pagination {
    display: flex;
    align-items: center;
    gap: 7px;
  }

  &__pagination-button {
    width: 7px;
    height: 7px;
    background-color: rgba($color-surface, 0.35);
    border-radius: 999px;
    transition: width 0.2s ease, background-color 0.2s ease;

    &--active {
      width: 24px;
      background-color: $color-surface;
    }
  }

  @include breakpoint($tablet) {
    &__container {
      padding-right: 32px;
      padding-left: 32px;
    }

    &__eyebrow {
      font-size: 12px;
    }

    &__title {
      font-size: 56px;
    }

    &__subtitle {
      font-size: 30px;
    }

    &__visual {
      max-width: 520px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__container {
      flex-direction: row;
      justify-content: space-between;
      padding-top: 64px;
      padding-bottom: 112px;
    }

    &__content {
      width: 44%;
      text-align: left;
    }

    &__subtitle {
      margin-left: 0;
    }

    &__actions {
      justify-content: flex-start;
    }

    &__visual {
      width: 52%;
      max-width: 680px;
      margin-top: 0;
    }

    &__image {
      max-height: 540px;
    }
  }

  @include breakpoint($laptop) {
    &__container {
      padding-right: 48px;
      padding-left: 48px;
    }

    &__title {
      font-size: 66px;
    }
  }
}

.home-hero-slide-enter-active,
.home-hero-slide-leave-active {
  transition: opacity 0.3s ease, transform 0.3s ease;
}

.home-hero-slide-enter-from {
  opacity: 0;
  transform: translateX(20px);
}

.home-hero-slide-leave-to {
  opacity: 0;
  transform: translateX(-20px);
}
</style>