import { useMemo, useState } from 'react'
import { movies } from '../data/movies'
import MovieCard from '../components/MovieCard'
import MovieFilters from '../components/MovieFilters'
import { useLanguage } from '../i18n/useLanguage'

const MIN_YEAR = Math.min(...movies.map((movie) => movie.year))
const MAX_YEAR = Math.max(...movies.map((movie) => movie.year))

function ListPage() {
  const { copy } = useLanguage()
  const [yearFrom, setYearFrom] = useState(String(MIN_YEAR))
  const [yearTo, setYearTo] = useState(String(MAX_YEAR))
  const [ratingFrom, setRatingFrom] = useState('0')
  const [ratingTo, setRatingTo] = useState('10')

  const lowerYear = yearFrom === '' ? MIN_YEAR : Number(yearFrom)
  const upperYear = yearTo === '' ? MAX_YEAR : Number(yearTo)
  const lowerRating = ratingFrom === '' ? 0 : Number(ratingFrom)
  const upperRating = ratingTo === '' ? 10 : Number(ratingTo)

  const hasInvalidYear =
    (yearFrom !== '' &&
      (!Number.isInteger(lowerYear) || lowerYear < 1888 || lowerYear > 2100)) ||
    (yearTo !== '' &&
      (!Number.isInteger(upperYear) || upperYear < 1888 || upperYear > 2100)) ||
    lowerYear > upperYear
  const hasInvalidRating =
    (ratingFrom !== '' &&
      (!Number.isFinite(lowerRating) || lowerRating < 0 || lowerRating > 10)) ||
    (ratingTo !== '' &&
      (!Number.isFinite(upperRating) || upperRating < 0 || upperRating > 10)) ||
    lowerRating > upperRating

  const yearError = hasInvalidYear ? copy.invalidYearRange : ''
  const ratingError = hasInvalidRating ? copy.invalidRatingRange : ''

  const filteredMovies = useMemo(() => {
    if (hasInvalidYear || hasInvalidRating) {
      return []
    }
    return movies.filter(
      (movie) =>
        movie.year >= lowerYear &&
        movie.year <= upperYear &&
        movie.rating >= lowerRating &&
        movie.rating <= upperRating,
    )
  }, [
    hasInvalidRating,
    hasInvalidYear,
    lowerRating,
    lowerYear,
    upperRating,
    upperYear,
  ])

  const resetFilters = () => {
    setYearFrom(String(MIN_YEAR))
    setYearTo(String(MAX_YEAR))
    setRatingFrom('0')
    setRatingTo('10')
  }

  return (
    <main
      className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:py-12"
      id="main-content"
      tabIndex={-1}
    >
      <section className="relative isolate overflow-hidden rounded-3xl bg-[#10251f] px-6 py-10 text-white sm:px-10 sm:py-14">
        <div
          aria-hidden="true"
          className="absolute -right-16 -top-24 -z-10 h-72 w-72 rounded-full bg-emerald/20 blur-3xl"
        />
        <p className="text-xs font-semibold uppercase tracking-[0.25em] text-emerald-200">
          {copy.collectionEyebrow}
        </p>
        <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight sm:text-5xl">
          {copy.heroTitle}
        </h1>
        <p className="mt-4 max-w-2xl text-sm leading-6 text-slate-200 sm:text-base">
          {copy.heroDescription}
        </p>
        <p className="mt-8 inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium">
          {copy.moviesInLibrary.replace('{count}', String(movies.length))}
        </p>
      </section>

      <section aria-labelledby="movie-list-heading" className="mt-10">
        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-emerald-dark">
              {copy.curatedLabel}
            </p>
            <h2
              className="mt-1 text-2xl font-bold tracking-tight text-slate-900"
              id="movie-list-heading"
            >
              {copy.movieListHeading}
            </h2>
          </div>
          <p className="text-sm text-slate-600">
            {copy.showingMovies.replace('{count}', String(movies.length))}
          </p>
        </div>

        <MovieFilters
          onRatingFromChange={setRatingFrom}
          onRatingToChange={setRatingTo}
          onReset={resetFilters}
          onYearFromChange={setYearFrom}
          onYearToChange={setYearTo}
          ratingError={ratingError}
          ratingFrom={ratingFrom}
          ratingTo={ratingTo}
          yearError={yearError}
          yearFrom={yearFrom}
          yearTo={yearTo}
        />

        {filteredMovies.length === 0 && !hasInvalidYear && !hasInvalidRating ? (
          <p
            className="mt-8 rounded-xl border border-slate-200 bg-white p-6 text-center text-slate-600"
            role="status"
          >
            {copy.noMoviesMatch}
          </p>
        ) : null}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 min-[1025px]:grid-cols-3 min-[1280px]:grid-cols-4">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default ListPage
