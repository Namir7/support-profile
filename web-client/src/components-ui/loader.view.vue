<script setup lang="ts">
import LoaderIcon from '../icons/loader.icon.vue'

import { PropType } from 'vue'

enum Size {
  s = '25px',
  m = '50px',
  l = '100px',
  xl = '25%'
}

enum Color {
  white = '#fff',
  purple = '#8f60b2'
}

defineProps({
  size: {
    type: String as PropType<keyof typeof Size>,
    required: false,
    default: 'm'
  },
  color: {
    type: String as PropType<keyof typeof Color>,
    required: false,
    default: 'purple'
  }
})
</script>

<template>
  <LoaderIcon :height="Size[size]" :width="Size[size]" :fill="Color[color]" />
</template>
