import { Link, useParams } from 'react-router-dom'
import { movies } from '../data/movies'
import { useLanguage } from '../i18n/useLanguage'
import { getMovieOverview, getMovieTitle } from '../i18n/movieText'

function DetailPage() {
  const { id } = useParams()
  const { language, copy, translateGenre } = useLanguage()
  const movie = movies.find((item) => item.id === Number(id))

  if (!movie) {
    return (
      <main
        className="mx-auto flex w-full max-w-7xl flex-1 items-center px-4 py-16 sm:px-6"
        id="main-content"
        tabIndex={-1}
      >
        <section
          aria-labelledby="missing-movie-heading"
          className="mx-auto max-w-xl rounded-2xl border border-slate-200 bg-white p-8 text-center shadow-sm"
        >
          <p className="text-sm font-semibold uppercase tracking-wider text-emerald-dark">
            {copy.missingMovieEyebrow}
          </p>
          <h1 className="mt-2 text-3xl font-bold" id="missing-movie-heading">
            {copy.missingMovieTitle}
          </h1>
          <p className="mt-3 text-slate-600">
            {copy.missingMovieDescription}
          </p>
          <Link
            className="mt-6 inline-flex rounded-lg bg-emerald-dark px-4 py-2.5 font-semibold text-white hover:bg-emerald focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark"
            to="/"
          >
            {copy.backToMovies}
          </Link>
        </section>
      </main>
    )
  }

  const title = getMovieTitle(movie, language)
  const overview = getMovieOverview(movie, language)

  return (
    <main
      className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:py-12"
      id="main-content"
      tabIndex={-1}
    >
      <Link
        className="inline-flex items-center gap-2 rounded-md text-sm font-semibold text-emerald-dark hover:underline focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-dark"
        to="/"
      >
        <span aria-hidden="true">←</span>
        {copy.backToList}
      </Link>

      <article className="mt-6 grid items-start gap-8 lg:grid-cols-[minmax(0,0.82fr)_minmax(0,1.18fr)] lg:gap-12">
        <div
          className="relative mx-auto flex aspect-[2/3] w-full max-w-md flex-col overflow-hidden rounded-3xl p-6 text-white shadow-xl sm:p-8"
        >
          <img
            alt={movie.posterAlt[language]}
            className="absolute inset-0 h-full w-full object-cover"
            decoding="async"
            height={900}
            loading="lazy"
            src={movie.poster}
            width={600}
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-slate-950/50"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 z-10 rounded-2xl border border-white/30"
          />
          <span className="relative z-10 text-xs font-semibold tracking-[0.3em] text-white">
            FRAME · {movie.year}
          </span>
          <div className="relative z-10 mt-auto">
            <p className="text-sm font-medium uppercase tracking-[0.22em] text-white">
              {movie.genres.map(translateGenre).join(' · ')}
            </p>
            <p className="mt-3 text-3xl font-bold leading-tight drop-shadow sm:text-4xl">
              {title}
            </p>
          </div>
          <span className="absolute right-8 top-8 z-10 rounded-full bg-slate-950/80 px-4 py-2 text-sm font-bold text-white">
            IMDb {movie.rating.toFixed(1)}
          </span>
        </div>

        <div className="py-2">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-emerald-dark">
            {copy.detailEyebrow}
          </p>
          <h1 className="mt-3 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            {title}
          </h1>

          <div className="mt-6 flex flex-wrap gap-2">
            {movie.genres.map((genre) => (
              <span
                className="rounded-full bg-emerald/10 px-3 py-1.5 text-sm font-medium text-emerald-dark"
                key={genre}
              >
                {translateGenre(genre)}
              </span>
            ))}
          </div>

          <p className="mt-8 text-lg leading-8 text-slate-700">
            {overview}
          </p>

          <dl className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {copy.releaseYear}
              </dt>
              <dd className="mt-2 text-lg font-bold text-slate-900">
                {movie.year}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {copy.runtime}
              </dt>
              <dd className="mt-2 text-lg font-bold text-slate-900">
                {movie.runtime} {copy.runtimeUnit}
              </dd>
            </div>
            <div className="rounded-xl border border-slate-200 bg-white p-4">
              <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                {copy.imdbScore}
              </dt>
              <dd className="mt-2 text-lg font-bold text-slate-900">
                {movie.rating.toFixed(1)} / 10
              </dd>
            </div>
          </dl>

          <dl className="mt-8 space-y-5 border-t border-slate-200 pt-6">
            <div>
              <dt className="text-sm font-semibold text-slate-500">
                {copy.director}
              </dt>
              <dd className="mt-1 font-medium text-slate-900">
                {movie.director}
              </dd>
            </div>
            <div>
              <dt className="text-sm font-semibold text-slate-500">
                {copy.cast}
              </dt>
              <dd className="mt-1 leading-7 text-slate-900">
                {movie.cast.join(', ')}
              </dd>
            </div>
          </dl>
        </div>
      </article>
    </main>
  )
}

export default DetailPage
