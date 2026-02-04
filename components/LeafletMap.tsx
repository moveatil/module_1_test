'use client';

import { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import { Post } from '@/lib/types';
import PostModal from './PostModal';
import PostCreateModal from './PostCreateModal';
import 'leaflet/dist/leaflet.css';

interface MapProps {
  posts: Post[];
  onCreatePost: (content: string, author: string, lat: number, lng: number) => void;
}

// 게시물 마커 아이콘 생성
const createPostIcon = (post: Post) => {
  return L.divIcon({
    html: `
      <div style="
        position: relative;
        background: white;
        border: 3px solid #3b82f6;
        border-radius: 12px;
        padding: 8px 12px;
        box-shadow: 0 4px 6px rgba(0,0,0,0.3);
        cursor: pointer;
        min-width: 160px;
        animation: bounce 2s infinite;
      ">
        <div style="display: flex; align-items: center; gap: 6px;">
          <div style="
            width: 24px;
            height: 24px;
            background: linear-gradient(135deg, #3b82f6, #8b5cf6);
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: white;
            font-weight: bold;
            font-size: 11px;
            flex-shrink: 0;
          ">${post.author[0]}</div>
          <div style="flex: 1; min-width: 0;">
            <div style="font-size: 10px; font-weight: bold; color: #1f2937; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${post.author}</div>
            <div style="font-size: 9px; color: #6b7280; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;">${post.content}</div>
          </div>
        </div>
        <div style="
          position: absolute;
          bottom: -8px;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 0;
          border-left: 8px solid transparent;
          border-right: 8px solid transparent;
          border-top: 8px solid white;
        "></div>
      </div>
      <style>
        @keyframes bounce {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-10px); }
        }
      </style>
    `,
    className: 'custom-marker',
    iconSize: [180, 60],
    iconAnchor: [90, 68],
  });
};

// 점진적으로 마커 표시하는 컴포넌트
function AnimatedMarkers({ posts, onPostClick }: { posts: Post[], onPostClick: (post: Post) => void }) {
  const [visiblePosts, setVisiblePosts] = useState<Post[]>([]);
  const [prevPostsLength, setPrevPostsLength] = useState(0);

  useEffect(() => {
    // 새로운 게시물만 추가
    if (posts.length > prevPostsLength) {
      const newPosts = posts.slice(prevPostsLength);
      const timeouts: NodeJS.Timeout[] = [];

      newPosts.forEach((post, index) => {
        const timeout = setTimeout(() => {
          setVisiblePosts(prev => {
            // 중복 확인
            if (prev.some(p => p.id === post.id)) {
              return prev;
            }
            return [...prev, post];
          });
        }, index * 800);
        timeouts.push(timeout);
      });

      setPrevPostsLength(posts.length);

      // cleanup
      return () => {
        timeouts.forEach(timeout => clearTimeout(timeout));
      };
    }
  }, [posts, prevPostsLength]);

  return (
    <>
      {visiblePosts.map((post) => (
        <Marker
          key={post.id}
          position={[post.latitude, post.longitude]}
          icon={createPostIcon(post)}
          eventHandlers={{
            click: (e) => {
              console.log('Marker clicked:', post.id);
              onPostClick(post);
            },
          }}
        />
      ))}
    </>
  );
}

// 지도 클릭 핸들러 컴포넌트
function MapClickHandler({ onLocationSelect }: { onLocationSelect: (lat: number, lng: number) => void }) {
  useMapEvents({
    click: (e) => {
      onLocationSelect(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
}

export default function LeafletMap({ posts, onCreatePost }: MapProps) {
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [mounted, setMounted] = useState(false);
  const [isCreateMode, setIsCreateMode] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [tempMarker, setTempMarker] = useState<{ lat: number; lng: number } | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const handleLocationSelect = (lat: number, lng: number) => {
    if (isCreateMode) {
      setSelectedLocation({ lat, lng });
      setTempMarker({ lat, lng });
      setIsCreateModalOpen(true);
      setIsCreateMode(false);
    }
  };

  const handleCreatePost = (content: string, author: string) => {
    if (selectedLocation) {
      onCreatePost(content, author, selectedLocation.lat, selectedLocation.lng);
      setSelectedLocation(null);
      setTempMarker(null);
    }
  };

  const handleCancelCreate = () => {
    setIsCreateModalOpen(false);
    setSelectedLocation(null);
    setTempMarker(null);
    setIsCreateMode(false);
  };

  if (!mounted) {
    return (
      <div className="w-full h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="text-4xl mb-4">🗺️</div>
          <p className="text-gray-600">지도 로딩중...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-screen">
      <MapContainer
        center={[37.5665, 126.9780]}
        zoom={13}
        style={{ height: '100%', width: '100%' }}
        zoomControl={false}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <AnimatedMarkers posts={posts} onPostClick={setSelectedPost} />
        <MapClickHandler onLocationSelect={handleLocationSelect} />

        {/* 임시 위치 마커 */}
        {tempMarker && (
          <Marker
            position={[tempMarker.lat, tempMarker.lng]}
            icon={L.divIcon({
              html: '<div style="width: 30px; height: 30px; background: #ef4444; border: 3px solid white; border-radius: 50%; box-shadow: 0 2px 8px rgba(0,0,0,0.3);"></div>',
              iconSize: [30, 30],
              iconAnchor: [15, 15],
            })}
          />
        )}
      </MapContainer>

      {/* 상단 헤더 */}
      <div className="absolute top-4 left-4 z-[1000]">
        <div className="bg-white rounded-lg shadow-lg px-6 py-3">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
            서울 지도 SNS
          </h1>
          <p className="text-sm text-gray-500 mt-1">실시간 게시물 {posts.length}개</p>
        </div>
      </div>

      {/* 확대/축소 컨트롤 */}
      <div className="absolute top-4 right-4 z-[1000] flex flex-col gap-2">
        <button
          className="w-10 h-10 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors flex items-center justify-center text-xl font-bold"
          onClick={() => {
            const map = document.querySelector('.leaflet-container') as any;
            if (map && map._leaflet_map) {
              map._leaflet_map.zoomIn();
            }
          }}
        >
          +
        </button>
        <button
          className="w-10 h-10 bg-white rounded-lg shadow-lg hover:bg-gray-50 transition-colors flex items-center justify-center text-xl font-bold"
          onClick={() => {
            const map = document.querySelector('.leaflet-container') as any;
            if (map && map._leaflet_map) {
              map._leaflet_map.zoomOut();
            }
          }}
        >
          −
        </button>
      </div>

      {/* 게시물 작성 버튼 */}
      <button
        onClick={() => setIsCreateMode(!isCreateMode)}
        className={`absolute bottom-6 right-6 z-[1000] w-16 h-16 rounded-full shadow-2xl flex items-center justify-center text-3xl transition-all ${
          isCreateMode
            ? 'bg-red-500 hover:bg-red-600 rotate-45'
            : 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700'
        }`}
        title={isCreateMode ? '취소' : '게시물 작성'}
      >
        <span className="text-white">+</span>
      </button>

      {/* 안내 메시지 */}
      {isCreateMode && (
        <div className="absolute bottom-24 right-6 z-[1000] bg-blue-600 text-white rounded-lg px-4 py-2 text-sm shadow-lg animate-bounce">
          지도를 클릭하여 위치를 선택하세요! 📍
        </div>
      )}

      {!isCreateMode && (
        <div className="absolute bottom-4 left-4 z-[1000] bg-white border border-gray-200 rounded-lg px-4 py-2 text-sm text-gray-700 max-w-sm shadow-lg">
          <p className="font-semibold">🗺️ OpenStreetMap 사용중</p>
          <p className="mt-1 text-xs text-gray-600">무료 오픈소스 지도 • API 키 불필요</p>
        </div>
      )}

      {/* 게시물 상세 모달 */}
      <PostModal post={selectedPost} onClose={() => setSelectedPost(null)} />

      {/* 게시물 작성 모달 */}
      <PostCreateModal
        isOpen={isCreateModalOpen}
        onClose={handleCancelCreate}
        onSubmit={handleCreatePost}
        location={selectedLocation}
      />
    </div>
  );
}
