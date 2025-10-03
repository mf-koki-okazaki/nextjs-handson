'use client';

import { useState } from 'react';
import Link from 'next/link';

interface MovieCardProps {
  id: number;
  title: string;
  director: string;
  year: number;
  genre: string;
  rating: number;
  description?: string;
}

export default function MovieCard({
  id,
  title, 
  director, 
  year, 
  genre, 
  rating, 
  description 
}: MovieCardProps) {
  const [showDetails, setShowDetails] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  return (
    <div className="border border-gray-300 rounded-lg p-4 m-4 max-w-sm">
      <h2 className="text-xl font-bold mb-2">{title}</h2>
      <p className="text-gray-600">監督: {director}</p>
      <p className="text-gray-600">公開年: {year}</p>
      <p className="text-gray-600">ジャンル: {genre}</p>
      <p className="text-yellow-500">⭐ 評価: {rating}</p>
      
      {showDetails && description !== undefined && (
        <div className="mt-3 p-3 bg-gray-50 rounded border-l-4 border-blue-500">
          <p className="text-sm text-gray-700">
            <strong>📝 あらすじ:</strong><br />
            {description}
          </p>
        </div>
      )}

      <div className="mt-4 space-x-2">
        <Link 
          href={`/movies/${id}`}
          className="inline-block bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          詳細を見る
        </Link>
        {/* <button 
          onClick={() => setShowDetails(!showDetails)}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          {showDetails ? '詳細を隠す' : '詳細を見る'}
        </button> */}
        
        <button 
          onClick={() => setIsFavorite(!isFavorite)}
          className={`px-4 py-2 rounded ${
            isFavorite 
              ? 'bg-pink-500 text-white hover:bg-pink-600' 
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {isFavorite ? '♡ お気に入り済' : '♡ お気に入り'}
        </button>
      </div>
    </div>
  );
}
