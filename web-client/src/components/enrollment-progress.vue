<script setup lang="ts">
import View from '../views/enrollment-progress.view.vue'

import { inject, Ref } from 'vue'
import { getCourseStructure } from '../helpers/get-course-structure'
import { getHomeworksProgress } from '../helpers/assessments/get-homeworks-progress'
import { getQuizesProgress } from '../helpers/assessments/get-quizes-progress'
import { getSurveysResult } from '../helpers/assessments/get-surveys-result'
import { getDeletedAssessments } from '../helpers/assessments/get-deleted-assessments'
import { filterAssessmentsSubmittedOnly } from '../helpers/filter-assessments-submitted-only'
import { getTicketsResult } from '../helpers/get-tickets-result'

const props = defineProps({
  courseId: {
    type: String,
    required: true
  }
})

const courses = inject<Ref<any[]>>('courses')
const submissions = inject<Ref<any[]>>('submissions')
const assessments = inject<Ref<any[]>>('assessments')
const surveysAnswers = inject<Ref<any[]>>('surveysAnswers')
const deletedSubmissions = inject<Ref<any[]>>('deletedSubmissions')
const tickets = inject<Ref<any[]>>('tickets')

const course = courses.value.find((course) => course.id === props.courseId)

const homeworks = assessments.value.filter((assessment) => assessment.type === 'default')
const quizes = assessments.value.filter((assessment) => assessment.type === 'quiz')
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
const deletedAssessments = getDeletedAssessments(course, deletedSubmissions.value)
const ticketsResult = getTicketsResult(course, tickets.value)

const surveysSubmittedOnly = filterAssessmentsSubmittedOnly(surveysResults.surveys)
</script>

<template>
  <View
    :courseProgress="courseProgressStructure"
    :homeworks="homeworksProgress.homeworks"
    :quizes="quizesProgress.quizes"
    :surveys="surveysSubmittedOnly"
    :deletedAssessments="deletedAssessments.assessments"
    :tickets="ticketsResult.tickets"
  />
</template>
