import movieData from './data.json'
import type { Movie } from './types'

const posterAssets = import.meta.glob<string>('../assets/posters/*.jpg', {
  eager: true,
  import: 'default',
  query: '?url',
})

export const movies: Movie[] = movieData.map((movie) => {
  const poster = posterAssets[`../assets/${movie.poster}`]

  if (!poster) {
    throw new Error(`Missing local poster asset: ${movie.poster}`)
  }

  return { ...movie, poster }
})
