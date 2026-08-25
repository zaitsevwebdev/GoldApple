<script setup lang="ts">
interface TeamMember {
  name: string
  role: string
  description: string
  image: string
}

interface ValueItem {
  number: string
  title: string
  text: string
}

interface StatItem {
  value: number
  suffix?: string
  label: string
}

const ANIMATION_DURATION = 1400

useSeoMeta({
  title: 'Про нас | GoldApple',
  description: 'Дізнайтеся більше про GoldApple, наш підхід до вибору техніки Apple, принципи роботи, сервіс та підтримку покупців.',
  ogTitle: 'Про GoldApple',
  ogDescription: 'Наша історія, команда та принципи, за якими ми допомагаємо обирати техніку Apple.',
  ogType: 'website',
  ogSiteName: 'GoldApple',
  twitterCard: 'summary',
  twitterTitle: 'Про нас | GoldApple',
  twitterDescription: 'Дізнайтеся більше про команду, сервіс та принципи GoldApple.'
})

const team: TeamMember[] = [
  {
    name: 'Олександр Зайцев',
    role: 'Засновник GoldApple',
    description: 'Відповідає за розвиток магазину, асортимент та головні принципи сервісу.',
    image: 'FounderImage'
  },
  {
    name: 'John Doe',
    role: 'Менеджер з продажу',
    description: 'Допомагає підібрати пристрій та конфігурацію під задачі й бюджет клієнта.',
    image: 'ManagerOneImage'
  },
  {
    name: 'Jhon Doe',
    role: 'Менеджер Trade-In',
    description: 'Консультує щодо оцінки старої техніки та допомагає вигідно оновити пристрій.',
    image: 'ManagerTwoImage'
  },
  {
    name: 'Jhon Doe',
    role: 'Менеджер підтримки',
    description: 'Допомагає з доставкою, гарантією, поверненням та питаннями після покупки.',
    image: 'ManagerThreeImage'
  }
]

const values: ValueItem[] = [
  {
    number: '01',
    title: 'Без зайвого',
    text: 'Ми пояснюємо різницю між моделями простою мовою та не навʼязуємо дорожчий варіант.'
  },
  {
    number: '02',
    title: 'Техніка для задач',
    text: 'Підбираємо пристрій під роботу, навчання, творчість або щоденне використання.'
  },
  {
    number: '03',
    title: 'На звʼязку після покупки',
    text: 'Наше спілкування з клієнтом не закінчується після отримання замовлення.'
  }
]

const stats: StatItem[] = [
  { value: 3, suffix: '+', label: 'роки досвіду' },
  { value: 1500, suffix: '+', label: 'виконаних замовлень' },
  { value: 98, suffix: '%', label: 'клієнтів рекомендують нас' },
  { value: 7, suffix: '/7', label: 'підтримка клієнтів' }
]

const statsSectionRef = ref<HTMLElement | null>(null)
const animatedStats = ref<number[]>(stats.map(() => 0))
const hasAnimatedStats = ref(false)

let statsObserver: IntersectionObserver | undefined
let animationFrameId: number | undefined

const animateStats = () => {
  if (hasAnimatedStats.value) {
    return
  }

  hasAnimatedStats.value = true

  const startTime = performance.now()

  const updateStats = (currentTime: number) => {
    const progress = Math.min(
      (currentTime - startTime) / ANIMATION_DURATION,
      1
    )

    const easedProgress = 1 - Math.pow(1 - progress, 3)

    animatedStats.value = stats.map((stat) => {
      return Math.round(stat.value * easedProgress)
    })

    if (progress < 1) {
      animationFrameId = requestAnimationFrame(updateStats)
    }
  }

  animationFrameId = requestAnimationFrame(updateStats)
}

onMounted(() => {
  if (!statsSectionRef.value) {
    return
  }

  statsObserver = new IntersectionObserver(
    ([entry]) => {
      if (!entry?.isIntersecting) {
        return
      }

      animateStats()
      statsObserver?.disconnect()
    },
    {
      threshold: 0.3
    }
  )

  statsObserver.observe(statsSectionRef.value)
})

onBeforeUnmount(() => {
  statsObserver?.disconnect()

  if (animationFrameId !== undefined) {
    cancelAnimationFrame(animationFrameId)
  }
})
</script>

<template>
  <main class="about-page">
    <section class="about-page__hero">
      <div class="about-page__container">
        <div class="about-page__hero-layout">
          <div class="about-page__hero-content">
            <span class="about-page__eyebrow">Про GoldApple</span>

            <h1 class="about-page__title">
              Техніка - це просто.
              <br>
              Якщо поруч правильні люди.
            </h1>

            <p class="about-page__description">
              GoldApple - магазин техніки Apple, де ми допомагаємо не просто
              купити пристрій, а знайти саме той варіант, який підходить вам.
            </p>

            <NuxtLink to="/catalog" class="about-page__hero-button">
              Перейти до каталогу
            </NuxtLink>
          </div>

          <div class="about-page__hero-card">
            <span class="about-page__hero-card-label">Наша ідея</span>

            <p class="about-page__hero-card-description">
              Створити місце, де покупка техніки не перетворюється на десятки
              характеристик, незрозумілих термінів та навʼязливих продажів.
            </p>

            <span class="about-page__hero-card-signature">GoldApple</span>
          </div>
        </div>
      </div>
    </section>

    <section
      ref="statsSectionRef"
      class="about-page__stats-section"
      aria-label="GoldApple у цифрах"
    >
      <div class="about-page__container">
        <div class="about-page__stats">
          <div
            v-for="(stat, index) in stats"
            :key="stat.label"
            class="about-page__stat"
          >
            <strong class="about-page__stat-value">
              {{ animatedStats[index] }}
              <span v-if="stat.suffix" class="about-page__stat-suffix">
                {{ stat.suffix }}
              </span>
            </strong>

            <span class="about-page__stat-label">
              {{ stat.label }}
            </span>
          </div>
        </div>
      </div>
    </section>

    <section class="about-page__story-section">
      <div class="about-page__container">
        <div class="about-page__story">
          <div class="about-page__story-heading">
            <span class="about-page__eyebrow">Наша історія</span>
            <h2 class="about-page__story-title">
              Починали з простої ідеї
            </h2>
          </div>

          <div class="about-page__story-content">
            <p class="about-page__story-text about-page__story-text--accent">
              GoldApple починався як невеликий магазин з простою метою - зробити
              покупку техніки зрозумілою та комфортною.
            </p>

            <p class="about-page__story-text">
              Ми бачили, як часто покупець губиться між поколіннями iPhone,
              конфігураціями Mac, обсягами памʼяті та десятками характеристик.
              Тому вирішили будувати сервіс інакше.
            </p>

            <p class="about-page__story-text">
              Сьогодні ми допомагаємо підібрати нову та вживану техніку,
              проводимо Trade-In, організовуємо доставку та залишаємося
              на звʼязку після покупки.
            </p>
          </div>
        </div>
      </div>
    </section>

    <section class="about-page__founder-section">
      <div class="about-page__container">
        <div class="about-page__founder">
          <div class="about-page__founder-image-wrapper">
            <img
              src=""
              alt="Засновник GoldApple"
              class="about-page__founder-image"
            >
          </div>

          <div class="about-page__founder-content">
            <span class="about-page__founder-label">Від засновника</span>

            <blockquote class="about-page__founder-quote">
              «Для мене хороший магазин - це не місце, де тобі намагаються
              продати найдорожчий товар. Це місце, звідки ти виходиш з
              пристроєм, який справді тобі підходить.»
            </blockquote>

            <div class="about-page__founder-author">
              <strong class="about-page__founder-name">
                Олександр Зайцев
              </strong>
              <span class="about-page__founder-role">
                Засновник GoldApple
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section class="about-page__values-section">
      <div class="about-page__container">
        <div class="about-page__section-heading">
          <span class="about-page__eyebrow">Наш підхід</span>
          <h2 class="about-page__section-title">
            Принципи, які для нас важливі
          </h2>
        </div>

        <div class="about-page__values">
          <article
            v-for="value in values"
            :key="value.number"
            class="about-page__value"
          >
            <span class="about-page__value-number">
              {{ value.number }}
            </span>

            <div class="about-page__value-content">
              <h3 class="about-page__value-title">
                {{ value.title }}
              </h3>
              <p class="about-page__value-text">
                {{ value.text }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="about-page__team-section">
      <div class="about-page__container">
        <div class="about-page__section-heading">
          <span class="about-page__eyebrow">Команда</span>

          <h2 class="about-page__section-title">
            Люди, які допомагають вам
          </h2>

          <p class="about-page__section-description">
            Без ботів та без нескінченних переадресацій. За кожним замовленням
            стоять реальні люди.
          </p>
        </div>

        <div class="about-page__team">
          <article
            v-for="member in team"
            :key="member.role"
            class="about-page__member"
          >
            <div class="about-page__member-image-wrapper">
              <img
                :src="member.image"
                :alt="member.name"
                class="about-page__member-image"
              >
            </div>

            <div class="about-page__member-content">
              <span class="about-page__member-role">
                {{ member.role }}
              </span>
              <h3 class="about-page__member-name">
                {{ member.name }}
              </h3>
              <p class="about-page__member-description">
                {{ member.description }}
              </p>
            </div>
          </article>
        </div>
      </div>
    </section>

    <section class="about-page__promise-section">
      <div class="about-page__container">
        <div class="about-page__promise">
          <div class="about-page__promise-content">
            <span class="about-page__eyebrow">Наша обіцянка</span>
            <h2 class="about-page__promise-title">
              Ми хочемо, щоб ви повернулися. Не через проблему - а за наступним
              пристроєм.
            </h2>
          </div>

          <p class="about-page__promise-description">
            Саме тому для нас важливі чесна консультація, нормальне спілкування
            та підтримка після покупки.
          </p>
        </div>
      </div>
    </section>

    <section class="about-page__cta-section">
      <div class="about-page__container">
        <div class="about-page__cta">
          <div class="about-page__cta-content">
            <span class="about-page__cta-label">Є питання?</span>
            <h2 class="about-page__cta-title">Познайомимося ближче</h2>
            <p class="about-page__cta-description">
              Напишіть нам - менеджер допоможе з вибором, наявністю або
              Trade-In.
            </p>
          </div>

          <NuxtLink to="/contacts" class="about-page__cta-button">
            Звʼязатися з нами
          </NuxtLink>
        </div>
      </div>
    </section>
  </main>
</template>

<style scoped lang="scss">
.about-page {
  width: 100%;
  overflow: hidden;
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
    padding: 24px 0 48px;
  }

  &__hero-layout {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 48px;
    min-height: 570px;
    padding: 38px 24px;
    background-color: $color-dark;
    border-radius: 30px;
  }

  &__hero-content {
    align-self: center;
  }

  &__title {
    max-width: 760px;
    margin-top: 18px;
    letter-spacing: -2px;

    @include font(40px, 1.02, $mainFontName, $color-surface, 600);
  }

  &__description {
    max-width: 570px;
    margin-top: 22px;

    @include font(15px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__hero-button {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    margin-top: 30px;
    padding: 0 22px;
    text-decoration: none;
    background-color: $color-primary;
    border-radius: 12px;
    transition: background-color 0.2s ease;

    @include font(14px, 1, $mainFontName, $color-surface, 600);

    &:hover {
      background-color: $color-primary-hover;
    }
  }

  &__hero-card {
    padding: 24px;
    background-color: rgba($color-surface, 0.04);
    border: 1px solid rgba($color-surface, 0.1);
    border-radius: 22px;
  }

  &__hero-card-label {
    @include font(11px, 1, $mainFontName, $color-primary, 600);
  }

  &__hero-card-description {
    margin-top: 36px;

    @include font(18px, 1.5, $mainFontName, $color-surface, 500);
  }

  &__hero-card-signature {
    display: block;
    margin-top: 26px;

    @include font(12px, 1, $mainFontName, $color-text-secondary, 500);
  }

  &__stats-section {
    padding: 20px 0 70px;
  }

  &__stats {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    overflow: hidden;
    background-color: $color-surface;
    border: 1px solid $color-border;
    border-radius: 24px;
  }

  &__stat {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 140px;
    padding: 22px;
    border-right: 1px solid $color-border;
    border-bottom: 1px solid $color-border;
  }

  &__stat-value {
    @include font(32px, 1, $mainFontName, $color-text, 600);
  }

  &__stat-suffix,
  &__stat-label {
    @include font(12px, 1.3, $mainFontName, $color-text-secondary, 400);
  }

  &__story-section,
  &__founder-section,
  &__values-section,
  &__team-section,
  &__promise-section {
    padding: 64px 0;
  }

  &__story {
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
  }

  &__story-title {
    max-width: 470px;
    margin-top: 12px;
    letter-spacing: -1.3px;

    @include font(32px, 1.07, $mainFontName, $color-text, 600);
  }

  &__story-text {
    @include font(16px, 1.7, $mainFontName, $color-text-secondary, 400);

    & + & {
      margin-top: 24px;
    }

    &--accent {
      color: $color-text;
    }
  }

  &__founder {
    display: grid;
    grid-template-columns: 1fr;
    overflow: hidden;
    background-color: $color-dark;
    border-radius: 30px;
  }

  &__founder-image-wrapper {
    height: 390px;
  }

  &__founder-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  &__founder-content {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 34px 26px;
  }

  &__founder-label {
    @include font(11px, 1, $mainFontName, $color-primary, 600);
  }

  &__founder-quote {
    max-width: 700px;
    margin: 50px 0 0;
    letter-spacing: -1px;

    @include font(27px, 1.35, $mainFontName, $color-surface, 500);
  }

  &__founder-author {
    display: flex;
    flex-direction: column;
    gap: 5px;
    margin-top: 42px;
  }

  &__founder-name {
    @include font(14px, 1.2, $mainFontName, $color-surface, 600);
  }

  &__founder-role {
    @include font(12px, 1.2, $mainFontName, $color-text-secondary, 400);
  }

  &__section-heading {
    max-width: 700px;
    margin-bottom: 38px;
  }

  &__section-title {
    margin-top: 12px;
    letter-spacing: -1.3px;

    @include font(32px, 1.07, $mainFontName, $color-text, 600);
  }

  &__section-description {
    max-width: 580px;
    margin-top: 16px;

    @include font(14px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__values {
    display: grid;
    grid-template-columns: 1fr;
    gap: 12px;
  }

  &__value {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    min-height: 280px;
    padding: 26px;
    background-color: $color-surface;
    border-radius: 24px;
  }

  &__value-number {
    @include font(12px, 1, $mainFontName, $color-primary, 600);
  }

  &__value-title {
    @include font(21px, 1.2, $mainFontName, $color-text, 600);
  }

  &__value-text {
    margin-top: 12px;

    @include font(13px, 1.6, $mainFontName, $color-text-secondary, 400);
  }

  &__team {
    display: grid;
    grid-template-columns: 1fr;
    gap: 14px;
  }

  &__member {
    overflow: hidden;
    background-color: $color-surface;
    border-radius: 24px;
  }

  &__member-image-wrapper {
    width: 100%;
    overflow: hidden;
    aspect-ratio: 4 / 5;
    background-color: $color-border;
  }

  &__member-image {
    display: block;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.3s ease;
  }

  &__member:hover &__member-image {
    transform: scale(1.025);
  }

  &__member-content {
    padding: 20px;
  }

  &__member-role {
    @include font(10px, 1, $mainFontName, $color-primary, 600);
  }

  &__member-name {
    margin-top: 10px;

    @include font(18px, 1.2, $mainFontName, $color-text, 600);
  }

  &__member-description {
    margin-top: 10px;

    @include font(12px, 1.55, $mainFontName, $color-text-secondary, 400);
  }

  &__promise {
    display: grid;
    grid-template-columns: 1fr;
    gap: 36px;
    padding: 36px 26px;
    background-color: $color-dark;
    border-radius: 28px;
  }

  &__promise-title {
    max-width: 730px;
    margin-top: 14px;
    letter-spacing: -1.2px;

    @include font(32px, 1.1, $mainFontName, $color-surface, 600);
  }

  &__promise-description {
    @include font(14px, 1.65, $mainFontName, $color-text-secondary, 400);
  }

  &__cta-section {
    padding: 30px 0 90px;
  }

  &__cta {
    display: flex;
    flex-direction: column;
    gap: 28px;
    padding: 34px 26px;
    background-color: $color-primary;
    border-radius: 28px;
  }

  &__cta-label {
    @include font(11px, 1, $mainFontName, rgba($color-surface, 0.7), 600);
  }

  &__cta-title {
    margin-top: 10px;

    @include font(31px, 1.05, $mainFontName, $color-surface, 600);
  }

  &__cta-description {
    max-width: 520px;
    margin-top: 14px;

    @include font(14px, 1.55, $mainFontName, rgba($color-surface, 0.75), 400);
  }

  &__cta-button {
    display: flex;
    flex-shrink: 0;
    align-items: center;
    justify-content: center;
    min-height: 48px;
    padding: 0 22px;
    color: $color-text;
    text-decoration: none;
    background-color: $color-surface;
    border-radius: 12px;

    @include font(14px, 1, $mainFontName, $color-text, 600);
  }

  @include breakpoint($mobile) {
    &__team {
      grid-template-columns: repeat(2, minmax(0, 1fr));
    }
  }

  @include breakpoint($tablet) {
    &__container {
      padding: 0 24px;
    }

    &__hero {
      padding: 36px 0 72px;
    }

    &__hero-layout {
      padding: 56px;
    }

    &__title {
      font-size: 58px;
    }

    &__description {
      font-size: 17px;
    }

    &__stats-section {
      padding-bottom: 100px;
    }

    &__stats {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    &__stat-value {
      font-size: 40px;
    }

    &__story-section,
    &__founder-section,
    &__values-section,
    &__team-section,
    &__promise-section {
      padding: 100px 0;
    }

    &__story-title,
    &__section-title {
      font-size: 46px;
    }

    &__founder-image-wrapper {
      height: 520px;
    }

    &__founder-content,
    &__promise {
      padding: 56px;
    }

    &__founder-quote {
      font-size: 36px;
    }

    &__values {
      grid-template-columns: repeat(3, minmax(0, 1fr));
    }

    &__promise-title {
      font-size: 45px;
    }

    &__cta-section {
      padding-bottom: 120px;
    }

    &__cta {
      flex-direction: row;
      align-items: flex-end;
      justify-content: space-between;
      padding: 48px;
    }

    &__cta-title {
      font-size: 44px;
    }
  }

  @include breakpoint($tabletLandscape) {
    &__hero-layout {
      display: grid;
      grid-template-columns: minmax(0, 1.1fr) minmax(320px, 0.65fr);
      align-items: end;
      gap: 70px;
      min-height: 590px;
      padding: 64px;
    }

    &__story {
      grid-template-columns: 0.8fr 1.2fr;
      gap: 100px;
    }

    &__founder {
      grid-template-columns: minmax(350px, 0.8fr) minmax(0, 1.2fr);
      min-height: 570px;
    }

    &__founder-image-wrapper {
      height: 100%;
    }

    &__team {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }

    &__promise {
      grid-template-columns: 1.2fr 0.8fr;
      align-items: end;
      gap: 80px;
    }
  }

  @include breakpoint($laptop) {
    &__title {
      font-size: 66px;
    }

    &__founder-content {
      padding: 70px;
    }
  }
}
</style>