<script setup lang="ts">
import LoaderView from '../components-ui/loader.view.vue'

import { PropType } from 'vue'
import { useModal } from '../ui-state/use-modal.ui-state'
import { useLoading, withLoading } from '../ui-state/use-loading.ui-state'
import { useLectureDetail } from '../composables/use-lecture-detail'
import { upper } from '../utils/upper';

const props = defineProps({
  course: Object,
  module: Object,
  lecture: Object,
  resolveSuccess: Function as PropType<() => Promise<any>>,
  resolveInProgress: Function,
  resolveFailed: Function
})

const [_, setModal] = useModal()
const [_lectureDetail, __, clearLectureDetail] = useLectureDetail()
const [loading] = useLoading('SET_LECTURE_PROGRESS_STATUS')

const title = `M${props.module.customNumber || props.module.number} L${
  props.lecture.customNumber || props.lecture.number
}`

const handleSuccess = async () => {
  withLoading('SET_LECTURE_PROGRESS_STATUS', async () => {
    await props.resolveSuccess()
  })

  setModal(false)

  clearLectureDetail()
}

const handleInProgress = async () => {
  withLoading('SET_LECTURE_PROGRESS_STATUS', async () => {
    await props.resolveInProgress()
  })

  setModal(false)

  clearLectureDetail()
}

const handleFailed = async () => {
  withLoading('SET_LECTURE_PROGRESS_STATUS', async () => {
    await props.resolveFailed()
  })

  setModal(false)

  clearLectureDetail()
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
          :disabled="loading"
          :class="[
            'lecture-detail__actions-button',
            'lecture-detail__actions-button--success',
          ]"
          @click="handleSuccess"
        >
          {{ upper($t('common.success')) }}
        </button>
        <button
          :disabled="loading"
          :class="[
            'lecture-detail__actions-button',
            'lecture-detail__actions-button--in-progress',
          ]"
          @click="handleInProgress"
        >
          {{ upper($t('common.inProgress')) }}
        </button>
        <button
          :disabled="loading"
          :class="[
            'lecture-detail__actions-button',
            'lecture-detail__actions-button--failed',
          ]"
          @click="handleFailed"
        >
          {{ upper($t('common.failed')) }}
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
      min-width: fit-content;

      margin-right: 1rem;

      white-space: nowrap;

      &--success {
        background-color: #4bb543;
      }

      &--in-progress {
        background-color: #f9ca55;
      }

      &--failed {
        background-color: #f63c4e;
      }

      &:disabled {
        opacity: 0.7;

        cursor: wait;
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
