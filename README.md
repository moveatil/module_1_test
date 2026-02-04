# 서울 지도 SNS

가상 지도 기반 위치 기반 소셜 네트워크 서비스 (샘플 프로젝트)

## 🚀 시작하기

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:3000 접속

## ✨ 주요 기능

- ✅ **실제 지도**: OpenStreetMap 기반 실제 서울 지도
- ✅ **API 키 불필요**: 완전 무료 오픈소스 지도 서비스
- ✅ **드래그 이동**: 마우스로 지도를 자유롭게 드래그
- ✅ **실시간 게시물**: 위치 기반 게시물이 순차적으로 표시
- ✅ **애니메이션 효과**: Bounce 효과로 게시물 등장
- ✅ **게시물 상세보기**: 마커 클릭 시 모달로 상세 정보 표시
- ✅ **지도 컨트롤**: 확대/축소 버튼
- ✅ **자동 게시물 생성**: 5초마다 새 게시물 추가

## 📁 프로젝트 구조

```
module01/
├── app/
│   ├── page.tsx          # 메인 페이지
│   ├── layout.tsx        # 레이아웃
│   └── globals.css       # 전역 스타일
├── components/
│   ├── LeafletMap.tsx    # OpenStreetMap 지도 컴포넌트
│   ├── PostModal.tsx     # 게시물 상세 모달
│   └── PostPopup.tsx     # 게시물 팝업
└── lib/
    ├── types.ts          # TypeScript 타입 정의
    └── mock-posts.ts     # 더미 데이터
```

## 🔧 기술 스택

- **Next.js 16** - React 프레임워크
- **TypeScript** - 타입 안정성
- **Tailwind CSS** - 스타일링
- **Framer Motion** - 애니메이션
- **Leaflet + OpenStreetMap** - 오픈소스 지도 (API 키 불필요)
- **React Leaflet** - React용 Leaflet 래퍼

## 📝 향후 개선 가능 사항

- [ ] 유료 지도 서비스로 업그레이드 (Naver Maps, Google Maps, Mapbox 등)
- [ ] 사용자 인증 추가
- [ ] 실제 게시물 작성 기능
- [ ] 데이터베이스 연동 (MongoDB/PostgreSQL)
- [ ] 이미지 업로드
- [ ] 댓글 기능
- [ ] 좋아요/공유 기능
- [ ] 검색 및 필터링

## 📮 문의

문제가 있거나 기능 추가가 필요하면 알려주세요!
