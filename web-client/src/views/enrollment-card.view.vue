<script setup lang="ts">
import HealtScoreBadgeView from '../components-ui/healthscore-badge.view.vue'
import InfoSectionView from '../views/enrollment-info-section.view.vue'
import ProgressBarView from '../components-ui/progress-bar.view.vue'
import ArrowIcon from '../icons/arrow.icon.vue'

import { PropType, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import { useDetailed } from '../composables/use-detailed'

const props = defineProps({
  enrollment: Object as PropType<any>,
  courseProgress: Object as PropType<any>
})

const [detailed] = useDetailed()
const { t } = useI18n()

const healthScore = Number(props.enrollment.healthScore)
const healthscoreBadge = props.enrollment.healthScore

const hidden = ref(false)

const enrollmentContentClasses = (): string[] => {
  let hiddenClass = ''

  if (hidden.value) {
    hiddenClass = 'enrollment__content--hidden'
  }

  return [hiddenClass]
}

const statusBadge = () => {
  const inactive = !props.enrollment.active
  const expired = props.enrollment.dateTo && new Date() > new Date(props.enrollment.dateTo)

  if (inactive) {
    return t('enrollment.inactive')
  } else if (expired) {
    return t('enrollment.expired')
  } else return null
}

const showVersion = props.enrollment.course.version > 1
const showTier = !props.enrollment.tier.isSingle

const arrowDirection = (): 'top' | 'bottom' => (hidden.value ? 'top' : 'bottom')

const toogleHidden = () => {
  hidden.value = !hidden.value
}
</script>

<template>
  <div class="enrollment">
    <div class="enrollment__title-wrapper">
      <div class="enrollment__title-row">
        <h3 class="enrollment__title">{{ enrollment.course.title }}</h3>
        <span v-if="showVersion" class="enrollment__version">
          v{{ enrollment.course.version }}
        </span>

        <button class="hide-btn" @click="toogleHidden">
          <arrow-icon :direction="arrowDirection()" />
        </button>
      </div>

      <p v-if="showTier" class="enrollment__tier" :style="{ color: '#' + enrollment.tier.color }">
        {{ enrollment.tier.name }}
      </p>
    </div>

    <div class="enrollment__badges">
      <div v-if="healthscoreBadge" class="enrollment__healthscore-badge enrollment__badge">
        <HealtScoreBadgeView :healthscore="healthScore" />
      </div>

      <div v-if="statusBadge()" class="enrollment__badge">
        <span class="enrollment__status-badge">{{ statusBadge() }}</span>
      </div>
    </div>

    <div class="enrollment__content" :class="enrollmentContentClasses()">
      <div class="enrollment__info-section">
        <InfoSectionView :enrollment="enrollment" :courseProgress="courseProgress" />
      </div>

      <div v-if="!detailed" class="enrollment__progress-bar">
        <ProgressBarView :progress="courseProgress.progress" />
      </div>

      <div v-if="detailed" class="enrollment__detailed">
        <slot name="detailed" />
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>
.bold {
  font-weight: bold;
}

.hide-btn {
  background-color: white;
  border: none;

  height: fit-content;
  width: fit-content;
  margin-left: 0.5rem;

  padding: 0;
}

.enrollment__badges {
  display: flex;
  align-items: center;

  position: absolute;

  top: -1rem;
  right: 1.5rem;

  .enrollment__badge {
    margin-left: 1rem;
  }
}

.enrollment__inactive-badge,
.enrollment__expired-badge,
.enrollment__status-badge {
  padding: 0.5rem 0.75rem;

  line-height: 1rem;
  color: white;
  background-color: #e10808;
  font-weight: bold;
  border-radius: 1.25rem;
}

.enrollment {
  border-top: 1px solid #d5d9de;
  padding-top: 0.5rem;
  margin-bottom: 5rem;

  position: relative;

  &__title {
    display: inline;
    max-width: 80%;

    font-size: 1.75rem;

    &-wrapper {
      margin-bottom: 1rem;
    }

    &-row {
      display: flex;
      align-items: center;
    }
  }

  &__version {
    margin-left: 0.5rem;

    color: #ff8300;
    font-size: 1.5rem;
    font-weight: bold;
  }

  &__tier {
    width: 100%;
    font-weight: bold;

    font-size: 0.85rem;
  }

  &__content {
    opacity: 1;
    height: auto;
    transition:
      height 0ms 400ms,
      opacity 400ms 0ms;

    &--hidden {
      opacity: 0;
      height: 0;
      overflow: hidden;
    }
  }

  &__info-section {
    margin-bottom: 2rem;
  }

  &__progress-bar {
    margin-bottom: 4rem;
  }
}

.course-progress {
  margin-bottom: 1rem;
}

@media only screen and (max-width: 750px) {
  .enrollment {
    &__title {
      max-width: 95%;

      &-wrapper {
        padding-top: 1rem;
      }
    }
  }
}
</style>
