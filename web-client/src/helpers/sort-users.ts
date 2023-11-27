const INACTIVE_WEIGHT = -1000
const DATESTAMP_POW = Math.pow(0.1, 12)

/*
   Sort by last activity
   inactive - at the end
*/
export const sortUsers = (users: any[]): any[] =>
  users.sort((a, b) => {
    const first = getWeight(a)
    const second = getWeight(b)

    return second - first
  })

const getWeight = (user: any): number => {
  const dateStamp = Date.parse(user.activity?.modified) || 0

  let weight = 0

  const isInactive = !user.active

  if (isInactive) {
    weight = INACTIVE_WEIGHT
  }

  return weight + dateStamp * DATESTAMP_POW
}
