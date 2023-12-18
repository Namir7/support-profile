import { ref } from 'vue'

type Settings = {
  showBoundSubmissions: boolean
}

const DEFAULT: Settings = {
  showBoundSubmissions: true
}

const _settings = ref<Settings>(DEFAULT)

type HookReturnType = [typeof _settings, (value: Settings) => void]

export const useSettings = (): HookReturnType => {
  const setSettings = (value: Settings) => {
    _settings.value = value
  }

  return [_settings, setSettings]
}
