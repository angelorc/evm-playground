<script setup lang="ts">
import { createAppKit, useAppKitTheme } from '@reown/appkit/vue'
import { networks, projectId, wagmiAdapter } from './config/appkit'

createAppKit({
  adapters: [wagmiAdapter],
  networks,
  projectId,
  themeMode: 'light',

  metadata: {
    name: 'AppKit Nuxt Wagmi Example',
    description: 'AppKit Nuxt Wagmi Example',
    url: 'https://reown.com/appkit',
    icons: ['https://avatars.githubusercontent.com/u/179229932?s=200&v=4']
  }
})
</script>

<template>
  <div>
    <NuxtRouteAnnouncer />
    
    asds
    <ClientOnly>
      <appkit-button />
    </ClientOnly>
    
  </div>
</template>
