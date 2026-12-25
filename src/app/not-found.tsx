import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="wrap flex min-h-[60vh] flex-col justify-center py-20">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-[40px] leading-tight">페이지를 찾을 수 없습니다</h1>
      <p className="mt-3 text-[15px] text-ink-soft">주소를 다시 확인해 주세요.</p>
      <div className="mt-8">
        <Link href="/" className="btn-primary">
          홈으로
        </Link>
      </div>
    </main>
  );
}
