import type { Bi } from "@/lib/types";

export type GuideTone = "pine" | "ink" | "sand" | "ember";

export type GuideTemplate = {
  id: string;
  tone: GuideTone;
  label: Bi;
  title: Bi;
  summary: Bi;
  bestFor: Bi;
  sessions: { week: Bi; title: Bi; detail: Bi }[];
  materials: Bi[];
};

export type GuidePost = {
  id: string;
  stage: Bi;
  title: Bi;
  body: Bi;
  tip: Bi;
};

export type GuideChecklistGroup = {
  id: string;
  title: Bi;
  items: Bi[];
};

/** 모임장 가이드 — 4회차 클럽 템플릿 2종 */
export const GUIDE_TEMPLATES: GuideTemplate[] = [
  {
    id: "hundred-day-sprint",
    tone: "pine",
    label: { ko: "템플릿 01 — 100일 스프린트형", en: "Template 01 — 100-day sprint" },
    title: { ko: "네 번 만나 결과물 하나를 세상에 내기", en: "Four sessions, one finished thing released" },
    summary: {
      ko: "100일 동안 한 가지 결과물을 완성해 공개하는 모임입니다. 매 회차마다 결과물의 상태를 한 단계씩 올립니다. 음원 발매, 책 출간, 첫 배포처럼 끝이 분명한 주제에 맞습니다.",
      en: "A club that finishes and publishes one piece of work over 100 days. Every session moves it one step further. Fits topics with a clear finish line, like a single release, a book or a first launch.",
    },
    bestFor: {
      ko: "결과물이 분명한 주제 — 음원·책·앱·영상",
      en: "A topic with a clear deliverable — a song, a book, an app, a film",
    },
    sessions: [
      {
        week: { ko: "1회차", en: "Session 1" },
        title: { ko: "오리엔테이션 — 한 줄 목표와 도구 세팅", en: "Orientation — one-line goal and tools" },
        detail: {
          ko: "100일 로드맵을 그리고 도구를 세팅합니다. 무엇을 어디에 공개할지 한 줄로 정합니다.",
          en: "Draw the 100-day roadmap and set up your tools. Decide in one sentence what you will publish and where.",
        },
      },
      {
        week: { ko: "2회차", en: "Session 2" },
        title: { ko: "초안 — 절반짜리 결과물 만들기", en: "Draft — make the half-finished version" },
        detail: {
          ko: "완성도를 낮추고 먼저 끝까지 가 봅니다. 다음 회차까지 할 일 하나를 정해 가져옵니다.",
          en: "Lower the bar and get to the end once. Pick one task to bring to the next session.",
        },
      },
      {
        week: { ko: "3회차", en: "Session 3" },
        title: { ko: "점검 — 피드백 반영과 마감", en: "Review — apply feedback and close the gaps" },
        detail: {
          ko: "서로의 결과물을 보고 고칠 곳을 하나씩 정합니다. 공개 전에 마감 기준을 맞춥니다.",
          en: "Look at each other's work and pick one fix each. Align on the finish line before publishing.",
        },
      },
      {
        week: { ko: "4회차", en: "Session 4" },
        title: { ko: "발표 — 공개하고 회고하기", en: "Showcase — publish and look back" },
        detail: {
          ko: "공개 링크와 결과물을 나누고, 다음 100일에 이어 갈 한 가지를 적습니다.",
          en: "Share the live link and the output, and write one thing to carry into the next 100 days.",
        },
      },
    ],
    materials: [
      { ko: "100일 체크리스트", en: "100-day checklist" },
      { ko: "회차별 작업지 4장", en: "Four session worksheets" },
      { ko: "결과물 발표 템플릿", en: "Showcase template" },
    ],
  },
  {
    id: "one-day-to-season",
    tone: "sand",
    label: { ko: "템플릿 02 — 원데이 → 시즌 전환형", en: "Template 02 — one-day to season" },
    title: { ko: "하루 실습으로 수요를 확인하고 4회차로 키우기", en: "Prove demand with one day, grow it into four sessions" },
    summary: {
      ko: "먼저 원데이 티켓으로 하루 실습을 열어 반응을 확인합니다. 신청이 모이면 같은 주제를 4회차 시즌 클럽으로 확장합니다. 처음 여는 모임장에게 안전한 순서입니다.",
      en: "Open a one-day workshop first and watch the response. When tickets fill, extend the same topic into a four-session season club. A safe order for a first-time host.",
    },
    bestFor: {
      ko: "처음 여는 모임 — 하루 안에 결과물이 나오는 실습형 주제",
      en: "First-time hosts — hands-on topics that produce something in a day",
    },
    sessions: [
      {
        week: { ko: "1회차 · 원데이", en: "Session 1 · one-day" },
        title: { ko: "하루 실습 — 결과물 1개 만들기", en: "One-day workshop — finish one thing" },
        detail: {
          ko: "도구 세팅은 20분 안에 끝내고 남은 시간은 직접 만드는 데 씁니다. 끝에 결과물 하나를 들고 갑니다.",
          en: "Finish tool setup within twenty minutes and spend the rest making. Everyone leaves with one finished output.",
        },
      },
      {
        week: { ko: "2회차", en: "Session 2" },
        title: { ko: "확장 — 내 주제로 바꾸기", en: "Extend — make it your own topic" },
        detail: {
          ko: "원데이에서 만든 결과물을 자기 주제로 바꿔 다시 만듭니다.",
          en: "Take what you made in the workshop and rebuild it around your own topic.",
        },
      },
      {
        week: { ko: "3회차", en: "Session 3" },
        title: { ko: "피드백 — 고치고 다듬기", en: "Feedback — fix and refine" },
        detail: {
          ko: "서로의 결과물을 보고 개선점 두 가지를 고릅니다.",
          en: "Read each other's work and choose two improvements.",
        },
      },
      {
        week: { ko: "4회차", en: "Session 4" },
        title: { ko: "공유 — 완성본과 다음 걸음", en: "Share — the finished piece and the next step" },
        detail: {
          ko: "완성본을 공유하고 다음에 이어 갈 주제를 정합니다.",
          en: "Share the finished piece and decide the topic you carry forward.",
        },
      },
    ],
    materials: [
      { ko: "원데이 진행안", en: "One-day run sheet" },
      { ko: "티켓 안내문 템플릿", en: "Ticket notice template" },
      { ko: "시즌 클럽 전환 체크리스트", en: "Season conversion checklist" },
    ],
  },
];

/** 모임장 가이드 — 모집 글 예시 2건 */
export const GUIDE_POSTS: GuidePost[] = [
  {
    id: "preorder-post",
    stage: { ko: "프리오더 — 오픈 알림 모집", en: "Pre-order — opening notices" },
    title: { ko: "[클럽 이름] — 20명이 모이면 열려요", en: "[Club name] — it opens when twenty gather" },
    body: {
      ko: `[클럽 이름]은(는) [무엇을 만드는 모임인지 한 줄]입니다.

· 4회차로 만드는 것: [결과물 한 줄]
· 일정: [시작일]부터 격주 [요일] [시간] · 온라인
· 정원: 7~15명 · 수강료: ₩243,000 (3개월 · 4회차)
· 모임장: [이름] — [한 줄 소개]

지금은 오픈 알림을 받는 단계입니다. 결제는 없습니다.
알림 신청이 20명에 닿으면 오픈이 확정되고, 그때 시즌 자리를 신청할 수 있습니다.

→ [링크]`,
      en: `[Club name] is a club for [what you make, in one line].

· What you finish in four sessions: [the output, one line]
· Schedule: from [start date], [weekday] [time] every other week · online
· Seats: 7–15 · Fee: ₩243,000 (3 months · 4 sessions)
· Host: [name] — [one-line intro]

Right now you are leaving an opening notice. There is no payment.
When twenty notices gather, the club is confirmed and season seats open.

→ [link]`,
    },
    tip: {
      ko: "오픈 알림은 결제가 아니라는 점을 첫 문단에 분명히 적습니다. 결과물과 일정만 남겨도 신청할 이유가 됩니다.",
      en: "Say clearly in the first paragraph that a notice is not a payment. The output and the schedule alone are enough reason to join.",
    },
  },
  {
    id: "confirmed-post",
    stage: { ko: "오픈 확정 — 시즌 자리 모집", en: "Confirmed — season seats open" },
    title: { ko: "[클럽 이름] 오픈 확정 — [N]자리 남았어요", en: "[Club name] is confirmed — [N] seats left" },
    body: {
      ko: `20명이 모여 [클럽 이름] 오픈이 확정되었습니다. 지금 시즌 자리를 신청할 수 있습니다.

· 일정: [시작일]부터 3개월 · 4회차 · 격주 [요일] [시간]
· 남은 자리: [N] / [정원]
· 수강료: ₩243,000 · Polar 안전결제(달러 청구)
· 신청 뒤: 10분 웰컴 숏터뷰 → 첫 회차

첫 회차 전까지는 다른 기수로 옮기거나 환불을 요청할 수 있습니다.

→ [링크]`,
      en: `Twenty notices gathered and [Club name] is confirmed. Season seats are open now.

· Schedule: from [start date] · 3 months · 4 sessions · [weekday] [time] every other week
· Seats left: [N] / [capacity]
· Fee: ₩243,000 · Polar secure checkout (charged in USD)
· After applying: a 10-minute welcome interview → first session

Before the first session you can move to another cohort or ask for a refund.

→ [link]`,
    },
    tip: {
      ko: "숫자는 실제 값만 씁니다. 남은 자리를 매번 다시 적어 주면 지금 눌러야 한다는 신호가 됩니다.",
      en: "Use only real numbers. Rewriting the seats left each time gives the one reason to act now.",
    },
  },
];

/** 모임장 가이드 — 회차 운영 체크리스트 */
export const GUIDE_CHECKLIST: GuideChecklistGroup[] = [
  {
    id: "before-open",
    title: { ko: "오픈 전", en: "Before opening" },
    items: [
      { ko: "주제를 한 문장으로 줄였나요? — 누구를 위해 · 무엇을 · 어디에 내는지", en: "Is the topic one sentence? For whom · what · published where" },
      { ko: "4회차가 끝났을 때 참여자가 들고 갈 결과물을 정했나요?", en: "Is the takeaway after session four decided?" },
      { ko: "프리오더 목표(20명)와 정원(7~15명), 수강료를 적었나요?", en: "Are the pre-order target (20), seats (7–15) and fee written down?" },
      { ko: "모임장 Q&A 3개를 준비했나요? — 장비, 경험, 못 끝냈을 때", en: "Are three host Q&As ready? Equipment, experience, not finishing" },
    ],
  },
  {
    id: "before-session",
    title: { ko: "회차 전", en: "Before each session" },
    items: [
      { ko: "자료와 링크를 24시간 전에 보냈나요?", en: "Were materials and links sent 24 hours ahead?" },
      { ko: "신청자 한 줄 소개를 읽고 다음 할 일을 메모했나요?", en: "Did you read each one-line intro and note their next step?" },
      { ko: "회차 시작 10분 전에 화상방을 열어 두었나요?", en: "Is the video room open ten minutes early?" },
    ],
  },
  {
    id: "after-session",
    title: { ko: "회차 후", en: "After each session" },
    items: [
      { ko: "결과물 화면을 캡처해 기록으로 남겼나요?", en: "Did you capture the work as a record?" },
      { ko: "각자 다음 회차까지 할 일을 한 가지씩 적었나요?", en: "Did everyone write one task for the next session?" },
      { ko: "다음 회차 일정과 준비물을 공지했나요?", en: "Were the next date and materials announced?" },
    ],
  },
];
