export enum AssessmentStatus {
  NOT_SUBMITTED = 'not_submitted',
  DRAFT = 'draft',
  SUBMITTED = 'submitted',
  DECLINED = 'declined',
  GRADED = 'graded'
}

export enum AssessmentGradedStatus {
  SUCCESS = 'success',
  FAILED = 'failed'
}

export const getAssessmentProgressStatus = (assessment: any): AssessmentStatus => {
  const hasGraded = assessment.submissions.map(({ status }) => status).includes('graded')
  const hasSubmitted = assessment.submissions
    .map(({ status }) => status)
    .some((status) => status === 'submitted' || status === 'new')
  const hasDeclined = assessment.submissions.map(({ status }) => status).includes('decline')
  const hasDrafts = assessment.submissions.map(({ status }) => status).includes('draft')

  if (hasGraded) {
    return AssessmentStatus.GRADED
  } else if (hasDeclined) {
    return AssessmentStatus.DECLINED
  } else if (hasSubmitted) {
    return AssessmentStatus.SUBMITTED
  } else if (hasDrafts) {
    return AssessmentStatus.DRAFT
  } else {
    return AssessmentStatus.NOT_SUBMITTED
  }
}

export const getAssessmentGradedStatus = (assessment: any) => {
  const bestResult = getBestScore(assessment)

  return bestResult > assessment.passingScore
    ? AssessmentGradedStatus.SUCCESS
    : AssessmentGradedStatus.FAILED
}

export const getBestScore = (assessment: any) =>
  assessment.submissions
    .map(({ score }) => score)
    .reduce((best: number, current: number) => Math.max(current, best), 0)

export const getAssessmentSuccess = (assessment: any): AssessmentGradedStatus => {
  for (const { success } of assessment.submissions) {
    if (success) {
      return AssessmentGradedStatus.SUCCESS
    }
  }

  return AssessmentGradedStatus.FAILED
}
