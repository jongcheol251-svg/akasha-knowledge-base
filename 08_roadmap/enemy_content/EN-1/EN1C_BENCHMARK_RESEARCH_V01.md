# FAR LIGHT — EN-1C 성공작 벤치마크 연구 V01

- 2026-12-01 KST / main c870c825876b8770db957d1e1d66e24f0cc3b409 / 시작 EN 5a6bdd933fd0636056c06ef44632fb5be77beb57.
- 총감독 직접 지시: “훌륭하다. 계속 작업을 진행하라. 특히 벤치마킹을 해오는 과정을 중요하게 보고 있다. 대대적으로 성공한 게임들에게서 성공한 포인트를 상세히 분석하고 이를 우리 게임에도 적용시키자!”
- 상태 IDEA/외부 문헌 기반 연구. 타 작품 플레이·코드 분석·승률 실측을 수행했다고 주장하지 않는다. 흥행/평가/개발자 의도/실제 기능과 설계적 해석을 분리. 성공이 개별 기믹에 의해 발생했다는 인과관계는 확인할 수 없다.
- [EN-1B](EN1B_PLANET_ALLOCATION_ROSTER_V01.md) blob 5b1e534e197aad8f4a5355209c8b861985003a5f, [초기 보스 워크시트](../EN1_BOSS_CONCEPT_WORKSHEET_V01.md) blob e2883a59c92d5f5accdd76921bdcf47429c001ad, [기존 보스 감사](../EN0B_BOSS_AUDIT_V01.md) blob 2ba9c258c22b4152100fa0d344db9d407c85e3, [검수 계획](../EN0G_VALIDATION_PLAN_V01.md) blob 171ede52592217d0e7bad77fb294b538bc4da828. 총감독 명칭/권속 자유 수량 최신 오버레이 유지.
- 선정: 핵심 직접 비교 Slay the Spire, Monster Train; 전술 명료성 Into the Breach(비덱빌딩·비보스 중심 비교); 파티 보스 Darkest Dungeon II; 타이밍·반응 Wildfrost; 파티 덱 시너지 Across the Obelisk. 마지막 3개는 특정 원리 비교로 활용하며 6개 모두 동일한 상업 성공 수준이라고 주장하지 않음.

## 1. 성과 확인 및 출처 신뢰도
Steam 영어 리뷰는 조사일에 검색/열람한 색인 스냅샷(실시간 집계 아님), 서로 다른 크롤 시점, 오프토픽 제외 여부 주의. 판매량과 리뷰 수/긍정률/플레이어 수는 별개. 자료 등급 P=개발사/공식 발표/공식 상점·수상기관, I=개발자 인터뷰 기사, W=위키/커뮤니티 데이터, H=역사 패치(공식 또는 재게시). 이후 모든 전술 가치·적용은 기획자 추론.
| 작품 | 성공 확인 | 기준 |
|---|---|---|
| Slay the Spire | 2019 GDC 시점 누적 판매 150만+; 영어 76,864/97% | S01~04 |
| Monster Train | 개발사 50만 플레이어 발표(출시 약 1년); 영어 12,273/96% | S05~07 |
| Into the Breach | BAFTA 2019 Original Property, D.I.C.E. 전략/시뮬레이션 수상; 영어 12,680/93% | S08~11 |
| Darkest Dungeon II | 영어 12,235/75%; 전작 판매600만+ 및 II EA 30만+는 2023 보도 기준, 구분 | S12~13 |
| Wildfrost | 영어 5,344/91% | S14 |
| Across the Obelisk | 영어 7,890/81%(직접 열람 스냅샷, 오프토픽 제외 표시) | S15 |

## 2. 출처 목록 및 확인 한계
- S01 P [GDC 2019 Anthony Giovannetti — Metrics Driven Design and Balance](https://www.gdcvault.com/play/1025731): 초기부터 지표 중심 개발과 EA 피드백. 발표 소개 확인, 영상 전체 시청 아님.
- S02 I [Game Developer 2019-03-20, After a worrisome start](https://www.gamedeveloper.com/business/after-a-worrisome-start-i-slay-the-spire-i-has-sold-more-than-1-5-million-copies): GDC 판매량 발표, 초기 부진 후 스트리머 노출.
- S03 I [Game Developer, How Slay the Spire devs use data](https://www.gamedeveloper.com/design/how-i-slay-the-spire-i-s-devs-use-data-to-balance-their-roguelike-deck-builder): 선택률/승리 덱 포함률, 적별 피해 및 데이터 필터, 무한 콤보 연구. 단순 상관관계를 인과로 해석 금지.
- S04 P [Steam Slay the Spire](https://store.steampowered.com/app/646570/slay_the_spire/?l=english); [GDC Casey Yano Success through Marketability](https://www.gdcvault.com/play/1026463/): 주기 업데이트·커뮤니티·현지화 등 별도 성공 요인.
- S05 P [Shiny Shoe 500,000 players](https://shinyshoe.com/news/monster-train-welcomes-500000-players/): 플레이어 수이지 판매량 아님.
- S06 P [Steam Monster Train](https://store.steampowered.com/app/1102190/Monster_Train/): 복수 층 방어 전투 구조.
- S07 P [GDC 2021 Mark Cooke Monster Train Postmortem](https://gdcvault.com/play/1027281/Independent-Games-Summit-Monster-Train): 피드백 중심 제작 과정 소개(전체 영상 미시청).
- S08 P [Steam Into the Breach](https://store.steampowered.com/app/590380/Into_The_Breach/).
- S09 P [BAFTA 2019](https://www.bafta.org/media-centre/press-releases/winners-announced-british-academy-games-awards-in-2019/), [D.I.C.E. 2019](https://www.interactive.org/games/video_game_details.asp?idAward=2019&idGame=1618).
- S10 I [Game Developer, Into the Breach UI design](https://www.gamedeveloper.com/design/-i-into-the-breach-i-dev-on-ui-design-sacrifice-cool-ideas-for-the-sake-of-clarity-every-time-): 이해하기 어려운 무기/패턴 삭제, 예고·툴팁의 명료성.
- S11 P [GDC Matthew Davis, Into the Breach Design Postmortem](https://www.gdcvault.com/play/1026333/Into-the-Breach-Design): 반복 설계/삭제/RNG/난이도 질문, 소개 확인.
- S12 P [Steam Darkest Dungeon II](https://store.steampowered.com/app/1940340/?cc=us&l=english).
- S13 I [Game Developer 2023-05-08, Darkest Dungeon II EA process](https://www.gamedeveloper.com/production/how-darkest-dungeon-ii-s-developers-evolved-their-early-access-process): 전작 600만+, II EA 30만+, 전작 긴 플레이 시간 개선 방향.
- S14 P [Steam Wildfrost](https://store.steampowered.com/app/1811990/Wildfrost): 공개 행동 카운터; [PC Gamer review](https://www.pcgamer.com/wildfrost-review/) 외부 평가 참고.
- S15 P [Steam Across the Obelisk](https://store.steampowered.com/app/1385380/Across_the_Obelisk/): 4영웅 개인/협동, 직업/덱 조합.
- S16 W [Guardian](https://slaythespire.wiki.gg/wiki/Sharp_Hide), [보조 가이드](https://dood.gg/en/slay-the-spire/bosses/the-guardian/): 모드 전환 조건 및 공격 예고 변경.
- S17 W [Time Eater](https://slaythespire.wiki.gg/wiki/Time_Eater): 카드 사용 누적·턴 종료·강화.
- S18 W [Bronze Automaton](https://slaythespire.wiki.gg/wiki/Bronze_Automaton): 두 권속·카드 탈취/회수 및 강공 주기.
- S19 W [Monster Train Daedalus](https://monster-train.fandom.com/wiki/Daedalus%2C_the_Professor), [Battle](https://monster-train.fandom.com/wiki/Battle): 결전 전 폭발물, Relentless 구간.
- S20 W [Seething Sigh](https://darkestdungeon.wiki.gg/wiki/Seething_Sigh), [Dreaming General](https://darkestdungeon.wiki.gg/wiki/General): 부위 피해에 따른 강공 저지, 뿌리 공격으로 위험 완화.
- S21 W [Wildfrost Enemies](https://wildfrostwiki.com/Enemies), [King Moko](https://wildfrostwiki.com/King_Moko), [Infernoko](https://wildfrostwiki.com/Infernoko): 피격 양측 강화, 동료 처치 공격력 흡수. 적 목록 직접 열람.
- S22 H [Across the Obelisk v0.8.2 (2022-04-08)](https://steamdb.info/patchnotes/8524998/), [v0.8.21 (2022-04-12)](https://steamdb.info/patchnotes/8545671/): Archon Nihr 방어·표적 대응 대안 및 전투 시간 변경. 역사 패치 재게시/검색 발췌, 현재 버전 기믹 확정 아님.
- 제한: S16~20 일부 wiki.gg/Fandom 본문 403/robots 제한; 검색 색인 발췌 및 확인 가능한 보조 자료만 사용. 정확 수치/패턴 전체·현재 패치 재현 주장 금지. S22 공식 Steam 영어 패치 본문 접근 실패, 재게시 검색 발췌로 한정. 현재 버전의 실제 플레이 검증은 후속 별도. 외부 문구 원문 복제/자산 사용 없음. 이전 체크포인트 BM-R01~07 역사 연구 보존.

## 3. 작품별 분석 (사실 → 기획 추론 → 적용 → 위험/검수)
### BM-C01 Slay the Spire — 위험 예고와 덱 검증
- 사실 S01~04/S16~18: Guardian은 피해에 따른 모드 전환으로 다음 예고 변경; Bronze Automaton은 권속이 카드를 빼앗고 처치로 회수, 본체 강공 주기; Time Eater는 카드 사용 누적에 따른 강제 턴 종료/근력 강화. 개발자 데이터/피드백 기반 조정.
- 해석: 덱 화력만 평가하지 않고 카드 순서·피해 유형·상태·표적·회복/방어 비용을 다른 조우에서 평가. 예고 덕분에 위험 예방이 실질적인 공격 보상. 실패 이유를 학습 가능. 높은 평가가 이 요소만으로 발생했다는 주장 아님.
- 적용: 공격으로 생장/자세 전환에 개입하는 L-B02/Q-B01, 기능별 부위 파괴 H-B02, 행동 경제 H-B01/Q-B02. 일반 N03의 완막 보상과 보스의 질적 행동 변화를 구분.
- 금지/위험: 파티 전체 강제 턴 종료, 무조건 카드 수 제한, 핵심 카드 탈취, 피해 캡의 직접 이식. 독립 에이전트마다 AP·덱·손패가 있고 자유롭게 순서 교환, 실제 자동 카드/독립 타격 구별. 특정 덱 아키타입의 완전 봉쇄 금지.
- 검수: 카드 제시 선택률·적별 손실·기믹 발생률·공략 선택률·초기4능력/시너지별 분포. 승리 덱 포함률은 획득 가능성/생존자 편향/숙련도 통제 없이 너프 근거 아님. 공개 예고 변화·취소/KO·저장/RNG.

### BM-C02 Monster Train — 준비가 결전에 기여
- 사실 S05~07/S19: 복수 층 방어, Daedalus 결전 전 위험물 생성, Relentless 구간. 개발자 피드백 문화 발표.
- 해석: 즉시 공격과 미래 위협 처리의 기회비용, 빌드의 지속성·대응력. 준비와 결전이 다른 선택을 요구. 층별 공간 자체가 핵심인 원작과 차이.
- 적용: 수분 방출 L-B05, 지휘 군체 L-B04, 운반 주기 H-B05, 호흡 Q-B05. 공개 강공 전에 준비하고 남은 기능을 이용. 위험물/권속은 실제 기능이 필요할 때만 자유 수량 추가.
- 금지/위험: 복수 층/배치 슬롯 신설, 카드 개입 불가 연속 결전, 소환 수량 채우기. 새 페이즈 준비 턴이 무료 회복/무한 성장으로 변질되지 않게.
- 검수: 준비 AP 대비 실제 위험 예방, 파티 HP·지원 잔량/유효 회복, 준비 턴 진입 및 복원, 본체 KO 시 권속 정지. 장기 반복과 정상 장기전 구분.

### BM-C03 Into the Breach — 명료한 위협과 예방
- 사실 S08~11: 개발자는 행동 결과 이해를 해치는 무기/패턴을 제거했고 시각 설명과 공격 예고를 중시. 비덱빌딩 전략 게임.
- 해석: 결과를 공개해도 행동 자원이 유한하면 선택 난이도는 남는다. 실패가 숨은 정보보다 선택 비용에서 발생하도록 설계. 위험의 해법을 하나로 제한하지 않음.
- 적용: L-B01 돌진 준비/균형, Q-B03 집중 위협, H-B02 부위와 다음 행동, B05 지정 지휘 취소. 유인→대상별 피해 산정→전담→실제 수혜자의 G1 D04/D05 순서와 실제 UI 정합.
- 금지/위험: 격자/밀치기/아군 오인 공격/미래 덱 순서 전지 공개. 숨겨진 RNG 결과를 미리 보여주지 않음. UI 새 기능 요구는 G 별도 승인, 기존 F5 예고 활용.
- 검수: 예고만 읽고 다음 행동·대상·성공/실패 원인 이해하는지(초견/숙련 분리), 조회 RNG 무소비, 실제 변경된 예고와 행동 일치. 플레이어 설명과 로그 대조.

### BM-C04 Darkest Dungeon II — 본체 외 전술 과제
- 사실 S12~13/S20: Seething Sigh 부위 피해가 위험 공격 저지와 연결, Dreaming General은 뿌리 대응으로 누적 위험을 낮춤. 전작의 장기 플레이 문제를 개선하려던 개발자 인터뷰.
- 해석: 본체 피해가 아닌 위험 예방에도 공격 자원을 사용할 이유가 생김. 일부 전술이 정해진 공격량/횟수 유지 루틴으로 굳어질 위험.
- 적용: H-B02 독립 기능 파괴, L-B03 지정 흡수 저지, L-B04 지휘 대상 제거/두 웨이브. 부위/권속이 위험의 실제 원천이어야 하고 제거 시 행동·예고 변화.
- 금지/위험: 고정 랭크/사거리, 매 턴 필수 부위 타격수, 새 스트레스/관계 시스템 이식. 본체 접근 경로는 기존 B05 영구 면역 예외 외에 강제로 닫지 않음.
- 검수: 본체 집중 vs 권속 우선 각각 실제 적격 편성에서 비용/위협 차이, 권속 KO·흡수·정지·부활 자격, 생명 링크 DPS 중복 방지. 본체 면역/최종 승패 기존 승인 보존.

### BM-C05 Wildfrost — 타이밍과 양면적 위험
- 사실 S14/S21: 행동 카운터, King Moko 피격에 따른 양측 강화, Infernoko 아군 처치 공격력 흡수.
- 해석: 하나의 조건이 득실을 만들면 공격 시점/표적 우선순위가 단순 최대 화력과 다르게 결정. 짧은 규칙과 상호작용의 결합.
- 적용: H-B03 과부하 임계, L-B03 흡수 지정과 처치 기회, L-B05 축적/방출, Q-B04 노출 예고. 위험을 유도해 보상을 얻는 연구; 성공/실패 비용은 기존 피해/방어/예고 활용.
- 금지/위험: 전체 적/아군 행동 카운터 도입, 모든 타격에서 근력 양측 증가, 권속 사망의 무조건 본체 강화. 독립 타격·실제 HP·카드 완료 계약 분리; 시드/KO/재귀 경계.
- 검수: 다중 타격/단일 강타/지속 피해, 실제 양수 vs 완막/면역, 과부하 반복 스킵과 정상 공략, 예상보다 큰 복합 반응.

### BM-C06 Across the Obelisk — 파티 시너지와 대체 경로
- 사실 S15/S22: 4영웅 개별 덱·다양한 직업 조합; 역사 패치에서 방어/표적 조절 등 대안 언급. 현재 보스 상세 기능 확인 한계.
- 해석: 방어·지원의 가치는 아군이 공격을 위한 AP를 확보하는 데서도 발생. 편성 조합의 강점이 적의 정답 파티로 굳어질 위험.
- 적용: Q-B03 집중 위협의 유인/전담/자체 방어; H-B04 교란 제거와 공격 순서; Q-B02 규약 감수 비용/협력. 루이 드로우·루벨리아 정령/회복·보든 상태/운·시리우스 교란·리샤 전담·백하 검 배치 및 4능력과 실제 적격 연계.
- 금지/위험: 4영웅 필수, 역할 슬롯 강제, 속도/턴 큐 도입, 고정 턴 제한/즉사 일괄 적용. 동일 인원/비용 내 비교, 1인도 유효.
- 검수: 9역할군/5정책/V08/CASE01~04/09, 유물·오퍼레이터 없는 기준선, 실제 드로우/AP·실흡수/회복·피해, 탐사 비용. 지원은 카드 사용 아님.

## 4. FAR LIGHT 전용 설계 원리 (기획 후보)
| 원리 ID | 내용 | 근거/적용 | 검수할 위험 |
|---|---|---|---|
| BP01 | 공개된 위협과 선택 비용 | BM-C01/03, 모든 보스 | 예고 오표시·실제 대상·KO·숨은 RNG |
| BP02 | 위험 저지와 대응 성공 보상 | BM-C01/03/04, L-B01/L-B02/Q-B01 | 특정 피해 하한·무한 무행동 |
| BP03 | 준비와 공세의 시간 배분 | BM-C02/05, L-B05/H-B05/Q-B04/Q-B05 | 반복 대기·공략 창 강제 |
| BP04 | 표적마다 다른 기능/승리 경로 | BM-C01/04, L-B03/L-B04/H-B02/Q-B02 | 의무 반복 타격·권속 보상·생명 링크 |
| BP05 | 위험과 보상을 동시에 고려 | BM-C05, H-B03/L-B03 | 다중 반응·재귀·무한 스킵 |
| BP06 | 파티 협력과 솔로 대체 | BM-C03/06, Q-B03/H-B04/Q-B02 | 역할/카드/유물/지원 강제 |
| BP07 | 단순한 규칙의 복합 깊이 | BM-C03/05, 일반→엘리트→보스 | 과도한 예외·정보량·유사 기믹 |
| BP08 | 계측·반복 개선·커뮤니티 | BM-C01/02, EN-0G | 지표의 인과 오해·과거 FAIL 삭제 |

## 5. 벤치마킹을 상시 설계 절차로 편입
- 각 EN-2~6 개별 설계에 benchmark_id/source/확인 사실/원리/기존 FAR LIGHT 계약/변형 이유/적용하지 않을 요소/대체 경로/위험/검수 ID 기록. 신규 시스템·카드·유물·경제·UI는 별도 승인. 근거 없는 작품 성공/정확한 기믹 단정 금지.
- 초기 프로토타입은 원형 1개→단일 변수 비교→독립 시드→실제 플레이 피드백. 기존 EN-0G 조건별100/문제1000회 목표, 스모크5~10 seed, 실제 결과 NOT_RUN. 덱/유물/오퍼레이터·인원/비용/성장·층/seed 통제. 표본 100에서 희귀 문제 미확인≠안전 입증.
- 결과 열: 선택 가능한 대응/선택 빈도, 실제 위험 저지/기믹 발생·기믹 전 처치, 예고 이해, HP/AP/드로우/회복/흡수/KO, 장기 정체·지원 소비, 실제 플레이 설명. 플레이어의 선택률/승률만으로 재미 확정 금지.
- 고유성: 우주 탐사 세계관, 에이전트 독립 덱/AP, 자유 행동 순서, 피해 전담·유인, 역할과 편성 자격, 탐사 누적 비용을 중심으로 재구성. 다른 작품의 수치·명칭·캐릭터·외형·코드/아트 복제하지 않음.
- 15개 PLAN 보스별 적용은 별도 EN1C_BOSS_EXPERIENCE_MATRIX_V01.md. 기존 연구와 새 제안은 승인 아님. 본편 main/코드/자산/승인 변경 금지.
