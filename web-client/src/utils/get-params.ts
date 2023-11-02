import { Errors } from '@/enums/errors.enum'

type Lang = 'en' | 'pt' | 'es'

type ReturnType = {
  userId: string
  lang: Lang
}

const UUID_REG_EX = /[0-9A-F]{8}-[0-9A-F]{4}-4[0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}(?:\/.*)?$/i

const LANG_DEFAULT: Lang = 'en'

export const getParams = (href: string): ReturnType => {
  const url = new URL(href)

  const userId = url.searchParams.get('userId')

  if (!userId) {
    throw new Error(Errors.USER_ID_NOT_PROVIDED)
  }

  if (!userId.match(UUID_REG_EX)) {
    throw new Error(Errors.USER_ID_NOT_UUID)
  }

  const lang = (url.searchParams.get('lang') as Lang) || LANG_DEFAULT

  return {
    userId,
    lang
  }
}

export const getLang = (href: string): Lang => {
  const url = new URL(href)

  const lang = (url.searchParams.get('lang') as Lang) || LANG_DEFAULT

  return lang
}
