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

const title = `M${props.module.number} L${props.lecture.number}`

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
        <p>
          {{ $t('common.course') }}: <span class="bold">{{ course.title }}</span>
        </p>
        <p>
          {{ $t('common.module') }}: <span class="bold">{{ module.title }}</span>
        </p>
        <p>
          {{ $t('common.lecture') }}: <span class="bold">{{ lecture.title }}</span>
        </p>
        <p>
          {{ $t('lectureDetail.currentStatus') }}: <span class="bold">{{ lecture.status }}</span>
        </p>
      </div>

      <div class="lecture-detail__actions">
        <button
          class="lecture-detail__actions-button lecture-detail__actions-button--success"
          @click="handleSuccess"
        >
          {{ $t('common.success') }}
        </button>
        <button
          class="lecture-detail__actions-button lecture-detail__actions-button--in-progress"
          @click="handleInProgress"
        >
          {{ $t('common.inProgress') }}
        </button>
        <button
          class="lecture-detail__actions-button lecture-detail__actions-button--failed"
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

.lecture-detail {
  &__title {
    margin-bottom: 1rem;
  }

  &__course-description {
    margin-bottom: 1rem;
  }

  &__actions {
    display: flex;
    justify-content: space-evenly;

    &-button {
      padding: 1rem 1.5rem;

      border-radius: 30px;
      border: none;
      color: white;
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
</style>
