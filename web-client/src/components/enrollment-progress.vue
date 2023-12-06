<script setup lang="ts">
import View from '../views/enrollment-progress.view.vue'

import { inject, Ref } from 'vue'
import { getCourseStructure } from '../helpers/get-course-structure'
import { getHomeworksProgress } from '../helpers/assessments/get-homeworks-progress'
import { getQuizesProgress } from '../helpers/assessments/get-quizes-progress'
import { getSurveysResult } from '../helpers/assessments/get-surveys-result'
import { getDeletedAssessments } from '../helpers/assessments/get-deleted-assessments'
import {
  filterAssessmentsOnlyFromActiveLecture,
  filterAssessmentsSubmittedOnly,
  reduceAssessmentsUnique
} from '../helpers/transform-assessments'
import { getTicketsResult } from '../helpers/get-tickets-result'
import { getLectureOverallNumber } from '../helpers/get-section-number'

const props = defineProps({
  courseId: {
    type: String,
    required: true
  }
})

const enhanceDeletedAssessments = (deletedAssessments: any[]) =>
  deletedAssessments.sort(
    (a, b) =>
      getLectureOverallNumber(b.lecture.id, course) - getLectureOverallNumber(a.lecture.id, course)
  )

const enhanceQuizes = (quizes: any[]) => filterAssessmentsOnlyFromActiveLecture(quizes)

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

const homeworksEnhanced = filterAssessmentsOnlyFromActiveLecture(homeworksProgress.homeworks)

let surveysEnhanced = filterAssessmentsSubmittedOnly(surveysResults.surveys)
surveysEnhanced = reduceAssessmentsUnique(surveysEnhanced)

const ticketsEnhanced = ticketsResult.tickets.sort(
  (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
)

const quizesEnhanced = enhanceQuizes(quizesProgress.quizes)
const deletedAssessmentsEnhanced = enhanceDeletedAssessments(deletedAssessments.assessments)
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
