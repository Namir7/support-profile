export enum LectureStatus {
   NOT_STARTED = 'unsettled',
   SUCCESS = 'success',
   IN_PROGRESS = 'inProgress',
   FAILED = 'failed'
 }

export const getLectureStatus = (lectureId: string, lectureProgress: any) => {
  const lecureProgress = lectureProgress.find((lp: any) => lp.lectureId === lectureId)

  return lecureProgress ? lecureProgress.status : LectureStatus.NOT_STARTED
}
