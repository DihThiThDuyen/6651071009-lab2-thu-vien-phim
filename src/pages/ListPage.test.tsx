import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { CompareProvider } from '../compare/CompareContext'
import { LanguageProvider } from '../i18n/LanguageContext'

function renderLibrary() {
  return render(
    <MemoryRouter initialEntries={['/']}>
      <LanguageProvider>
        <CompareProvider>
          <App />
        </CompareProvider>
      </LanguageProvider>
    </MemoryRouter>,
  )
}

describe('movie list', () => {
  it('switches language, filters ranges, resets and restores the preference', () => {
    window.localStorage.clear()
    document.documentElement.lang = ''

    const firstRender = renderLibrary()
    expect(
      screen.getByRole('heading', { name: 'Danh sách phim' }),
    ).toBeTruthy()
    fireEvent.click(
      screen.getByRole('button', { name: 'EN — Chuyển sang tiếng Anh' }),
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

    fireEvent.click(
      screen.getByRole('checkbox', {
        name: 'Compare The Shawshank Redemption',
      }),
    )
    expect(
      screen.getByRole('link', { name: 'Compare (1)' }).getAttribute(
        'aria-disabled',
      ),
    ).toBe('true')
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Compare The Godfather' }),
    )
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Compare The Dark Knight' }),
    )
    fireEvent.click(
      screen.getByRole('checkbox', { name: 'Compare The Godfather Part II' }),
    )
    expect(
      (
        screen.getByRole('checkbox', {
          name: 'Compare Parasite',
        }) as HTMLInputElement
      ).disabled,
    ).toBe(true)
    fireEvent.click(screen.getByRole('link', { name: 'Compare (4)' }))
    expect(
      screen.getByRole('heading', { name: 'Compare movies' }),
    ).toBeTruthy()
    expect(screen.getAllByRole('columnheader')).toHaveLength(5)

    fireEvent.click(
      screen.getByRole('button', {
        name: 'Remove The Godfather from comparison',
      }),
    )
    expect(screen.getAllByRole('columnheader')).toHaveLength(4)
    fireEvent.click(
      screen.getByRole('button', { name: 'Clear comparison list' }),
    )
    expect(
      screen.getByText('No movies have been selected for comparison yet.'),
    ).toBeTruthy()

    expect(window.localStorage.getItem('movie-library-language')).toBe('en')
    expect(document.documentElement.lang).toBe('en')

    firstRender.unmount()
    renderLibrary()
    expect(
      screen.getByRole('heading', { name: 'Movie library' }),
    ).toBeTruthy()
  })
})
