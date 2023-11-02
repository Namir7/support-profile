<script setup lang="ts">
import EnrollmentCardView from '../views/enrollment-card.view.vue'
import EnrollmentProgress from './enrollment-progress.vue'

import { defineProps, PropType } from 'vue'

defineProps({
  enrollment: Object as PropType<any>,
  courseProgress: Object as PropType<any>
})

enum EnrollmentStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  EXPIRED = 'EXPIRED'
}
</script>

<template>
  <EnrollmentCardView :enrollment="enrollment" :courseProgress="courseProgress">
    <template #detailed>
      <EnrollmentProgress :courseId="enrollment.courseId" />
    </template>
  </EnrollmentCardView>
</template>
