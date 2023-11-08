import { AssessmentType, getAssessmentsProgress } from './get-assessments-progress'

export type HomeworksProgress = {
  homeworks: HomeworkNode[]
}

export type HomeworkNode = {
  id: string
  type: 'homework'
  passingScore: number
  required: boolean
}

type SubmissionNode = {
  id: string
  status: string
  attempt: number
  isQuestion: boolean
  tutor: string
  success: boolean
  score: number
  submittedAt: Date
  gradedAt: Date,
  startedAt: Date,
}

export const getHomeworksProgress = (
  course: any,
  homeworks: any[],
  submissions: any[]
): HomeworksProgress => {
  const { assessments } = getAssessmentsProgress<HomeworkNode, SubmissionNode>(
    course,
    homeworks,
    submissions,
    AssessmentType.HOMEWORK,
    [mapHomework, mapSubmission]
  )

  return { homeworks: assessments }
}

const mapHomework = (homework: any): HomeworkNode => ({
  id: homework.id,
  type: 'homework',
  passingScore: homework.passingScore,
  required: homework.required
})

const mapSubmission = (submission: any): SubmissionNode => ({
  id: submission.id,
  startedAt: submission.created,
  status: submission.status,
  isQuestion: submission.isQuestion,
  success: !!submission.success,
  attempt: submission.attempt,
  tutor: submission.tutor.name,
  score: submission.score,
  submittedAt: submission.submittedAt,
  gradedAt: submission.gradedAt
})
