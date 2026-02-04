export interface Post {
  id: string;
  content: string;
  author: string;
  latitude: number;
  longitude: number;
  timestamp: Date;
  likes?: number;
  image?: string;
}

export interface MapCenter {
  lat: number;
  lng: number;
}
