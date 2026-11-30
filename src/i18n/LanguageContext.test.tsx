import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { LanguageProvider } from './LanguageContext'
import { useLanguage } from './useLanguage'

function LanguageProbe() {
  const { language, toggleLanguage } = useLanguage()
  return <button onClick={toggleLanguage}>{language.toUpperCase()}</button>
}

describe('LanguageContext', () => {
  it('switches language live and restores the saved preference', () => {
    window.localStorage.clear()
    document.documentElement.lang = ''

    const firstRender = render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>,
    )
    expect(screen.getByRole('button').textContent).toBe('VI')
    fireEvent.click(screen.getByRole('button'))
    expect(screen.getByRole('button').textContent).toBe('EN')
    expect(window.localStorage.getItem('movie-library-language')).toBe('en')
    expect(document.documentElement.lang).toBe('en')

    firstRender.unmount()
    render(
      <LanguageProvider>
        <LanguageProbe />
      </LanguageProvider>,
    )
    expect(screen.getByRole('button').textContent).toBe('EN')
  })
})
