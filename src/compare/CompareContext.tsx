import { useState } from 'react'
import type { ReactNode } from 'react'
import { CompareContext } from './context'
import type { CompareContextValue } from './context'

export function CompareProvider({ children }: { children: ReactNode }) {
  const [selectedMovieIds, setSelectedMovieIds] = useState<number[]>([])

  const value: CompareContextValue = {
    selectedMovieIds,
    toggleMovie: (movieId) => {
      setSelectedMovieIds((currentIds) => {
        if (currentIds.includes(movieId)) {
          return currentIds.filter((currentId) => currentId !== movieId)
        }
        if (currentIds.length >= 4) {
          return currentIds
        }
        return [...currentIds, movieId]
      })
    },
    removeMovie: (movieId) => {
      setSelectedMovieIds((currentIds) =>
        currentIds.filter((currentId) => currentId !== movieId),
      )
    },
    clearComparison: () => setSelectedMovieIds([]),
  }

  return (
    <CompareContext.Provider value={value}>
      {children}
    </CompareContext.Provider>
  )
}
