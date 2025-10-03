import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import Link from 'next/link';

// cookiesを使用することで自動的にSSRになる
export default async function WatchlistPage() {
  const cookieStore = await cookies();
  const userId = cookieStore.get('userId')?.value;
  
  // 未ログインの場合はリダイレクト
  if (!userId) {
    redirect('/login');
  }
  
  // ユーザー固有のウォッチリストを取得（デモ用のダミーデータ）
  const watchlist = await getUserWatchlist(userId);
  
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold mb-8">
        📋 マイウォッチリスト
      </h1>
      
      {/* SSRの説明 */}
      <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
        <p className="text-blue-700">
          👤 {userId}さんのウォッチリスト（サーバーサイドレンダリング）
        </p>
      </div>
      
      {watchlist.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          ウォッチリストに映画がありません
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {watchlist.map((movie) => (
            <div
              key={movie.id}
              className="bg-white rounded-lg shadow-lg p-6"
            >
              <h3 className="font-bold text-lg mb-2">{movie.title}</h3>
              <p className="text-gray-600 mb-4">
                追加日: {new Date(movie.addedAt).toLocaleDateString('ja-JP')}
              </p>
              <div className="flex gap-2">
                <Link
                  href={`/movies/${movie.movieId}`}
                  className="flex-1 bg-blue-500 text-white text-center py-2 rounded hover:bg-blue-600"
                >
                  詳細を見る
                </Link>
                <button className="flex-1 bg-red-500 text-white py-2 rounded hover:bg-red-600">
                  削除
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ダミーのユーザーウォッチリスト取得関数
async function getUserWatchlist(userId: string) {
  // 実際にはデータベースやAPIから取得
  return [
    {
      id: '1',
      userId,
      movieId: '550',
      title: 'ファイト・クラブ',
      addedAt: new Date().toISOString(),
    },
    {
      id: '2',
      userId,
      movieId: '551',
      title: 'ポセイドン・アドベンチャー',
      addedAt: new Date().toISOString(),
    },
  ];
}
