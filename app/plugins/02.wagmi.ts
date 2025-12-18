import { WagmiPlugin, cookieToInitialState } from '@wagmi/vue'
import { defineNuxtPlugin } from '#imports'
import { wagmiConfig as config } from '~/utils/wagmi-config'

export default defineNuxtPlugin((nuxt) => {
  const headers = import.meta.server ? useRequestHeaders() : undefined

  nuxt.vueApp.use(WagmiPlugin, {
    config,
    initialState: cookieToInitialState(config, headers?.cookie || ''),
    reconnectOnMount: true
  })
})