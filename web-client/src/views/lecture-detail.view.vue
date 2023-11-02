<script setup lang="ts">
import { PropType } from 'vue'
import { useModal } from '../ui-state/use-modal.ui-state'

const props = defineProps({
  course: Object,
  module: Object,
  lecture: Object,
  resolveSuccess: Function as PropType<() => Promise<any>>,
  resolveInProgress: Function,
  resolveFailed: Function
})

const [_, setModal] = useModal()

const title = `M${props.module.customNumber || props.module.number} L${
  props.lecture.customNumber || props.lecture.number
}`

const handleSuccess = async () => {
  await props.resolveSuccess()

  setModal(false)
}

const handleInProgress = async () => {
  await props.resolveInProgress()

  setModal(false)
}

const handleFailed = async () => {
  await props.resolveFailed()

  setModal(false)
}
</script>

<template>
  <Teleport to="#modalContent">
    <div class="lecture-detail">
      <h3 class="lecture-detail__title">{{ $t('lectureDetail.title') }} {{ title }}</h3>

      <div class="lecture-detail__course-description">
        <div>
          <span class="upper"> {{ $t('common.course') }}: </span>
          <span class="bold">{{ course.title }}</span>
        </div>
        <p>
          <span class="upper"> {{ $t('common.module') }}: </span>
          <span class="bold">{{ module.title }}</span>
        </p>
        <p>
          <span class="upper"> {{ $t('common.lecture') }}: </span>
          <span class="bold">{{ lecture.title }}</span>
        </p>
        <p>
          <span class="upper"> {{ $t('lectureDetail.currentStatus') }}: </span>
          <span class="bold">{{ lecture.status }}</span>
        </p>
      </div>

      <div class="lecture-detail__actions">
        <button
          :class="[
            'lecture-detail__actions-button',
            'lecture-detail__actions-button--success',
            'upper'
          ]"
          @click="handleSuccess"
        >
          {{ $t('common.success') }}
        </button>
        <button
          :class="[
            'lecture-detail__actions-button',
            'lecture-detail__actions-button--in-progress',
            'upper'
          ]"
          @click="handleInProgress"
        >
          {{ $t('common.inProgress') }}
        </button>
        <button
          :class="[
            'lecture-detail__actions-button',
            'lecture-detail__actions-button--failed',
            'upper'
          ]"
          @click="handleFailed"
        >
          {{ $t('common.failed') }}
        </button>
      </div>
    </div>
  </Teleport>
</template>

<style lang="scss" scoped>
.bold {
  font-weight: bold;
}

.upper {
  text-transform: capitalize;
}

.lecture-detail {
  max-width: 500px;
  min-width: 450px;

  &__title {
    margin-bottom: 1rem;
  }

  &__course-description {
    margin-bottom: 1.5rem;
  }

  &__actions {
    display: flex;
    justify-content: space-evenly;

    &-button {
      padding: 0.5rem 1rem;

      border-radius: 30px;
      border: none;
      color: white;

      max-width: 120px;
      min-width: 100px;

      margin-right: 1rem;

      &--success {
        background-color: #4bb543;
      }

      &--in-progress {
        background-color: #f9ca55;
      }

      &--failed {
        background-color: #f63c4e;
      }
    }
  }
}

@media only screen and (max-width: 1024px) {
  .lecture-detail {
    width: 400px;
    min-width: 400px;
    max-width: 400px;
  }
}
</style>
