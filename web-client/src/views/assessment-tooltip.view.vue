<script setup lang="ts">
import SubmissionHomeworkView from './submissions/submission-homework.view.vue'
import SubmissionQuizView from './submissions/submission-quiz.view.vue'
import SubmissionSurveyView from './submissions/submission-survey.view.vue'
import BoundAssessmentsView from './bound-assessments.view.vue'

import { onMounted, PropType, ref } from 'vue'
import { HomeworkNode } from '../helpers/assessments/get-homeworks-progress'
import { QuizNode } from '../helpers/assessments/get-quizes-progress'
import { DeletedAssessmentNode } from '../helpers/assessments/get-deleted-assessments'
import { DeletedReason } from '../helpers/get-deleted-submission-reason'
import { AssessmentNode, AssessmentType } from '../helpers/assessments/get-assessments-progress'
import { filterAssessmentWithSubmissions } from '../helpers/get-grouped-assessments'
import { getTutorUIUrl } from '../utils/get-tutor-ui-url'
import { getSubmissionStatus, SubmissionStatus } from '../helpers/get-submission-status'

defineProps({
  assessment: Object as PropType<HomeworkNode | QuizNode | DeletedAssessmentNode>
})

const DEFAULT_OFFSET = 30

const getDistanceToRightScreenEdge = (el: HTMLElement) => {
  return window.innerWidth - (el.getBoundingClientRect().x + el.clientWidth / 2)
}

const style = ref({
  left: null,
  right: null
})

onMounted(() => {
  const el = document.getElementById('assessmentTooltip')

  const distance = getDistanceToRightScreenEdge(el)

  if (distance > window.innerWidth / 2) {
    style.value.left = DEFAULT_OFFSET + 'px'
  } else {
    style.value.right = DEFAULT_OFFSET + 'px'
  }
})

const indexDescending = (length: number, i: number) => length - (i + 1)

const showDeletedLabel = (assessment: any) => {
  return (
    (assessment.deleted &&
      assessment.submissions.every(
        ({ deletedReason }) => deletedReason !== DeletedReason.SUBMISSION_DELETED
      )) ||
    assessment.submissions.every(
      ({ deletedReason }) => deletedReason === DeletedReason.LECTURE_INACTIVE
    ) ||
    assessment.submissions.every(
      ({ deletedReason }) => deletedReason === DeletedReason.LECTURE_DELETED
    ) ||
    assessment.submissions.every(
      ({ deletedReason }) => deletedReason === DeletedReason.CONTENT_INACTIVE
    ) ||
    assessment.submissions.every(
      ({ deletedReason }) => deletedReason === DeletedReason.CONTENT_DELETED
    )
  )
}

const deletedReason = (assessment: any) => assessment.submissions[0].deletedReason

const showBoundAssessments = (assessment: AssessmentNode<HomeworkNode | DeletedAssessmentNode>) => {
  // @ts-ignore
  if (assessment.type !== 'homework' || assessment.deleted) {
    return false
  }

  return filterAssessmentWithSubmissions(assessment.bound).length
}

const handleClick = (submission: any) => {
  const base = getTutorUIUrl()

  const status = getSubmissionStatus(submission)
  const permitted = [SubmissionStatus.GRADED, SubmissionStatus.DECLINED, SubmissionStatus.SUBMITTED]

  if (permitted.includes(status)) {
    const url = base + '/submission/' + submission.id

    window.open(url, '_blank').focus()
  }
}
</script>

<template>
  <div class="assessment-tooltip" id="assessmentTooltip" :style="style">
    <div class="assessment-tooltip__header">
      <p v-if="assessment.section" class="assessment-tooltip__section-title">
        {{ assessment.section.title }}
      </p>
      <p v-if="assessment.module" class="assessment-tooltip__module-title">
        <span class="upper"> {{ $t('common.module', 1) }} </span>
        {{ assessment.module.customNumber || assessment.module.number }}:
        {{ assessment.module.title }}
      </p>

      <p v-if="assessment.lecture" class="assessment-tooltip__lecture-title">
        <span class="upper"> {{ $t('common.lecture', 1) }} </span>
        {{ assessment.lecture.customNumber || assessment.lecture.number }}:
        {{ assessment.lecture.title }}
      </p>
    </div>

    <template v-if="assessment.submissions.length">
      <div v-if="showDeletedLabel(assessment)" class="assessment-tooltip__deleted-label">
        {{ $t('deletedReason.' + deletedReason(assessment)) }}
      </div>

      <div v-for="(submission, index) in assessment.submissions" :key="submission.id">
        <SubmissionHomeworkView
          v-if="assessment.type === AssessmentType.HOMEWORK"
          class="assessment-tooltip__submission"
          :assessment="assessment"
          :submission="submission"
          @click.stop="() => handleClick(submission)"
        />

        <SubmissionQuizView
          v-if="assessment.type === AssessmentType.QUIZ"
          class="assessment-tooltip__submission"
          :assessment="assessment"
          :submission="submission"
          :index="indexDescending(assessment.submissions.length, index) + 1"
        />

        <SubmissionSurveyView
          v-if="assessment.type === AssessmentType.SURVEY"
          class="assessment-tooltip__submission"
          :assessment="assessment"
          :submission="submission"
        />
      </div>
    </template>
    <bound-assessments-view v-if="showBoundAssessments(assessment)" :assessment="assessment" />
  </div>
</template>

<style lang="scss" scoped>
::-webkit-scrollbar {
  width: 7px;
}

::-webkit-scrollbar-track {
  background: #f1f1f1;
  width: 5px;
  background: white;
}

::-webkit-scrollbar-thumb {
  width: 7px;
  background: rgb(134, 84, 205);
  border-radius: 5px;
}

::-webkit-scrollbar-thumb:hover {
  background: rgb(134, 84, 205);
  width: 7px;
  box-shadow: inset 0 0 5px grey;
}

.bold {
  font-weight: 900;
}

.upper {
  text-transform: capitalize;
}

.assessment-tooltip {
  display: block;

  width: fit-content;
  height: fit-content;
  padding-left: 1.2rem;
  padding-right: 1.2rem;
  padding-top: 0.5rem;
  padding-bottom: 0.5rem;

  min-width: 200px;
  max-width: 250px;

  position: absolute;
  bottom: 30px;

  border-radius: 8px;
  box-shadow: 0 3px 5px rgba(85, 70, 28, 0.25);

  font-size: 0.7rem;
  color: black;
  background-color: white;

  max-height: 250px;
  overflow-y: auto;

  &__header {
    margin-bottom: 0.5rem;
  }

  &__section-title {
    font-size: 0.8rem;

    font-weight: 900;

    color: rgb(151, 150, 150);
  }

  &__module-title {
    font-weight: 900;
  }

  &__lecture-title {
    font-weight: 900;
  }

  &__deleted-label {
    margin-bottom: 0.5rem;

    color: #f63c4e;
  }

  &__submission {
    margin-bottom: 0.7rem;
  }
}
</style>
