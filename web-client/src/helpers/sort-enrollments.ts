const NONACTIVE_WEIGHT = -1000
const DATESTAMP_POW = Math.pow(0.1, 12)

/*
   Sort by date,
   inactive and expitred - at the end
*/
export const sortEnrollments = (enrollments: any[]) =>
  enrollments.sort((a, b) => {
    const firstDateStamp = Date.parse(a.dateFrom || a.created)
    const secondDateStamp = Date.parse(b.dateFrom || b.created)

    let firstWeight = 0
    let secondWeight = 0

    const isFirstInactive = !a.active
    const isFirstExpired = !!(a.dateTo && new Date() > new Date(a.dateTo))

    const isSecondInactive = !b.active
    const isSecondExpired = !!(b.dateTo && new Date() > new Date(b.dateTo))

    if (isFirstInactive || isFirstExpired) {
      firstWeight = NONACTIVE_WEIGHT
    }

    if (isSecondInactive || isSecondExpired) {
      secondWeight = NONACTIVE_WEIGHT
    }

    const first = firstWeight + firstDateStamp * DATESTAMP_POW
    const second = secondWeight + secondDateStamp * DATESTAMP_POW

    return second - first
  })
