<script setup lang="ts">
import HealthscoreIcon from '../icons/healthscore.icon.vue'

defineProps({
  healthscore: Number
})

const healthscoreClass = (healthscore: number): string => {
  let healthscoreClass = ''

  if (healthscore < 50) {
    healthscoreClass = 'healthscore--red'
  } else if (healthscore < 70) {
    healthscoreClass = 'healthscore--yellow'
  } else if (healthscore < 90) {
    healthscoreClass = 'healthscore--greenish'
  } else {
    healthscoreClass = 'healthscore--green'
  }

  return healthscoreClass
}
</script>

<template>
  <span class="healthscore" :class="healthscoreClass(healthscore)">
    <HealthscoreIcon class="healthscore__icon" />
    {{ healthscore }}
  </span>
</template>

<style lang="scss" scoped>
.healthscore {
  display: flex;

  padding: 0.5rem 0.75rem;
  line-height: 1rem;

  color: white;
  font-weight: bold;
  border-radius: 1.25rem;

  &__icon {
    width: 1.5rem;
    height: 1rem;

    margin-right: 0.75rem;
  }

  &--red {
    background-color: #e10808;
  }

  &--yellow {
    background-color: #f1a636;
  }

  &--greenish {
    background-color: #adba12;
  }

  &--green {
    background-color: #62ba12;
  }
}
</style>
