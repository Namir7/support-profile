<script setup lang="ts">
import View from '../views/lecture-detail.view.vue'

import { useLectureDetail } from '../composables/use-lecture-detail'
import { inject, Ref } from 'vue'
import { getCourseByLecture } from '../helpers/get-course'
import { setLectureProgress } from '../api'
import { getParams } from '../utils/get-params'
import { LectureStatus } from '../api'
import { withError } from '../composables/use-error.composable'

const {
  data: { userId }
} = withError(() => getParams(location.href))

const [lectureDetail, _, clearLectureDetail] = useLectureDetail()
const courses = inject<Ref<any[]>>('courses')
const lecturesProgress = inject<Ref<any[]>>('lectureProgress')

const { course, module, lecture } = getCourseByLecture(lectureDetail.value.lectureId, courses.value)

const resolveLectureStatus = async (status: LectureStatus) => {
  const lectureProgress = await setLectureProgress(userId, lecture.id, status)

  lecturesProgress.value = [lectureProgress, ...lecturesProgress.value]

  clearLectureDetail()
}
</script>

<template>
  <View
    :course="course"
    :module="module"
    :lecture="{ ...lecture, status: lectureDetail.lectureStatus }"
    :resolveSuccess="() => resolveLectureStatus(LectureStatus.SUCCESS)"
    :resolveInProgress="() => resolveLectureStatus(LectureStatus.IN_PROGRESS)"
    :resolveFailed="() => resolveLectureStatus(LectureStatus.FAILED)"
  />
</template>
