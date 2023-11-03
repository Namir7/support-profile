<script setup lang="ts">
import SupportProfileView from '../views/support-profile.view.vue'
import Enrollment from './enrollment.vue'
import Certificate from './certificate.vue'
import LectureDetail from './lecture-detail.vue'

import { ref, provide } from 'vue'
import { fetchSupportProfile } from '../api'
import { getParams } from '../utils/get-params'
import { withError, withErrorAsync } from '../composables/use-error.composable'
import { useLectureDetail } from '../composables/use-lecture-detail'
import { sortEnrollments } from '../helpers/sort-enrollments'

const {
  data: { userId }
} = withError(() => getParams(location.href))

const {
  data: { user, enrollments, coursesProgress }
} = await withErrorAsync(() => fetchSupportProfile(userId, 'COMPACT'))

const [lectureDetail] = useLectureDetail()

const courses = ref<any[] | null>(null)
const submissions = ref<any[] | null>(null)
const assessments = ref<any[] | null>(null)
const deletedSubmissions = ref<any[] | null>(null)
const lectureProgress = ref<any[] | null>(null)
const surveysAnswers = ref<any[] | null>(null)
const tickets = ref<any[] | null>(null)

provide('courses', courses)
provide('submissions', submissions)
provide('assessments', assessments)
provide('deletedSubmissions', deletedSubmissions)
provide('lectureProgress', lectureProgress)
provide('surveysAnswers', surveysAnswers)
provide('tickets', tickets)

const fetchDetailed = async () => {
  const { data: detailed } = await withErrorAsync(() => fetchSupportProfile(userId, 'DETAILED'))

  courses.value = detailed.courses
  assessments.value = detailed.assessments
  submissions.value = detailed.submissions
  deletedSubmissions.value = detailed.deletedSubmissions
  lectureProgress.value = detailed.lectureProgress
  surveysAnswers.value = detailed.surveysAnswers
  tickets.value = detailed.tickets
}

const certificates = user.certs.filter(({ file, template }) => file && template !== 'enrollment')

const courseProgress = (enrollment: any) =>
  coursesProgress.find(({ courseId }) => courseId === enrollment.courseId)
</script>

<template>
  <SupportProfileView :user="user" :certificates="certificates" :fetch-detailed="fetchDetailed">
    <template #enrollments>
      <Enrollment
        v-for="enrollment in sortEnrollments(enrollments)"
        :key="enrollment.id"
        :enrollment="enrollment"
        :courseProgress="courseProgress(enrollment)"
      />
    </template>
    <template #certificates>
      <Certificate v-for="cert in certificates" :key="cert.id" :cert="cert" />
    </template>
  </SupportProfileView>
  <LectureDetail v-if="lectureDetail" />
</template>
