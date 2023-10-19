<script setup lang="ts">
import AssessmentTooltipView from './assessment-tooltip.view.vue'

import { PropType, ref } from 'vue'
import {
  getAssessmentGradedStatus as gradedStatus,
  getAssessmentProgressStatus as assessmentStatus,
  getBestScore as bestScore,
  getAssessmentSuccess as successStatus,
  AssessmentStatus,
  AssessmentGradedStatus,
  getAssessmentProgressStatus
} from '../helpers/get-assessment-status'

defineProps({
  assessments: Object as PropType<any[]>
})

const assessmentClasses = (assessment): string[] => {
  let progressClass = ''
  let gradedClass = ''
  let requiredClass = ''

  const progressStatus = assessmentStatus(assessment)

  switch (progressStatus) {
    case AssessmentStatus.NOT_SUBMITTED:
      progressClass = 'assessments-progress__assessment--not-submitted'
      break
    case AssessmentStatus.SUBMITTED:
      progressClass = 'assessments-progress__assessment--submitted'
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

  requiredClass = assessment.required
    ? 'assessments-progress__assessment--required'
    : 'assessments-progress__assessment--non-required'

  return [progressClass, gradedClass, requiredClass]
}

const tooltipVisible = ref(false)
const tooltipAssessment = ref(null)

const handleMouseOver = (assessment) => {
  const status = getAssessmentProgressStatus(assessment)

  if (status === AssessmentStatus.NOT_SUBMITTED) return

  tooltipAssessment.value = assessment
  tooltipVisible.value = true
}

const handleMouseLeave = () => {
  tooltipVisible.value = false
  tooltipAssessment.value = null
}

const handleClick = (assessment) => {
  console.log('assessment', assessment)
}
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
        v-if="assessmentStatus(assessment) === AssessmentStatus.GRADED"
        class="assessments-progress__assessment-inner"
      >
        {{ bestScore(assessment) }}
      </span>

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

    &--grade-success {
      color: #62ba12;
    }

    &--grade-failed {
      color: #e10808;
    }
  }
}
</style>
