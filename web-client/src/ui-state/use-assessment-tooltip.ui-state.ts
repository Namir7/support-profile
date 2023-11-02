import { ref } from 'vue'

type Position = {
  top: number
  left: number
}

const _position = ref<Position>({
  top: 0,
  left: 0
})

type HookReturnType = [typeof _position, (position: Position) => void]

export const useAssessmentTooltip = (): HookReturnType => {
  const setPosition = (position: Position) => {
    _position.value = position
  }

  return [_position, setPosition]
}
