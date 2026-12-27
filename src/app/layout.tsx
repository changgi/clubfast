import type { Metadata, Viewport } from "next";
import "./globals.css";

const APP_URL = process.env.NEXT_PUBLIC_APP_URL ?? "https://clubfast.vercel.app";
const TITLE = "clubfast — 20명이 모이면 열려요";
const DESCRIPTION =
  "수요를 먼저 확인하고 여는 모임·클래스 마켓플레이스. 20명이 모이면 오픈이 확정되고, 정원 7~15명의 시즌 클럽으로 시작합니다.";

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: {
    default: TITLE,
    template: "%s · clubfast",
  },
  description: DESCRIPTION,
  applicationName: "clubfast",
  authors: [{ name: "changgi" }],
  creator: "changgi",
  keywords: ["모임", "클래스", "마켓플레이스", "프리오더", "시즌제", "meetup", "class marketplace", "Polar.sh"],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: APP_URL,
    siteName: "clubfast",
    title: TITLE,
    description: DESCRIPTION,
    locale: "ko_KR",
    alternateLocale: ["en_US"],
    images: [
      {
        url: `${APP_URL}/og.png`,
        width: 1200,
        height: 630,
        alt: "clubfast — 20명이 모이면 열려요",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    creator: "@songchanggi9",
    images: [`${APP_URL}/og.png`],
  },
  robots: {
    index: true,
    follow: true,
  },
  manifest: "/manifest.webmanifest",
  appleWebApp: {
    capable: true,
    title: "clubfast",
    statusBarStyle: "default",
  },
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  icons: {
    icon: [
      { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    shortcut: "/favicon.ico",
  },
  other: {
    "apple-mobile-web-app-capable": "yes",
  },
};

export const viewport: Viewport = {
  themeColor: "#F4EFE5",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  interactiveWidget: "resizes-content",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ko">
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <style
          dangerouslySetInnerHTML={{
            __html:
              "@media (prefers-reduced-motion: reduce){html{scroll-behavior:auto}*,*::before,*::after{animation-duration:.01ms !important;transition-duration:.01ms !important}}",
          }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[120] focus:rounded-[8px] focus:bg-pine focus:px-4 focus:py-2 focus:text-[13px] focus:text-paper-50"
        >
          본문으로 건너뛰기
        </a>
        {children}
      </body>
    </html>
  );
}
