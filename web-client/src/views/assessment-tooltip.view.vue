<script setup lang="ts">
import SubmissionHomeworkView from './submissions/submission-homework.view.vue'
import SubmissionQuizView from './submissions/submission-quiz.view.vue'
import SubmissionSurveyView from './submissions/submission-survey.view.vue'

import { PropType } from 'vue'
import { HomeworkNode } from '../helpers/assessments/get-homeworks-progress'
import { QuizNode } from '../helpers/assessments/get-quizes-progress'
import { DeletedAssessmentNode } from '../helpers/assessments/get-deleted-assessments'
import { AssessmentType } from '../helpers/assessments/get-assessments-progress'

defineProps({
  assessment: Object as PropType<HomeworkNode | QuizNode | DeletedAssessmentNode>
})
</script>

<template>
  <div class="assessment-tooltip" id="assessmentTooltip">
    <p v-if="assessment.section" class="assessment-tooltip__section-title">
      {{ assessment.section.title }}
    </p>
    <p class="assessment-tooltip__module-title">
      <span class="upper"> {{ $t('common.module', 1) }} </span>
      {{ assessment.module.customNumber || assessment.module.number }}:
      {{ assessment.module.title }}
    </p>

    <div v-for="submission in assessment.submissions" :key="submission.id">
      <SubmissionHomeworkView
        v-if="assessment.type === AssessmentType.HOMEWORK"
        :assessment="assessment"
        :submission="submission"
      />

      <SubmissionQuizView
        v-if="assessment.type === AssessmentType.QUIZ"
        :assessment="assessment"
        :submission="submission"
      />

      <SubmissionSurveyView
        v-if="assessment.type === AssessmentType.SURVEY"
        :assessment="assessment"
        :submission="submission"
      />
    </div>
  </div>
</template>

<style lang="scss" scoped>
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
  padding: 1.2rem;

  min-width: 200px;
  max-width: 250px;

  position: absolute;
  left: 30px;
  bottom: 30px;

  border-radius: 8px;
  box-shadow: 0 3px 5px rgba(85, 70, 28, 0.25);

  font-size: 0.7rem;
  color: black;
  background-color: white;

  &__section-title {
    font-weight: 900;

    color: rgb(151, 150, 150);
  }

  &__module-title {
    font-weight: 900;

    margin-bottom: 0.5rem;
  }
}
</style>
