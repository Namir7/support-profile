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
  tutor: string
  score: number
  submittedAt: Date
  gradedAt: Date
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
  status: submission.status,
  attempt: submission.attempt,
  tutor: submission.tutor.name,
  score: submission.score,
  submittedAt: submission.submittedAt,
  gradedAt: submission.gradedAt
})
