import { Link } from 'react-router-dom'
import { movies } from '../data/movies'

function ListPage() {
  return (
    <main className="mx-auto min-h-screen w-full max-w-7xl p-6">
      <header className="mb-8 flex items-center justify-between">
        <h1 className="text-3xl font-bold">Thư viện phim</h1>
        <Link className="font-semibold text-emerald-dark underline" to="/compare">
          So sánh
        </Link>
      </header>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {movies.map((movie) => (
          <li key={movie.id} className="rounded-lg border border-slate-200 p-4">
            <Link
              className="font-semibold text-emerald-dark underline"
              to={`/item/${movie.id}`}
            >
              {movie.title}
            </Link>
            <p className="mt-2 text-sm text-slate-600">
              {movie.year} · IMDb {movie.rating}
            </p>
          </li>
        ))}
      </ul>
    </main>
  )
}

export default ListPage
