// nuxt.config.ts
export default defineNuxtConfig({
   // ...boshqa sozlamalar
  runtimeConfig: {
    public: {
      FIREBASE_API_KEY: process.env.FIREBASE_API_KEY,
      FIREBASE_AUTH_DOMAIN: process.env.FIREBASE_AUTH_DOMAIN,
      // ...qolgan Firebase o'zgaruvchilari
    }
  },
  modules: [
    '@nuxtjs/tailwindcss',
    '@pinia/nuxt',
    '@nuxtjs/i18n',
  ],

  // Pinia sozlamalari
  pinia: {
    autoImports: ['defineStore', 'acceptHMRUpdate'],
  },

  // i18n sozlamalari
// nuxt.config.ts

  // ...
  i18n: {
    locales: [
      { code: 'uz', iso: 'uz-UZ', file: 'uz.json', name: 'Oʻzbekcha' },
      { code: 'ru', iso: 'ru-RU', file: 'ru.json', name: 'Русский' },
      { code: 'en', iso: 'en-US', file: 'en.json', name: 'English' },
    ],
    lazy: true,
    langDir: 'locales', // <--- TO'G'RI QIYMAT
    defaultLocale: 'uz',
    strategy: 'no_prefix', // Buni ham qo'shib qo'yishni tavsiya qilaman
  },
  // ...

  // Import'larni avtomatlashtirish
  imports: {
    dirs: ['store'],
  },
});