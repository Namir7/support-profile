<script setup lang="ts">
import AssessmentsTooltipView from './assessment-tooltip.view.vue'

import { PropType, ref } from 'vue'
import { AssessmentGradedStatus, AssessmentStatus } from '../helpers/get-assessment-status'

const props = defineProps({
  assessments: Object as PropType<any[]>
})

const assessmentClasses = (assessment): string[] => {
  let progressClass = ''
  let gradedClass = ''

  const progressStatus = submission(assessment).status

  switch (progressStatus) {
    case 'graded':
      progressClass = 'assessments-progress__assessment--graded'
      break
    case 'submitted':
      progressClass = 'assessments-progress__assessment--submitted'
      break
    default:
      progressClass = 'assessments-progress__assessment--not-submitted'
      break
  }

  if (progressStatus === AssessmentStatus.GRADED) {
    const gradedStatus = submission(assessment).success

    gradedClass =
      gradedStatus === AssessmentGradedStatus.SUCCESS
        ? 'assessments-progress__assessment--grade-success'
        : 'assessments-progress__assessment--grade-failed'
  }

  return [progressClass, gradedClass]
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

// has only one submission
const submission = (assessment: any) => assessment.submissions[0]

console.log('submission', submission(props.assessments[0]));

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
        v-if="submission(assessment).status === 'draft'"
        class="assessments-progress__assessment-inner"
      >
        d
      </span>

      <span
        v-else-if="submission(assessment).status === 'new'"
        class="assessments-progress__assessment-inner"
      >
        n
      </span>

      <span
        v-else-if="submission(assessment).status === 'submitted'"
        class="assessments-progress__assessment-inner"
      >
        ?
      </span>

      <span v-else-if="submission(assessment).type === 'survey'" class="assessments-progress__assessment-inner">
        S
      </span>

      <span
        v-else-if="submission(assessment).status === 'graded'"
        class="assessments-progress__assessment-inner"
      >
        {{ score }}
      </span>

      <AssessmentsTooltipView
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

    background-color: #f2f2f2;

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

    &--not-submitted {
      color: #e10808;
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
