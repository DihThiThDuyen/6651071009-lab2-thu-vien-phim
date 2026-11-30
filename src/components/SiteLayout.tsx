import { NavLink, Outlet } from 'react-router-dom'

function SiteLayout() {
  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-dark ${
      isActive
        ? 'bg-emerald-50 text-emerald-dark'
        : 'text-slate-700 hover:bg-slate-100 hover:text-emerald-dark'
    }`

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4">
          <NavLink
            aria-label="Thư viện phim - Trang chủ"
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
                THƯ VIỆN PHIM
              </span>
            </span>
          </NavLink>

          <nav aria-label="Điều hướng chính" className="flex items-center gap-2">
            <NavLink className={navLinkClass} end to="/">
              Phim
            </NavLink>
            <NavLink className={navLinkClass} to="/compare">
              So sánh
            </NavLink>
          </nav>
        </div>
      </header>

      <Outlet />

      <footer className="mt-auto border-t border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 py-5 text-sm text-slate-600">
          Thư viện phim · Khám phá những câu chuyện đáng xem.
        </div>
      </footer>
    </div>
  )
}

export default SiteLayout
