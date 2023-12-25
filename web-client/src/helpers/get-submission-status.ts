import { AssessmentStatus } from './get-assessment-status'

export type SubmissionStatus = AssessmentStatus
export const SubmissionStatus = AssessmentStatus

export const getSubmissionStatus = (submission: any): SubmissionStatus => {
  switch (submission.status) {
    case 'graded':
      return SubmissionStatus.GRADED
    case 'submitted':
      return SubmissionStatus.SUBMITTED
    case 'new':
      return SubmissionStatus.SUBMITTED
    case 'decline':
      return SubmissionStatus.DECLINED
    default:
      return SubmissionStatus.NOT_SUBMITTED
  }
}
