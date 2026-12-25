export type Lang = "ko" | "en";

export type Bi = { ko: string; en: string };

export type Phase = "preorder" | "open" | "closed";

export type Tone = "pine" | "ink" | "sand" | "ember";

export type CurriculumItem = { week: string; title: Bi; detail: Bi };

export type QaItem = { q: Bi; a: Bi };

export type Club = {
  slug: string;
  season_label: string;
  phase: Phase;
  tone: Tone;
  title: Bi;
  summary: Bi;
  description: Bi;
  host_name: string;
  host_role: Bi;
  host_bio: Bi;
  price_krw: number;
  price_usd: number;
  capacity_min: number;
  capacity_max: number;
  seats_taken: number;
  preorder_target: number;
  preorder_count: number;
  preorder_confirmed_at: string | null;
  starts_on: string | null;
  schedule: Bi;
  location: Bi;
  curriculum: CurriculumItem[];
  outcomes: Bi[];
  audience: Bi[];
  qa: QaItem[];
  member_roles: Bi[];
  sort: number;
};

export type EventKind = "oneday" | "member";

export type ClubEvent = {
  slug: string;
  kind: EventKind;
  tone: Tone;
  title: Bi;
  summary: Bi;
  host_name: string;
  starts_at: string;
  location: Bi;
  price_krw: number;
  price_usd: number;
  capacity: number;
  seats_taken: number;
  sort: number;
};

export type FeedItem = {
  display_name: string;
  title: Bi;
  created_at: string;
  kind: "season" | "oneday";
};

export type ApplicationStatus = "pending" | "confirmed" | "cancelled";
