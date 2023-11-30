import type { UserNode } from '@/helpers/get-users'
import { computed, ref } from 'vue'

const _currentUserId = ref<string | null>(null)
const _users = ref<UserNode[]>([])

const setCurrentUserId = (value: string) => {
  _currentUserId.value = value
}

const setUsers = (value: UserNode[]) => {
  _users.value = value
}

type HookReturnType = [
  { currentId: typeof _currentUserId; users: typeof _users },
  typeof setCurrentUserId,
  typeof setUsers
]

export const useUsers = (): HookReturnType => {
  return [
    {
      currentId: _currentUserId,
      users: _users
    },
    setCurrentUserId,
    setUsers
  ]
}

export const getCurrentUser = () =>
  computed(() => _users.value.find(({ id }) => id === _currentUserId.value))
