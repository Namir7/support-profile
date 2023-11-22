import { ref, computed, type Ref } from 'vue'

export enum LoadingKeys {
  FETCH_DETAILED = 'FETCH_DETAILED',
  FETCH_SUPPORT_PROFILE = 'FETCH_SUPPORT_PROFILE',
  SET_LECTURE_PROGRESS_STATUS = 'SET_LECTURE_PROGRESS_STATUS'
}

type Loading = {
  [LoadingKeys.FETCH_DETAILED]: boolean
}

type HookReturnType = [Ref<boolean>, (value: boolean) => void]

const _loading = ref<Loading>({
  [LoadingKeys.FETCH_DETAILED]: false
})

const setLoading = (key: keyof typeof LoadingKeys, value: boolean) => {
  _loading.value[key] = value
}

export const useLoading = (key: keyof typeof LoadingKeys): HookReturnType => [
  computed(() => _loading.value[key]),
  (value: boolean) => setLoading(key, value)
]

// always async
export const withLoading = async <R>(
  key: keyof typeof LoadingKeys,
  callback: (...args: unknown[]) => R
): Promise<R> => {
  _loading.value[key] = true

  try {
    return await callback()
  } finally {
    _loading.value[key] = false
  }
}
