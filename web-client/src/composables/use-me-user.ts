import { ref } from 'vue'

type User = {
  id: string
  permissions: string[]
}

const _meUser = ref<User | null>(null)

type HookReturnType = [typeof _meUser, (value: User) => void]

export const useMeUser = (): HookReturnType => {
  const setMeUser = (value: User) => {
    _meUser.value = value
  }

  return [_meUser, setMeUser]
}
