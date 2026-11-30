export type Language = 'vi' | 'en'

const en = {
  documentTitle: 'FRAME | Movie Library',
  brandHome: 'Movie library home',
  brandSubtitle: 'MOVIE LIBRARY',
  primaryNavigation: 'Main navigation',
  navMovies: 'Movies',
  navCompare: 'Compare',
  switchToEnglish: 'Switch to English',
  switchToVietnamese: 'Switch to Vietnamese',
  footer: 'Movie library · Discover stories worth watching.',
  collectionEyebrow: 'A collection for movie lovers',
  heroTitle: 'Stories worth coming back to.',
  heroDescription:
    'Explore well-known films through their details, IMDb ratings, and the stories behind them.',
  moviesInLibrary: '{count} films in the library',
  curatedLabel: 'Curated collection',
  movieListHeading: 'Movie library',
  showingMovies: 'Showing {count} films',
  filtersHeading: 'Filter movies',
  fromValue: 'From',
  toValue: 'To',
  ratingFrom: 'Rating from',
  ratingTo: 'Rating to',
  resetFilters: 'Reset filters',
  invalidYearRange:
    'Enter whole years, and make sure the start year is no later than the end year.',
  invalidRatingRange:
    'Ratings must be between 0 and 10, and the lower rating cannot exceed the upper rating.',
  noMoviesMatch: 'No films match these ranges.',
  posterAlt: 'Illustrative poster for {title}',
  genresLabel: 'Genres',
  runtimeUnit: 'min',
  missingMovieEyebrow: 'No results',
  missingMovieTitle: 'Movie not found',
  missingMovieDescription: 'This film is not in the current library.',
  backToMovies: 'Back to movie list',
  backToList: 'Movie list',
  detailEyebrow: 'Movie details',
  releaseYear: 'Release year',
  runtime: 'Runtime',
  imdbScore: 'IMDb rating',
  director: 'Director',
  cast: 'Cast',
  compareHeading: 'Compare movies',
  compareEmpty: 'No movies have been selected for comparison yet.',
  chooseMovies: 'Choose movies from the library',
  notFoundEyebrow: 'Error 404',
  notFoundHeading: 'Page not found',
  notFoundDescription: 'This address does not exist in the movie library.',
  goHome: 'Back to the movie list',
} as const

const vi: Record<keyof typeof en, string> = {
  documentTitle: 'FRAME | Thư viện phim',
  brandHome: 'Trang chủ thư viện phim',
  brandSubtitle: 'THƯ VIỆN PHIM',
  primaryNavigation: 'Điều hướng chính',
  navMovies: 'Phim',
  navCompare: 'So sánh',
  switchToEnglish: 'Chuyển sang tiếng Anh',
  switchToVietnamese: 'Chuyển sang tiếng Việt',
  footer: 'Thư viện phim · Khám phá những câu chuyện đáng xem.',
  collectionEyebrow: 'Bộ sưu tập dành cho người mê phim',
  heroTitle: 'Những câu chuyện hay luôn đáng để xem lại.',
  heroDescription:
    'Khám phá những bộ phim nổi tiếng qua thông tin, điểm IMDb và câu chuyện phía sau mỗi tác phẩm.',
  moviesInLibrary: '{count} bộ phim trong thư viện',
  curatedLabel: 'Tuyển chọn',
  movieListHeading: 'Danh sách phim',
  showingMovies: 'Đang hiển thị {count} phim',
  filtersHeading: 'Lọc phim',
  fromValue: 'Từ',
  toValue: 'Đến',
  ratingFrom: 'Điểm từ',
  ratingTo: 'Điểm đến',
  resetFilters: 'Đặt lại bộ lọc',
  invalidYearRange:
    'Hãy nhập năm nguyên và đảm bảo năm bắt đầu không lớn hơn năm kết thúc.',
  invalidRatingRange:
    'Điểm phải từ 0 đến 10, và điểm bắt đầu không được lớn hơn điểm kết thúc.',
  noMoviesMatch: 'Không có phim phù hợp với các khoảng đã chọn.',
  posterAlt: 'Poster minh họa cho phim {title}',
  genresLabel: 'Thể loại',
  runtimeUnit: 'phút',
  missingMovieEyebrow: 'Không có kết quả',
  missingMovieTitle: 'Không tìm thấy phim',
  missingMovieDescription: 'Phim này không có trong thư viện hiện tại.',
  backToMovies: 'Về danh sách phim',
  backToList: 'Danh sách phim',
  detailEyebrow: 'Thông tin phim',
  releaseYear: 'Năm phát hành',
  runtime: 'Thời lượng',
  imdbScore: 'Điểm IMDb',
  director: 'Đạo diễn',
  cast: 'Diễn viên',
  compareHeading: 'So sánh phim',
  compareEmpty: 'Chưa có phim nào được chọn để so sánh.',
  chooseMovies: 'Chọn phim từ danh sách',
  notFoundEyebrow: 'Lỗi 404',
  notFoundHeading: 'Không tìm thấy trang',
  notFoundDescription: 'Địa chỉ này không tồn tại trong thư viện phim.',
  goHome: 'Về trang danh sách',
}

export const translations = { en, vi }
export type TranslationDictionary = Record<keyof typeof en, string>
export type TranslationKey = keyof typeof en

const genreTranslations: Record<Language, Record<string, string>> = {
  en: {
    Action: 'Action',
    Adventure: 'Adventure',
    Animation: 'Animation',
    Biography: 'Biography',
    Comedy: 'Comedy',
    Crime: 'Crime',
    Drama: 'Drama',
    Family: 'Family',
    Fantasy: 'Fantasy',
    History: 'History',
    Romance: 'Romance',
    'Sci-Fi': 'Sci-Fi',
    Thriller: 'Thriller',
    War: 'War',
    Western: 'Western',
  },
  vi: {
    Action: 'Hành động',
    Adventure: 'Phiêu lưu',
    Animation: 'Hoạt hình',
    Biography: 'Tiểu sử',
    Comedy: 'Hài',
    Crime: 'Tội phạm',
    Drama: 'Chính kịch',
    Family: 'Gia đình',
    Fantasy: 'Kỳ ảo',
    History: 'Lịch sử',
    Romance: 'Lãng mạn',
    'Sci-Fi': 'Khoa học viễn tưởng',
    Thriller: 'Giật gân',
    War: 'Chiến tranh',
    Western: 'Viễn Tây',
  },
}

export function translateGenre(genre: string, language: Language): string {
  const translation = genreTranslations[language][genre]
  if (!translation) {
    throw new Error(`Missing ${language} translation for genre "${genre}"`)
  }
  return translation
}
