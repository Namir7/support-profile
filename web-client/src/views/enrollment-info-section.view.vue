<script setup lang="ts">
import { PropType } from 'vue'
import { getDate } from '../utils/get-date-formatted'

defineProps({
  enrollment: Object as PropType<any>,
  courseProgress: Object as PropType<any>
})
</script>

<template>
  <div class="enrollment__info">
    <div class="enrollment__description-labels">
      <span class="enrollment__description-label"> {{ $t('enrollment.enrolled') }} </span>
      <span class="enrollment__description-label"> {{ $t('enrollment.serviceEnd') }} </span>
      <span v-if="enrollment.graduatedAt" class="enrollment__description-label">{{
        $t('enrollment.graduated')
      }}</span>
      <span class="enrollment__description-label">{{ $t('enrollment.type') }}</span>
    </div>
    <div class="enrollment__description-values">
      <span class="enrollment__description-value">
        {{ getDate(enrollment.dateFrom || enrollment.created, { trim: true }) }}
      </span>
      <span class="enrollment__description-value">
        {{ getDate(enrollment.serviceEndsAt, { trim: true }) }}
      </span>
      <span class="enrollment__description-value">
        {{ getDate(enrollment.graduatedAt, { trim: true }) }}
      </span>
      <span class="enrollment__description-value">
        {{ enrollment.type }}
      </span>
    </div>
    <div class="enrollment__progress-labels">
      <span class="enrollment__progress-label upper">{{ $t('common.module', 2) }}</span>
      <span v-if="courseProgress.homeworksRequiredTotal" class="enrollment__progress-label upper">{{
        $t('common.homework', 2)
      }}</span>
      <span v-if="courseProgress.quizesRequiredTotal" class="enrollment__progress-label upper">{{
        $t('common.quiz', 2)
      }}</span>
      <span v-if="courseProgress.surveysRequiredTotal" class="enrollment__progress-label upper">{{
        $t('common.survey', 2)
      }}</span>
    </div>
    <div class="enrollment__progress-values">
      <span class="enrollment__progress-value">
        {{ courseProgress.modulesRequiredCompleted }} /
        {{ courseProgress.modulesRequiredTotal }}
      </span>
      <span v-if="courseProgress.homeworksRequiredTotal" class="enrollment__progress-value">
        {{ courseProgress.homeworksCompletedRequired }} /
        {{ courseProgress.homeworksRequiredTotal }}
      </span>
      <span v-if="courseProgress.quizesRequiredTotal" class="enrollment__progress-value">
        {{ courseProgress.quizesCompletedRequired }} /
        {{ courseProgress.quizesRequiredTotal }}
      </span>
      <span v-if="courseProgress.surveysRequiredTotal" class="enrollment__progress-value">
        {{ courseProgress.surveysCompletedRequired }} /
        {{ courseProgress.surveysRequiredTotal }}
      </span>
    </div>
    <div class="enrollment__walkthrough">
      <p class="enrollment__walkthrough-value">{{ courseProgress.progress }} %</p>
    </div>
  </div>
</template>

<style scoped lang="scss">
.bold {
  font-weight: bold;
}

.upper {
  text-transform: capitalize;
}

.enrollment {
  &__info {
    display: grid;
    grid-template-columns:
      minmax(100px, auto)
      minmax(150px, auto)
      minmax(100px, auto)
      minmax(25px, auto)
      1fr;

    gap: 2rem;
  }

  &__description {
    &-labels {
      grid-column: 1;
      grid-row: 1;

      padding-left: 1rem;
      border-left: 2px solid rgb(143, 96, 178);

      & .enrollment__description-label {
        display: block;
      }
    }

    &-values {
      grid-column: 2;
      grid-row: 1;

      font-weight: bold;

      & .enrollment__description-value {
        display: block;
      }
    }
  }

  &__progress {
    &-labels {
      grid-column: 3;
      grid-row: 1;

      padding-left: 1rem;
      border-left: 2px solid rgb(143, 96, 178);

      & .enrollment__progress-label {
        display: block;
      }
    }

    &-values {
      grid-column: 4;
      grid-row: 1;

      font-weight: bold;

      & .enrollment__progress-value {
        display: block;
      }
    }
  }

  &__walkthrough {
    &-value {
      width: fit-content;

      padding-left: 0.5rem;
      padding-right: 0.5rem;
      margin-left: auto;
      margin-right: 1.5rem;

      border: 2px rgb(143, 96, 178) solid;
      font-size: 2rem;
      white-space: nowrap;
      border-radius: 8px;
      color: rgb(143, 96, 178);
    }
  }
}

@media only screen and (max-width: 750px) {
  .enrollment {
    &__info {
      grid-template-columns:
        minmax(100px, auto)
        minmax(150px, auto)
        1fr;

      column-gap: 1rem;
    }

    &__progress {
      &-labels {
        grid-column: 1;
        grid-row: 1;
      }

      &-values {
        grid-column: 2;
        grid-row: 1;
      }
    }

    &__description {
      &-labels {
        grid-column: 1;
        grid-row: 2;
      }

      &-values {
        grid-column: 2;
        grid-row: 2;
      }
    }
  }
}
</style>
