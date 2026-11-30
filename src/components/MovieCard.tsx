import { Link } from 'react-router-dom'
import { useCompare } from '../compare/useCompare'
import type { Movie } from '../data/types'
import { useLanguage } from '../i18n/useLanguage'
import { getMovieTitle } from '../i18n/movieText'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  const { language, copy, translateGenre } = useLanguage()
  const { selectedMovieIds, toggleMovie } = useCompare()
  const title = getMovieTitle(movie, language)
  const isSelected = selectedMovieIds.includes(movie.id)
  const isSelectionLimitReached = selectedMovieIds.length >= 4 && !isSelected
  const limitHintId = `compare-limit-${movie.id}`

  return (
    <article className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <Link
        className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark"
        to={`/item/${movie.id}`}
      >
        <div
          className="relative flex aspect-[2/3] flex-col overflow-hidden p-4 text-white sm:p-5"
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
            className="pointer-events-none absolute inset-3 z-10 rounded-xl border border-white/25"
          />
          <span className="relative z-10 text-[10px] font-semibold tracking-[0.24em] text-white">
            FRAME · {movie.year}
          </span>
          <div className="relative z-10 mt-auto">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white">
              {translateGenre(movie.genres[0])}
            </p>
            <p className="mt-2 text-xl font-bold leading-tight drop-shadow sm:text-2xl">
              {title}
            </p>
          </div>
          <span className="absolute right-6 top-6 z-10 rounded-full bg-slate-950/80 px-3 py-1 text-xs font-bold text-white">
            IMDb {movie.rating.toFixed(1)}
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <h2 className="line-clamp-2 min-h-12 text-base font-bold leading-6 text-slate-900 group-hover:text-emerald-dark">
            {title}
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            {movie.year}{' '}
            <span aria-hidden="true">·</span> {movie.runtime} {copy.runtimeUnit}
          </p>
          <ul aria-label={copy.genresLabel} className="mt-4 flex flex-wrap gap-2">
            {movie.genres.slice(0, 2).map((genre) => (
              <li
                className="rounded-full bg-emerald/10 px-2.5 py-1 text-xs font-medium text-emerald-dark"
                key={genre}
              >
                {translateGenre(genre)}
              </li>
            ))}
          </ul>
        </div>
      </Link>
      <label className="absolute left-3 top-3 z-10 inline-flex cursor-pointer items-center gap-2 rounded-lg bg-white/95 px-3 py-2 text-xs font-semibold text-slate-900 shadow-md">
        <input
          aria-describedby={
            isSelectionLimitReached ? limitHintId : undefined
          }
          aria-label={copy.compareMovie.replace('{title}', title)}
          checked={isSelected}
          className="h-4 w-4 accent-emerald-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark"
          disabled={isSelectionLimitReached}
          onChange={() => toggleMovie(movie.id)}
          type="checkbox"
        />
        <span>{copy.compareCheckbox}</span>
      </label>
      {isSelectionLimitReached ? (
        <span className="sr-only" id={limitHintId}>
          {copy.compareMaxReached}
        </span>
      ) : null}
    </article>
  )
}

export default MovieCard
