export const filterAssessmentsSubmittedOnly = (surveys: any[]) =>
  surveys.filter(({ submissions }) => {
    return !!submissions.length
  })
