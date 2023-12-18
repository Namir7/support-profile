import { i18n } from '../i18n'

const { t } = i18n.global

type Options = {
  trim?: boolean
}

export const getDate = (dateStr: Date, options?: Options): string => {
  if (!dateStr) return ''

  const date = new Date(dateStr)

  const day = date.getDate()
  let month = t('months.' + (date.getMonth() + 1))
  const year = date.getFullYear()

  let hour: string | number = date.getHours()
  let minute: string | number = date.getMinutes()

  if (options?.trim) {
    month = month.slice(0, 3)
  }

  const hourStrLenght = hour.toString().length
  const minuteStrLenght = minute.toString().length

  if (hourStrLenght <= 1) {
    hour = '0' + hour
  }

  if (minuteStrLenght <= 1) {
    minute = '0' + minute
  }

  return `${day} ${month} ${year}, ${hour}:${minute}`
}

export const getDateNumeric = (dateStr: Date) => {
  if (!dateStr) return ''

  const date = new Date(dateStr)

  const day = date.getDate()
  const month = date.getMonth() + 1
  const year = date.getFullYear().toString().substring(2, 4)

  let dayStr = day.toString()
  let monthStr = month.toString()

  if (dayStr.length <= 1) {
    dayStr = '0' + dayStr
  }

  if (monthStr.length <= 1) {
    monthStr = '0' + monthStr
  }

  return `${dayStr}-${monthStr}-${year}`
}
