const API_KEY = process.env.TMDB_API_KEY || 'demo_key';
const BASE_URL = 'https://api.themoviedb.org/3';

export interface TMDbMovie {
  id: number;
  title: string;
  overview: string;
  release_date: string;
  vote_average: number;
  poster_path: string;
  backdrop_path: string;
  genres: { id: number; name: string }[];
  runtime: number;
  tagline: string;
}

export interface TMDbMovieList {
  page: number;
  results: TMDbMovie[];
  total_pages: number;
  total_results: number;
}

// 人気映画を取得
export async function getPopularMovies(page = 1): Promise<TMDbMovieList> {
  const response = await fetch(
    `${BASE_URL}/movie/popular?api_key=${API_KEY}&language=ja-JP&page=${page}`
  );
  
  if (!response.ok) {
    throw new Error('映画データの取得に失敗しました');
  }
  
  return response.json();
}

// 映画の詳細を取得
export async function getMovieDetails(id: string): Promise<TMDbMovie> {
  const response = await fetch(
    `${BASE_URL}/movie/${id}?api_key=${API_KEY}&language=ja-JP`
  );
  
  if (!response.ok) {
    throw new Error('映画詳細の取得に失敗しました');
  }
  
  return response.json();
}

// 映画を検索
export async function searchMovies(query: string): Promise<TMDbMovieList> {
  const response = await fetch(
    `${BASE_URL}/search/movie?api_key=${API_KEY}&language=ja-JP&query=${encodeURIComponent(query)}`
  );
  
  if (!response.ok) {
    throw new Error('映画検索に失敗しました');
  }
  
  return response.json();
}

// トレンド映画を取得（SSR用）
export async function getTrendingMovies(timeWindow: 'day' | 'week' = 'day'): Promise<TMDbMovieList> {
  const response = await fetch(
    `${BASE_URL}/trending/movie/${timeWindow}?api_key=${API_KEY}&language=ja-JP`,
    { cache: 'no-store' } // キャッシュを無効化してSSRを強制
  );
  
  if (!response.ok) {
    throw new Error('トレンド映画の取得に失敗しました');
  }
  
  return response.json();
}

// 画像URLを生成
export function getImageUrl(path: string | null, size: 'w200' | 'w500' | 'original' = 'w500'): string {
  if (!path) return '/no-image.png';
  return `https://image.tmdb.org/t/p/${size}${path}`;
}
