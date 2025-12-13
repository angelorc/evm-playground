import { createConfig, http, cookieStorage, createStorage } from '@wagmi/vue'
import { base, baseSepolia } from '@wagmi/vue/chains'

export const wagmiConfig = createConfig({
  chains: [base, baseSepolia],
  ssr: true,
  storage: createStorage({
    storage: cookieStorage,
  }),
  transports: {
    [base.id]: http(),
    [baseSepolia.id]: http(),
  },
})

declare module '@wagmi/vue' {
  interface Register {
    config: typeof wagmiConfig
  }
}