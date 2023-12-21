<script setup lang="ts">
import { PropType } from 'vue'

defineProps({
  unfoundEmails: {
    type: Object as PropType<string[]>,
    required: true
  }
})
</script>

<template>
  <div class="unfound-emails">
    <li v-for="email of unfoundEmails" :key="email" class="unfound-email">{{ email }}</li>
  </div>
</template>

<style scoped lang="scss">
.unfound-emails {
  padding-top: 1rem;
  list-style-type: none;
}

.unfound-email {
  color: #000000;
}
</style>
