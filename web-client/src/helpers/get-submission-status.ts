import { AssessmentStatus } from './get-assessment-status'

type SubmissionStatus = AssessmentStatus
const SubmissionStatus = AssessmentStatus

export const getSubmissionStatus = (submission: any): SubmissionStatus => {
  switch (submission.status) {
    case 'graded':
      return SubmissionStatus.GRADED
    case 'submitted':
      return SubmissionStatus.SUBMITTED
    case 'new':
      return SubmissionStatus.SUBMITTED
    case 'declined':
      return SubmissionStatus.DECLINED
    default:
      return SubmissionStatus.NOT_SUBMITTED
  }
}
