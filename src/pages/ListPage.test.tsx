import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { LanguageProvider } from '../i18n/LanguageContext'

describe('movie list', () => {
  it('switches language, filters ranges, resets and restores the preference', () => {
    window.localStorage.clear()
    document.documentElement.lang = ''

    const firstRender = render(
      <MemoryRouter initialEntries={['/']}>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </MemoryRouter>,
    )
    expect(
      screen.getByRole('heading', { name: 'Danh sách phim' }),
    ).toBeTruthy()
    fireEvent.click(
      screen.getByRole('button', { name: 'Chuyển sang tiếng Anh' }),
    )
    expect(screen.getByRole('heading', { name: 'Movie library' })).toBeTruthy()

    fireEvent.change(screen.getByLabelText('From'), {
      target: { value: '2010' },
    })
    fireEvent.change(screen.getByLabelText('To'), {
      target: { value: '2010' },
    })
    fireEvent.change(screen.getByLabelText('Rating from'), {
      target: { value: '8.8' },
    })
    fireEvent.change(screen.getByLabelText('Rating to'), {
      target: { value: '8.8' },
    })
    expect(screen.getAllByRole('article')).toHaveLength(1)
    expect(screen.getByRole('heading', { name: 'Inception' })).toBeTruthy()

    fireEvent.change(screen.getByLabelText('From'), {
      target: { value: '2015' },
    })
    expect(screen.getByRole('alert').textContent).toContain(
      'start year is no later',
    )
    fireEvent.click(screen.getByRole('button', { name: 'Reset filters' }))
    expect(screen.getAllByRole('article')).toHaveLength(24)

    expect(window.localStorage.getItem('movie-library-language')).toBe('en')
    expect(document.documentElement.lang).toBe('en')

    firstRender.unmount()
    render(
      <MemoryRouter initialEntries={['/']}>
        <LanguageProvider>
          <App />
        </LanguageProvider>
      </MemoryRouter>,
    )
    expect(
      screen.getByRole('heading', { name: 'Movie library' }),
    ).toBeTruthy()
  })
})
