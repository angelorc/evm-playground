<script setup lang="ts">
import { useChainId, useConnect, useConnectors } from '@wagmi/vue'

const chainId = useChainId()
const { connect } = useConnect()
const connectors = useConnectors()

const connection = useConnection()
</script>

<template>
  <button
    v-for="(connector, i) in connectors"
    :key="i"
    @click="connect({ connector, chainId })"
  >
    {{ connector.name }}
  </button>

  Address: {{ connection.address }}
</template>