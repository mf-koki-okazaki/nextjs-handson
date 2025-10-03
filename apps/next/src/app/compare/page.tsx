import { Suspense } from 'react';

// このページ自体はSSG
export default function ComparePage() {
  return (
    <div className="container mx-auto py-8 px-4">
      <h1 className="text-3xl font-bold text-center mb-8">
        レンダリング戦略の比較
      </h1>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* SSG例 */}
        <div className="bg-blue-50 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">📄 SSG（静的生成）</h2>
          <StaticContent />
        </div>
        
        {/* SSR例 */}
        <div className="bg-green-50 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">🔄 SSR（動的生成）</h2>
          <Suspense fallback={<Loading />}>
            <DynamicContent />
          </Suspense>
        </div>
        
        {/* ISR例 */}
        <div className="bg-amber-50 rounded-lg p-6">
          <h2 className="text-xl font-bold mb-4">⚡ ISR（増分静的再生成）</h2>
          <Suspense fallback={<Loading />}>
            <ISRContent />
          </Suspense>
        </div>
      </div>
    </div>
  );
}

// SSG: ビルド時に生成
async function StaticContent() {
  const buildTime = new Date().toLocaleString('ja-JP');
  
  return (
    <div>
      <p className="mb-2">ビルド時に生成されました</p>
      <p className="text-sm text-gray-600">
        ビルド時刻: {buildTime}
      </p>
      <div className="mt-4 p-3 bg-white rounded">
        <p className="text-sm">特徴:</p>
        <ul className="text-sm list-disc list-inside">
          <li>最速</li>
          <li>CDN配信可能</li>
          <li>更新には再ビルドが必要</li>
        </ul>
      </div>
    </div>
  );
}

// SSR: リクエスト時に生成
async function DynamicContent() {
  // force-dynamicの代わりにno-storeを使用
  const response = await fetch('https://worldtimeapi.org/api/timezone/Asia/Tokyo', {
    cache: 'no-store'
  });
  const data = await response.json();
  
  return (
    <div>
      <p className="mb-2">リクエスト時に生成されました</p>
      <p className="text-sm text-gray-600">
        現在時刻: {new Date(data.datetime).toLocaleString('ja-JP')}
      </p>
      <div className="mt-4 p-3 bg-white rounded">
        <p className="text-sm">特徴:</p>
        <ul className="text-sm list-disc list-inside">
          <li>常に最新</li>
          <li>ユーザー固有のコンテンツ</li>
          <li>毎回サーバー処理が必要</li>
        </ul>
      </div>
    </div>
  );
}

// ISR: 定期的に再生成
async function ISRContent() {
  const response = await fetch('https://api.github.com/repos/vercel/next.js', {
    next: { revalidate: 60 } // 60秒ごとに再検証
  });
  const data = await response.json();
  
  return (
    <div>
      <p className="mb-2">60秒ごとに更新されます</p>
      <p className="text-sm text-gray-600">
        Next.js スター数: {data.stargazers_count.toLocaleString()}
      </p>
      <div className="mt-4 p-3 bg-white rounded">
        <p className="text-sm">特徴:</p>
        <ul className="text-sm list-disc list-inside">
          <li>高速＋更新可能</li>
          <li>バックグラウンド更新</li>
          <li>ベストバランス</li>
        </ul>
      </div>
    </div>
  );
}

function Loading() {
  return <div className="animate-pulse bg-gray-200 h-32 rounded"></div>;
}
