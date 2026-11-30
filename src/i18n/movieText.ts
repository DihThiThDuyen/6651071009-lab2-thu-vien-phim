import type { Movie } from '../data/types'
import type { Language } from './translations'

export function getMovieTitle(movie: Movie, language: Language): string {
  return language === 'vi' ? movie.titleVi : movie.title
}

export function getMovieOverview(movie: Movie, language: Language): string {
  return language === 'vi' ? movie.overviewVi : movie.overview
}
