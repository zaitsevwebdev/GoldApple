<script setup lang="ts">
useSeoMeta({
  title: 'GoldApple - техніка Apple в Україні',
  description: 'iPhone, MacBook, iPad, Apple Watch, AirPods та аксесуари в GoldApple. Доставка по Україні, Trade-In і гарантія.'
})
</script>

<template>
  <main class="home-page">
    <HomeHero />

    <div class="home-page__section">
      <HomeCategories />
    </div>

    <div class="home-page__section">
      <ProductPromo />
    </div>

    <div class="home-page__section">
      <PopularProducts />
    </div>

    <div class="home-page__section">
      <RecommendedProducts />
    </div>

    <div class="home-page__section">
      <TradeIn />
    </div>

    <div class="home-page__section">
      <ProductFeature />
    </div>

    <div class="home-page__section">
      <NewArrivals />
    </div>

    <div class="home-page__section">
      <Benefits />
    </div>
  </main>
</template>