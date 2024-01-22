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
  deletedReason: DeletedReason
  isQuestion: boolean
  gradedAt: Date
  submittedAt: Date
  startedAt: Date
  success?: boolean
  status?: SubmissionStatus
  tutor?: string
  answersCorrect?: number
  answersTotal?: number
}

export const getDeletedAssessments = (
  course: any,
  deletedSubmissions: any[]
): DeletedAssessments => {
  const deletedAssessments: DeletedAssessmentNode[] = []

  for (const submission of deletedSubmissions) {
    if (submission?.course?.id !== course.id) continue

    const mappedSubmission = mapDeletedSubmission(submission)

    const condidateIndex = deletedAssessments.findIndex(({ id }) => {
      const type = mapAssessmentType(submission.assessment.type)

      if (type === AssessmentType.QUIZ) {
        return id === submission.assessment.commonId
      } else if (type === AssessmentType.SURVEY) {
        return id === submission.assessment.commonId
      } else {
        return id === submission.assessment.id
      }
    })

    if (condidateIndex !== -1) {
      deletedAssessments[condidateIndex].submissions.push(mappedSubmission)
    } else {
      const assessement = mapDeletedAssessment(submission.assessment, submission)

      deletedAssessments.push({
        ...assessement,
        section: assessement.section || getSection(assessement, course),
        submissions: [mappedSubmission]
      })
    }
  }

  return { assessments: deletedAssessments }
}

const mapDeletedAssessment = (assessment: any, submission: any): DeletedAssessmentNode => ({
  id: (() => {
    const type = mapAssessmentType(assessment.type)

    switch (type) {
      case AssessmentType.HOMEWORK:
        return assessment.id
      case AssessmentType.QUIZ:
        return assessment.commonId
      case AssessmentType.SURVEY:
        return assessment.commonId
    }
  })(),
  section: submission.section,
  lecture: submission.lecture,
  module: submission.module,
  type: mapAssessmentType(assessment.type),
  deleted: true,
  required: assessment.required,
  submissions: submission
})

const mapDeletedSubmission = (submission: any): SubmissionNode => ({
  id: submission.id,
  attempt: submission.attempt,
  score: submission.score,
  gradedAt: submission.gradedAt,
  deletedReason: getDeletedReason(submission),
  submittedAt: submission.submittedAt,
  isQuestion: submission.isQuestion,
  startedAt: submission.created,
  status: submission.status,
  tutor: submission.tutor?.name || '',
  success: submission.success,
  answersCorrect: submission.correctAnswerCount,
  answersTotal: submission.assessment.questionCount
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

const getSection = (assessment: DeletedAssessmentNode, course: any) =>
  course.sections.find((section: any) => section.id === assessment.module.sectionId) || null
