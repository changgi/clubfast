-- ============================================================================
-- clubfast — 0002 seed (generated from src/lib/seed-data.json)
-- 4 clubs, 7 events, preorder notices, and demo feed rows marked source='seed'.
-- Seed rows never move seat counters (trigger checks source = 'web').
-- ============================================================================

insert into public.club_clubs (slug, season_label, phase, tone, title, summary, description, host_name, host_role, host_bio, price_krw, price_usd, capacity_min, capacity_max, seats_taken, preorder_target, preorder_count, starts_on, schedule, location, curriculum, outcomes, audience, qa, member_roles, sort) values ('ai-music-aim', '시즌 3', 'open', 'pine', '{"ko": "AI 작곡·AiM 음원 발매 클럽 (100일 실전)", "en": "AI Music & Release Club — 100 Days to Your First Single"}'::jsonb, '{"ko": "한 줄 프롬프트에서 시작해 100일 안에 스트리밍에 내 첫 싱글을 올립니다. 네 번의 만남으로 작곡, 보컬, 믹싱, 커버와 등록까지 한 곡씩 완성합니다.", "en": "Start from a single prompt and put your first single on streaming within 100 days. Four sessions cover writing, vocals, mixing, cover art and release — one finished track at a time."}'::jsonb, '{"ko": "매 회차마다 한 곡의 상태를 한 단계 끌어올립니다. 도구 세팅은 오리엔테이션에서 끝내고, 나머지 세 번은 내 곡을 실제로 완성하는 데 씁니다. 마지막 회차가 끝나면 스트리밍 링크와 등록용 메타데이터가 손에 남습니다.", "en": "Every session moves one track one step further. Tool setup is finished at orientation; the remaining three sessions are spent completing your song. When the last session ends, you leave with a streaming link and release metadata."}'::jsonb, '송창기', '{"ko": "AI 크리에이터 · AiM 차트 운영", "en": "AI creator · runs the AiM chart"}'::jsonb, '{"ko": "AiM 차트에서 500곡이 넘는 AI 음원을 직접 제작하고 발매했습니다. 100일 도전으로 매일 한 곡을 쓰고 있습니다.", "en": "Has produced and released more than 500 AI tracks through the AiM chart, and writes a song every day in a 100-day challenge."}'::jsonb, 243000, 169, 7, 15, 14, 20, 0, '2027-01-11', '{"ko": "2027년 1월 11일 시작 · 3개월 4회차 · 격주 월요일 20:00 (온라인 생중계, 녹화 제공)", "en": "Starts January 11, 2027 · 3 months, 4 sessions · alternate Mondays 20:00 KST (live online, replay included)"}'::jsonb, '{"ko": "온라인 라이브 (Zoom)", "en": "Online live (Zoom)"}'::jsonb, '[{"week": "1회차", "title": {"ko": "오리엔테이션 — 내 이야기 한 줄", "en": "Orientation — your story in one line"}, "detail": {"ko": "100일 로드맵을 그리고 도구를 세팅합니다. 어떤 목소리와 분위기로 갈지 한 줄로 정합니다.", "en": "Draw the 100-day roadmap and set up your tools. Pick the voice and mood you are going for in one sentence."}}, {"week": "2회차", "title": {"ko": "멜로디와 가사 — 스케치하고 고르기", "en": "Melody and lyrics — sketch and choose"}, "detail": {"ko": "프롬프트로 세 가지 시안을 만들고, 귀에 붙는 한 가지를 고릅니다. 가사 초안을 다듬습니다.", "en": "Generate three directions from prompts, pick the one that sticks, and refine the lyric draft."}}, {"week": "3회차", "title": {"ko": "보컬·믹싱·마스터 — 발매 품질로", "en": "Vocals, mixing, mastering — to release quality"}, "detail": {"ko": "보컬을 얹고 밸런스를 잡습니다. 스트리밍에서 작게 들리지 않을 크기로 마무리합니다.", "en": "Layer vocals, balance the mix, and finish at a loudness that holds up on streaming."}}, {"week": "4회차", "title": {"ko": "커버·등록·유통 — 스트리밍에 올리기", "en": "Cover, registration, distribution — go live"}, "detail": {"ko": "커버와 LRC를 만들고 등록과 유통을 마칩니다. 첫 청취자에게 알리는 방법을 정합니다.", "en": "Make the cover and LRC, finish registration and distribution, and plan how to reach your first listeners."}}]'::jsonb, '[{"ko": "스트리밍에 공개한 첫 싱글 1곡", "en": "One finished single live on streaming"}, {"ko": "다시 쓸 수 있는 작곡·믹싱 프롬프트 세트", "en": "A reusable prompt set for writing and mixing"}, {"ko": "커버·LRC·메타데이터 템플릿", "en": "Cover, LRC and metadata templates"}, {"ko": "100일 발매 체크리스트", "en": "A 100-day release checklist"}]'::jsonb, '[{"ko": "작곡은 처음이지만 내 곡을 내 보고 싶은 분", "en": "You have never written a song but want to release one"}, {"ko": "AI 음원을 취미에서 발매까지 끌고 가고 싶은 분", "en": "You have played with AI music and want to ship it"}, {"ko": "매주 한 곡씩 꾸준히 만들 사람", "en": "You want a reason to finish one track every week"}]'::jsonb, '[{"q": {"ko": "장비가 없어도 되나요?", "en": "Do I need equipment?"}, "a": {"ko": "노트북과 이어폰만 있으면 됩니다. 유료 도구는 첫 회차에서 가장 저렴한 조합을 안내합니다.", "en": "A laptop and earphones are enough. At orientation we walk through the cheapest workable tool set."}}, {"q": {"ko": "음악을 몰라도 따라갈 수 있나요?", "en": "Can I follow without music theory?"}, "a": {"ko": "이론 수업이 아니라 매 회차 곡을 완성하는 작업실입니다. 매번 다음에 할 일 하나를 들고 나갑니다.", "en": "This is a working studio, not a theory class. You leave each session with one next step for your track."}}, {"q": {"ko": "못 끝내면 어떻게 되나요?", "en": "What if I do not finish?"}, "a": {"ko": "4회차까지 곡이 어디까지 왔는지 함께 점검합니다. 끝내지 못한 곡은 다음 100일에 이어 가도 좋습니다.", "en": "We check where the track stands at each session. Anything unfinished can carry into your next 100 days."}}]'::jsonb, '[{"ko": "개발자", "en": "Developers"}, {"ko": "디자이너", "en": "Designers"}, {"ko": "마케터", "en": "Marketers"}, {"ko": "교사", "en": "Teachers"}, {"ko": "작곡가 지망생", "en": "Aspiring songwriters"}, {"ko": "1인 창작자", "en": "Solo creators"}]'::jsonb, 1)
on conflict (slug) do update set
  season_label = excluded.season_label,
  phase = excluded.phase,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  description = excluded.description,
  host_name = excluded.host_name,
  host_role = excluded.host_role,
  host_bio = excluded.host_bio,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity_min = excluded.capacity_min,
  capacity_max = excluded.capacity_max,
  seats_taken = excluded.seats_taken,
  preorder_target = excluded.preorder_target,
  starts_on = excluded.starts_on,
  schedule = excluded.schedule,
  location = excluded.location,
  curriculum = excluded.curriculum,
  outcomes = excluded.outcomes,
  audience = excluded.audience,
  qa = excluded.qa,
  member_roles = excluded.member_roles,
  sort = excluded.sort;

insert into public.club_clubs (slug, season_label, phase, tone, title, summary, description, host_name, host_role, host_bio, price_krw, price_usd, capacity_min, capacity_max, seats_taken, preorder_target, preorder_count, starts_on, schedule, location, curriculum, outcomes, audience, qa, member_roles, sort) values ('vibe-coding-shipfast', '시즌 2', 'open', 'ink', '{"ko": "바이브 코딩 & 쉽패스트 웹앱 실험실", "en": "Vibe Coding & ShipFast Web App Lab"}'::jsonb, '{"ko": "아이디어를 그날 바로 배포되는 웹앱으로 만듭니다. Next.js 16과 Supabase, Polar 결제가 붙은 쉽패스트 스타터로 네 번 만에 라이브까지 갑니다.", "en": "Turn an idea into a web app that deploys the same day. With the ShipFast starter — Next.js 16, Supabase and Polar — you go live in four sessions."}'::jsonb, '{"ko": "코드를 한 줄씩 설명하는 강의가 아닙니다. 각자 만들고 싶은 웹앱 하나를 가져와, 회차마다 실제로 동작하는 화면 하나씩을 붙입니다. 마지막 회차에는 도메인에 연결된 내 주소가 생깁니다.", "en": "No line-by-line lectures. You bring one web app idea and attach one working screen per session. By the last session you have your own URL on a domain."}'::jsonb, '송창기', '{"ko": "쉽패스트(ShipFast AI) 제작자", "en": "Maker of ShipFast AI"}'::jsonb, '{"ko": "Next.js 16과 Supabase, Polar로 AI SaaS 스타터 쉽패스트를 만들고 운영합니다. 화면에서 결제까지 이어지는 최단 경로를 정리해 두었습니다.", "en": "Builds and runs ShipFast, an AI SaaS starter on Next.js 16, Supabase and Polar, and has mapped the shortest path from screen to checkout."}'::jsonb, 243000, 169, 7, 12, 10, 20, 0, '2027-01-13', '{"ko": "2027년 1월 13일 시작 · 3개월 4회차 · 격주 수요일 20:00 (온라인 생중계, 녹화 제공)", "en": "Starts January 13, 2027 · 3 months, 4 sessions · alternate Wednesdays 20:00 KST (live online, replay included)"}'::jsonb, '{"ko": "온라인 라이브 (Zoom)", "en": "Online live (Zoom)"}'::jsonb, '[{"week": "1회차", "title": {"ko": "아이디어를 한 화면으로 — 랜딩 페이지 배포", "en": "One idea, one screen — deploy the landing page"}, "detail": {"ko": "쉽패스트 스타터를 복사해 내 문구와 가격표를 넣고 첫 배포를 마칩니다.", "en": "Copy the ShipFast starter, put in your copy and pricing, and finish the first deploy."}}, {"week": "2회차", "title": {"ko": "데이터 붙이기 — Supabase 테이블과 로그인", "en": "Add data — Supabase tables and sign-in"}, "detail": {"ko": "테이블을 만들고 RLS를 켭니다. 매직 링크 로그인을 연결합니다.", "en": "Create tables, turn on RLS, and connect magic-link sign-in."}}, {"week": "3회차", "title": {"ko": "결제 붙이기 — Polar 체크아웃과 웹훅", "en": "Add payment — Polar checkout and webhook"}, "detail": {"ko": "상품을 연결하고 체크아웃을 띄웁니다. 웹훅 서명 검증까지 확인합니다.", "en": "Connect a product and open checkout, then verify the webhook signature."}}, {"week": "4회차", "title": {"ko": "배포와 점검 — 도메인, 속도, 보안 기본값", "en": "Ship and check — domain, speed, security defaults"}, "detail": {"ko": "도메인을 연결하고 배포 전 점검 목록을 훑습니다. 다음 기능 하나를 정해 마칩니다.", "en": "Connect a domain, run the pre-release check list, and pick the next feature to build."}}]'::jsonb, '[{"ko": "라이브 주소가 있는 내 웹앱 1개", "en": "One live web app at its own URL"}, {"ko": "쉽패스트 스타터에서 출발한 내 저장소", "en": "Your own repository started from ShipFast"}, {"ko": "결제·로그인 연결 체크리스트", "en": "A checkout and sign-in wiring checklist"}, {"ko": "배포 전 점검 목록", "en": "A pre-release check list"}]'::jsonb, '[{"ko": "만들고 싶은 웹앱 아이디어가 하나 있는 분", "en": "You have one web app idea waiting"}, {"ko": "코드는 조금 알지만 배포에서 멈춘 분", "en": "You know some code but stall at deployment"}, {"ko": "첫 유료 기능을 붙여 보고 싶은 분", "en": "You want to connect your first paid feature"}]'::jsonb, '[{"q": {"ko": "코딩을 얼마나 알아야 하나요?", "en": "How much coding do I need?"}, "a": {"ko": "HTML과 JavaScript 기본 문법이면 충분합니다. 막히면 회차 중에 화면을 공유하고 같이 고칩니다.", "en": "Basic HTML and JavaScript is enough. When you are stuck, share your screen during the session and we fix it together."}}, {"q": {"ko": "어떤 스택을 쓰나요?", "en": "What stack do you use?"}, "a": {"ko": "Next.js 16, Supabase, Polar, Vercel입니다. 쉽패스트 스타터에 같은 조합이 들어 있습니다.", "en": "Next.js 16, Supabase, Polar and Vercel — the same combination that ships in the ShipFast starter."}}, {"q": {"ko": "결제는 진짜로 되나요?", "en": "Will payments actually work?"}, "a": {"ko": "Polar 테스트 체크아웃까지 함께 확인합니다. 실제 판매를 시작할지는 각자 정합니다.", "en": "We verify Polar checkout together up to the test checkout. Whether to start selling is your call."}}]'::jsonb, '[{"ko": "개발자", "en": "Developers"}, {"ko": "기획자", "en": "Planners"}, {"ko": "디자이너", "en": "Designers"}, {"ko": "프리랜서", "en": "Freelancers"}, {"ko": "스타트업 창업자", "en": "Founders"}, {"ko": "사내 도구를 만드는 실무자", "en": "Internal tool builders"}]'::jsonb, 2)
on conflict (slug) do update set
  season_label = excluded.season_label,
  phase = excluded.phase,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  description = excluded.description,
  host_name = excluded.host_name,
  host_role = excluded.host_role,
  host_bio = excluded.host_bio,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity_min = excluded.capacity_min,
  capacity_max = excluded.capacity_max,
  seats_taken = excluded.seats_taken,
  preorder_target = excluded.preorder_target,
  starts_on = excluded.starts_on,
  schedule = excluded.schedule,
  location = excluded.location,
  curriculum = excluded.curriculum,
  outcomes = excluded.outcomes,
  audience = excluded.audience,
  qa = excluded.qa,
  member_roles = excluded.member_roles,
  sort = excluded.sort;

insert into public.club_clubs (slug, season_label, phase, tone, title, summary, description, host_name, host_role, host_bio, price_krw, price_usd, capacity_min, capacity_max, seats_taken, preorder_target, preorder_count, starts_on, schedule, location, curriculum, outcomes, audience, qa, member_roles, sort) values ('100-day-publishing', '시즌 1', 'preorder', 'sand', '{"ko": "100일 출판 입문 — KDP·부크크 내 책 내기", "en": "100-Day Publishing — Put Your Book Out with KDP and Bookk"}'::jsonb, '{"ko": "메모와 경험을 한 권의 책으로 만듭니다. 목차를 세우고 샘플 챕터를 쓰고, 표지와 내지를 만들어 KDP와 부크크에 등록하는 데까지 100일을 씁니다.", "en": "Turn notes and experience into a book. Build the outline, write a sample chapter, make the cover and interior, and register on KDP and Bookk — within 100 days."}'::jsonb, '{"ko": "책을 쓰는 시간보다 책이 되게 하는 과정에서 사람들이 멈춥니다. 이 클럽은 매 회차 출판의 한 관문을 통과합니다. 원고 뼈대, 목차와 샘플 챕터, 표지와 내지, 그리고 등록과 출간입니다.", "en": "People stall less on writing than on turning a manuscript into a book. This club clears one publishing gate per session: manuscript skeleton, outline and sample chapter, cover and interior, then registration and release."}'::jsonb, '송창기', '{"ko": "KDP·부크크 출간 저자", "en": "Published author on KDP and Bookk"}'::jsonb, '{"ko": "기술서와 에세이를 KDP와 부크크로 여러 권 출간했습니다. 원고 관리부터 표지, 내지 조판, 유통 등록까지 직접 해 봤습니다.", "en": "Has published several technical books and essays through KDP and Bookk, handling manuscript, cover, interior typesetting and distribution registration first-hand."}'::jsonb, 243000, 169, 7, 12, 0, 20, 0, '2027-02-02', '{"ko": "2027년 2월 2일 시작 · 3개월 4회차 · 격주 화요일 20:00 (온라인 생중계, 녹화 제공)", "en": "Starts February 2, 2027 · 3 months, 4 sessions · alternate Tuesdays 20:00 KST (live online, replay included)"}'::jsonb, '{"ko": "온라인 라이브 (Zoom)", "en": "Online live (Zoom)"}'::jsonb, '[{"week": "1회차", "title": {"ko": "원고 뼈대 — 한 권에 담을 이야기 정하기", "en": "Manuscript skeleton — decide what the book holds"}, "detail": {"ko": "가진 메모와 경험을 한 장으로 정리하고 한 권의 범위를 정합니다.", "en": "Put your notes and experience on one page and set the scope of the book."}}, {"week": "2회차", "title": {"ko": "목차와 샘플 챕터 — 읽히는 첫 10쪽", "en": "Outline and sample chapter — the first ten pages that sell"}, "detail": {"ko": "목차를 확정하고 첫 챕터를 씁니다. 읽는 사람이 멈추지 않는 순서를 짭니다.", "en": "Settle the outline and write the first chapter in an order readers will not drop."}}, {"week": "3회차", "title": {"ko": "표지와 내지 — 종이책과 전자책의 조판", "en": "Cover and interior — typesetting print and ebook"}, "detail": {"ko": "표지를 만들고 내지를 조판합니다. KDP와 부크크 규격에 맞춥니다.", "en": "Make the cover and typeset the interior to KDP and Bookk specifications."}}, {"week": "4회차", "title": {"ko": "등록과 출간 — KDP·부크크, ISBN과 유통", "en": "Registration and release — KDP, Bookk, ISBN and distribution"}, "detail": {"ko": "등록 화면을 함께 채우고 첫 판매 링크를 만듭니다.", "en": "Fill in the registration forms together and get your first sales link."}}]'::jsonb, '[{"ko": "내 책의 확정 목차와 샘플 챕터", "en": "A settled outline and a sample chapter"}, {"ko": "KDP·부크크용 표지와 내지 PDF", "en": "Cover and interior PDFs for KDP and Bookk"}, {"ko": "출간 등록 체크리스트", "en": "A release registration checklist"}, {"ko": "100일 원고 집필 계획", "en": "A 100-day writing plan"}]'::jsonb, '[{"ko": "언젠가 내 이름으로 책 한 권을 내고 싶은 분", "en": "You want a book with your name on it"}, {"ko": "메모와 강의 자료가 쌓여 있는 분", "en": "You have notes and lecture material piling up"}, {"ko": "퇴근 후 100일을 출판에 쓰기로 한 분", "en": "You will give 100 evenings to a book"}]'::jsonb, '[{"q": {"ko": "글을 잘 써야 하나요?", "en": "Do I need to write well?"}, "a": {"ko": "문장 교정이 아니라 책의 구조와 제작을 다룹니다. 쓸 이야기가 있다면 문장은 함께 다듬을 수 있습니다.", "en": "This is about structure and production, not style correction. If you have something to say, we can polish the sentences together."}}, {"q": {"ko": "어떤 출판사를 택하나요?", "en": "Which publisher do I choose?"}, "a": {"ko": "KDP와 부크크 두 경로를 모두 다룹니다. 인쇄 숫자와 유통 방식에 따라 어느 쪽이 맞는지 회차 중에 정합니다.", "en": "Both KDP and Bookk are covered. You decide which fits your print run and distribution during the sessions."}}, {"q": {"ko": "100일에 책이 안 끝나면요?", "en": "What if the book is not done in 100 days?"}, "a": {"ko": "등록까지 못 가더라도 표지와 내지가 남습니다. 남은 일은 체크리스트로 정리해 마무리합니다.", "en": "Even short of registration you keep the cover and interior. What remains goes into a checklist you finish on your own."}}]'::jsonb, '[{"ko": "교사", "en": "Teachers"}, {"ko": "엔지니어", "en": "Engineers"}, {"ko": "상담사", "en": "Counselors"}, {"ko": "블로거", "en": "Bloggers"}, {"ko": "연구자", "en": "Researchers"}, {"ko": "은퇴 후 집필자", "en": "Retired writers"}]'::jsonb, 3)
on conflict (slug) do update set
  season_label = excluded.season_label,
  phase = excluded.phase,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  description = excluded.description,
  host_name = excluded.host_name,
  host_role = excluded.host_role,
  host_bio = excluded.host_bio,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity_min = excluded.capacity_min,
  capacity_max = excluded.capacity_max,
  seats_taken = excluded.seats_taken,
  preorder_target = excluded.preorder_target,
  starts_on = excluded.starts_on,
  schedule = excluded.schedule,
  location = excluded.location,
  curriculum = excluded.curriculum,
  outcomes = excluded.outcomes,
  audience = excluded.audience,
  qa = excluded.qa,
  member_roles = excluded.member_roles,
  sort = excluded.sort;

insert into public.club_clubs (slug, season_label, phase, tone, title, summary, description, host_name, host_role, host_bio, price_krw, price_usd, capacity_min, capacity_max, seats_taken, preorder_target, preorder_count, starts_on, schedule, location, curriculum, outcomes, audience, qa, member_roles, sort) values ('ai-short-drama', '시즌 1', 'preorder', 'ember', '{"ko": "AI 숏폼 드라마·릴스 제작 스터디", "en": "AI Short Drama & Reels Studio"}'::jsonb, '{"ko": "3분 안에 끝나는 드라마를 한 편씩 만듭니다. 콘티와 대본, 캐릭터와 컷, 립싱크와 자막, 업로드까지 네 번의 만남으로 한 편을 완성합니다.", "en": "Make one short drama at a time — three minutes and under. Four sessions take you from outline and script to characters, shots, lip-sync, subtitles and upload."}'::jsonb, '{"ko": "도구를 나열하는 수업이 아니라, 매 회차 한 편의 영상을 실제로 이어 붙입니다. 마지막 회차에는 세로 9:16 릴스와 자막, 썸네일이 함께 완성됩니다.", "en": "Not a tool tour — you edit one video forward every session. By the last session you have a vertical 9:16 reel with subtitles and a thumbnail."}'::jsonb, '송창기', '{"ko": "AI 영상 제작자", "en": "AI video producer"}'::jsonb, '{"ko": "AI로 숏폼 드라마와 릴스 시리즈를 기획·제작하고 영상 공모전에 출품해 왔습니다. 컷을 이어 붙이고 립싱크와 자막을 맞추는 작업 순서를 정리해 두었습니다.", "en": "Has planned, produced and submitted AI short dramas and reel series. Has a working order for cutting shots, matching lip-sync and timing subtitles."}'::jsonb, 243000, 169, 7, 15, 0, 20, 0, '2027-02-04', '{"ko": "2027년 2월 4일 시작 · 3개월 4회차 · 격주 목요일 20:00 (온라인 생중계, 녹화 제공)", "en": "Starts February 4, 2027 · 3 months, 4 sessions · alternate Thursdays 20:00 KST (live online, replay included)"}'::jsonb, '{"ko": "온라인 라이브 (Zoom)", "en": "Online live (Zoom)"}'::jsonb, '[{"week": "1회차", "title": {"ko": "콘티와 대본 — 3분의 한 장면", "en": "Outline and script — one scene in three minutes"}, "detail": {"ko": "세로 영상 한 편의 콘티를 그리고 대사를 씁니다.", "en": "Storyboard one vertical piece and write its dialogue."}}, {"week": "2회차", "title": {"ko": "캐릭터와 컷 — 얼굴과 구도를 고정하기", "en": "Characters and shots — keep faces and framing consistent"}, "detail": {"ko": "캐릭터 시트를 만들고 컷마다 같은 얼굴과 구도를 유지합니다.", "en": "Make a character sheet and keep the same face and framing across shots."}}, {"week": "3회차", "title": {"ko": "립싱크와 소리 — 대사, 효과음, 음악", "en": "Lip-sync and sound — dialogue, sound effects, music"}, "detail": {"ko": "한국어 대사에 입모양을 맞추고 효과음과 배경 음악을 얹습니다.", "en": "Match lip movement to Korean dialogue, then add effects and music."}}, {"week": "4회차", "title": {"ko": "자막과 업로드 — 세로 영상 완성", "en": "Subtitles and upload — the vertical cut"}, "detail": {"ko": "자막을 얹고 썸네일과 메타데이터를 만들어 업로드합니다.", "en": "Add subtitles, make the thumbnail and metadata, and upload."}}]'::jsonb, '[{"ko": "완성한 세로 릴스 1편(자막·썸네일 포함)", "en": "One finished vertical reel with subtitles and thumbnail"}, {"ko": "캐릭터·컷 프롬프트 시트", "en": "A character and shot prompt sheet"}, {"ko": "립싱크·자막 작업 순서", "en": "A working lip-sync and subtitle sequence"}, {"ko": "업로드용 메타데이터와 썸네일 규격", "en": "Upload metadata and thumbnail specs"}]'::jsonb, '[{"ko": "AI 영상 도구는 써 봤지만 한 편을 끝내지 못한 분", "en": "You have tried AI video tools but never finished a piece"}, {"ko": "릴스나 숏드를 꾸준히 올리고 싶은 분", "en": "You want to post reels consistently"}, {"ko": "이야기 하나를 영상으로 만들고 싶은 분", "en": "You have one story you want to see on screen"}]'::jsonb, '[{"q": {"ko": "장비가 필요한가요?", "en": "Do I need special hardware?"}, "a": {"ko": "편집은 브라우저 도구로 합니다. 영상 렌더링을 위해 메모리가 16GB 이상인 노트북을 권합니다.", "en": "Editing is in browser tools. A laptop with 16GB of memory or more is recommended for rendering."}}, {"q": {"ko": "배우 대사는 어떻게 하나요?", "en": "How is dialogue handled?"}, "a": {"ko": "대사 장면은 한국어 원음으로 입모양을 맞춥니다. 내레이션과 효과음은 회차 중에 함께 붙입니다.", "en": "Dialogue scenes match lip movement to Korean original audio. Narration and sound effects are added during the sessions."}}, {"q": {"ko": "어떤 비율로 만드나요?", "en": "What aspect ratio?"}, "a": {"ko": "9:16 세로 영상을 기본으로 하고, 필요하면 16:9 가로 컷을 함께 뽑습니다.", "en": "Vertical 9:16 is the default, with a 16:9 cut when you need one."}}]'::jsonb, '[{"ko": "교사", "en": "Teachers"}, {"ko": "마케터", "en": "Marketers"}, {"ko": "작가 지망생", "en": "Aspiring writers"}, {"ko": "디자이너", "en": "Designers"}, {"ko": "영상 편집자", "en": "Video editors"}, {"ko": "1인 크리에이터", "en": "Solo creators"}]'::jsonb, 4)
on conflict (slug) do update set
  season_label = excluded.season_label,
  phase = excluded.phase,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  description = excluded.description,
  host_name = excluded.host_name,
  host_role = excluded.host_role,
  host_bio = excluded.host_bio,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity_min = excluded.capacity_min,
  capacity_max = excluded.capacity_max,
  seats_taken = excluded.seats_taken,
  preorder_target = excluded.preorder_target,
  starts_on = excluded.starts_on,
  schedule = excluded.schedule,
  location = excluded.location,
  curriculum = excluded.curriculum,
  outcomes = excluded.outcomes,
  audience = excluded.audience,
  qa = excluded.qa,
  member_roles = excluded.member_roles,
  sort = excluded.sort;

insert into public.club_events (slug, kind, tone, title, summary, host_name, starts_at, location, price_krw, price_usd, capacity, seats_taken, sort) values ('aim-single-release-day', 'oneday', 'sand', '{"ko": "AI 싱글 발매 원데이 — 하루 만에 첫 곡을 스트리밍에", "en": "AI Single Release Day — One Track Live in One Afternoon"}'::jsonb, '{"ko": "오후 네 시간 동안 한 곡을 완성해 그날 등록합니다. 작사, 생성, 믹싱, 커버를 한 번씩 직접 해 봅니다.", "en": "Four afternoon hours, one finished track, registered the same day. You do lyrics, generation, mixing and cover yourself, once each."}'::jsonb, '송창기', '2027-01-09T14:00:00+09:00', '{"ko": "서울 성수 · 스튜디오 (오프라인)", "en": "Seongsu, Seoul · studio (in person)"}'::jsonb, 39000, 27, 12, 8, 1)
on conflict (slug) do update set
  kind = excluded.kind,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  host_name = excluded.host_name,
  starts_at = excluded.starts_at,
  location = excluded.location,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity = excluded.capacity,
  seats_taken = excluded.seats_taken,
  sort = excluded.sort;

insert into public.club_events (slug, kind, tone, title, summary, host_name, starts_at, location, price_krw, price_usd, capacity, seats_taken, sort) values ('shipfast-landing-day', 'oneday', 'pine', '{"ko": "쉽패스트로 하루 만에 랜딩 페이지 배포하기", "en": "Ship a Landing Page in One Day with ShipFast"}'::jsonb, '{"ko": "쉽패스트 스타터를 복사해 내 문구와 가격표를 넣고, 도메인에 연결해 오후 안에 공개합니다.", "en": "Copy the ShipFast starter, put in your copy and pricing, connect a domain and publish before the afternoon ends."}'::jsonb, '송창기', '2027-01-16T14:00:00+09:00', '{"ko": "온라인 라이브 (Zoom)", "en": "Online live (Zoom)"}'::jsonb, 39000, 27, 12, 11, 2)
on conflict (slug) do update set
  kind = excluded.kind,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  host_name = excluded.host_name,
  starts_at = excluded.starts_at,
  location = excluded.location,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity = excluded.capacity,
  seats_taken = excluded.seats_taken,
  sort = excluded.sort;

insert into public.club_events (slug, kind, tone, title, summary, host_name, starts_at, location, price_krw, price_usd, capacity, seats_taken, sort) values ('kdp-toc-salon', 'oneday', 'sand', '{"ko": "KDP·부크크 원고 점검 살롱 — 내 책 목차를 90분에 다시 짜기", "en": "KDP & Bookk Manuscript Salon — Rework Your Outline in 90 Minutes"}'::jsonb, '{"ko": "가져온 목차를 출판 기준으로 다시 짭니다. 읽히는 순서와 장 제목을 그 자리에서 고칩니다.", "en": "Rebuild the outline you bring to publishing standards — reading order and chapter titles fixed on the spot."}'::jsonb, '송창기', '2027-01-23T14:00:00+09:00', '{"ko": "서울 강남 · 회의실 (오프라인)", "en": "Gangnam, Seoul · meeting room (in person)"}'::jsonb, 39000, 27, 10, 7, 3)
on conflict (slug) do update set
  kind = excluded.kind,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  host_name = excluded.host_name,
  starts_at = excluded.starts_at,
  location = excluded.location,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity = excluded.capacity,
  seats_taken = excluded.seats_taken,
  sort = excluded.sort;

insert into public.club_events (slug, kind, tone, title, summary, host_name, starts_at, location, price_krw, price_usd, capacity, seats_taken, sort) values ('reels-three-cut', 'oneday', 'ember', '{"ko": "릴스 3편 완성 원데이 — 콘티부터 업로드까지", "en": "Reels in a Day — Three Shorts from Outline to Upload"}'::jsonb, '{"ko": "콘티 한 장으로 15초 릴스 세 편을 만듭니다. 컷, 자막, 음악을 같은 순서로 반복합니다.", "en": "Three 15-second reels from one outline; repeat the same order for cuts, subtitles and music."}'::jsonb, '송창기', '2027-01-30T14:00:00+09:00', '{"ko": "온라인 라이브 (Zoom)", "en": "Online live (Zoom)"}'::jsonb, 39000, 27, 10, 9, 4)
on conflict (slug) do update set
  kind = excluded.kind,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  host_name = excluded.host_name,
  starts_at = excluded.starts_at,
  location = excluded.location,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity = excluded.capacity,
  seats_taken = excluded.seats_taken,
  sort = excluded.sort;

insert into public.club_events (slug, kind, tone, title, summary, host_name, starts_at, location, price_krw, price_usd, capacity, seats_taken, sort) values ('member-new-year-tea', 'member', 'sand', '{"ko": "멤버 신년 티타임 — 100일 목표를 한 문장으로", "en": "Member New Year Tea — Your 100-Day Goal in One Sentence"}'::jsonb, '{"ko": "올해의 100일 목표를 한 문장으로 적고 서로에게 소개합니다.", "en": "Write this year''s 100-day goal in one sentence and introduce it to the room."}'::jsonb, '송창기', '2027-01-03T19:00:00+09:00', '{"ko": "온라인 (멤버 전용)", "en": "Online (members only)"}'::jsonb, 0, 0, 20, 14, 1)
on conflict (slug) do update set
  kind = excluded.kind,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  host_name = excluded.host_name,
  starts_at = excluded.starts_at,
  location = excluded.location,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity = excluded.capacity,
  seats_taken = excluded.seats_taken,
  sort = excluded.sort;

insert into public.club_events (slug, kind, tone, title, summary, host_name, starts_at, location, price_krw, price_usd, capacity, seats_taken, sort) values ('member-listen-night', 'member', 'pine', '{"ko": "듣기 모임 — 이번 주 발매작 감상", "en": "Listening Night — This Week''s Releases"}'::jsonb, '{"ko": "클럽 멤버가 이번 주에 공개한 곡을 함께 듣고 한 줄씩 남깁니다.", "en": "Listen together to the tracks members released this week and leave one line each."}'::jsonb, '송창기', '2027-01-17T20:00:00+09:00', '{"ko": "온라인 (멤버 전용)", "en": "Online (members only)"}'::jsonb, 0, 0, 16, 12, 2)
on conflict (slug) do update set
  kind = excluded.kind,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  host_name = excluded.host_name,
  starts_at = excluded.starts_at,
  location = excluded.location,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity = excluded.capacity,
  seats_taken = excluded.seats_taken,
  sort = excluded.sort;

insert into public.club_events (slug, kind, tone, title, summary, host_name, starts_at, location, price_krw, price_usd, capacity, seats_taken, sort) values ('member-merge-day', 'member', 'ink', '{"ko": "머지 데이 — 이번 달에 만든 것 공유회", "en": "Merge Day — Show What You Shipped This Month"}'::jsonb, '{"ko": "이번 달에 배포한 페이지와 공개한 곡을 각자 3분씩 보여 줍니다.", "en": "Each member shows in three minutes what they shipped this month."}'::jsonb, '송창기', '2027-01-31T19:00:00+09:00', '{"ko": "온라인 (멤버 전용)", "en": "Online (members only)"}'::jsonb, 0, 0, 20, 9, 3)
on conflict (slug) do update set
  kind = excluded.kind,
  tone = excluded.tone,
  title = excluded.title,
  summary = excluded.summary,
  host_name = excluded.host_name,
  starts_at = excluded.starts_at,
  location = excluded.location,
  price_krw = excluded.price_krw,
  price_usd = excluded.price_usd,
  capacity = excluded.capacity,
  seats_taken = excluded.seats_taken,
  sort = excluded.sort;

-- Preorder notices (source='seed')
insert into public.club_preorders (club_slug, email, name, source, created_at)
values
  ('100-day-publishing', 'preorder-100-day-publishing-01@clubfast.example', '시드 신청자 1', 'seed', now() - interval '708 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-02@clubfast.example', '시드 신청자 2', 'seed', now() - interval '671 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-03@clubfast.example', '시드 신청자 3', 'seed', now() - interval '634 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-04@clubfast.example', '시드 신청자 4', 'seed', now() - interval '597 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-05@clubfast.example', '시드 신청자 5', 'seed', now() - interval '560 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-06@clubfast.example', '시드 신청자 6', 'seed', now() - interval '523 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-07@clubfast.example', '시드 신청자 7', 'seed', now() - interval '486 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-08@clubfast.example', '시드 신청자 8', 'seed', now() - interval '449 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-09@clubfast.example', '시드 신청자 9', 'seed', now() - interval '412 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-10@clubfast.example', '시드 신청자 10', 'seed', now() - interval '375 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-11@clubfast.example', '시드 신청자 11', 'seed', now() - interval '338 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-12@clubfast.example', '시드 신청자 12', 'seed', now() - interval '301 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-13@clubfast.example', '시드 신청자 13', 'seed', now() - interval '264 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-14@clubfast.example', '시드 신청자 14', 'seed', now() - interval '227 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-15@clubfast.example', '시드 신청자 15', 'seed', now() - interval '190 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-16@clubfast.example', '시드 신청자 16', 'seed', now() - interval '153 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-17@clubfast.example', '시드 신청자 17', 'seed', now() - interval '116 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-18@clubfast.example', '시드 신청자 18', 'seed', now() - interval '79 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-19@clubfast.example', '시드 신청자 19', 'seed', now() - interval '42 minutes'),
  ('100-day-publishing', 'preorder-100-day-publishing-20@clubfast.example', '시드 신청자 20', 'seed', now() - interval '5 minutes')
on conflict (club_slug, lower(email)) do nothing;

insert into public.club_preorders (club_slug, email, name, source, created_at)
values
  ('ai-short-drama', 'preorder-ai-short-drama-01@clubfast.example', '시드 신청자 1', 'seed', now() - interval '597 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-02@clubfast.example', '시드 신청자 2', 'seed', now() - interval '560 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-03@clubfast.example', '시드 신청자 3', 'seed', now() - interval '523 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-04@clubfast.example', '시드 신청자 4', 'seed', now() - interval '486 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-05@clubfast.example', '시드 신청자 5', 'seed', now() - interval '449 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-06@clubfast.example', '시드 신청자 6', 'seed', now() - interval '412 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-07@clubfast.example', '시드 신청자 7', 'seed', now() - interval '375 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-08@clubfast.example', '시드 신청자 8', 'seed', now() - interval '338 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-09@clubfast.example', '시드 신청자 9', 'seed', now() - interval '301 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-10@clubfast.example', '시드 신청자 10', 'seed', now() - interval '264 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-11@clubfast.example', '시드 신청자 11', 'seed', now() - interval '227 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-12@clubfast.example', '시드 신청자 12', 'seed', now() - interval '190 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-13@clubfast.example', '시드 신청자 13', 'seed', now() - interval '153 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-14@clubfast.example', '시드 신청자 14', 'seed', now() - interval '116 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-15@clubfast.example', '시드 신청자 15', 'seed', now() - interval '79 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-16@clubfast.example', '시드 신청자 16', 'seed', now() - interval '42 minutes'),
  ('ai-short-drama', 'preorder-ai-short-drama-17@clubfast.example', '시드 신청자 17', 'seed', now() - interval '5 minutes')
on conflict (club_slug, lower(email)) do nothing;

-- Reset counters to the row counts so reruns stay exact
update public.club_clubs c set preorder_count = (select count(*) from public.club_preorders p where p.club_slug = c.slug);

-- Demo feed rows (source='seed')
insert into public.club_applications (club_slug, name, email, note, status, source, amount_krw, created_at)
select 'ai-music-aim', '김민서', 'seed-ai-music-aim-8168@clubfast.example', '첫 싱글을 내고 싶어요.', 'confirmed', 'seed', 243000, now() - interval '4 minutes'
where not exists (select 1 from public.club_applications a where a.source = 'seed' and a.club_slug = 'ai-music-aim' and a.name = '김민서');
insert into public.club_applications (club_slug, name, email, note, status, source, amount_krw, created_at)
select 'vibe-coding-shipfast', '박준영', 'seed-vibe-coding-shipfast-7294@clubfast.example', '예약 도구를 만들고 있습니다.', 'confirmed', 'seed', 243000, now() - interval '11 minutes'
where not exists (select 1 from public.club_applications a where a.source = 'seed' and a.club_slug = 'vibe-coding-shipfast' and a.name = '박준영');
insert into public.club_applications (club_slug, name, email, note, status, source, amount_krw, created_at)
select 'ai-short-drama', '이서연', 'seed-ai-short-drama-8168@clubfast.example', '3분 단편을 한 편 완성하고 싶어요.', 'confirmed', 'seed', 243000, now() - interval '19 minutes'
where not exists (select 1 from public.club_applications a where a.source = 'seed' and a.club_slug = 'ai-short-drama' and a.name = '이서연');
insert into public.club_applications (club_slug, name, email, note, status, source, amount_krw, created_at)
select '100-day-publishing', '최현우', 'seed-100-day-publishing-6224@clubfast.example', '강의 자료를 책으로 묶고 싶습니다.', 'confirmed', 'seed', 243000, now() - interval '27 minutes'
where not exists (select 1 from public.club_applications a where a.source = 'seed' and a.club_slug = '100-day-publishing' and a.name = '최현우');
insert into public.club_applications (club_slug, name, email, note, status, source, amount_krw, created_at)
select 'ai-music-aim', '정하윤', 'seed-ai-music-aim-4817@clubfast.example', '작곡은 처음입니다.', 'confirmed', 'seed', 243000, now() - interval '38 minutes'
where not exists (select 1 from public.club_applications a where a.source = 'seed' and a.club_slug = 'ai-music-aim' and a.name = '정하윤');
insert into public.club_applications (club_slug, name, email, note, status, source, amount_krw, created_at)
select 'vibe-coding-shipfast', '오세진', 'seed-vibe-coding-shipfast-8840@clubfast.example', '랜딩 페이지를 먼저 배포해 보고 싶어요.', 'confirmed', 'seed', 243000, now() - interval '52 minutes'
where not exists (select 1 from public.club_applications a where a.source = 'seed' and a.club_slug = 'vibe-coding-shipfast' and a.name = '오세진');
insert into public.club_applications (club_slug, name, email, note, status, source, amount_krw, created_at)
select 'ai-short-drama', '한지민', 'seed-ai-short-drama-2392@clubfast.example', '릴스를 꾸준히 올려 보고 싶습니다.', 'confirmed', 'seed', 243000, now() - interval '66 minutes'
where not exists (select 1 from public.club_applications a where a.source = 'seed' and a.club_slug = 'ai-short-drama' and a.name = '한지민');
insert into public.club_applications (club_slug, name, email, note, status, source, amount_krw, created_at)
select 'ai-music-aim', '윤도현', 'seed-ai-music-aim-8788@clubfast.example', '매주 한 곡씩 쓰고 싶어요.', 'confirmed', 'seed', 243000, now() - interval '84 minutes'
where not exists (select 1 from public.club_applications a where a.source = 'seed' and a.club_slug = 'ai-music-aim' and a.name = '윤도현');
insert into public.club_event_orders (event_slug, name, email, status, source, amount_krw, created_at)
select 'shipfast-landing-day', '강태윤', 'seed-shipfast-landing-day-5501@clubfast.example', 'confirmed', 'seed', 39000, now() - interval '7 minutes'
where not exists (select 1 from public.club_event_orders o where o.source = 'seed' and o.event_slug = 'shipfast-landing-day' and o.name = '강태윤');
insert into public.club_event_orders (event_slug, name, email, status, source, amount_krw, created_at)
select 'aim-single-release-day', '송미래', 'seed-aim-single-release-day-1689@clubfast.example', 'confirmed', 'seed', 39000, now() - interval '31 minutes'
where not exists (select 1 from public.club_event_orders o where o.source = 'seed' and o.event_slug = 'aim-single-release-day' and o.name = '송미래');

