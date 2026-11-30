import { Link } from 'react-router-dom'
import { useLanguage } from '../i18n/useLanguage'

function NotFoundPage() {
  const { copy } = useLanguage()

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl flex-col items-start justify-center p-6">
      <p className="text-sm font-bold uppercase tracking-wide text-emerald-dark">
        {copy.notFoundEyebrow}
      </p>
      <h1 className="mt-2 text-3xl font-bold">{copy.notFoundHeading}</h1>
      <p className="mt-3 text-slate-600">
        {copy.notFoundDescription}
      </p>
      <Link className="mt-6 text-emerald-dark underline" to="/">
        {copy.goHome}
      </Link>
    </main>
  )
}

export default NotFoundPage
