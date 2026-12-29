# clubfast — 모임·클래스 마켓플레이스 (쉽패스트 · 동행클럽형)

수요를 먼저 확인하고 여는 모임·클래스 마켓플레이스입니다. `20명이 모이면 열려요` 프리오더로 수요를 검증하고,
목표 인원에 닿으면 오픈이 확정되어 정원 7~15명의 시즌 클럽(3개월·4회차 ₩243,000)으로 시작합니다.
원데이 이벤트(₩39,000)와 멤버 소모임, 모임장 모집(양면 플랫폼)까지 한 앱에 들어 있습니다.

- **Live**: https://clubfast.vercel.app
- **Repo**: https://github.com/changgi/clubfast
- **Stack**: Next.js 16 (App Router · `src/proxy.ts`) · React 19 · Tailwind CSS 3.4 · Supabase Auth/RLS · Polar.sh · Vercel

## 기능

| 기능 | 경로 | 설명 |
| --- | --- | --- |
| 홈 | `/` | 히어로 · 수요 검증 현황 · 프리오더 클럽 · 시즌 클럽 · 원데이 · 멤버 소모임 · 방금 신청한 모임 · 모임장 · 진행 방식 · FAQ (`?lang=en` 영문) |
| 클럽 상세 | `/clubs/[slug]` | 커리큘럼 4회차 · 결과물 · 대상 · 멤버 직군 · 모임장 Q&A · 10분 웰컴 숏터뷰 · 신청/알림 폼 |
| 원데이·소모임 | `/events` | 원데이 티켓 신청 · 멤버 소모임 안내 |
| 모임장 모집 | `/host` | 모임장 신청 플로우(접수 → 수요 검증 → 오픈 → 정산) |
| 내 신청 | `/me` | 매직링크 로그인 후 시즌 신청·알림·티켓 내역 (RLS: 본인 이메일만) |
| 로그인 | `/login` | Supabase 매직링크 |

### API

| 메서드 | 경로 | 하는 일 |
| --- | --- | --- |
| POST | `/api/preorder` | `club_preorder` RPC — 알림 신청(중복 멱등), 20명 도달 시 `preorder_confirmed_at` 자동 기록 |
| POST | `/api/apply` | `club_apply` RPC — 좌석 잠금(`for update`) 후 신청 저장, 정원 초과 `sold_out` |
| POST | `/api/event-order` | `club_event_order` RPC — 원데이 티켓 예약 |
| POST | `/api/host` | 모임장 신청 저장 |
| POST | `/api/checkout` | Polar 체크아웃 생성 (`season` / `oneday`), metadata에 `application_id`·`order_id` |
| POST | `/api/webhook/polar` | Standard-Webhooks HMAC 검증 → `club_polar_events` 멱등 → `order.paid` 확정 |
| GET | `/api/feed` | `club_recent_applications` RPC — 마스킹된 이름만 (이메일 없음) |
| GET | `/api/health` | 상태·환경변수 설정 여부 |

## 개발

```bash
npm install
cp .env.example .env.local   # 값을 채웁니다
npm run dev                  # http://localhost:3000
npm test                     # vitest 36개
npm run lint && npm run typecheck
npm run build
```

Supabase migration: `supabase/migrations/0001_clubfast_init.sql` → `0002_clubfast_seed.sql` (순서대로 실행).
자세한 재현 절차는 `../REPRODUCE_CLUBFAST.md`를 봅니다.

## 데이터 격리

공용 Supabase 프로젝트(`shipfast-ai`)에 `club_` 접두어 테이블 7개만 만듭니다: `club_clubs` · `club_events` ·
`club_preorders` · `club_applications` · `club_event_orders` · `club_hosts` · `club_polar_events`.
모든 테이블 RLS ON, 공개 읽기는 `club_clubs`·`club_events`만, 쓰기는 서비스 롤 서버 라우트에서만 일어납니다.

## 🛡️ 보안 방어 계층 (Firewall Map+ v5.0.0)

[Firewall Map+](https://changgi.github.io/opnsense-firewall-map-plus/) 전 조직 보안 관제와 짝을 이루는 애플리케이션 방어선입니다. `src/proxy.ts`(Next.js 16 proxy)와 `next.config.ts` 가 `src/lib/security/defense.ts` 를 함께 씁니다.

- **보안 헤더 8종** — `Strict-Transport-Security`(max-age=63072000; includeSubDomains; preload) · `Content-Security-Policy`(frame-ancestors 'none') · `X-Frame-Options: DENY` · `X-Content-Type-Options: nosniff` · `Referrer-Policy` · `Permissions-Policy` · `Cross-Origin-Opener-Policy` · `X-DNS-Prefetch-Control`, `poweredByHeader: false`
- **스캐너·공격 차단 8규칙(FMD-01~FMD-08)** — `/.env`·`/.git`·`/wp-login.php`·`*.php`·경로 순회·SQLi/XSS 프로브·민감 백업 파일·스캐너 User-Agent → `403` JSON, 같은 출처가 60초에 30회를 넘으면 `429` + `Retry-After`
- **상태 엔드포인트** — `GET /api/security/status` (적용 헤더·규칙·차단 집계, 비밀값 없음)
- **회귀 시험** — `src/lib/security/defense.test.ts` (14검사)

## 게이트 (자기시험 · 문서 수치)

`.github/workflows/ci.yml` — push·PR `main` 마다 lint·typecheck·test·build 뒤 두 게이트 단계를 돌립니다(Node 22 · Python 3.12).

- 게이트 자기시험 — `python3 scripts/gate_selftest.py`: 코드에 결함을 넣어 `npm test`(vitest 4파일 36검사)가 실제로 0이 아닌 코드로 멈추는지 5케이스(깨끗한 상태 + Polar 체크아웃 URL 허용 목록 제거 · 프리오더 목표 경계 제거 · Polar 웹훅 재전송 창 제거 · 공개 피드 이름 가림 제거)
- 문서–코드 수치 동기화 — `python3 scripts/verify_doc_sync.py --gate`: README.md 의 수치를 저장소 실물과 대조 — Vitest **36**검사 · 프리오더 목표 **20**명 · 시즌 클럽 **₩243,000** · 원데이 **₩39,000** · 정원 **7~15**명 · `club_` 테이블 **7**개 · 마이그레이션 **2**개
