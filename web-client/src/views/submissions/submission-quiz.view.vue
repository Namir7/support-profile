<script setup lang="ts">
import { AssessmentGradedStatus, AssessmentStatus } from '../../helpers/get-assessment-status'
import { getDate } from '../../utils/get-date-formatted'
import { upper } from '../../utils/upper'
import { getSubmissionStatus as submissionStatus } from '../../helpers/get-submission-status'
import { DeletedReason } from '../../helpers/get-deleted-submission-reason'

const props = defineProps({
  submission: Object,
  assessment: Object,
  index: {
    type: Number,
    required: false
  }
})

const submissionGradedStatus =
  props.submission.score >= props.assessment.passingScore
    ? AssessmentGradedStatus.SUCCESS
    : AssessmentGradedStatus.FAILED

const gradedClass = () => {
  let gradedClass = ''

  if (props.submission.success) {
    return 'submission-grade--success'
  }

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

const showType = props.assessment.deleted
const showDeleted =
  props.assessment.deleted && props.submission.deletedReason === DeletedReason.SUBMISSION_DELETED
</script>

<template>
  <div class="submission">
    <p class="submission-attempt">{{ index || submission.attempt }}</p>

    <div>
      <p>{{ submission.id }}</p>

      <div v-if="showType" class="submission-type">
        <span class="submission-type-label">{{ $t('submissionDetail.type') }}: </span>
        <span class="submission-type-value bold">{{ upper($t('common.quiz')) }}</span>
      </div>

      <p v-if="submissionStatus(submission) === AssessmentStatus.GRADED">
        {{ $t('submissionDetail.submitted') }}:
        <span class="bold">{{ getDate(submission.submittedAt, { trim: true }) }}</span>
      </p>

      <p v-if="submissionStatus(submission) === AssessmentStatus.SUBMITTED">
        {{ $t('submissionDetail.started') }}:
        <span class="bold">{{ getDate(submission.startedAt, { trim: true }) }}</span>
      </p>

      <div v-if="submissionStatus(submission) === AssessmentStatus.GRADED">
        <div class="submission-grade" :class="gradedClass()">
          <span class="submission-grade-label">{{ $t('submissionDetail.grade') }}: </span>
          <span class="submission-grade-value bold">{{ submission.score }}%</span>
        </div>
      </div>

      <div v-if="submissionStatus(submission) === AssessmentStatus.GRADED">
        {{ upper($t('common.question', 2)) }}
        <span class="bold">{{ submission.answersCorrect }} / {{ submission.answersTotal }}</span>
      </div>

      <p v-if="showDeleted" class="submission-deleted-label">
        {{ $t('submissionDetail.deleted') }}
      </p>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bold {
  font-weight: 900;
}

.submission {
  display: flex;

  margin-bottom: 0.7rem;

  &-attempt {
    margin-right: 0.5rem;

    font-weight: 900;
    color: rgb(151, 150, 150);
  }

  &-grade {
    &-label {
      color: black;
    }

    &--success {
      color: #62ba12;
    }

    &--failed {
      color: #e10808;
    }
  }

    &-deleted {
    &-label {
      color: #f63c4e;
    }
  }
}
</style>
