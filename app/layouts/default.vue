<template>
  <div class="default-layout">
    <header class="default-layout__header">
      <TheHeader />
      <HeaderInfo />
    </header>

    <main class="default-layout__main">
      <slot />
    </main>

    <TheFooter />
  </div>
</template>

<style lang="scss" scoped>
.default-layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;

  &__main {
    flex-grow: 1;
  }
}
</style>