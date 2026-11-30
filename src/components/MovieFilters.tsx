import { useLanguage } from '../i18n/useLanguage'

interface MovieFiltersProps {
  yearFrom: string
  yearTo: string
  ratingFrom: string
  ratingTo: string
  yearError: string
  ratingError: string
  onYearFromChange: (value: string) => void
  onYearToChange: (value: string) => void
  onRatingFromChange: (value: string) => void
  onRatingToChange: (value: string) => void
  onReset: () => void
}

function MovieFilters({
  yearFrom,
  yearTo,
  ratingFrom,
  ratingTo,
  yearError,
  ratingError,
  onYearFromChange,
  onYearToChange,
  onRatingFromChange,
  onRatingToChange,
  onReset,
}: MovieFiltersProps) {
  const { copy } = useLanguage()

  return (
    <section
      aria-labelledby="movie-filters-heading"
      className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2
          className="text-lg font-bold text-slate-900"
          id="movie-filters-heading"
        >
          {copy.filtersHeading}
        </h2>
        <button
          className="rounded-md px-3 py-2 text-sm font-semibold text-emerald-dark underline decoration-emerald/40 underline-offset-4 hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark"
          onClick={onReset}
          type="button"
        >
          {copy.resetFilters}
        </button>
      </div>

      <div className="mt-5 grid gap-6 md:grid-cols-2">
        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-semibold text-slate-700">
            {copy.releaseYear}
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <label
              className="text-sm font-medium text-slate-600"
              htmlFor="year-from"
            >
              {copy.fromValue}
              <input
                aria-describedby={yearError ? 'year-range-error' : undefined}
                aria-invalid={Boolean(yearError)}
                className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus:border-emerald-dark focus:outline-none focus:ring-2 focus:ring-emerald/20"
                id="year-from"
                max="2100"
                min="1888"
                onChange={(event) => onYearFromChange(event.target.value)}
                step="1"
                type="number"
                value={yearFrom}
              />
            </label>
            <label
              className="text-sm font-medium text-slate-600"
              htmlFor="year-to"
            >
              {copy.toValue}
              <input
                aria-describedby={yearError ? 'year-range-error' : undefined}
                aria-invalid={Boolean(yearError)}
                className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus:border-emerald-dark focus:outline-none focus:ring-2 focus:ring-emerald/20"
                id="year-to"
                max="2100"
                min="1888"
                onChange={(event) => onYearToChange(event.target.value)}
                step="1"
                type="number"
                value={yearTo}
              />
            </label>
          </div>
          {yearError && (
            <p className="mt-2 text-sm font-medium text-red-700" id="year-range-error" role="alert">
              {yearError}
            </p>
          )}
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="mb-3 text-sm font-semibold text-slate-700">
            {copy.imdbScore}
          </legend>
          <div className="grid grid-cols-2 gap-3">
            <label
              className="text-sm font-medium text-slate-600"
              htmlFor="rating-from"
            >
              {copy.ratingFrom}
              <input
                aria-describedby={ratingError ? 'rating-range-error' : undefined}
                aria-invalid={Boolean(ratingError)}
                className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus:border-emerald-dark focus:outline-none focus:ring-2 focus:ring-emerald/20"
                id="rating-from"
                max="10"
                min="0"
                onChange={(event) => onRatingFromChange(event.target.value)}
                step="0.1"
                type="number"
                value={ratingFrom}
              />
            </label>
            <label
              className="text-sm font-medium text-slate-600"
              htmlFor="rating-to"
            >
              {copy.ratingTo}
              <input
                aria-describedby={ratingError ? 'rating-range-error' : undefined}
                aria-invalid={Boolean(ratingError)}
                className="mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-slate-900 focus:border-emerald-dark focus:outline-none focus:ring-2 focus:ring-emerald/20"
                id="rating-to"
                max="10"
                min="0"
                onChange={(event) => onRatingToChange(event.target.value)}
                step="0.1"
                type="number"
                value={ratingTo}
              />
            </label>
          </div>
          {ratingError && (
            <p className="mt-2 text-sm font-medium text-red-700" id="rating-range-error" role="alert">
              {ratingError}
            </p>
          )}
        </fieldset>
      </div>
    </section>
  )
}

export default MovieFilters
