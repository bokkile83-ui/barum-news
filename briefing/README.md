# 오늘의 핵심 브리핑 (매일 3장 · 1080×1350)
지점장 2026.12.25 「이거 매일 만들어줘」 — 정본 모양: sample_1.png(1/2 오늘의 뉴스 6개 탭) · sample_2.png(2/2 Perplexity 08:30 핵심 이슈 4가지 + 오늘 바로 써먹을 한 줄).

만드는 법
1. 1/2: 이 저장소 index.json 에서 오늘 날짜 글(news·anbu·blog·study·yt·fin)을 읽는다. 오늘 글이 없는 탭은 가장 최근 글 + old 표시(회색). 탭마다 제목 1줄(핵심 낱말 <b>) + 글 속 숫자로 3줄.
2. 2/2: 노션 「Perplexity 트렌드·약관 레이더」(오늘 08:30 판)에서 4가지 — 각 줄 위에 출처·시각, 확정/전망 구분(전망은 <i>…</i>). 맨 아래 「오늘 바로 써먹을 한 줄」 고객 2 · 설계사 2.
3. data_YYYY-MM-DD.json(형식은 data_2026-12-25.json) → `node render.js data_YYYY-MM-DD.json out` → gap 이 0 이상이어야 한다(음수 = 겹침 → 줄을 줄인다).
4. 숫자는 원문에 있는 것만. 고객 실명·보험사 홍보 문구 금지.

## 2026.12.25 16:37 — 3장으로 (지점장 「그리하자」)
- 3/3 = 신인용 그림 설명: 오늘 가장 중요한 한 가지를 STEP 3개(그림 + 제목 + 2줄) + 「쉽게 말하면」 비유 + 「고객에게 이렇게 한 줄」.
- data 의 page 3 칸: kicker · title · sub · art(cardstyle/art 그림 이름 3개: brain calendar car checklist clock coins doc_search family hand_point heart hospital house medkit megaphone piggybank pills shield_coin stethoscope) · steps[{h,p}] · analogy · say · src.
- 글은 드림팀이 쓴다: 1·2장 = GPT 고문(노션 메인 스레드에 「[GPT 고문 · 브리핑 MM/DD]」 댓글로 오면 그 글, 없으면 GPT(API)) · 3장 = 제미나이. 방장은 이 틀에 넣어 굽고 숫자·출처를 검수한다.
- 본보기: /tmp 가 아니라 이 폴더 data_2026-12-25.json 에 page 3 견본이 들어 있다.
