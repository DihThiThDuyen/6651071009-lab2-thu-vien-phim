import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/useLanguage'

function ComparePage() {
  const { copy } = useLanguage()

  return (
    <main className="mx-auto min-h-screen max-w-5xl p-6">
      <h1 className="text-3xl font-bold">{copy.compareHeading}</h1>
      <p className="mt-4 text-slate-600">{copy.compareEmpty}</p>
      <Link className="mt-4 inline-block text-emerald-dark underline" to="/">
        {copy.chooseMovies}
      </Link>
    </main>
  )
}

export default ComparePage
