import { Link } from 'react-router-dom'

function ComparePage() {
  return (
    <main className="mx-auto min-h-screen max-w-5xl p-6">
      <h1 className="text-3xl font-bold">So sánh phim</h1>
      <p className="mt-4 text-slate-600">Chưa có phim nào được chọn để so sánh.</p>
      <Link className="mt-4 inline-block text-emerald-dark underline" to="/">
        Chọn phim từ danh sách
      </Link>
    </main>
  )
}

export default ComparePage
