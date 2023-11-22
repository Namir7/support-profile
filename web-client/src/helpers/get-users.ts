export type UserNode = {
  id: string
  name: string
  email: string
  active: boolean
  lastActive: Date
}

export const getUsers = (usersRaw: any[]): UserNode[] => usersRaw.map(mapUser)

const mapUser = (user: any): UserNode => ({
  id: user.id,
  name: user.name,
  email: user.email,
  active: user.active,
  lastActive: user.activity.modified
})
