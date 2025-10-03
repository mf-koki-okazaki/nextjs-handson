import MovieCard from '@/components/MovieCard';
import Link from 'next/link';
import { getPopularMovies, getImageUrl } from '@/lib/tmdb';

// 5分ごとに再検証（ISR）
export const revalidate = 300;

export default async function Home({
  searchParams,
}: {
  searchParams: { page?: string };
}) {
  const currentPage = Number(searchParams.page) || 1;
  
  try {
    // 人気映画を取得（キャッシュされ、5分ごとに更新）
    const movies = await getPopularMovies(currentPage);
    
    return (
      <main className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          🎬 人気の映画
        </h1>
        
        {/* ISRの説明 */}
        <div className="bg-amber-50 border border-amber-200 rounded-lg p-4 mb-6">
          <p className="text-amber-700 text-center">
            ⏱️ このページは5分ごとに自動更新されます（ISR）
          </p>
        </div>
        
        {/* ナビゲーションリンク */}
        <nav className="flex justify-center gap-4 mb-8">
          <Link
            href="/movies/trending"
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            🔥 トレンド映画（SSR）
          </Link>
          <Link
            href="/movies"
            className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600"
          >
            📚 全ての映画（SSG）
          </Link>
        </nav>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {movies.results.map((movie) => (
            <Link
              key={movie.id}
              href={`/movies/${movie.id}`}
              className="group"
            >
              <div className="border border-gray-200 rounded-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                <div className="relative aspect-[2/3]">
                  <img
                    src={getImageUrl(movie.poster_path)}
                    alt={movie.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-opacity duration-300" />
                </div>
                <div className="p-4">
                  <h2 className="font-bold text-lg mb-1 line-clamp-1">
                    {movie.title}
                  </h2>
                  <p className="text-sm text-gray-600 mb-2">
                    {new Date(movie.release_date).getFullYear()}年
                  </p>
                  <p className="text-yellow-500">
                    ⭐ {movie.vote_average.toFixed(1)}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
        
        {/* ページネーション */}
        <div className="flex justify-center gap-2 mt-8">
          {currentPage > 1 && (
            <Link
              href={`/?page=${currentPage - 1}`}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              前のページ
            </Link>
          )}
          
          <span className="px-4 py-2">
            {currentPage} / {movies.total_pages}
          </span>
          
          {currentPage < movies.total_pages && (
            <Link
              href={`/?page=${currentPage + 1}`}
              className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
            >
              次のページ
            </Link>
          )}
        </div>
      </main>
    );
  } catch (error) {
    return (
      <main className="container mx-auto py-8 px-4">
        <div className="text-center">
          <p className="text-red-500">
            映画データの取得に失敗しました。
          </p>
        </div>
      </main>
    );
  }
}
