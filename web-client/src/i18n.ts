import { createI18n } from 'vue-i18n'
import { en } from './locales/en'
import { es } from './locales/es'
import { pt } from './locales/pt'
import { getLang } from './utils/get-params'

const messages = {
  en,
  es,
  pt
}

const lang = getLang(location.href)

export const i18n = createI18n({
  locale: lang,
  legacy: false,
  fallbackLocale: 'en',
  messages
})
