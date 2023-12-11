import { getDeletedReason, type DeletedReason } from '../get-deleted-submission-reason'
import { AssessmentType } from './get-assessments-progress'

enum SubmissionStatus {
  SUCCESS = 'success',
  FAILED = 'failed'
}

export type DeletedAssessments = {
  assessments: DeletedAssessmentNode[]
}

export type DeletedAssessmentNode = {
  id: string
  type: AssessmentType
  submissions: SubmissionNode[]
  deleted: true
  required: boolean

  lecture: any
  module: any
  section: any
}

export type SubmissionNode = {
  id: string
  attempt: number
  score: number
  status?: SubmissionStatus
  deletedReason: DeletedReason
  isQuestion: boolean
  gradedAt: Date
  submittedAt: Date
  startedAt: Date
  tutor: string
}

export const getDeletedAssessments = (
  course: any,
  enrollment: any,
  deletedSubmissions: any[]
): DeletedAssessments => {
  const deletedAssessments: DeletedAssessmentNode[] = []

  for (const submission of deletedSubmissions) {
    if (submission?.course?.id !== course.id) continue

    const mappedSubmission = mapDeletedSubmission(submission, enrollment.tier.id)

    const condidateIndex = deletedAssessments.findIndex(({ id }) => id === submission.assessment.id)

    if (condidateIndex !== -1) {
      deletedAssessments[condidateIndex].submissions.push(mappedSubmission)
    } else {
      const assessement = mapDeletedAssessment(submission.assessment, submission)

      deletedAssessments.push({ ...assessement, submissions: [mappedSubmission] })
    }
  }

  return { assessments: deletedAssessments }
}

const mapDeletedAssessment = (assessment: any, submission: any): DeletedAssessmentNode => ({
  id: assessment.id,
  section: submission.section,
  lecture: submission.lecture,
  module: submission.module,
  type: mapAssessmentType(assessment.type),
  deleted: true,
  required: assessment.required,
  submissions: submission
})

const mapDeletedSubmission = (submission: any, tierId: string): SubmissionNode => ({
  id: submission.id,
  attempt: submission.attempt,
  score: submission.score,
  gradedAt: submission.gradedAt,
  deletedReason: getDeletedReason(submission, tierId),
  submittedAt: submission.submittedAt,
  isQuestion: submission.isQuestion,
  startedAt: submission.created,
  tutor: submission.tutor.name,
  status: submission.status
})

const mapAssessmentType = (typeRaw: string): AssessmentType => {
  switch (typeRaw) {
    case 'default':
      return AssessmentType.HOMEWORK
    case 'quiz':
      return AssessmentType.QUIZ
    case 'survey':
      return AssessmentType.SURVEY
    default:
      throw new Error('undefined assessment type')
  }
}
