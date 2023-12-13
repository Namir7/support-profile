<script setup lang="ts">
import EnrollmentCardView from '../views/enrollment-card.view.vue'
import EnrollmentProgress from './enrollment-progress.vue'

import { defineProps, inject, PropType } from 'vue'
import { getCourseEnrollments } from '../helpers/get-course-enrollments'

enum EnrollmentProgressContent {
  COURSE_PROGRESS = 'COURSE_PROGRESS',
  DEPRICATED_LABEL = 'DEPRICATED_LABEL'
}

const props = defineProps({
  enrollment: Object as PropType<any>,
  courseProgress: Object as PropType<any>
})

const enrollments = inject<any[]>('enrollments')

const progressContent = (): EnrollmentProgressContent => {
  const hasAnotherCourseEnrollments =
    getCourseEnrollments(props.enrollment.courseId, enrollments).length >= 2
  const nonActive = !props.enrollment.active
  const expired = props.enrollment.dateTo && new Date() > new Date(props.enrollment.dateTo)

  if (hasAnotherCourseEnrollments && (nonActive || expired)) {
    return EnrollmentProgressContent.DEPRICATED_LABEL
  } else {
    return EnrollmentProgressContent.COURSE_PROGRESS
  }
}
</script>

<template>
  <EnrollmentCardView :enrollment="enrollment" :courseProgress="courseProgress">
    <template #detailed>
      <template v-if="progressContent() === EnrollmentProgressContent.COURSE_PROGRESS">
        <EnrollmentProgress :enrollment="enrollment" />
      </template>

      <template v-else-if="progressContent() === EnrollmentProgressContent.DEPRICATED_LABEL">
        <p class="depricated-label">{{ $t('enrollment.depricatedLabel') }}</p>
      </template>
    </template>
  </EnrollmentCardView>
</template>

<style lang="scss" scoped>
.depricated-label {
  color: #e10808;

  text-transform: uppercase;
}
</style>
