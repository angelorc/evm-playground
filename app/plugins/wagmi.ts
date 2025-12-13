import { WagmiPlugin } from '@wagmi/vue'
import { defineNuxtPlugin } from '#imports'
import { wagmiConfig as config } from '~/utils/wagmi-config'

export default defineNuxtPlugin((nuxt) => {
  nuxt.vueApp.use(WagmiPlugin, { config })
})