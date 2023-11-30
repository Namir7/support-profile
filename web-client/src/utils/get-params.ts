import { Errors } from '@/enums/errors.enum'
import { Strategy } from '@/enums/strategy.enum'

type Params = {
  strategy: Strategy
  userId: string | null
  emails: string[] | null
  lang: Lang
}

type Lang = 'en' | 'pt' | 'es'

const STRATEGY_PARAM_LABEL = 'strategy'
const USER_ID_PARAM_LABEL = 'userId'
const EMAILS_PARAM_LABEL = 'emails'
const LANG_PARAM_LABEL = 'lang'

type ReturnType = Params

export const getParams = (href: string): ReturnType => {
  const strategy = getStrategy(href)
  const lang = getLang(href)

  let userId: string | null = null
  let emails: string[] | null = null

  if (strategy === Strategy.SINGLE_BY_ID) {
    userId = getUserId(href)
  }

  if (strategy === Strategy.MULTIPLE_BY_EMAILS) {
    emails = getEmails(href)
  }

  return {
    strategy,
    lang,
    userId,
    emails
  }
}

export const getStrategy = (href: string): Strategy => {
  const url = new URL(href)

  const strategy = url.searchParams.get(STRATEGY_PARAM_LABEL)

  if (!(strategy && strategy in Strategy)) {
    throw new Error(Errors.STRATEGY_NOT_PROVIDED)
  }

  return strategy as Strategy
}

export const getLang = (href: string): Lang => {
  const url = new URL(href)

  const LANG_DEFAULT: Lang = 'en'

  const lang = (url.searchParams.get(LANG_PARAM_LABEL) as Lang) || LANG_DEFAULT

  return lang
}

export const getUserId = (href: string): string => {
  const url = new URL(href)

  const UUID_REG_EX =
    /[0-9A-F]{8}-[0-9A-F]{4}-4[0-9A-F]{3}-[89AB][0-9A-F]{3}-[0-9A-F]{12}(?:\/.*)?$/i

  const userId = url.searchParams.get(USER_ID_PARAM_LABEL)

  if (!userId) {
    throw new Error(Errors.USER_ID_NOT_PROVIDED)
  }

  if (!userId.match(UUID_REG_EX)) {
    throw new Error(Errors.USER_ID_NOT_UUID)
  }

  return userId
}

export const getEmails = (href: string): string[] => {
  const url = new URL(href)

  // const EMAIL_REG_EX = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/g

  const raw = url.searchParams.get(EMAILS_PARAM_LABEL)

  if (!raw) {
    throw new Error(Errors.EMAILS_NOT_PROVIDED)
  }

  const emails = JSON.parse(raw)

  if (!Array.isArray(emails)) {
    throw new Error(Errors.EMAILS_VALIDATION)
  }

  if (!emails.length) {
    throw new Error(Errors.EMAILS_VALIDATION)
  }

  // for (const email of emails) {
  //   if (!email.match(EMAIL_REG_EX)) {
  //     throw new Error(Errors.EMAILS_VALIDATION)
  //   }
  // }

  return emails
}
