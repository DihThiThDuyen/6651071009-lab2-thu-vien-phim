import { createContext } from 'react'
import type { Language, TranslationDictionary } from './translations'

export interface LanguageContextValue {
  language: Language
  copy: TranslationDictionary
  toggleLanguage: () => void
  translateGenre: (genre: string) => string
}

export const LanguageContext = createContext<LanguageContextValue | null>(null)
