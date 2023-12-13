<script setup lang="ts">
import View from '../views/enrollment-progress.view.vue'

import { inject, PropType, Ref } from 'vue'
import { getCourseStructure } from '../helpers/get-course-structure'
import { getHomeworksProgress } from '../helpers/assessments/get-homeworks-progress'
import { getQuizesProgress } from '../helpers/assessments/get-quizes-progress'
import { getSurveysResult } from '../helpers/assessments/get-surveys-result'
import {
  DeletedAssessmentNode,
  getDeletedAssessments
} from '../helpers/assessments/get-deleted-assessments'
import {
  filterAssessmentsOnlyFromActiveLecture,
  filterAssessmentsSubmittedOnly,
  reduceAssessmentsUnique
} from '../helpers/transform-assessments'
import { getTicketsResult } from '../helpers/get-tickets-result'
import { filterAssessmentsByTier } from '../helpers/tiers/filter-assessments-by-tier'
import { getDeletedAssessmentsFromAnotherTier } from '../helpers/assessments/get-deleted-assessments-from-another-tier'
import { sortAssessmentsByStructure } from '../helpers/assessments/get-assessments-progress'
import { removeDuplicateAssessments } from '../helpers/remove-duplicate-assessments'

const props = defineProps({
  enrollment: {
    type: Object as PropType<any>,
    required: true
  }
})

const enhanceDeletedAssessments = (...sources: DeletedAssessmentNode[][]) => {
  let deletesAssessments = []

  for (const source of sources) {
    deletesAssessments.push(...source)
  }

  deletesAssessments = removeDuplicateAssessments(deletesAssessments)

  deletesAssessments = sortAssessmentsByStructure(deletesAssessments)

  return deletesAssessments
}

const courses = inject<Ref<any[]>>('courses')
const submissions = inject<Ref<any[]>>('submissions')
const assessments = inject<Ref<any[]>>('assessments')
const assessmentsToTiers = inject<Ref<any[]>>('assessmentsToTiers')
const surveysAnswers = inject<Ref<any[]>>('surveysAnswers')
const deletedSubmissions = inject<Ref<any[]>>('deletedSubmissions')
const tickets = inject<Ref<any[]>>('tickets')

const course = courses.value.find((course) => course.id === props.enrollment.courseId)

/*
  filter by tier
*/

const assessmentsFilteredByTier = filterAssessmentsByTier(
  assessments.value,
  assessmentsToTiers.value,
  props.enrollment.tier.id
)

const homeworks = assessmentsFilteredByTier.filter((assessment) => assessment.type === 'default')
const quizes = assessmentsFilteredByTier.filter((assessment) => assessment.type === 'quiz')
const surveys = assessments.value.filter((assessment) => assessment.type === 'survey')

const onlyGradedSubmissions = submissions.value.filter(({ status }) => status === 'graded')

const courseProgressStructure = getCourseStructure(course)
const homeworksProgress = getHomeworksProgress(course, homeworks, submissions.value)
const quizesProgress = getQuizesProgress(course, quizes, submissions.value)
const surveysResults = getSurveysResult(
  course,
  surveys,
  onlyGradedSubmissions,
  surveysAnswers.value
)
const ticketsResult = getTicketsResult(course, tickets.value)

const deletedAssessmentsSource1 = getDeletedAssessments(
  course,
  deletedSubmissions.value
).assessments

const deletedAssessmentsSource2 = getDeletedAssessmentsFromAnotherTier(
  course,
  assessments.value,
  assessmentsToTiers.value,
  submissions.value,
  props.enrollment.tier.id
)

const deletedAssessmentsEnhanced = enhanceDeletedAssessments(
  deletedAssessmentsSource1,
  deletedAssessmentsSource2
)

const homeworksEnhanced = filterAssessmentsOnlyFromActiveLecture(homeworksProgress.homeworks)

let surveysEnhanced = filterAssessmentsSubmittedOnly(surveysResults.surveys)
surveysEnhanced = reduceAssessmentsUnique(surveysEnhanced)

const ticketsEnhanced = ticketsResult.tickets.sort(
  (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
)
</script>

<template>
  <View
    :courseProgress="courseProgressStructure"
    :homeworks="homeworksEnhanced"
    :quizes="quizesProgress.quizes"
    :surveys="surveysEnhanced"
    :deletedAssessments="deletedAssessmentsEnhanced"
    :tickets="ticketsEnhanced"
  />
</template>
