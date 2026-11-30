import { movies } from '../data/movies'
import MovieCard from '../components/MovieCard'
import { useLanguage } from '../i18n/useLanguage'

function ListPage() {
  const { copy } = useLanguage()

  return (
    <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:py-12">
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

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 min-[1025px]:grid-cols-3 min-[1280px]:grid-cols-4">
        {movies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
        ))}
        </div>
      </section>
    </main>
  )
}

export default ListPage
