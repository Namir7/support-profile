<script setup lang="ts">
import AssessmentTooltipView from './assessment-tooltip.view.vue'

import { PropType, ref } from 'vue'
import {
  getAssessmentGradedStatus as gradedStatus,
  getAssessmentProgressStatus as assessmentStatus,
  getBestScore as bestScore,
  getAssessmentSuccess as successStatus,
  AssessmentStatus,
  AssessmentGradedStatus
} from '../helpers/get-assessment-status'
import { getTutorUIUrl } from '../utils/get-tutor-ui-url'
import { filterAssessmentWithSubmissions } from '../helpers/get-grouped-assessments'

defineProps({
  assessments: Object as PropType<any[]>
})

const assessmentClasses = (assessment): string[] => {
  let typeClass = ''
  let progressClass = ''
  let gradedClass = ''
  let requiredClass = ''
  let questionableClass = ''
  let deletedClass = ''

  switch (assessment.type) {
    case 'homework':
      typeClass = 'assessments-progress__assessment--homework'
      break
    case 'survey':
      typeClass = 'assessments-progress__assessment--survey'
      break
  }

  const progressStatus = assessmentStatus(assessment)

  switch (progressStatus) {
    case AssessmentStatus.NOT_SUBMITTED:
      progressClass = 'assessments-progress__assessment--not-submitted'
      break
    case AssessmentStatus.SUBMITTED:
      progressClass = 'assessments-progress__assessment--submitted'
      break
    case AssessmentStatus.DRAFT:
      progressClass = 'assessments-progress__assessment--draft'
      break
    case AssessmentStatus.DECLINED:
      progressClass = 'assessments-progress__assessment--declined'
      break
    case AssessmentStatus.GRADED:
      progressClass = 'assessments-progress__assessment--graded'
      break
  }

  if (progressStatus === AssessmentStatus.GRADED) {
    const _gradedStatus = successStatus(assessment) || gradedStatus(assessment)

    gradedClass =
      _gradedStatus === AssessmentGradedStatus.SUCCESS
        ? 'assessments-progress__assessment--grade-success'
        : 'assessments-progress__assessment--grade-failed'
  }

  const isQuestionable = assessment.submissions.every(({ isQuestion }) => isQuestion)

  if (isQuestionable) {
    questionableClass = 'assessments-progress__assessment--questionable'
  }

  requiredClass = assessment.required
    ? 'assessments-progress__assessment--required'
    : 'assessments-progress__assessment--non-required'

  deletedClass = assessment.deleted ? 'assessments-progress__assessment--deleted' : ''

  return [typeClass, progressClass, gradedClass, requiredClass, questionableClass, deletedClass]
}

const tooltipVisible = ref(false)
const tooltipAssessment = ref(null)

const handleMouseOver = (assessment) => {
  tooltipAssessment.value = assessment
  tooltipVisible.value = true
}

const handleMouseLeave = () => {
  tooltipVisible.value = false
  tooltipAssessment.value = null
}

const handleClick = (assessment) => {
  if (assessment.submissions.length && assessment.type === 'homework') {
    const base = getTutorUIUrl()

    const lastSubmission = assessment.submissions[assessment.submissions.length - 1]

    const status = assessmentStatus(assessment)
    const permitted = [
      AssessmentStatus.GRADED,
      AssessmentStatus.DECLINED,
      AssessmentStatus.SUBMITTED
    ]

    if (permitted.includes(status)) {
      const url = base + '/submission/' + lastSubmission.id

      window.open(url, '_blank').focus()
    }
  }
}

const hasBoundSubmissions = (assesment: any) =>
  filterAssessmentWithSubmissions(assesment.bound).length
</script>

<template>
  <div class="assessments-progress">
    <div
      v-for="assessment in assessments"
      :key="assessment.id"
      class="assessments-progress__assessment"
      :class="assessmentClasses(assessment)"
      @mouseover="() => handleMouseOver(assessment)"
      @mouseleave="() => handleMouseLeave(assessment)"
      @click="() => handleClick(assessment)"
    >
      <template v-if="assessment.type === 'survey'">
        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.GRADED"
          class="assessments-progress__assessment-inner"
        >
          S
        </span>

        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.SUBMITTED"
          class="assessments-progress__assessment-inner"
        >
          n
        </span>
      </template>

      <template v-if="assessment.type === 'homework'">
        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.NOT_SUBMITTED"
          class="assessments-progress__assessment-inner"
        >
          -
        </span>

        <span
          v-if="
            assessmentStatus(assessment) === AssessmentStatus.NOT_SUBMITTED &&
            hasBoundSubmissions(assessment)
          "
          class="assessments-progress__assessment-inner"
        >
          •
        </span>

        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.SUBMITTED"
          class="assessments-progress__assessment-inner"
        >
          ?
        </span>

        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.DRAFT"
          class="assessments-progress__assessment-inner"
        >
          d
        </span>

        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.DECLINED"
          class="assessments-progress__assessment-inner"
        >
          d
        </span>

        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.GRADED"
          class="assessments-progress__assessment-inner"
        >
          {{ bestScore(assessment) }}
        </span>
      </template>

      <template v-if="assessment.type === 'quiz'">
        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.NOT_SUBMITTED"
          class="assessments-progress__assessment-inner"
        >
          -
        </span>

        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.SUBMITTED"
          class="assessments-progress__assessment-inner"
        >
          ?
        </span>

        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.DECLINED"
          class="assessments-progress__assessment-inner"
        >
          d
        </span>

        <span
          v-if="assessmentStatus(assessment) === AssessmentStatus.GRADED"
          class="assessments-progress__assessment-inner"
        >
          {{ bestScore(assessment) }}
        </span>
      </template>
      <AssessmentTooltipView
        v-if="tooltipVisible && tooltipAssessment.id === assessment.id"
        class="assessment-tooltip"
        :assessment="assessment"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.assessment-tooltip {
  z-index: 10;
}

.upper {
  text-transform: capitalize;
}

.assessments-progress {
  display: flex;

  flex-wrap: wrap;

  &__assessment {
    display: flex;
    justify-content: center;
    align-items: center;

    width: 40px;
    height: 30px;

    margin-right: 2px;
    margin-bottom: 4px;

    flex-shrink: 0;

    position: relative;

    &-inner {
      position: absolute;
      left: 0;
      right: 0;

      margin-left: auto;
      margin-right: auto;

      width: fit-content;
      height: fit-content;

      font-size: 14px;
    }

    &:hover {
      cursor: pointer;
    }

    &--required {
      background-color: #f2f2f2;
    }

    &--non-required {
      background-color: rgba(134, 84, 205, 0.2);
    }

    //

    &--declined {
      color: #e10808;
    }

    &--draft {
      color: #6e6e6e;
    }

    //

    &--grade-success {
      color: #62ba12;
    }

    &--grade-failed {
      color: #e10808;
    }

    &--questionable {
      color: #000;
    }
  }

  .assessments-progress__assessment--deleted.assessments-progress__assessment--non-required {
    background-color: #f2f2f2;
  }

  .assessments-progress__assessment--deleted.assessments-progress__assessment--required {
    background-color: #f2f2f2;
  }

  .assessments-progress__assessment--survey.assessments-progress__assessment--graded {
    color: #62ba12;
  }

  .assessments-progress__assessment--survey.assessments-progress__assessment--submitted {
    color: #e10808;
  }
}
</style>
