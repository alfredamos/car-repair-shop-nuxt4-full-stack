// https://nuxt.com/docs/api/configuration/nuxt-config
import { defineNuxtConfig } from 'nuxt/config'

export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  devtools: { enabled: true },
  devServer: {
      port: 5000, // your desired port
    },
    modules: ["@pinia/nuxt", "@nuxtjs/tailwindcss"],
    vite: {
      optimizeDeps: {
        include: [
       '@vue/devtools-core',
       '@vue/devtools-kit',
       'local-storage', // CJS
       'date-fns',
        ],
      },
    },
})
