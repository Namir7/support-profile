import { ref } from 'vue'

const _error = ref<Error | string | null>(null)
const _setError = (value: Error | string) => {
  _error.value = value
}

export const useError = (): [typeof _error, typeof _setError] => {
  return [_error, _setError]
}

type WithErrorReturnType<R> = {
  data: R | null
  error: Error | null
}

type WithErrorOptions = {
  throw?: boolean
}

export const withError = <R>(
  callback: (...args: unknown[]) => R,
  options?: WithErrorOptions
): WithErrorReturnType<R> => {
  try {
    const data = callback()

    return { data, error: null }
  } catch (error) {
    _setError(error as Error)

    if (options?.throw) {
      throw error
    } else {
      console.error('error occured:', error)

      return { data: null, error: error as Error }
    }
  }
}

export const withErrorAsync = async <R>(
  callback: (...args: unknown[]) => R,
  options?: WithErrorOptions
): Promise<WithErrorReturnType<Awaited<R>>> => {
  try {
    const data = await callback()

    return { data, error: null }
  } catch (error) {
    _setError(error as Error)

    if (options?.throw) {
      throw error
    } else {
      console.error('error occured:', error)

      return { data: null, error: error as Error }
    }
  }
}
