# AKASHA PROJECT 모험가 리부트 — 기획 담당 ChatGPT 원고 요구서

2026-11-25 KST · 프롤로그 요청 v3 / 영입·개인 공간 요청 v2 / 기타 요청 v1 · 원고 미작성

작성과 검토는 기획 담당 ChatGPT, 최종 승인은 총감독이 담당한다. Codex는 기술 연결과 승인 원문 검증을 맡는다. 신규 설정·인물·프롤로그·대사·서술·카드 효과는 승인 원고를 받기 전 작성하거나 고치지 않는다. 아래 장면 ID·상태명은 슬롯을 식별하기 위한 제안이다. 정식 인물·행성명과 장면 내용은 승인에 따른다.

## 모든 요청에 적용하는 schema

- 기존 실제 형식은 UTF-8(BOM 없음) JSON, 최상위 schemaVersion과 scenes, 승인 manifest의 id/file/status/sha256/approval(by, version, reference)다. 장면은 id/track/title/blocks/choices, 선택적으로 once/when/onEnter, 블록은 kind(narration/speech/system)/text 및 speech의 speakerId, 선택지는 id/kind(action/dialogue)/text/target 및 필요 시 when/effects를 쓴다. 기존 ID·조건·원고 텍스트는 변경하지 않는다.
- 본 요청에 기재된 stateRead/stateWrite는 연동 계약이다. 기존 Story effects가 허용하는 것은 flag/reveal/clue/relation뿐이다. 등록, 이동, 자원, 전투, 의뢰, 영입, 승급은 각각 신규 엔진이 명령과 권한을 검증한 뒤 처리한다. 기존 side/grade/region 가정은 새 캠페인용 조건 어댑터가 필요하다. 아래 분기 이름이나 상태명을 기존 원고에 추가할 필요는 없다.
- 승인 시 스크립트/화자 목록, 요청 ID와 버전, 사용한 원작 출처, 미결 항목, 승인 근거를 전달한다. 원문 해시를 고정하고 표시에서 글과 구두점을 그대로 보존한다. 읽기·다시 열기는 지급이나 시간 경과를 발생시키지 않는다. 개발 상태는 SCRIPT_PENDING과 test/dev ID로 시험하며 정식 산출물에서 숨긴다.
- 현행 검증 명령은 node scripts/build-story.cjs --check와 node --test tests/story.test.cjs다. 리부트 전용 manifest·분기 검증 명령은 단계 승인 후 추가하므로 아직 실행 명령이 없다. 필수 검증은 도달 가능/깨진 링크, 미작성 호출, 발화자 등록, 최초/재방문, 조건 표시 및 실행 일치, 승인 해시, 웹·오프라인 동일 출력이다.

### 기존 승인 파일의 예시 (원문 일부 발췌)

출처 story/approved/akasha_prologue_v1_3_APPROVED.json, 레거시 형식 참고용. 원본 장면의 첫 블록과 첫 선택 값만 발췌했다.

~~~json
{
  "id": "prologue.arrival",
  "track": "prologue",
  "title": "에버라이트 입항",
  "blocks": [
    {
      "kind": "narration",
      "text": "좌석 아래에서 짧은 진동이 전해진다. 창밖을 메우던 별들이 서서히 뒤로 밀려나고, 구름 아래로 펼쳐진 불빛의 바다가 모습을 드러낸다."
    }
  ],
  "choices": [
    {
      "id": "leave_ship",
      "kind": "action",
      "text": "입항 통로로 나간다",
      "target": "prologue.planet-introduction"
    }
  ]
}
~~~

## 01 프롤로그와 등록

- **requestId / phase / priority** — SCRIPT_REQ_REBOOT_PROLOGUE_001 v3 / 1–2 / 정식 신규 시작 차단, 기술 골격은 독립.
- **sceneId/location · purpose** — 세 시작 행성별 진입점에서 이름·종족 선택·동맹 방문·수습 등록을 거쳐 우주선·개인 공간·능력 선택 및 첫 탐사 준비로 연결한다. 기술 검증은 dev.prologue.start.a/b/c로 분리한다. 승인 원고의 정식 장면 ID와 공통 장면에 합류하는 시점은 원고에서 제안한다.
- **context · triggers** — 새 캠페인, 미등록 상태. 궁극적 목표는 기억 복구와 자신의 정체 확인이다. 단편 기억에는 자신을 실험한 단체가 외우주에 존재한다는 정보가 있다. 시작 행성은 임시 명칭인 스툴루손 소속 행성 A, 리빌 소속 행성 B, 귀 황국 소속 행성 C로 분기한다. 주인공·동맹 담당 등 인물 ID/정식 지명은 미결. 이름 확인, 승인 장소 도달, 등록 완료 경계를 분리. 시작/등록은 저장 슬롯별 최초 1회.
- **requiredBlocks** — 이름 → 종족 → 시작 행성 → 행성별 프롤로그 → 동맹 방문 → 신분 선택 → 수습 등록 → 우주선·개인 공간 → 능력 선택 → 자유 모험 순서. 세 도입의 방문 동기와 연결 원고, 등록관 발화, 종족에 따른 외형·반응·대사 또는 서술을 제공한다. UI 조작 안내는 화자 없는 system으로 분리한다.
- **branches** — 스툴루손 왕국·나르베리아의 행성 A, 리빌 자유 민주주의 공화국·오리언의 행성 B, 귀 황국·닝싱의 행성 C. 종족 human/elf/beastfolk/drake/dwarf, 신분 mage/psychic/invoker/martial_artist/shaman. 최초 행성과 분기를 고정하고 입력 취소/재진입/저장 복귀를 정의한다. 등록 이후 신분 고정. 종족·행성·신분·능력은 서로 독립이며 종족의 시스템 효과는 없다.
- **stateRead / stateWrite** — 신규 진행, 이름, speciesId, 최초 행성과 현재 위치, 신분, 선택 능력 / 등록 시 이름·speciesId·최초 시작 행성·초기 현재 위치·신분·능력·수습 상태, 원고 승인 후 읽기와 장면 진행. 행성 프롤로그 분기는 최초 시작 행성 기록을 읽는다. 이동 및 캐릭터 상태는 엔진 명령이 처리한다.
- **visibility** — 배경의 실제 정체는 신비술사이고, 모종의 단체가 여러 이능을 강제로 주입했다. 기억 대부분이 흐릿하고 단편 기억에 실험 단체가 외우주에 있다는 정보가 있다. 기억 복구·정체 확인을 위해 모험가로서 외우주에 갈 기반과 자격을 마련한다. 이 전제의 공개 시점과 등장인물별로 아는 정보는 승인 원고에서 정한다.
- **acceptance / unresolved** — A/B/C의 최초 분기가 위치가 바뀌어도 유지된다. 다섯 종족과 신분에 스탯 등 시스템 차이를 부여하지 않는다. 실제 행성·도시·동맹 지점, 날짜, 외형/성별, 실험 단체의 정체·목적·과거·탈출, 우주선 소유 및 신원 확인 경위가 미결이다.

## 02 영입과 개인 공간

- **requestId / phase / priority** — SCRIPT_REQ_REBOOT_CREW_001 v2 / 2 / 정식 동료·시설 공개 차단, 더미 시험 독립.
- **sceneId/location · purpose** — reboot.crew.recruit, quarters, quarters.retirement, reboot.ship.personal-space, reboot.ship.facility-init. 영입·재방문·개인 공간·시설 첫 안내 연결.
- **context · triggers** — 등록 후 승인 동료/시설이 사용 가능해지는 시점. 정식 동료 최소 10명의 별도 인물 자료 필요. 최초 영입 및 첫 방문, 반복 대화, 은퇴 상태, 영입 조건 미충족/포기.
- **requiredBlocks** — 인물별 승인 프로필, 첫 대화, 영입 선택과 결과, 선원실의 반복/은퇴 및 개인 서사 연결, 능력 전환의 서사 설명, 시설 사용 이유·첫 안내. 영입 불가/정원 등 조작 문구는 system.
- **branches · stateRead / stateWrite** — 영입/보류/재방문, 조건 충족/미충족, 활동/은퇴, 편성중/대기, 하루 보내기 전후. 등급·행성·시설·피로도·부상·공개·선행 플래그 / 승인한 공개·관계·장면 완료. 영입, 시설비, 다음날 08:00와 회복 1회는 게임 명령.
- **visibility · acceptance / unresolved** — 미발견 인물과 은퇴 서사 비공개. 동일 인물 말투·지식·이전 대화 유지, 은퇴 뒤 시스템 참가 가능. 정식 인물 ID·동료 능력·지원·영입/은퇴 조건, 주인공 개인 공간의 비밀, 지참의 세계관 설명 미결.

## 03 항행과 첫 탐사 안내·정식 거점

- **requestId / phase / priority** — SCRIPT_REQ_REBOOT_TRAVEL_001 / 3 / 정식 거점 차단, A~G 검증 독립.
- **sceneId/location · purpose** — reboot.travel.first, reboot.hub.first, reboot.explore.first, reboot.explore.depth-choice. 장소 방문 동기, 항행·보급·귀환, 선택 가능한 심층 경로 설명.
- **context · triggers** — 우주선 준비 완료, 첫 항행/거점 진입/탐사 시작, 보스 후 심층 선택. 같은 장소 재진입과 임시 허가 분기 필요.
- **requiredBlocks** — 최초 및 반복 장소 서술, 승인 항로·거점 프로필, 필요 시 안내 NPC, 계속 탐색/귀환/하강 선택 텍스트. 시간·시야·잠금·리롤은 시스템 안내.
- **branches · stateRead / stateWrite** — 알려진 잠금/임시 왕복/정상 경로, 항행 취소, 방금 공략/재방문, 무항행 시작. 위치·공개 경로·층·허가 / 방문·읽기·개별 승인 플래그. 항행/하강 명령은 엔진.
- **visibility · acceptance / unresolved** — 잠긴 알려진 경로만 표시, 숨은 행성·히든 위치·새 층 정보 비공개. 정식 행성·지점·항로·비자 표현(Q14/15), 우주 표준시 용어 승인 필요.

## 04 일반 의뢰와 납품

- **requestId / phase / priority** — SCRIPT_REQ_REBOOT_QUESTS_001 / 3~5 / 정식 게시판 및 결과 원고 차단, 목표·기한 시험 독립.
- **sceneId/location · purpose** — reboot.board.offer, reboot.quest.delivery, reboot.quest.confirmed. 수주 전 의미와 지역성, 결과·납품·기한 내/초과 안내.
- **context · triggers** — 현지 동맹 지점에서 실제 생성 제안이 존재. 수주/포기/재수주, 목표 달성, 제출 또는 정산 완료.
- **requiredBlocks** — 토벌·채집·납품·조사·타일·공략 유형별 제목/요약/완료, 실제 조건을 보여주는 system, 기한 내/초과·미달 메시지 템플릿. 데이터 변수 표는 별첨으로 전달.
- **branches · stateRead / stateWrite** — 수락/보류/포기, 완료/미완료, 자동 정산/지정 납품, 제때/초과, 실패 시 임시 성과 철회. 대상·기한·확정 영수증 / 승인 읽기 기록. 보상은 영수증을 읽고 문장으로 표시한다.
- **visibility · acceptance / unresolved** — 미발견 정식 조우·지도 비밀 숨김. 초과에도 Cr/재료 전액·실적 조정만 정확히 안내. 재수주·지점·목표 분류·변수 치환 계약(Q06–08, Q14).

## 05 탐사 사건과 히든

- **requestId / phase / priority** — SCRIPT_REQ_REBOOT_EVENTS_001 / 3~4 / 정식 사건 파일 차단, 생성·전투 테스트 독립.
- **sceneId/location · purpose** — reboot.explore.event, hidden-luck, hidden-challenge. 지정 타일을 발견한 후 사건 선택·전투 진입·결과 연결.
- **context · triggers** — 적격 시드 배치와 실제 타일 진입, 미소진. 도전 보류 후 같은 타일 재방문, 결과 후 단일 소진.
- **requiredBlocks** — 승인 지역 맥락, 발견·선택·거래·연구·위험·결과·재방문, 행운형·도전형 구분. 승인 확률·비용은 별도 시스템 데이터.
- **branches · stateRead / stateWrite** — 수락/보류/재시도, 도전 승리/전멸, 적격 보상 있음/없음, 심층으로 이동한 경우 소멸. 위치·발견·시드·전투 상태 / 승인 사건 플래그. 보상·시간·소진은 탐사 명령.
- **visibility · acceptance / unresolved** — 직접 진입 전에 어떤 분석 화면에도 노출 금지. 로드 시 선택·보상 재추첨 금지. 정식 사건/위치·고유 적 배치·결핍 보상(Q09).

## 06 전투·정산 튜토리얼과 귀환

- **requestId / phase / priority** — SCRIPT_REQ_REBOOT_RETURN_001 / 4~5 / 정식 첫 전투 및 귀환 발표 차단, 기능 검증 독립.
- **sceneId/location · purpose** — reboot.battle.first, reboot.return.success, retreat, defeat. 조작 안내, 첫 성공과 철수·전멸 장면, 외우주 정산의 서사 연결.
- **context · triggers** — 첫 BattleNext 전투 및 전투 결과 이후, 정산 영수증 확정 뒤. 동료 전열/오퍼레이터 유무와 주인공 KO 가능.
- **requiredBlocks** — NPC가 필요한 경우 전투 상황에 맞는 발화, 별도 system의 손패·대상·교차 행동·턴 종료·지원·보상 안내, 성공/철수/전멸 및 솔로 분기 서술. NPC는 카드·덱·턴 UI를 인지하지 않음.
- **branches · stateRead / stateWrite** — 정상/철수/전멸, 솔로/지원 유무, 주인공 KO, 다시 열기. 영수증·부상·일시 자산 손실을 읽고 승인 읽기 진행만 기록. 재생은 지급이나 회복을 반복하지 않는다.
- **visibility · acceptance / unresolved** — 이미 승인 공개된 사실만 언급. 솔로/오퍼레이터 없는 패배 회수와 외우주 정산의 작중 설명(Q04/14), 지원·기존 부활 기술의 서술 범위.

## 07 승급·특별·서사 의뢰

- **requestId / phase / priority** — SCRIPT_REQ_REBOOT_PROMOTION_001 / 5 / 정식 승급 및 후속 의뢰 공개 차단.
- **sceneId/location · purpose** — reboot.promotion.first/second, reboot.quest.special, reboot.quest.story. 승인 목표와 임시 허가 부여, 성공/실패/철수/재도전, 영입·개인·은퇴·후속 연결.
- **context · triggers** — 실적 140 또는 440, 선행 조건·승급 신청, 지정 목표와 안전 귀환 이후 결과. 특별/서사 조건은 별도 승인.
- **requiredBlocks** — 승인 장소·담당자·목표와 맥락, 항로 허가·귀환, 조사/협상/구조/토벌 원고, 단계별 결과와 재도전·후속.
- **branches · stateRead / stateWrite** — 신청/취소, 온전한 귀환/철수/전멸, 아직 허가 중/종료, 승급1/2 각각 최초 1회, 결과 재열기. 실적·목표·허가·귀환 영수증 / 승인 스토리 플래그. 등급·보상·자격은 승급 엔진.
- **visibility · acceptance / unresolved** — 임시 허가는 승인된 방향과 목적만 표시. 실패 경로와 재도전이 이어지고 사실과 장부가 일치. 정식 행성·승급 보스/목표·담당자·특별/서사 완료 조건·허가 회수(Q13/14).

콘텐츠 설계에 해당하는 추가 카드, 선택 패시브, 정식 동료 능력·지원·코스트, 자원 분포와 확정 보상은 각 승인된 데이터 명세로 별도 수령한다. 원고가 없는 구간은 개발 기능을 검증할 수 있으나 정식 콘텐츠의 공개 기준을 충족하지 않는다.
