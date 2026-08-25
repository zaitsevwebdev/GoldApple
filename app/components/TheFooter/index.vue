<script setup lang="ts">
interface FooterLink {
  title: string
  href: string
}

const catalogLinks: FooterLink[] = [
  { title: 'iPhone', href: '/catalog?category=iphone' },
  { title: 'Mac', href: '/catalog?category=mac' },
  { title: 'iPad', href: '/catalog?category=ipad' },
  { title: 'Apple Watch', href: '/catalog?category=watch' },
  { title: 'AirPods', href: '/catalog?category=airpods' }
]

const customerLinks: FooterLink[] = [
  { title: 'Доставка', href: '/delivery' },
  { title: 'Оплата', href: '/payment' },
  { title: 'Гарантія', href: '/warranty' },
  { title: 'Trade-In', href: '/trade-in' },
  { title: 'Повернення', href: '/returns' },
  { title: 'FAQ', href: '/faq' }
]

const companyLinks: FooterLink[] = [
  { title: 'Про нас', href: '/about' },
  { title: 'Контакти', href: '/contacts' }
]
</script>

<template>
  <footer class="footer">
    <div class="footer__container">
      <div class="footer__content">
        <FooterBrand />

        <FooterNavigation
          title="Каталог"
          :links="catalogLinks"
        />

        <FooterNavigation
          title="Покупцям"
          :links="customerLinks"
        />

        <div class="footer__additional">
          <FooterNavigation
            title="Компанія"
            :links="companyLinks"
          />

          <div class="footer__social">
            <h3 class="footer__social-title">Ми в соцмережах</h3>

            <div class="footer__social-links">
              <a
                href="#"
                class="footer__social-link"
                aria-label="GoldApple в Instagram"
              >
                Instagram
              </a>

              <span class="footer__social-separator" aria-hidden="true">·</span>

              <a
                href="#"
                class="footer__social-link"
                aria-label="GoldApple у Telegram"
              >
                Telegram
              </a>
            </div>
          </div>
        </div>
      </div>

      <FooterBottom />
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer {
  width: 100%;
  background-color: $color-dark;

  &__container {
    width: 100%;
    margin: 0 auto;
    padding: 48px 24px 24px;
  }

  &__content {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 48px 32px;
  }

  &__additional {
    display: flex;
    flex-direction: column;
    gap: 40px;
  }

  &__social {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  &__social-title {
    text-transform: uppercase;
    letter-spacing: 1.5px;

    @include font(12px, 1.3, $mainFontName, $color-text-secondary, 500);
  }

  &__social-links {
    display: flex;
    align-items: center;
    justify-content: flex-start;
    gap: 4px;
  }

  &__social-link {
    text-decoration: none;
    transition: opacity 0.2s ease;

    @include font(14px, 1.4, $mainFontName, $color-surface, 400);

    &:hover {
      opacity: 0.7;
    }
  }

  &__social-separator {
    color: $color-text-secondary;
  }

  @include breakpoint($tablet) {
    &__container {
      padding-top: 56px;
      padding-bottom: 28px;
    }

    &__content {
      grid-template-columns: 1.5fr 1fr 1fr;
      gap: 48px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__content {
      grid-template-columns: 1.6fr 1fr 1fr 1fr;
      gap: 64px;
    }
  }

  @include breakpoint($laptop) {
    &__container {
      max-width: $laptop;
    }
  }
}
</style>