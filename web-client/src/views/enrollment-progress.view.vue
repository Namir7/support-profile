<script setup lang="ts">
import CourseProgressView from './course-progress.view.vue'
import AssessmentsProgressView from './assessment-progress.view.vue'
import DeletedAssessmentsView from './deleted-assessments.view.vue'
import SurveyResultView from './survey-results.view.vue'

import { PropType } from 'vue'
import { HomeworkNode } from '../helpers/assessments/get-homeworks-progress'
import { QuizNode } from '../helpers/assessments/get-quizes-progress'
import { SurveyNode } from '../helpers/assessments/get-surveys-result'
import { CourseStructure } from '../helpers/get-course-structure'
import { DeletedAssessmentNode } from '../helpers/assessments/get-deleted-assessments'

defineProps({
  courseProgress: Object as PropType<CourseStructure>,
  homeworks: Object as PropType<HomeworkNode[]>,
  quizes: Object as PropType<QuizNode[]>,
  surveys: Object as PropType<SurveyNode[]>,
  deletedAssessments: Object as PropType<DeletedAssessmentNode[]>
})
</script>

<template>
  <div class="enrollment-progress">
    <div class="enrollment-progress__item enrollment-progress__course">
      <CourseProgressView :structure="courseProgress" />
    </div>

    <div v-if="homeworks.length" class="enrollment-progress__item enrollment-progress__homeworks">
      <p class="enrollment-progress__title upper">{{ $t('common.homework', 2) }}</p>
      <div class="enrollment-progress__value">
        <AssessmentsProgressView :assessments="homeworks" />
      </div>
    </div>

    <div v-if="quizes.length" class="enrollment-progress__item enrollment-progress__quizes">
      <p class="enrollment-progress__title upper">{{ $t('common.quiz', 2) }}</p>
      <div class="enrollment-progress__value">
        <AssessmentsProgressView :assessments="quizes" />
      </div>
    </div>

    <div
      v-if="deletedAssessments.length"
      class="enrollment-progress__item enrollment-progress__deleted-assessments"
    >
      <p class="enrollment-progress__title upper">{{ $t('enrollment.deletedSubmissions', 2) }}</p>
      <div class="enrollment-progress__value">
        <DeletedAssessmentsView :assessments="deletedAssessments" />
      </div>
    </div>

    <div v-if="surveys.length" class="enrollment-progress__item enrollment-progress__surveys upper">
      <SurveyResultView :surveys="surveys" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.upper {
  text-transform: capitalize;
}

.enrollment-progress {
  &__item {
    margin-bottom: 1rem;
  }

  &__title {
    margin-bottom: 1rem;
  }

  &__homeworks,
  &__quizes,
  &__deleted-assessments {
    .enrollment-progress__value {
      padding-left: 1rem;

      border-left: 2px solid rgb(143, 96, 178);
    }
  }
}
</style>
