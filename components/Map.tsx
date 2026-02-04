'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { Post } from '@/lib/types';
import PostPopup from './PostPopup';
import PostModal from './PostModal';

interface MapProps {
  posts: Post[];
}

export default function Map({ posts }: MapProps) {
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [visiblePosts, setVisiblePosts] = useState<Post[]>([]);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });

  // 게시물을 하나씩 나타나게 하는 효과
  useEffect(() => {
    setVisiblePosts([]);
    posts.forEach((post, index) => {
      setTimeout(() => {
        setVisiblePosts(prev => [...prev, post]);
      }, index * 800);
    });
  }, [posts]);

  // 좌표를 화면 위치로 변환
  const coordToPixel = useCallback((lat: number, lng: number) => {
    const seoulCenterLat = 37.5665;
    const seoulCenterLng = 126.9780;

    const x = ((lng - seoulCenterLng) * 8000 * zoom) + pan.x;
    const y = ((seoulCenterLat - lat) * 8000 * zoom) + pan.y;

    return { x, y };
  }, [zoom, pan]);

  // 확대
  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev * 1.3, 4));
  };

  // 축소
  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev / 1.3, 0.5));
  };

  // 마우스 드래그로 지도 이동
  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX - pan.x, y: e.clientY - pan.y });
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) {
      setPan({
        x: e.clientX - dragStart.x,
        y: e.clientY - dragStart.y,
      });
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  return (
    <div
      className="relative w-full h-screen overflow-hidden select-none"
      onMouseDown={handleMouseDown}
      onMouseMove={handleMouseMove}
      onMouseUp={handleMouseUp}
      onMouseLeave={handleMouseUp}
      style={{ cursor: isDragging ? 'grabbing' : 'grab' }}
    >
      {/* 가상 지도 배경 */}
      <div
        ref={mapContainerRef}
        className="absolute inset-0 transition-transform duration-100"
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: 'center center',
        }}
      >
        {/* 배경 그라디언트 */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-100 via-blue-50 to-green-50" />

        {/* 격자 패턴 */}
        <svg className="absolute inset-0 w-full h-full" style={{ transform: `translate(${pan.x}px, ${pan.y}px)` }}>
          <defs>
            <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse">
              <path d="M 50 0 L 0 0 0 50" fill="none" stroke="#e2e8f0" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />

          {/* 주요 도로 */}
          <line x1="20%" y1="0" x2="20%" y2="100%" stroke="#94a3b8" strokeWidth="3" opacity="0.6" />
          <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#94a3b8" strokeWidth="4" opacity="0.7" />
          <line x1="80%" y1="0" x2="80%" y2="100%" stroke="#94a3b8" strokeWidth="3" opacity="0.6" />
          <line x1="0" y1="25%" x2="100%" y2="25%" stroke="#94a3b8" strokeWidth="3" opacity="0.6" />
          <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#94a3b8" strokeWidth="4" opacity="0.7" />
          <line x1="0" y1="75%" x2="100%" y2="75%" stroke="#94a3b8" strokeWidth="3" opacity="0.6" />
        </svg>

        {/* 서울 지역 아이콘들 */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{ transform: `translate(${pan.x}px, ${pan.y}px)` }}
        >
          {/* 강남 */}
          <div className="absolute" style={{ left: '60%', top: '65%' }}>
            <div className="bg-blue-200 rounded-full w-3 h-3" />
            <span className="text-xs text-gray-600 ml-1">강남</span>
          </div>
          {/* 홍대 */}
          <div className="absolute" style={{ left: '35%', top: '45%' }}>
            <div className="bg-purple-200 rounded-full w-3 h-3" />
            <span className="text-xs text-gray-600 ml-1">홍대</span>
          </div>
          {/* 남산 */}
          <div className="absolute" style={{ left: '50%', top: '55%' }}>
            <div className="bg-green-200 rounded-full w-3 h-3" />
            <span className="text-xs text-gray-600 ml-1">남산</span>
          </div>
          {/* 광화문 */}
          <div className="absolute" style={{ left: '48%', top: '40%' }}>
            <div className="bg-yellow-200 rounded-full w-3 h-3" />
            <span className="text-xs text-gray-600 ml-1">광화문</span>
          </div>
          {/* 이태원 */}
          <div className="absolute" style={{ left: '52%', top: '62%' }}>
            <div className="bg-red-200 rounded-full w-3 h-3" />
            <span className="text-xs text-gray-600 ml-1">이태원</span>
          </div>
        </div>

        {/* 중앙 마크 */}
        <div
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none"
          style={{ transform: `translate(calc(-50% + ${pan.x}px), calc(-50% + ${pan.y}px))` }}
        >
          <div className="text-center opacity-10">
            <div className="text-8xl font-bold text-gray-800">서울</div>
            <div className="text-4xl text-gray-600">SEOUL</div>
          </div>
        </div>
      </div>

      {/* 게시물 팝업들 */}
      <div className="absolute inset-0 pointer-events-none">
        {visiblePosts.map((post) => {
          const { x, y } = coordToPixel(post.latitude, post.longitude);
          const viewportX = window.innerWidth / 2 + x;
          const viewportY = window.innerHeight / 2 + y;

          return (
            <div
              key={post.id}
              className="pointer-events-auto"
              style={{
                position: 'absolute',
                left: `${viewportX}px`,
                top: `${viewportY}px`,
                transform: 'translate(-50%, -50%)',
              }}
            >
              <PostPopup
                post={post}
                onClick={() => setSelectedPost(post)}
              />
            </div>
          );
        })}
      </div>

      {/* 지도 컨트롤 */}
      <div className="absolute top-4 right-4 flex flex-col gap-2 z-20">
        <button
          onClick={handleZoomIn}
          className="w-10 h-10 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors flex items-center justify-center text-xl font-bold"
        >
          +
        </button>
        <button
          onClick={handleZoomOut}
          className="w-10 h-10 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors flex items-center justify-center text-xl font-bold"
        >
          −
        </button>
        <button
          onClick={() => { setZoom(1); setPan({ x: 0, y: 0 }); }}
          className="w-10 h-10 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors flex items-center justify-center text-lg"
          title="초기화"
        >
          ⌂
        </button>
      </div>

      {/* 상단 헤더 */}
      <div className="absolute top-4 left-4 z-20">
        <div className="bg-white rounded-lg shadow-lg px-6 py-3">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            서울 지도 SNS
          </h1>
          <p className="text-sm text-gray-500 mt-1">실시간 게시물 {visiblePosts.length}개</p>
        </div>
      </div>

      {/* 게시물 상세 모달 */}
      <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />

      {/* 안내 */}
      <div className="absolute bottom-4 left-4 bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-700 max-w-sm shadow-lg">
        <p className="font-semibold">🗺️ 가상 지도 모드</p>
        <p className="mt-1 text-xs text-gray-600">마우스 드래그로 지도 이동 | +/- 버튼으로 확대/축소</p>
      </div>
    </div>
  );
}
