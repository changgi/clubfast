# clubfast DESIGN.md — 디자인 규정집

모임·클래스 마켓플레이스 `clubfast`의 색·글꼴·간격·컴포넌트 규칙. 모든 화면은 이 토큰만 씁니다.

## 1. 방향

- **인쇄물 같은 종이 바탕** — 따뜻한 미색 위에 먹색 글씨. 그라데이션·글로우·유리(blur)·이모지 장식 없음.
- **타이포그래피가 그림** — 커버 이미지 대신 serif 숫자·라벨이 있는 타이포 커버(`tone-pine|ink|sand|ember`).
- **위계는 크기·색·굵기로** — 굵기 최대 700, 이탤릭·대문자 자간 라벨 없음.

## 2. 색 토큰

| 토큰 | 값 | 쓰임 |
| --- | --- | --- |
| `paper` | `#F4EFE5` | 본문 배경 |
| `paper-50` | `#FBF8F2` | 카드·입력창 표면 |
| `paper-200` | `#EAE3D4` | 호버·푸터 표면 |
| `paper-300` | `#DCD3C0` | 진행 바 트랙 |
| `ink` | `#1B1813` | 제목·본문 |
| `ink-soft` | `#4A4439` | 보조 본문 |
| `ink-mute` | `#6B6457` | 캡션·라벨 |
| `ink-faint` | `#8C8474` | placeholder |
| `line` | `#D6CCB9` | 헤어라인 구분선 |
| `line-strong` | `#B9AD96` | 입력창·고스트 버튼 보더 |
| `pine` | `#1E4D3B` | 주 액션·확정 상태 |
| `pine-deep` | `#163A2C` | 호버·짙은 강조 |
| `pine-wash` | `#E3EBE5` | 성공·확정 배지 배경 |
| `ember` | `#B8431C` | FOMO(1자리 남음·마감 임박) |
| `ember-soft` | `#F3E2D8` | FOMO 배지 배경 |
| `sand` / `sand-deep` | `#E6D6B8` / `#C9B287` | 커버 톤·강조 점 |

## 3. 글꼴

| 역할 | 글꼴 | 크기 |
| --- | --- | --- |
| 디스플레이(H1·H2) | Noto Serif KR 400 | 30–78px · `tracking -0.01em` |
| 본문 | Noto Sans KR 400/500 | 13–17px · 줄간격 1.6–1.8 |
| 숫자·라벨·모노 | 시스템 모노스페이스 | 12–13px (`tabular-nums`) |

폰트는 `public/fonts/clubfast-*.woff2` 로컬 서브셋(외부 CDN 0건). 굵기 800/900, 이탤릭, `uppercase`+`tracking` 금지.

## 4. 간격·형태

- 4px 격자. 섹션 세로 여백 `py-16`(모바일)/`py-20`(PC), 카드 패딩 `p-5`→`p-6`.
- 반지름: 버튼·입력 `8–10px`, 카드 `14px`, 큰 패널 `18px`, 배지 `6px`, 진행 바만 pill.
- 터치 타깃 최소 `44px` (`min-h-[44px]`).
- 그림자 없음 — 헤어라인(`border-line`)과 표면 단차로만 깊이를 만든다.

## 5. 컴포넌트

| 클래스 | 규칙 |
| --- | --- |
| `.btn-primary` | pine 바탕 · paper-50 글씨 · `min-h 44px` · radius 10px · 호버 `pine-deep` |
| `.btn-ghost` | 투명 바탕 · `line-strong` 보더 · 호버 먹 테두리 |
| `.btn-paper` | pine 패널 위 흰 버튼 |
| `.card` | `paper-50` · `1px line` · radius 14px |
| `.badge-urgent / -pine / -wash / -line` | FOMO / 확정 / 수요 검증 / 중립 |
| `.field` | `min-h 44px` · radius 8px · 포커스 pine ring |
| `.chip` | 멤버 직군 등 작은 태그 |

## 6. 상태·모션

- 모션은 색 변화만(`transition-colors duration-150`). `transition: all`·`hover:scale`·반복 애니메이션 금지.
- `prefers-reduced-motion`에서 전환을 끈다.
- FOMO 배지: `1자리 남음`(남은 좌석 1) · `마감 임박`(2–3) · `오픈 임박 · N명`(프리오더 3명 이내) · `오픈 확정`.

## 7. 접근성·반응형

- `html, body { overflow-x: clip }` · 390px/1440px 가로 넘침 0.
- 포커스 링 `2px solid pine` · `:focus-visible` · 본문 건너뛰기 링크.
- `[hidden] { display: none !important }` · `lang` 전환은 서버 렌더(`?lang=en`).
- 본문 대비 ≥ 4.5:1 (ink-soft on paper-50 = 8.9:1, ink-mute on paper-50 = 5.4:1).
