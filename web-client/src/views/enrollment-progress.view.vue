<script setup lang="ts">
import CourseProgressView from './course-progress.view.vue'
import AssessmentsProgressView from './assessment-progress.view.vue'
import SurveyResultView from './survey-results.view.vue'
import TicketsView from './tickets-view.vue'

import { computed, PropType, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { HomeworkNode } from '../helpers/assessments/get-homeworks-progress'
import { QuizNode } from '../helpers/assessments/get-quizes-progress'
import { SurveyNode } from '../helpers/assessments/get-surveys-result'
import { CourseStructure } from '../helpers/get-course-structure'
import { DeletedAssessmentNode } from '../helpers/assessments/get-deleted-assessments'
import { upper } from '../utils/upper'
import { TicketNode } from '../helpers/get-tickets-result'

defineProps({
  courseProgress: Object as PropType<CourseStructure>,
  homeworks: Object as PropType<HomeworkNode[]>,
  quizes: Object as PropType<QuizNode[]>,
  surveys: Object as PropType<SurveyNode[]>,
  deletedAssessments: Object as PropType<DeletedAssessmentNode[]>,
  tickets: Object as PropType<TicketNode[]>
})

const { t } = useI18n()

const homeworksTitle = upper(t('common.homework', 2))
const quizesTitle = upper(t('common.quiz', 2))
const deletedSubmissionsTitle = upper(t('enrollment.deletedSubmissions', 2))
const ticketsTitle = upper(t('common.ticket', 2))

const TICKETS_MAX_SIZE = 5

const ticketsExpand = ref(false)
const ticketsToogleShow = () => {
  ticketsExpand.value = !ticketsExpand.value
}

const ticketsToogleLabel = computed(() =>
  !ticketsExpand.value ? upper(t('common.showAll')) : upper(t('common.hide'))
)
</script>

<template>
  <div class="enrollment-progress">
    <div class="enrollment-progress__item enrollment-progress__course">
      <CourseProgressView :structure="courseProgress" />
    </div>

    <div v-if="homeworks.length" class="enrollment-progress__item enrollment-progress__homeworks">
      <p class="enrollment-progress__title">{{ homeworksTitle }}</p>
      <div class="enrollment-progress__value">
        <AssessmentsProgressView :assessments="homeworks" />
      </div>
    </div>

    <div v-if="quizes.length" class="enrollment-progress__item enrollment-progress__quizes">
      <p class="enrollment-progress__title">{{ quizesTitle }}</p>
      <div class="enrollment-progress__value">
        <AssessmentsProgressView :assessments="quizes" />
      </div>
    </div>

    <div
      v-if="deletedAssessments.length"
      class="enrollment-progress__item enrollment-progress__deleted-assessments"
    >
      <p class="enrollment-progress__title">{{ deletedSubmissionsTitle }}</p>
      <div class="enrollment-progress__value">
        <AssessmentsProgressView :assessments="deletedAssessments" />
      </div>
    </div>

    <div v-if="tickets.length" class="enrollment-progress__item enrollment-progress__tickets">
      <div class="enrollment-progress__tickets-title-wrapper">
        <p class="enrollment-progress__title">{{ ticketsTitle }}</p>
        <button
          v-if="tickets.length > TICKETS_MAX_SIZE"
          class="enrollment-progress__tickets-btn"
          @click="() => ticketsToogleShow()"
        >
          {{ ticketsToogleLabel }}
        </button>
      </div>
      <div class="enrollment-progress__value">
        <TicketsView
          :tickets="tickets"
          :expanded="ticketsExpand"
          :maxItems="TICKETS_MAX_SIZE"
          :courseId="courseProgress.id"
        />
      </div>
    </div>

    <div v-if="surveys.length" class="enrollment-progress__item enrollment-progress__surveys">
      <SurveyResultView :surveys="surveys" />
    </div>
  </div>
</template>

<style lang="scss" scoped>
.enrollment-progress {
  &__item {
    margin-bottom: 1rem;
  }

  &__title {
    margin-bottom: 1rem;
    font-weight: bold;
  }

  &__homeworks,
  &__quizes,
  &__deleted-assessments {
    .enrollment-progress__value {
      padding-left: 1rem;

      border-left: 2px solid rgb(143, 96, 178);
    }
  }

  &__tickets {
    &-title-wrapper {
      display: flex;

      width: 650;
      max-width: 715px;
      min-width: 315px;
    }

    &-btn {
      background-color: #fff;
      border: none;

      margin-bottom: 1rem;
      margin-left: auto;
      padding-right: 0;
      padding-left: 0;
      padding-bottom: 0.25rem;

      border-bottom: dotted rgb(80, 162, 235) 1px;
      color: rgb(80, 162, 235);
      line-height: 1.2rem;
    }
  }

  &__tickets {
    .enrollment-progress__value {
      padding-left: 1rem;

      border-left: 2px solid rgb(80, 162, 235);
    }
  }
}
</style>
