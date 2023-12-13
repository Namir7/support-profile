import { DeletedReason } from '../get-deleted-submission-reason'
import type { DeletedAssessmentNode, SubmissionNode } from './get-deleted-assessments'
import { getHomeworksProgress } from './get-homeworks-progress'
import { getQuizesProgress } from './get-quizes-progress'
import { getSurveysResult } from './get-surveys-result'

export const getDeletedAssessmentsFromAnotherTier = (
  course: any,
  assessments: any[],
  assessmentsToTiers: any[],
  submissions: any[],
  tierId: string
) => {
  const assessmentDeletedByAnotherTier = assessments.filter((assessment) => {
    const assessmentToTier = assessmentsToTiers.find(({ id }) => id === assessment.id)

    if (!assessmentToTier) {
      return false
    }

    return !assessmentToTier.tiers.includes(tierId)
  })

  const homeworks = assessmentDeletedByAnotherTier.filter(
    (assessment) => assessment.type === 'default'
  )

  const quizes = assessmentDeletedByAnotherTier.filter((assessment) => assessment.type === 'quiz')

  const surveys = assessmentDeletedByAnotherTier.filter(
    (assessment) => assessment.type === 'survey'
  )

  const deletedHomeworks = getHomeworksProgress(course, homeworks, submissions)
    .homeworks.map(mapDeletedAssessment)
    .filter((assessment) => assessment.submissions.length)

  const deletedQuizes = getQuizesProgress(course, quizes, submissions)
    .quizes.map(mapDeletedAssessment)
    .filter((assessment) => assessment.submissions.length)

  const deletedSurveys = getSurveysResult(course, surveys, submissions, [])
    .surveys.map(mapDeletedAssessment)
    .filter((assessment) => assessment.submissions.length)

  return [...deletedHomeworks, ...deletedQuizes, ...deletedSurveys]
}

const mapDeletedAssessment = (assessment: any): DeletedAssessmentNode => ({
  deleted: true,
  ...assessment,
  submissions: assessment.submissions.map(mapDeletedSubmission)
})

const mapDeletedSubmission = (submission): SubmissionNode => ({
  ...submission,
  deletedReason: DeletedReason.ANOTHER_TIER
})
