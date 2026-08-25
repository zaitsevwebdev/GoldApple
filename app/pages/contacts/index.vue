<script setup lang="ts">
interface ContactItem {
  label: string
  value: string
  href: string
}

interface ScheduleItem {
  days: string
  time: string
}

const contacts: ContactItem[] = [
  {
    label: 'Телефон',
    value: '+380 00 000 00 00',
    href: 'tel:+380000000000'
  },
  {
    label: 'Email',
    value: 'hello@goldapple.ua',
    href: 'mailto:hello@goldapple.ua'
  },
  {
    label: 'Telegram',
    value: '@goldapple',
    href: 'https://t.me/goldapple'
  }
]

const schedule: ScheduleItem[] = [
  {
    days: 'Понеділок - Пʼятниця',
    time: '10:00 - 20:00'
  },
  {
    days: 'Субота',
    time: '10:00 - 18:00'
  },
  {
    days: 'Неділя',
    time: '11:00 - 17:00'
  }
]

useSeoMeta({
  title: 'Контакти | GoldApple',
  description: 'Звʼяжіться з GoldApple щодо вибору техніки Apple, наявності товарів, доставки, гарантії, повернення або Trade-In.',
  ogTitle: 'Контакти GoldApple',
  ogDescription: 'Телефон, email, Telegram, графік роботи та форма зв’язку з командою GoldApple.',
  ogType: 'website',
  ogSiteName: 'GoldApple',
  twitterCard: 'summary',
  twitterTitle: 'Контакти | GoldApple',
  twitterDescription: 'Зв’яжіться з командою GoldApple з питань техніки, доставки, гарантії та Trade-In.'
})

const contactForm = reactive({
  name: '',
  phone: '',
  email: '',
  message: ''
})

const isSubmitted = ref(false)

const handleFormSubmit = () => {
  if (
    !contactForm.name.trim()
    || !contactForm.phone.trim()
    || !contactForm.message.trim()
  ) {
    return
  }

  isSubmitted.value = true

  contactForm.name = ''
  contactForm.phone = ''
  contactForm.email = ''
  contactForm.message = ''
}
</script>

<template>
  <main class="contacts-page">
    <section class="contacts-page__hero">
      <div class="contacts-page__container">
        <span class="contacts-page__eyebrow">Контакти</span>
        <h1 class="contacts-page__title">Ми завжди на звʼязку</h1>

        <p class="contacts-page__description">
          Маєте питання щодо товару, доставки, гарантії або Trade-In?
          Напишіть нам - допоможемо.
        </p>
      </div>
    </section>

    <section
      class="contacts-page__contacts-section"
      aria-label="Способи зв’язку"
    >
      <div class="contacts-page__container">
        <div class="contacts-page__contacts-grid">
          <article
            v-for="contact in contacts"
            :key="contact.label"
            class="contacts-page__contact-card"
          >
            <span class="contacts-page__contact-label">
              {{ contact.label }}
            </span>

            <a
              :href="contact.href"
              class="contacts-page__contact-value"
            >
              {{ contact.value }}
            </a>
          </article>
        </div>
      </div>
    </section>

    <section class="contacts-page__form-section">
      <div class="contacts-page__container">
        <div class="contacts-page__layout">
          <div class="contacts-page__info">
            <span class="contacts-page__eyebrow">Напишіть нам</span>
            <h2 class="contacts-page__section-title">
              Залиште повідомлення
            </h2>
            <p class="contacts-page__section-text">
              Заповніть форму, і менеджер звʼяжеться з вами найближчим часом.
            </p>

            <div class="contacts-page__schedule">
              <span class="contacts-page__schedule-title">
                Графік роботи
              </span>

              <div
                v-for="item in schedule"
                :key="item.days"
                class="contacts-page__schedule-row"
              >
                <span class="contacts-page__schedule-days">
                  {{ item.days }}
                </span>
                <strong class="contacts-page__schedule-time">
                  {{ item.time }}
                </strong>
              </div>
            </div>
          </div>

          <form
            class="contacts-page__form"
            @submit.prevent="handleFormSubmit"
          >
            <label class="contacts-page__field">
              <span class="contacts-page__field-label">Імʼя</span>
              <input
                v-model="contactForm.name"
                type="text"
                class="contacts-page__field-input"
                placeholder="Ваше імʼя"
                autocomplete="name"
                required
              >
            </label>

            <label class="contacts-page__field">
              <span class="contacts-page__field-label">Телефон</span>
              <input
                v-model="contactForm.phone"
                type="tel"
                class="contacts-page__field-input"
                placeholder="+380"
                autocomplete="tel"
                inputmode="tel"
                required
              >
            </label>

            <label class="contacts-page__field">
              <span class="contacts-page__field-label">Email</span>
              <input
                v-model="contactForm.email"
                type="email"
                class="contacts-page__field-input"
                placeholder="example@email.com"
                autocomplete="email"
                inputmode="email"
              >
            </label>

            <label class="contacts-page__field">
              <span class="contacts-page__field-label">Повідомлення</span>
              <textarea
                v-model="contactForm.message"
                class="contacts-page__field-textarea"
                rows="5"
                placeholder="Опишіть ваше питання"
                required
              />
            </label>

            <button
              type="submit"
              class="contacts-page__submit-button"
            >
              Надіслати
            </button>

            <Transition name="contact-success">
              <div
                v-if="isSubmitted"
                class="contacts-page__success"
                role="status"
                aria-live="polite"
              >
                Повідомлення надіслано. Ми звʼяжемося з вами.
              </div>
            </Transition>
          </form>
        </div>
      </div>
    </section>

    <section class="contacts-page__map-section">
      <div class="contacts-page__container">
        <div class="contacts-page__map-layout">
          <div class="contacts-page__map-info">
            <span class="contacts-page__eyebrow">Київ</span>
            <h2 class="contacts-page__section-title contacts-page__section-title--dark">
              Наше місто
            </h2>
            <p class="contacts-page__section-text">
              Працюємо у Києві та відправляємо замовлення по всій Україні.
            </p>
          </div>

          <div class="contacts-page__map">
            <iframe
              src="https://www.google.com/maps?q=Kyiv,Ukraine&output=embed"
              class="contacts-page__map-frame"
              loading="lazy"
              allowfullscreen
              referrerpolicy="no-referrer-when-downgrade"
              title="GoldApple у Києві"
            />
          </div>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.contacts-page {
  width: 100%;
  background-color: $color-bg;

  &__container {
    width: 100%;
    max-width: $laptop;
    margin: 0 auto;
    padding: 0 16px;
  }

  &__eyebrow {
    display: inline-block;

    @include font(12px, 1, $mainFontName, $color-primary, 600);
  }

  &__hero {
    padding: 56px 0 48px;
  }

  &__title {
    max-width: 760px;
    margin-top: 14px;
    letter-spacing: -1.8px;

    @include font(40px, 1.05, $mainFontName, $color-text, 600);
  }

  &__description {
    max-width: 620px;
    margin-top: 18px;

    @include font(15px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__contacts-section {
    padding-bottom: 64px;
  }

  &__contacts-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  &__contact-card {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 150px;
    padding: 24px;
    background-color: $color-surface;
    border-radius: 22px;
  }

  &__contact-label {
    @include font(11px, 1, $mainFontName, $color-text-secondary, 500);
  }

  &__contact-value {
    text-decoration: none;
    transition: color 0.2s ease;

    @include font(20px, 1.2, $mainFontName, $color-text, 600);

    &:hover {
      color: $color-primary;
    }
  }

  &__form-section {
    padding: 64px 0;
    background-color: $color-dark;
  }

  &__layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 40px;
  }

  &__section-title {
    margin-top: 12px;
    letter-spacing: -1.2px;

    @include font(32px, 1.08, $mainFontName, $color-surface, 600);

    &--dark {
      color: $color-text;
    }
  }

  &__section-text {
    max-width: 520px;
    margin-top: 16px;

    @include font(14px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__schedule {
    margin-top: 36px;
    padding-top: 18px;
    border-top: 1px solid rgba($color-surface, 0.08);
  }

  &__schedule-title {
    display: block;
    margin-bottom: 14px;

    @include font(11px, 1, $mainFontName, $color-text-secondary, 600);
  }

  &__schedule-row {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 12px 0;
    border-bottom: 1px solid rgba($color-surface, 0.08);
  }

  &__schedule-days {
    @include font(13px, 1.2, $mainFontName, $color-text-secondary, 400);
  }

  &__schedule-time {
    @include font(13px, 1.2, $mainFontName, $color-surface, 500);
  }

  &__form {
    padding: 24px;
    background-color: $color-surface;
    border-radius: 24px;
  }

  &__field {
    display: block;

    & + & {
      margin-top: 18px;
    }
  }

  &__field-label {
    display: block;
    margin-bottom: 8px;

    @include font(12px, 1, $mainFontName, $color-text-secondary, 500);
  }

  &__field-input,
  &__field-textarea {
    width: 100%;
    background-color: $color-bg;
    border: 1px solid $color-border;
    border-radius: 12px;
    outline: none;
    transition: border-color 0.2s ease;

    @include font(14px, 1.4, $mainFontName, $color-text, 400);

    &:focus {
      border-color: $color-primary;
    }

    &::placeholder {
      color: $color-text-secondary;
    }
  }

  &__field-input {
    height: 50px;
    padding: 0 14px;
  }

  &__field-textarea {
    min-height: 130px;
    padding: 14px;
    resize: vertical;
  }

  &__submit-button {
    display: flex;
    align-items: center;
    justify-content: center;
    width: 100%;
    min-height: 50px;
    margin-top: 22px;
    background-color: $color-primary;
    border-radius: 12px;
    transition: background-color 0.2s ease;

    @include font(14px, 1, $mainFontName, $color-surface, 600);

    &:hover {
      background-color: $color-primary-hover;
    }
  }

  &__success {
    margin-top: 14px;
    padding: 12px 14px;
    background-color: rgba($color-success, 0.08);
    border-radius: 10px;

    @include font(12px, 1.45, $mainFontName, $color-success, 500);
  }

  &__map-section {
    padding: 64px 0 90px;
  }

  &__map-layout {
    display: grid;
    grid-template-columns: 1fr;
    gap: 30px;
  }

  &__map {
    width: 100%;
    height: 320px;
    overflow: hidden;
    background-color: $color-surface;
    border-radius: 24px;
  }

  &__map-frame {
    display: block;
    width: 100%;
    height: 100%;
    border: 0;
  }

  @include breakpoint($tablet) {
    &__container {
      padding: 0 24px;
    }

    &__hero {
      padding: 80px 0 64px;
    }

    &__title {
      font-size: 56px;
    }

    &__description {
      font-size: 17px;
    }

    &__contacts-section {
      padding-bottom: 90px;
    }

    &__contacts-grid {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &__form-section {
      padding: 90px 0;
    }

    &__section-title {
      font-size: 44px;
    }

    &__form {
      padding: 32px;
    }

    &__map-section {
      padding: 90px 0 120px;
    }

    &__map {
      height: 420px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__layout {
      grid-template-columns: minmax(0, 0.8fr) minmax(0, 1.2fr);
      align-items: start;
      gap: 80px;
    }

    &__map-layout {
      grid-template-columns: minmax(0, 0.65fr) minmax(0, 1.35fr);
      align-items: center;
      gap: 60px;
    }
  }
}

.contact-success-enter-active,
.contact-success-leave-active {
  transition: opacity 0.2s ease, transform 0.2s ease;
}

.contact-success-enter-from,
.contact-success-leave-to {
  opacity: 0;
  transform: translateY(5px);
}
</style>