import type { LectureStatus } from '@/helpers/get-lecture-status'
import { ref } from 'vue'

export type LectureDetail = {
  lectureId: string
  lectureStatus: LectureStatus
}

const _lectureDetail = ref<LectureDetail | null>(null)

type HookReturnType = [typeof _lectureDetail, (value: LectureDetail) => void, () => void]

export const useLectureDetail = (): HookReturnType => {
  const setLectureDetail = (value: LectureDetail) => {
    _lectureDetail.value = value
  }

  const clearLectureDetail = () => {
    _lectureDetail.value = null
  }

  return [_lectureDetail!, setLectureDetail, clearLectureDetail]
}
