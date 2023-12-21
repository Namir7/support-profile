<script setup lang="ts">
import SupportProfileView from '../views/support-profile.view.vue'
import Enrollment from './enrollment.vue'
import LectureDetail from './lecture-detail.vue'

import { ref, provide } from 'vue'
import { fetchSupportProfile } from '../api'
import { withErrorAsync } from '../composables/use-error.composable'
import { useLectureDetail } from '../composables/use-lecture-detail'
import { sortEnrollments } from '../helpers/sort-enrollments'
import { getCertificates } from '../helpers/get-certificates'
import * as cache from '../cache/users-profiles.cache'
import { getUserEmails } from '../helpers/get-user-emails'

const props = defineProps({
  userId: {
    type: String,
    required: true
  }
})

const {
  data: { user, enrollments, coursesProgress }
} = await withErrorAsync(() =>
  cache.withCache(() => fetchSupportProfile(props.userId, 'COMPACT'), {
    id: props.userId,
    type: 'brief'
  })
)

const emails = getUserEmails(user.contactHistory).sort(
  // @ts-ignore
  (a, b) => Date.parse(b.from || 0) - Date.parse(a.from || 0)
)

const [lectureDetail] = useLectureDetail()

const courses = ref<any[] | null>(null)
const submissions = ref<any[] | null>(null)
const assessments = ref<any[] | null>(null)
const assessmentsToTiers = ref<any[] | null>()
const deletedSubmissions = ref<any[] | null>(null)
const lectureProgress = ref<any[] | null>(null)
const surveysAnswers = ref<any[] | null>(null)
const tickets = ref<any[] | null>(null)

provide('courses', courses)
provide('submissions', submissions)
provide('assessments', assessments)
provide('assessmentsToTiers', assessmentsToTiers)
provide('deletedSubmissions', deletedSubmissions)
provide('lectureProgress', lectureProgress)
provide('surveysAnswers', surveysAnswers)
provide('tickets', tickets)

// Non reactive
provide('enrollments', enrollments)

const fetchDetailed = async () => {
  const { data: detailed } = await withErrorAsync(() =>
    cache.withCache(() => fetchSupportProfile(props.userId, 'DETAILED'), {
      id: props.userId,
      type: 'detailed'
    })
  )

  courses.value = detailed.courses
  assessments.value = detailed.assessments
  assessmentsToTiers.value = detailed.assessmentsToTiers
  submissions.value = detailed.submissions
  deletedSubmissions.value = detailed.deletedSubmissions
  lectureProgress.value = detailed.lectureProgress
  surveysAnswers.value = detailed.surveysAnswers
  tickets.value = detailed.tickets
}

const certificates = getCertificates(user.certs)

const courseProgress = (enrollment: any) =>
  coursesProgress.find(({ courseId }) => courseId === enrollment.courseId)
</script>

<template>
  <SupportProfileView
    :user="user"
    :emails="emails"
    :certificates="certificates"
    :fetch-detailed="fetchDetailed"
  >
    <template #enrollments>
      <Enrollment
        v-for="enrollment in sortEnrollments(enrollments)"
        :key="enrollment.id"
        :enrollment="enrollment"
        :courseProgress="courseProgress(enrollment)"
      />
    </template>
  </SupportProfileView>
  <LectureDetail v-if="lectureDetail" />
</template>
