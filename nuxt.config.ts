// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  compatibilityDate: '2025-07-15',
  ssr: false,
  devtools: { enabled: true },
  modules: ['@wagmi/vue/nuxt', '@nuxt/eslint'],

  vite: {
    optimizeDeps: {
      exclude: ['oxc-parser', '@oxc-parser/binding-darwin-arm64']
    },
    define: {
      global: 'globalThis'
    }
  },

  nitro: {
    experimental: {
      wasm: true
    },
    // Exclude native bindings from bundling
    externals: {
      inline: ['oxc-parser']
    }
  },

  // Build configuration to handle native modules
  build: {
    transpile: []
  },
})