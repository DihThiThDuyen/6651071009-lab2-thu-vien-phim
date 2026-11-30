export interface Movie {
  id: number
  title: string
  titleVi: string
  year: number
  genres: string[]
  rating: number
  runtime: number
  director: string
  cast: string[]
  overview: string
  overviewVi: string
  poster: string
  posterAlt: {
    en: string
    vi: string
  }
}
