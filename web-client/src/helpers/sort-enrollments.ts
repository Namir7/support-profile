const NONACTIVE_WEIGHT = -1000
const DATESTAMP_POW = Math.pow(0.1, 12)

/*
   Sort by date,
   inactive and expitred - at the end
*/
export const sortEnrollments = (enrollments: any[]) =>
  enrollments.sort((a, b) => {
    const first = getWeight(a)
    const second = getWeight(b)

    return second - first
  })

const getWeight = (enrollment: any): number => {
  const dateStamp = Date.parse(enrollment.dateFrom || enrollment.created)

  let weight = 0

  const isInactive = !enrollment.active
  const isExpired = !!(enrollment.dateTo && new Date() > new Date(enrollment.dateTo))

  if (isInactive || isExpired) {
    weight = NONACTIVE_WEIGHT
  }

  return weight + dateStamp * DATESTAMP_POW
}
