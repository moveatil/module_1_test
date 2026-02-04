import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "서울 지도 SNS",
  description: "서울 지역 기반 소셜 네트워크 서비스",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
