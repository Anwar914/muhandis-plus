// Loads UI text from the locale files. Arabic is the default locale.
import ar from '../locales/ar/common.json'
import de from '../locales/de/common.json'

export type Locale = 'ar' | 'de'
export type Dict = typeof ar

const dicts: Record<Locale, Dict> = { ar, de: de as Dict }

export function getDict(locale: Locale = 'ar'): Dict {
  return dicts[locale] ?? dicts.ar
}
