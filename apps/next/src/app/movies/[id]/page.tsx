import { notFound } from 'next/navigation';
import Link from 'next/link';
import { getMovieDetails, getPopularMovies, getImageUrl } from '@/lib/tmdb';
import { Metadata } from 'next';

// 1時間ごとに再検証（ISR）
export const revalidate = 3600;

// 動的パラメータの扱い方を指定
export const dynamicParams = true; // 事前生成されていないパスも許可

// 静的生成するパスを定義
export async function generateStaticParams() {
  try {
    // 人気映画TOP10を取得
    const popularMovies = await getPopularMovies();
    
    // 上位10件のIDを返す
    return popularMovies.results
      .slice(0, 10)
      .map((movie) => ({
        id: movie.id.toString(),
      }));
  } catch (error) {
    console.error('静的パラメータ生成エラー:', error);
    return [];
  }
}

// メタデータを動的に生成
export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  try {
    const movie = await getMovieDetails(params.id);
    
    return {
      title: `${movie.title} - ムービーコレクション`,
      description: movie.overview || `${movie.title}の詳細情報`,
      openGraph: {
        title: movie.title,
        description: movie.overview,
        images: [
          {
            url: getImageUrl(movie.poster_path, 'original'),
            width: 1200,
            height: 1800,
            alt: movie.title,
          },
        ],
      },
      twitter: {
        card: 'summary_large_image',
        title: movie.title,
        description: movie.overview,
        images: [getImageUrl(movie.poster_path, 'original')],
      },
    };
  } catch (error) {
    return {
      title: '映画詳細 - ムービーコレクション',
      description: '映画の詳細情報を表示します',
    };
  }
}

// ページコンポーネント
export default async function MovieDetailPage({
  params,
}: {
  params: { id: string };
}) {
  try {
    const movie = await getMovieDetails(params.id);
    
    return (
      <div className="container mx-auto py-8 px-4">
        <Link 
          href="/" 
          className="inline-flex items-center text-blue-500 hover:text-blue-700 mb-6"
        >
          ← 一覧に戻る
        </Link>
        
        {/* 背景画像 */}
        {movie.backdrop_path && (
          <div 
            className="relative h-96 rounded-xl overflow-hidden mb-8"
            style={{
              backgroundImage: `url(${getImageUrl(movie.backdrop_path, 'original')})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <div className="absolute inset-0 bg-black bg-opacity-50" />
            <div className="absolute bottom-0 left-0 p-8">
              <h1 className="text-4xl font-bold text-white mb-2">
                {movie.title}
              </h1>
              {movie.tagline && (
                <p className="text-xl text-gray-200">{movie.tagline}</p>
              )}
            </div>
          </div>
        )}
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* ポスター */}
          <div className="md:col-span-1">
            <img
              src={getImageUrl(movie.poster_path)}
              alt={movie.title}
              className="w-full rounded-lg shadow-lg"
            />
          </div>
          
          {/* 詳細情報 */}
          <div className="md:col-span-2">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h2 className="text-2xl font-bold mb-4">作品情報</h2>
              
              <div className="space-y-3">
                <div>
                  <span className="font-semibold">公開日：</span>
                  {new Date(movie.release_date).toLocaleDateString('ja-JP')}
                </div>
                
                <div>
                  <span className="font-semibold">上映時間：</span>
                  {movie.runtime}分
                </div>
                
                <div>
                  <span className="font-semibold">評価：</span>
                  <span className="text-yellow-500">
                    ⭐ {movie.vote_average.toFixed(1)}/10
                  </span>
                </div>
                
                <div>
                  <span className="font-semibold">ジャンル：</span>
                  {movie.genres.map(g => g.name).join('、')}
                </div>
              </div>
              
              <h3 className="text-xl font-bold mt-6 mb-3">あらすじ</h3>
              <p className="text-gray-700 leading-relaxed">
                {movie.overview || 'あらすじ情報がありません。'}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  } catch (error) {
    notFound();
  }
}
