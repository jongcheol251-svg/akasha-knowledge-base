# 기존 콘텐츠 위치와 호출 목록

조사 기준은 최신 v0.6.9다. 아래 기존 콘텐츠 전체를 legacy-v069로 식별한다. 이번 구조 구현에서 실제 문장과 기존 데이터 모듈은 유지한다. 신규 승인 콘텐츠가 생길 때 장면별로 옮긴다.

| 저장 위치 | 콘텐츠 범위 | 호출·표시 경로 |
| --- | --- | --- |
| dist/js/data.js / NAMED | 고정 동료 이름·활동명·묘사·성격·신념·과거 | Engine.addNamed/meet/interact → app.recruitModal/characterModal |
| data.js / GENERATOR | 일반 NPC 이름·활동명·성격·재능·배경 조각 | Engine.addGenerated → 생성 인물의 저장 스냅샷·동료 화면 |
| data.js / HISTORY | 성장 환경·발현·교육·사건의 제목과 설명 | Engine.rollHistory → app.createModal/chronicle |
| data.js / EVENTS | 무작위·고정·연쇄 사건 제목·본문·선택·결과 | Engine.eventCopy/eligible/queueDue/resolveEvent → app.eventModal/eventNarrative |
| data.js / FACILITIES | 시설 소개·행동 메뉴·설명 | Engine.facility → app.facilities/chooseCardModal/cityService |
| data.js / POWERS/ENEMIES | 능력·적 설명과 전투 기술 이름 | Combat·app.battle/characterModal/enemyModal |
| dist/js/districts.js / districts | 지역 소개·보스·지역 고정 인물·단서·만남·순찰/후속 사건 | Engine.districtEvents/districtEvent/explore → 사건·동료 화면 |
| districts.js / locals | 지역 일반 인물의 고정 조각 | 지역 만남의 추첨·대화 |
| dist/js/city-data.js / backgrounds/motives/powers | 도시 캐릭터 생성의 배경·동기·능력 분류 | app.registrationModal → City.register |
| city-data.js / guide/npcs/specs/facility | 서유라·담당자·일반 NPC 이름·역할·최초/반복/상세/서비스 대사 | City.dialogue/localNpc → app.npcDialogue/cityService |
| city-data.js / maps/terrain/train/encounters | 지역·셀 설명·시설/NPC/출입구·첫 조우 묘사·조사 텍스트 | City.here/inspect → app.gridCity/gridMap |
| city-data.js / messages | 관리국 통신기 메시지 | app.arrivalMessage/communications |
| city-data.js / scenes/greetings | 프롤로그·서유라·첫 교전·진영별 연출 | app.sceneDialogue/guideIntroduction, City.passage |
| city-data.js / canalSurvey/canalFollowup | 양 진영 수로 의뢰·보고·후속 사건 | City.canalWork/canalFollowup/canalJournal → app.cityModal/canalJournalPanel |
| dist/js/city.js / objective/focus | 현재 목적지와 이동 이유 | app.routeGuide/gridCity |
| city.js / register/autoUpkeep/finish | 등록·정산·0일차 전환 알림·로그 | 상태 변경 → app.arrivalMessage/renderModal |
| city.js / canalWork/canalFollowup/renStatus | 재방문·작업·보고·진행별 결과 문장 | app.npcDialogue/활동 기록 |
| city.js / dialogue/serviceReason/activityReason/inspect | 상태별 실제 대사·선택·시설 반응·장소 조사 | app.npcDialogue/cityService/sceneFrame |
| dist/js/engine.js / eventCopy/interpolate | 기존 텍스트 토큰 치환 | 레거시 EVENTS 복사·사건 표시 |
| engine.js / promotionStatus/requestPromotion/upkeepEvent | 승급·정산 서술과 선택 | 상태 사건 → app.eventModal |
| engine.js / reviewRelationships/meet/interact/depart | 관계·동료 대화·선택·합류/이탈 텍스트 | 이벤트 또는 동료 화면 |
| engine.js / tacticsLessonText/facility | 교본·훈련·시설 안내와 시스템 결과 | app.eventModal/시설 결과 |
| engine.js / eventOutcome/resolveEvent/finishBattle/settleMonth | 사건·전투·정산 결과와 엔딩 | app.resultModal/endingModal/선택 결과 |
| dist/js/app.js / cityModal(city-entry) | 열차 도입·아키텍처 기원·진영 선택 문장 | 새로운 이야기 시작 |
| app.js / registrationModal | 등록 담당자 발화·창작 선택·개인 동기 회상 | city-registration form |
| app.js / guideIntroduction/sceneDialogue/npcDialogue | 서유라 소개와 말풍선·이전 대화·선택 | renderModal → sceneFrame/dialogueFrame |
| app.js / eventNarrative/eventModal/resultModal/endingModal | 사건·결과·엔딩 렌더링과 일부 직접 작성 문장 | renderModal |
| app.js / sceneText/speech | 기존 따옴표와 토큰 처리 | 레거시 대화 |
| app.js / storyStatus/storyMap/gridMap/routeGuide | 공개 상태를 사용하는 이름과 목적지 UI | shell/render |
| dist/js/combat.js | 전투 기술 결과·전투 로그 | app.battle/battle-log. 신규 서사 원고로 간주하지 않음 |
| docs/CHARACTERS.md, README/CONTRACT/DESIGN/과거 REVISION | 과거 인물·규칙·기획 | 레거시 문서. 신규 기준은 docs/story와 AGENTS.md |
| standalone.html, dist/downloads | 위 소스의 자동 생성 복제본 | 직접 편집하지 않고 package.py로 재생성 |

## 충돌과 교체 대기

| 기존 항목 | 충돌 | 적용 방침 |
| --- | --- | --- |
| cityModal(city-entry)의 아키텍처 | 최초 초능력자·도시 창건 기원 | 새 도착/소개 원고 승인 뒤 장면 교체 |
| city-data의 아키텍처 동상 | 구기원과 연결된 장소 | 새 지역·랜드마크 원고 필요 |
| guide 및 과거 CHARACTERS의 노선 점검원/이정표 | 프리랜서 매니저·두 공연 경력과 충돌 | 안정 ID 유지, 기존 대사 레거시 보관 |
| 도시안전연합/그림자 협약과 진영 시설 | 공연 리그 기관과 역할 차이 | 담당자·시설별 새 원고 필요 |
| 등록 즉시 미납·월말 정산·징수관 | 공연자 계약 근거 미정 | 기능을 보존하고 계약 원고를 별도 요청 |
| 열차·안전 구역 교전·훈련장 이동 | 새 행성 도착/첫 경기의 맥락 필요 | 이동 이유와 사건 연결을 승인 원고로 교체 |
| GENERATED/NAMED/지역 인물 | 신규 세계관 검수·승인 이력 미확인 | 새 조각을 임의 추가하지 않고 기존 생성 방식 유지 |
| 과거 3일차 자동승급·시그니처 문서 | 이미 바뀐 규칙 또는 폐기안 | 신규 개발 기준에서 제외 |

신규 story.js는 기존 interpolate, sceneText, eventCopy를 통과하지 않는다. 승인 원문에 변수 치환이나 따옴표 제거를 적용하지 않는다.
