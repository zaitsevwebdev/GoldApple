export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  modules: [
    '@nuxtjs/google-fonts'
  ],

  googleFonts: {
    families: {
      Inter: {
        wght: [400, 500, 600, 700]
      }
    }
  },

  css: ['~/assets/scss/main.scss'],

  vite: {
    css: {
      preprocessorOptions: {
        scss: {
          additionalData: `
            @use "~/assets/scss/global/colors" as *;
            @use "~/assets/scss/global/breakpoints" as *;
            @use "~/assets/scss/global/mixins" as *;
            @use "~/assets/scss/global/fonts" as *;
          `
        }
      }
    }
  },

  components: [
    {
      path: '~/components',
      pathPrefix: false,
    },
  ],
  
  devtools: { enabled: true },
})
