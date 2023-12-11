<script setup lang="ts">
import EnrollmentCardView from '../views/enrollment-card.view.vue'
import EnrollmentProgress from './enrollment-progress.vue'

import { defineProps, PropType } from 'vue'

defineProps({
  enrollment: Object as PropType<any>,
  courseProgress: Object as PropType<any>
})
</script>

<template>
  <EnrollmentCardView :enrollment="enrollment" :courseProgress="courseProgress">
    <template #detailed>
      <EnrollmentProgress :enrollment="enrollment" />
    </template>
  </EnrollmentCardView>
</template>
