<script setup lang="ts">
import { PropType } from 'vue'

type Direction = 'top' | 'right' | 'bottom' | 'left'

const props = defineProps({
  direction: {
    type: String as PropType<Direction>,
    required: false,
    default: 'right'
  }
})

const classes = () => ['arrow', `arrow--${props.direction}`]
</script>

<template>
  <svg :class="classes()" width="24" height="24" viewBox="0 0 24 24">
    <polygon
      points="7.293 4.707 14.586 12 7.293 19.293 8.707 20.707 17.414 12 8.707 3.293 7.293 4.707"
    />
  </svg>
</template>

<style lang="scss" scoped>
.arrow {
  &--top {
    transform: rotate(-90deg);
  }

  &--right {
    transform: rotate(0);
  }

  &--bottom {
    transform: rotate(90deg);
  }

  &--left {
    transform: rotate(180deg);
  }
}
</style>
