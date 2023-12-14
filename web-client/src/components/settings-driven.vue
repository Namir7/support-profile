<script setup lang="ts">
import { PropType } from 'vue'
import { Strategy } from '../enums/strategy.enum'
import { getStrategy } from '../utils/get-params'

defineProps({
  strategy: String as PropType<Strategy>
})

const contextStrategy = getStrategy(location.href)
</script>

<template>
  <slot v-if="contextStrategy === strategy" />
</template>
