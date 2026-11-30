import { useEffect, useState } from 'react'
import type { ReactNode } from 'react'
import { LanguageContext } from './context'
import type { LanguageContextValue } from './context'
import {
  translations,
  translateGenre,
  type Language,
} from './translations'

const LANGUAGE_STORAGE_KEY = 'movie-library-language'

function getSavedLanguage(): Language {
  const savedLanguage = window.localStorage.getItem(LANGUAGE_STORAGE_KEY)
  if (savedLanguage === 'en' || savedLanguage === 'vi') {
    return savedLanguage
  }
  if (savedLanguage !== null) {
    window.localStorage.removeItem(LANGUAGE_STORAGE_KEY)
  }
  return 'vi'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(getSavedLanguage)

  useEffect(() => {
    window.localStorage.setItem(LANGUAGE_STORAGE_KEY, language)
    document.documentElement.lang = language
    document.title = translations[language].documentTitle
  }, [language])

  const value: LanguageContextValue = {
    language,
    copy: translations[language],
    toggleLanguage: () => {
      setLanguage((currentLanguage) =>
        currentLanguage === 'vi' ? 'en' : 'vi',
      )
    },
    translateGenre: (genre) => translateGenre(genre, language),
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}
