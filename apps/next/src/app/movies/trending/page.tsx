import Link from 'next/link';
import { getTrendingMovies, getImageUrl } from '@/lib/tmdb';
import { Metadata } from 'next';

// SSRを強制（常に最新データを取得）
export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'トレンド映画 - ムービーコレクション',
  description: '現在トレンドの映画をリアルタイムで表示',
};

interface PageProps {
  searchParams: {
    timeWindow?: 'day' | 'week';
  };
}

export default async function TrendingMoviesPage({ searchParams }: PageProps) {
  const timeWindow = searchParams.timeWindow || 'day';
  
  try {
    // 常に最新のトレンド映画を取得（SSR）
    const trendingMovies = await getTrendingMovies(timeWindow);
    
    return (
      <div className="container mx-auto py-8 px-4">
        <h1 className="text-3xl font-bold text-center mb-8">
          🔥 トレンド映画
        </h1>
        
        {/* 期間切り替えタブ */}
        <div className="flex justify-center gap-4 mb-8">
          <Link
            href="/movies/trending?timeWindow=day"
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              timeWindow === 'day'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            今日のトレンド
          </Link>
          <Link
            href="/movies/trending?timeWindow=week"
            className={`px-6 py-2 rounded-lg font-medium transition-colors ${
              timeWindow === 'week'
                ? 'bg-blue-500 text-white'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
            }`}
          >
            今週のトレンド
          </Link>
        </div>
        
        {/* リアルタイム更新通知 */}
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 mb-6">
          <p className="text-green-700 text-center">
            ⚡ このページはリアルタイムで更新されます（最終更新: {new Date().toLocaleTimeString('ja-JP')}）
          </p>
        </div>
        
        {/* 映画グリッド */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
          {trendingMovies.results.map((movie, index) => (
            <Link
              key={movie.id}
              href={`/movies/${movie.id}`}
              className="group relative"
            >
              {/* トレンドランキング表示 */}
              <div className="absolute top-2 left-2 z-10 bg-red-500 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
                {index + 1}
              </div>
              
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
      </div>
    );
  } catch (error) {
    return (
      <div className="container mx-auto py-8 px-4">
        <div className="text-center">
          <p className="text-red-500">
            トレンド映画の取得に失敗しました。
          </p>
        </div>
      </div>
    );
  }
}
