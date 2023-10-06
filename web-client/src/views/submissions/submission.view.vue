<script setup lang="ts">
import { AssessmentGradedStatus } from '../../helpers/get-assessment-status'
import { getDate } from '../../utils/get-date-formatted'

const props = defineProps({
  submission: Object,
  assessment: Object
})

const submissionGradedStatus =
  props.submission.score >= props.assessment.passingScore
    ? AssessmentGradedStatus.SUCCESS
    : AssessmentGradedStatus.FAILED

const gradedClass = () => {
  let gradedClass = ''

  switch (submissionGradedStatus) {
    case AssessmentGradedStatus.SUCCESS:
      gradedClass = 'submission-grade--success'
      break
    case AssessmentGradedStatus.FAILED:
      gradedClass = 'submission-grade--failed'
      break
  }

  return [gradedClass]
}
</script>

<template>
  <div class="submission">
    <p class="submission-attempt">{{ submission.attempt }}</p>

    <div>
      <p>
        {{ $t('submissionDetail.submitted') }}:
        <span class="bold">{{ getDate(submission.submittedAt) }}</span>
      </p>

      <div>
        <div class="submission-grade" :class="gradedClass()">
          <span class="submission-grade-label">Grade: </span>
          <span class="submission-grade-value bold">{{ submission.score }}%</span>
        </div>
      </div>

      <div>
        {{ $t('common.question', 2) }}
        <span class="bold">{{ submission.answersCorrect }} / {{ submission.answersTotal }}</span>
      </div>
    </div>
  </div>
</template>
