import { Link } from 'react-router-dom'

function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center p-6">
      <p className="text-sm font-bold uppercase tracking-wide text-emerald-dark">
        Lỗi 404
      </p>
      <h1 className="mt-2 text-3xl font-bold">Không tìm thấy trang</h1>
      <p className="mt-3 text-slate-600">
        Địa chỉ này không tồn tại trong thư viện phim.
      </p>
      <Link className="mt-6 text-emerald-dark underline" to="/">
        Về trang danh sách
      </Link>
    </main>
  )
}

export default NotFoundPage
