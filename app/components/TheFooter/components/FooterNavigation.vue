<script setup lang="ts">
interface FooterLink {
  title: string
  href: string
}

defineProps<{
  title: string
  links: FooterLink[]
}>()
</script>

<template>
  <div class="footer-navigation">
    <h3 class="footer-navigation__title">{{ title }}</h3>

    <nav
      class="footer-navigation__list"
      :aria-label="title"
    >
      <NuxtLink
        v-for="link in links"
        :key="link.href"
        :to="link.href"
        class="footer-navigation__link"
      >
        {{ link.title }}
      </NuxtLink>
    </nav>
  </div>
</template>

<style scoped lang="scss">
.footer-navigation {
  display: flex;
  flex-direction: column;
  gap: 20px;

  &__title {
    text-transform: uppercase;
    letter-spacing: 1.5px;

    @include font(12px, 1.3, $mainFontName, $color-text-secondary, 500);
  }

  &__list {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__link {
    width: fit-content;
    text-decoration: none;
    transition: opacity 0.2s ease;

    @include font(14px, 1.4, $mainFontName, $color-surface, 400);

    &:hover {
      opacity: 0.65;
    }
  }
}
</style>