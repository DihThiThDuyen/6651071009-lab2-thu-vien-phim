import { Link } from 'react-router-dom'
import type { Movie } from '../data/types'
import { useLanguage } from '../i18n/useLanguage'
import { getMovieTitle } from '../i18n/movieText'

interface MovieCardProps {
  movie: Movie
}

function MovieCard({ movie }: MovieCardProps) {
  const { language, copy, translateGenre } = useLanguage()
  const title = getMovieTitle(movie, language)

  return (
    <article className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg">
      <Link
        className="block rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark"
        to={`/item/${movie.id}`}
      >
        <div
          aria-label={copy.posterAlt.replace('{title}', title)}
          className="relative flex aspect-[2/3] flex-col overflow-hidden p-4 text-white sm:p-5"
          role="img"
          style={{ background: movie.poster }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-3 rounded-xl border border-white/25"
          />
          <span className="relative text-[10px] font-semibold tracking-[0.24em] text-white/85">
            FRAME · {movie.year}
          </span>
          <div className="relative mt-auto">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-white/80">
              {translateGenre(movie.genres[0])}
            </p>
            <p className="mt-2 text-xl font-bold leading-tight drop-shadow sm:text-2xl">
              {title}
            </p>
          </div>
          <span className="absolute right-6 top-6 rounded-full bg-slate-950/60 px-3 py-1 text-xs font-bold">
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
    </article>
  )
}

export default MovieCard
