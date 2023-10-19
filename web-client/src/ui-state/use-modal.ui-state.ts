import { ref } from 'vue'

type Modal = {
  opened: boolean
}

const _modal = ref<Modal>({
  opened: false,
})

type HookReturnType = [typeof _modal, (value: boolean) => void]

const setOpened = (value: boolean) => {
  _modal.value.opened = value
}

export const useModal = (): HookReturnType => [_modal, setOpened]
