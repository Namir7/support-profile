import { convert } from 'html-to-text'

export const cleanHTML = (value: string) => value.replace(/<\/?[^>]+(>|$)/g, '')

export const replaceHTML = (value: string) =>
  convert(value.replace(/<img .*?>/g, ' Image').replace(/\n/gi, '. '))
