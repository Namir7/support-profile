<script setup lang="ts">
import View from '../views/lecture-detail.view.vue'

import { useLectureDetail } from '../composables/use-lecture-detail'
import { inject, Ref } from 'vue'
import { getCourseByLecture } from '../helpers/get-course'
import { setLectureProgress } from '../api'
import { LectureStatus } from '../api'
import { useUsers } from '../composables/use-users.composable'

const [{ currentId: userId }] = useUsers()
const [lectureDetail] = useLectureDetail()

const courses = inject<Ref<any[]>>('courses')
const lecturesProgress = inject<Ref<any[]>>('lectureProgress')

const { course, module, lecture } = getCourseByLecture(lectureDetail.value.lectureId, courses.value)

const resolveLectureStatus = async (status: LectureStatus) => {
  const lectureProgress = await setLectureProgress(userId.value, lecture.id, status)

  lecturesProgress.value = [lectureProgress, ...lecturesProgress.value]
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
