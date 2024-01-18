<script setup lang="ts">
import View from '../views/enrollment-progress.view.vue'

import { inject, PropType, provide, Ref } from 'vue'
import { getCourseStructure } from '../helpers/get-course-structure'
import { getHomeworksProgress, HomeworkNode } from '../helpers/assessments/get-homeworks-progress'
import { getQuizesProgress } from '../helpers/assessments/get-quizes-progress'
import {
  DeletedAssessmentNode,
  getDeletedAssessments
} from '../helpers/assessments/get-deleted-assessments'
import { getSurveysResult, SurveyNode } from '../helpers/assessments/get-surveys-result'
import {
  filterAssessmentsOnlyFromActiveLecture,
  filterAssessmentsSubmittedOnly,
  reduceAssessmentsUnique
} from '../helpers/transform-assessments'
import { filterAssessmentsByTier } from '../helpers/tiers/filter-assessments-by-tier'
import { getDeletedAssessmentsFromAnotherTier } from '../helpers/assessments/get-deleted-assessments-from-another-tier'
import { removeDuplicateAssessments } from '../helpers/remove-duplicate-assessments'
import { getLectureOverallNumber } from '../helpers/get-section-number'
import { getTicketsResult, TicketNode } from '../helpers/get-tickets-result'
import { getBoundHomeworksFromAllCourses } from '../helpers/get-bound-assessments'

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

  deletesAssessments = deletesAssessments.sort(
    (a, b) =>
      getLectureOverallNumber(b.lecture.id, course) - getLectureOverallNumber(a.lecture.id, course)
  )

  return deletesAssessments
}

const enhanceQuizes = (quizes: any[]) => filterAssessmentsOnlyFromActiveLecture(quizes)
const enhanceHomeworks = (homeworks: HomeworkNode[]) =>
  filterAssessmentsOnlyFromActiveLecture(homeworks).map((homework) => {
    /*
      set bound assessments
    */
    return {
      ...homework,
      bound: getBoundHomeworksFromAllCourses(
        homework,
        assessments.value,
        submissions.value,
        courses.value
      )
    }
  })

const enhanceSurveys = (surveys: SurveyNode[]) => {
  const filtered = filterAssessmentsSubmittedOnly(surveys)
  const reduced = reduceAssessmentsUnique(filtered)

  return reduced
}

const enhanceTickets = (tickets: TicketNode[]) =>
  tickets.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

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

const homeworksEnhanced = enhanceHomeworks(homeworksProgress.homeworks)
const surveysEnhanced = enhanceSurveys(surveysResults.surveys)
const ticketsEnhanced = enhanceTickets(ticketsResult.tickets)

const quizesEnhanced = enhanceQuizes(quizesProgress.quizes)
provide('course', course)
</script>

<template>
  <View
    :courseProgress="courseProgressStructure"
    :homeworks="homeworksEnhanced"
    :quizes="quizesEnhanced"
    :surveys="surveysEnhanced"
    :deletedAssessments="deletedAssessmentsEnhanced"
    :tickets="ticketsEnhanced"
  />
</template>
