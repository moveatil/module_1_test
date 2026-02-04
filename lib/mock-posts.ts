import { Post } from './types';

// 서울 주요 지역 좌표들
export const SEOUL_CENTER = {
  lat: 37.5665,
  lng: 126.9780
};

export const mockPosts: Post[] = [
  {
    id: 'mock_1',
    content: '강남역에서 맛있는 카페 발견! ☕',
    author: '카페러버',
    latitude: 37.4979,
    longitude: 127.0276,
    timestamp: new Date('2024-01-15T10:30:00'),
    likes: 24,
  },
  {
    id: 'mock_2',
    content: '홍대 거리 공연 너무 좋아요 🎵',
    author: '음악매니아',
    latitude: 37.5563,
    longitude: 126.9245,
    timestamp: new Date('2024-01-15T14:20:00'),
    likes: 45,
  },
  {
    id: 'mock_3',
    content: '남산타워 야경이 정말 아름답네요 🌃',
    author: '여행객',
    latitude: 37.5512,
    longitude: 126.9882,
    timestamp: new Date('2024-01-15T19:45:00'),
    likes: 89,
  },
  {
    id: 'mock_4',
    content: '광화문 광장에서 산책중! 날씨 좋다 ☀️',
    author: '산책러',
    latitude: 37.5760,
    longitude: 126.9769,
    timestamp: new Date('2024-01-15T11:15:00'),
    likes: 32,
  },
  {
    id: 'mock_5',
    content: '이태원 맛집 탐방 중 🍜',
    author: '맛집헌터',
    latitude: 37.5346,
    longitude: 126.9946,
    timestamp: new Date('2024-01-15T12:30:00'),
    likes: 56,
  },
];

let postCounter = 0;

// 새 게시물을 랜덤하게 생성하는 함수 (실시간 효과를 위해)
export function generateRandomPost(): Post {
  const contents = [
    '여기 뷰가 정말 좋네요! 📸',
    '새로운 카페 오픈했어요 ☕',
    '오늘 날씨 최고! ⛅',
    '이 근처 맛집 추천해요 🍽️',
    '산책하기 좋은 곳이에요 🚶',
  ];

  const authors = ['유저A', '유저B', '유저C', '유저D', '유저E'];

  // 서울 중심 기준 반경 0.05도 내 랜덤 좌표
  const randomLat = SEOUL_CENTER.lat + (Math.random() - 0.5) * 0.1;
  const randomLng = SEOUL_CENTER.lng + (Math.random() - 0.5) * 0.1;

  postCounter++;
  return {
    id: `post_${Date.now()}_${postCounter}_${Math.random().toString(36).substr(2, 9)}`,
    content: contents[Math.floor(Math.random() * contents.length)],
    author: authors[Math.floor(Math.random() * authors.length)],
    latitude: randomLat,
    longitude: randomLng,
    timestamp: new Date(),
    likes: Math.floor(Math.random() * 100),
  };
}
