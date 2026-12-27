import type { MetadataRoute } from "next";

/**
 * Web app manifest (PWA / iOS "홈 화면에 추가").
 * Served by Next.js at /manifest.webmanifest and linked from every page.
 */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "clubfast — 20명이 모이면 열려요",
    short_name: "clubfast",
    description:
      "수요를 먼저 확인하고 여는 모임·클래스 마켓플레이스. 20명이 모이면 오픈이 확정되고, 정원 7~15명의 시즌 클럽으로 시작합니다.",
    lang: "ko",
    dir: "ltr",
    start_url: "/",
    scope: "/",
    display: "standalone",
    orientation: "portrait-primary",
    background_color: "#F4EFE5",
    theme_color: "#F4EFE5",
    categories: ["education", "social"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
