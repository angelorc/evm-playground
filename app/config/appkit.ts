import { WagmiAdapter } from '@reown/appkit-adapter-wagmi'
import { base, mainnet, type AppKitNetwork } from '@reown/appkit/networks'

export const networks: [AppKitNetwork, ...AppKitNetwork[]] = [base, mainnet]

export const projectId = ''

export const wagmiAdapter = new WagmiAdapter({
  networks,
  projectId
})