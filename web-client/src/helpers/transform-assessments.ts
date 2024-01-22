export const filterAssessmentsSubmittedOnly = (assessments: any[]) =>
  assessments.filter(({ submissions }) => {
    return !!submissions.length
  })

export const reduceAssessmentsUnique = (assessments: any[]) =>
  assessments.reduce((acc, value) => {
    const exist = acc.some(({ id, commonId }) => value.id === id || value.commonId === commonId)

    if (exist) {
      return [...acc]
    } else {
      return [...acc, value]
    }
  }, [])

export const filterAssessmentsOnlyFromActiveLecture = (assessments: any[]) =>
  assessments.filter((assessment) => {
    if (assessment.section) {
      return assessment.lecture.active && assessment.module?.active && assessment.section.active
    } else {
      return assessment.lecture.active && assessment.module?.active
    }
  })
