<script setup lang="ts">
import { useConnection, useDisconnect } from '@wagmi/vue'

const connection = useConnection()
const disconnect = useDisconnect()
</script>

<template>
  <h2>Account</h2>

  <div>
    account: {{ connection.address }}
    <br />
    chainId: {{ connection.chainId }}
    <br />
    status: {{ connection.status }}
  </div>

  <button v-if="connection.status !== 'disconnected'" type="button" @click="disconnect.mutate()">
    Disconnect
  </button>
</template>
