import { createContext } from 'react'

export interface CompareContextValue {
  selectedMovieIds: number[]
  toggleMovie: (movieId: number) => void
  removeMovie: (movieId: number) => void
  clearComparison: () => void
}

export const CompareContext = createContext<CompareContextValue | null>(null)
