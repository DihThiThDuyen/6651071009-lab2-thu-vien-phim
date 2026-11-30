import { Link } from 'react-router-dom'
import { useCompare } from '../compare/useCompare'
import type { Movie } from '../data/types'
import { movies } from '../data/movies'
import { useLanguage } from '../i18n/useLanguage'
import { getMovieTitle } from '../i18n/movieText'

function ComparePage() {
  const { selectedMovieIds, removeMovie } = useCompare()
  const { language, copy, translateGenre } = useLanguage()
  const selectedMovies = selectedMovieIds
    .map((id) => movies.find((movie) => movie.id === id))
    .filter((movie): movie is Movie => movie !== undefined)

  if (selectedMovies.length < 2) {
    return (
      <main
        className="mx-auto min-h-screen w-full max-w-5xl flex-1 p-6"
        id="main-content"
        tabIndex={-1}
      >
        <h1 className="text-3xl font-bold">{copy.compareHeading}</h1>
        <p className="mt-4 text-slate-600">
          {selectedMovies.length === 0
            ? copy.compareEmpty
            : copy.compareNeedOneMore}
        </p>
        <Link
          className="mt-4 inline-block rounded-sm text-emerald-dark underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-dark"
          to="/"
        >
          {copy.chooseMovies}
        </Link>
      </main>
    )
  }

  const comparisonRows: Array<{
    label: string
    getValue: (movie: Movie) => string
  }> = [
    { label: copy.releaseYear, getValue: (movie) => String(movie.year) },
    {
      label: copy.imdbScore,
      getValue: (movie) => `${movie.rating.toFixed(1)} / 10`,
    },
    {
      label: copy.runtime,
      getValue: (movie) => `${movie.runtime} ${copy.runtimeUnit}`,
    },
    { label: copy.director, getValue: (movie) => movie.director },
    {
      label: copy.genresLabel,
      getValue: (movie) => movie.genres.map(translateGenre).join(', '),
    },
  ]

  return (
    <main
      className="mx-auto min-h-screen w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10"
      id="main-content"
      tabIndex={-1}
    >
      <h1 className="text-3xl font-bold">{copy.compareHeading}</h1>
      <p className="mt-2 text-slate-600">{copy.compareTableDescription}</p>

      <div
        aria-label={copy.compareTableDescription}
        className="mt-6 overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark"
        role="region"
        tabIndex={0}
      >
        <table className="w-full min-w-[700px] border-collapse text-left">
          <caption className="sr-only">{copy.compareHeading}</caption>
          <thead className="bg-slate-100">
            <tr>
              <th
                className="w-44 px-4 py-4 text-sm font-bold text-slate-700"
                scope="col"
              >
                {copy.compareTableAttributes}
              </th>
              {selectedMovies.map((movie) => {
                const title = getMovieTitle(movie, language)
                return (
                  <th
                    className="min-w-52 px-4 py-4 text-sm font-bold text-slate-900"
                    key={movie.id}
                    scope="col"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <span>{title}</span>
                      <button
                        aria-label={copy.removeMovieFromComparison.replace(
                          '{title}',
                          title,
                        )}
                        className="grid h-8 w-8 shrink-0 place-items-center rounded-md text-lg text-slate-600 hover:bg-red-50 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark"
                        onClick={() => removeMovie(movie.id)}
                        type="button"
                      >
                        <span aria-hidden="true">×</span>
                      </button>
                    </div>
                  </th>
                )
              })}
            </tr>
          </thead>
          <tbody>
            {comparisonRows.map((row) => (
              <tr className="border-t border-slate-200" key={row.label}>
                <th
                  className="px-4 py-4 text-sm font-semibold text-slate-700"
                  scope="row"
                >
                  {row.label}
                </th>
                {selectedMovies.map((movie) => (
                  <td
                    className="px-4 py-4 text-sm leading-6 text-slate-700"
                    key={movie.id}
                  >
                    {row.getValue(movie)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Link
        className="mt-6 inline-flex rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark"
        to="/"
      >
        {copy.chooseMovies}
      </Link>
    </main>
  )
}

export default ComparePage
