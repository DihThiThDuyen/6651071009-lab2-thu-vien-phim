import { Link } from 'react-router-dom'
import { useCompare } from '../compare/useCompare'
import { useLanguage } from '../i18n/useLanguage'

function CompareBar() {
  const { selectedMovieIds, clearComparison } = useCompare()
  const { copy } = useLanguage()
  const selectedCount = selectedMovieIds.length

  if (selectedCount === 0) {
    return null
  }

  const canCompare = selectedCount >= 2
  const status =
    selectedCount === 1
      ? copy.compareNeedOneMore
      : selectedCount === 4
        ? copy.compareMaxReached
        : copy.compareReady

  return (
    <aside
      aria-label={copy.compareBarLabel}
      aria-live="polite"
      className="fixed inset-x-4 bottom-4 z-50 mx-auto flex w-auto max-w-3xl flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-700 bg-slate-950 px-5 py-4 text-white shadow-2xl sm:inset-x-6 sm:flex-nowrap sm:px-6"
    >
      <div>
        <p className="font-bold">
          {copy.compareSelected.replace('{count}', String(selectedCount))}
        </p>
        <p className="mt-1 text-sm text-slate-300">{status}</p>
      </div>
      <div className="flex items-center gap-2">
        <Link
          aria-disabled={!canCompare}
          className={`rounded-lg px-4 py-2.5 text-sm font-bold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
            canCompare
              ? 'bg-emerald-dark text-white hover:bg-[#065f46]'
              : 'cursor-not-allowed bg-slate-700 text-slate-300'
          }`}
          onClick={(event) => {
            if (!canCompare) {
              event.preventDefault()
            }
          }}
          tabIndex={canCompare ? 0 : -1}
          to="/compare"
        >
          {copy.compareButton.replace('{count}', String(selectedCount))}
        </Link>
        <button
          aria-label={copy.clearComparisonList}
          className="grid h-10 w-10 place-items-center rounded-lg border border-slate-600 text-xl text-white hover:bg-slate-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          onClick={clearComparison}
          type="button"
        >
          <span aria-hidden="true">×</span>
        </button>
      </div>
    </aside>
  )
}

export default CompareBar
