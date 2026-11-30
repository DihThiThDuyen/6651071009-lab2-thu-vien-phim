import { NavLink, Outlet } from 'react-router-dom'
import CompareBar from './CompareBar'
import { useLanguage } from '../i18n/useLanguage'

function SiteLayout() {
  const { language, toggleLanguage, copy } = useLanguage()
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark ${
      isActive
        ? 'bg-emerald-50 text-emerald-dark'
        : 'text-slate-700 hover:bg-slate-100 hover:text-emerald-dark'
    }`

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <a
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-white focus:px-4 focus:py-3 focus:font-semibold focus:text-emerald-dark focus:shadow-lg"
        href="#main-content"
      >
        {copy.skipToContent}
      </a>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <NavLink
            aria-label={copy.brandHome}
            className="flex items-center gap-3 rounded-md focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-dark"
            to="/"
          >
            <span
              aria-hidden="true"
              className="grid h-10 w-10 place-items-center rounded-lg bg-emerald-dark text-lg font-bold text-white"
            >
              F
            </span>
            <span>
              <span className="block text-lg font-bold leading-tight tracking-wide">
                FRAME
              </span>
              <span className="block text-xs font-medium tracking-widest text-slate-500">
                  {copy.brandSubtitle}
              </span>
            </span>
          </NavLink>

            <nav aria-label={copy.primaryNavigation} className="flex items-center gap-2">
            <NavLink className={navLinkClass} end to="/">
                {copy.navMovies}
            </NavLink>
            <NavLink className={navLinkClass} to="/compare">
                {copy.navCompare}
            </NavLink>
              <button
                aria-label={
                  language === 'vi' ? copy.switchToEnglish : copy.switchToVietnamese
                }
                className="rounded-md border border-slate-300 px-3 py-2 text-sm font-bold text-emerald-dark transition-colors hover:bg-emerald-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark"
                onClick={toggleLanguage}
                type="button"
              >
                {language === 'vi' ? 'EN' : 'VI'}
              </button>
          </nav>
        </div>
      </header>

      <Outlet />
      <CompareBar />

      <footer className="mt-auto border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-5 text-sm text-slate-600">
          {copy.footer}
        </div>
      </footer>
    </div>
  )
}

export default SiteLayout
