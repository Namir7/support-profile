import { ref } from 'vue'

const _error = ref<Error | string | null>(null)
const _setError = (value: Error | string) => {
  _error.value = value
}

export const useError = () => {
  return [_error, _setError]
}

type WithErrorReturnType<R> = {
  data: R | null
  error: Error | null
}

export const withError = <R>(callback: (...args: unknown[]) => R): WithErrorReturnType<R> => {
  console.log('log from error composable')

  try {
    const data = callback()

    return { data, error: null }
  } catch (error) {
    console.error('error occured:', error)

    _setError(error as Error)

    return { data: null, error: error as Error }
  }
}

export const withErrorAsync = async <R>(
  callback: (...args: unknown[]) => R
): Promise<WithErrorReturnType<Awaited<R>>> => {
  try {
    const data = await callback()

    return { data, error: null }
  } catch (error) {
    console.error('error occured:', error)

    _setError(error as Error)

    return { data: null, error: error as Error }
  }
}
