export const removeDuplicateAssessments = (assessments: any[]) =>
  assessments.reduce((acc, assessment) => {
    const include = acc.some((current) => assessment.id === current.id)

    if (include) {
      return acc
    } else {
      return [...acc, assessment]
    }
  }, [])
