<script setup lang="ts">
import { DeletedReason } from '../../helpers/get-deleted-submission-reason'
import { getDate } from '../../utils/get-date-formatted'
import { upper } from '../../utils/upper'

const props = defineProps({
  submission: Object,
  assessment: Object
})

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
        <span class="submission-type-value bold">{{ upper($t('common.survey')) }}</span>
      </div>

      <p>
        {{ $t('submissionDetail.started') }}:
        <span class="bold">{{ getDate(submission.startedAt, { trim: true }) }}</span>
      </p>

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
