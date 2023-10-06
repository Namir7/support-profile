import { ref } from 'vue'

const _detailed = ref(false)

type HookReturnType = [typeof _detailed, () => void]

export const useDetailed = (): HookReturnType => {
  const showDetailed = () => {
    _detailed.value = true
  }

  return [_detailed, showDetailed]
}
