<script setup lang="ts">
import { AssessmentGradedStatus } from '../../helpers/get-assessment-status'
import { DeletedReason } from '../../helpers/get-deleted-submission-reason'
import { getDate } from '../../utils/get-date-formatted'
import { upper } from '../../utils/upper'

const props = defineProps({
  submission: Object,
  assessment: Object
})

enum SubmissionStatus {
  SUBMITTED = 'submitted',
  GRADED = 'graded'
}

const submissionGradedStatus =
  props.submission.score >= props.assessment.passingScore
    ? AssessmentGradedStatus.SUCCESS
    : AssessmentGradedStatus.FAILED

const submissionSubmittedStatus = props.submission.gradedAt
  ? SubmissionStatus.GRADED
  : SubmissionStatus.SUBMITTED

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
    <p class="submission-attempt">{{ submission.attempt }}</p>

    <div>
      <div v-if="showType" class="submission-type">
        <span class="submission-type-label">{{ $t('submissionDetail.type') }}: </span>
        <span class="submission-type-value bold">{{ upper($t('common.homework')) }}</span>
      </div>

          {{ submission.id }}

      <p>
        {{ $t('submissionDetail.submitted') }}:
        <span class="bold">{{ getDate(submission.submittedAt, { trim: true }) }}</span>
      </p>

      <div v-if="submissionSubmittedStatus === SubmissionStatus.GRADED">
        <p>
          {{ $t('submissionDetail.graded') }}:
          <span class="bold">{{ getDate(submission.gradedAt, { trim: true }) }}</span>
        </p>

        <div v-if="!submission.isQuestion" class="submission-grade" :class="gradedClass()">
          <span class="submission-grade-label">{{ $t('submissionDetail.grade') }}: </span>
          <span class="submission-grade-value bold">{{ submission.score }}%</span>
        </div>

        <p v-if="submission.isQuestion" class="submission-question-label upper">
          {{ upper($t('common.question')) }}
        </p>

        <p>
          {{ $t('submissionDetail.tutor') }}: <span class="bold">{{ submission.tutor }}</span>
        </p>
      </div>

      <p v-if="showDeleted" class="submission-deleted-label">
        {{ $t('deletedReason.' + submission.deletedReason) }}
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

  &-question-label {
    color: gray;
    font-weight: 900;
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
