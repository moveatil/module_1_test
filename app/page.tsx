'use client';

import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { mockPosts, generateRandomPost } from '@/lib/mock-posts';
import { Post } from '@/lib/types';

// Leaflet은 SSR을 지원하지 않으므로 dynamic import 사용
const LeafletMap = dynamic(() => import('@/components/LeafletMap'), {
  ssr: false,
  loading: () => (
    <div className="w-full h-screen flex items-center justify-center bg-gray-100">
      <div className="text-center">
        <div className="text-4xl mb-4">🗺️</div>
        <p className="text-gray-600">지도 로딩중...</p>
      </div>
    </div>
  ),
});

export default function Home() {
  const [posts, setPosts] = useState<Post[]>(mockPosts);

  // 실시간 게시물 시뮬레이션 (5초마다 새 게시물 추가)
  useEffect(() => {
    const interval = setInterval(() => {
      const newPost = generateRandomPost();
      setPosts(prev => [...prev, newPost]);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // 새 게시물 생성 핸들러
  const handleCreatePost = (content: string, author: string, lat: number, lng: number) => {
    const newPost: Post = {
      id: `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      content,
      author,
      latitude: lat,
      longitude: lng,
      timestamp: new Date(),
      likes: 0,
    };
    setPosts(prev => [...prev, newPost]);
  };

  return (
    <main className="w-full h-screen">
      <LeafletMap posts={posts} onCreatePost={handleCreatePost} />
    </main>
  );
}
