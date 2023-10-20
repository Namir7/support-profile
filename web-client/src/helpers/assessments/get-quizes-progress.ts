import { getAssessmentsProgress, AssessmentType } from './get-assessments-progress'

export type QuizesProgress = {
  quizes: QuizNode[]
}

export type QuizNode = {
  id: string
  type: 'quiz'
  passingScore: number
  required: boolean
}

type SubmissionNode = {
  id: string
  status: string
  attempt: number
  score: number
  success: boolean
  submittedAt: Date
  startedAt?: Date
  gradedAt: Date
  answersTotal: number,
  answersCorrect: number
}

export const getQuizesProgress = (
  course: any,
  quizes: any[],
  submissions: any[]
): QuizesProgress => {
  const { assessments } = getAssessmentsProgress<QuizNode, SubmissionNode>(
    course,
    quizes,
    submissions,
    AssessmentType.QUIZ,
    [mapQuiz, mapSubmission]
  )

  return { quizes: assessments }
}

const mapQuiz = (quiz: any): QuizNode => ({
  id: quiz.id,
  type: 'quiz',
  passingScore: quiz.passingScore,
  required: quiz.required
})

const mapSubmission = (submission: any): SubmissionNode => ({
  id: submission.id,
  status: submission.status,
  success: !!submission.success,
  attempt: submission.attempt,
  score: submission.score,
  submittedAt: submission.submittedAt,
  startedAt: submission.created,
  gradedAt: submission.gradedAt,
  answersTotal: submission.answersCount,
  answersCorrect: submission.correct_answer_count,
})
