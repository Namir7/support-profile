import { ref } from 'vue'

type Modal = {
  opened: boolean
}

const _modal = ref<Modal>({
  opened: false,
})

type HookReturnType = [typeof _modal, (value: boolean) => void]

export const useModal = (): HookReturnType => {
  const setOpened = (value: boolean) => {
    _modal.value.opened = value
  }

  return [_modal, setOpened]
}
