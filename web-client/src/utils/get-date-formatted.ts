import { i18n } from '../i18n'

const { t } = i18n.global

export const getDate = (dateStr: Date): string => {
  if (!dateStr) return ''

  const date = new Date(dateStr)

  const day = date.getDate()
  const month = t('months.' + date.getMonth())
  const year = date.getFullYear()

  const hour = date.getHours()
  const minute = date.getMinutes()

  return `${day} ${month} ${year}, ${hour}:${minute}`
}
