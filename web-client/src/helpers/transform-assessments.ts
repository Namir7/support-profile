export const filterAssessmentsSubmittedOnly = (assessments: any[]) =>
  assessments.filter(({ submissions }) => {
    return !!submissions.length
  })

export const reduceAssessmentsUnique = (assessments: any[]) =>
  assessments.reduce((acc, value) => {
    const exist = acc.some(({ id }) => value.id === id)

    if (exist) {
      return [...acc]
    } else {
      return [...acc, value]
    }
  }, [])

export const filterAssessmentsOnlyFromActiveLecture = (assessments: any[]) =>
  assessments.filter((homework) => {
    if (homework.section) {
      return homework.lecture.active && homework.module?.active && homework.section.active
    } else {
      return homework.lecture.active && homework.module?.active
    }
  })
