import { Link, useParams } from 'react-router-dom'
import { movies } from '../data/movies'

function DetailPage() {
  const { id } = useParams()
  const movie = movies.find((item) => item.id === Number(id))

  if (!movie) {
    return (
      <main className="mx-auto min-h-screen max-w-3xl p-6">
        <h1 className="text-3xl font-bold">Không tìm thấy phim</h1>
        <Link className="mt-4 inline-block text-emerald-dark underline" to="/">
          Quay lại danh sách
        </Link>
      </main>
    )
  }

  return (
    <main className="mx-auto min-h-screen max-w-3xl p-6">
      <Link className="text-emerald-dark underline" to="/">
        ← Danh sách phim
      </Link>
      <article className="mt-8">
        <h1 className="text-3xl font-bold">{movie.title}</h1>
        <p className="mt-2 text-slate-600">
          {movie.year} · {movie.runtime} phút · IMDb {movie.rating}
        </p>
        <p className="mt-4">{movie.overview}</p>
        <dl className="mt-6 grid gap-3">
          <div>
            <dt className="font-semibold">Đạo diễn</dt>
            <dd>{movie.director}</dd>
          </div>
          <div>
            <dt className="font-semibold">Thể loại</dt>
            <dd>{movie.genres.join(', ')}</dd>
          </div>
          <div>
            <dt className="font-semibold">Diễn viên</dt>
            <dd>{movie.cast.join(', ')}</dd>
          </div>
        </dl>
      </article>
    </main>
  )
}

export default DetailPage
