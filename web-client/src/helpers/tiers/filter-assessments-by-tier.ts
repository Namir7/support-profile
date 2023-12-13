type Assessment = any

export const filterAssessmentsByTier = (
  assessments: Assessment[],
  assessmentsToTiers: any[],
  tierId: string
): Assessment[] =>
  assessments.filter((assessment) => {
    const assessmentToTier = assessmentsToTiers.find(({ id }) => id === assessment.id)

    if (!assessmentToTier) {
      return false
    }

    return assessmentToTier.tiers.includes(tierId)
  })
