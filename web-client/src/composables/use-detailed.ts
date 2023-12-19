import { ref } from 'vue'

const _detailed = ref(false)

type HookReturnType = [typeof _detailed, (value: boolean) => void]

export const useDetailed = (): HookReturnType => {
  const setDetailed = (value: boolean) => {
    _detailed.value = value
  }

  return [_detailed, setDetailed]
}
