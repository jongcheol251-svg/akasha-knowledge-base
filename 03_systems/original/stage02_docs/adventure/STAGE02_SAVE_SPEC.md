# AKASHA PROJECT 모험가 리부트 — 2단계 상태·저장 명세

## 캠페인 및 저장

- 봉투는 campaignId = akasha-adventure, schemaVersion = 2, payload다. 자동 저장 akasha-adventure-v1과 수동 1~10 접미사는 유지한다. 키의 v1은 캠페인 저장소 계열이며 봉투의 버전과 독립이다.
- 1단계 개발 JSON은 새 종족을 명시적으로 고르는 전환 화면으로 보낸다. 이전 두 테스트 종족을 임의 매핑하지 않는다. 이름·최초 행성·현재 위치·신분·능력·시간·revision을 유지하고 신규 2단계 필드를 초기화한다. 사용자 확인 후 자동 슬롯에만 기록하며 원본 파일과 수동 슬롯을 유지한다. 레거시·실험실 저장은 리부트 형식으로 변환하지 않는다.
- 저장은 명령 상태 검증→복제본 적용→최종 검증→자동 저장 단일 갱신이다. 탭의 관측 원문이 바뀌면 덮어쓰기를 거절한다. 브라우저 저장소에는 동시 탭의 원자적 CAS 보장이 없다.

| 경로 | 내용 |
|---|---|
| protagonist | name, speciesId(human/elf/beastfolk/drake/dwarf), identityId, powerId |
| origin / location | 최초 선택한 planetId와 현재 위치 kind/planetId. 초기에는 같은 값이며 원고 진입은 origin이 고정한다. |
| progress / resources | rank(trainee/regular/certified), merit, cr 및 재료 A/B/C. 실제 수주·승급은 미연동. |
| clock / revision | 안전한 정수 절대 경과 분과 성공 변경 수. 자정 통과만으로 회복 없음. |
| facilities | opened 내부 ID 배열과 19개 levels. 시설별 개방, 등급, 선행 단계, 재료·Cr 검증. |
| crew.members | dev 식별자, retired, fatigue 잔량, streak 연속 참가, injury 회복 잔여 횟수. 주인공 제외. |
| crew.party / presets | front 배열, rear ID 또는 null. 최대 5개 스냅샷. 로드 시 현재 부상·피로·시설·코스트 조건 재검사. |
| crew.serial / trial | 단조 증가 ID. 검증 중에는 참가 편성 스냅샷과 시험 획득 ID를 저장한다. 종료하면 스냅샷 삭제. 동일 ID의 종료 재실행을 거부한다. |
| prep.abilities / companions | 능력별·동료별 passiveId와 전용 카드 밴. 실제 승인 선택 패시브나 테스트 동료 전용 카드가 없으므로 해당 항목의 효과는 비어 있다. |
| prep.commonBans / foundRelics / relicBans / carry | 모험단 공용 카드 밴, 영구 발견 기록, 별도 유물 밴, 선택된 지참 {id, ownerId}. 지참은 임시 획득과 독립이다. |

## 인터페이스

- AkashaAdventure.create/validate/dispatch/resumeStage1/prologueEntry 및 AkashaAdventureSave.encode/decode/stage1/open은 신규 전용이다.
- AkashaFacilities.effect/quote는 승인 수치와 다음 비용·요구 등급·차단 이유를 반환한다. 조종실 지도·위협·자원·리롤·항행, 의료 HP, 훈련 XP 상한, 작전 지원 총량은 후속 단계가 읽는 값이다. 이번 단계에서 실제 지도·전투·항행을 움직이지 않는다.
- AkashaCrew.partyIssue/partyCost는 후보 편성 검수, relicOwners/relicCost/carryCost는 자격과 코스트 조회, filterCardRewards/filterRelicRewards는 후속 획득 시스템의 필터다. 전용 카드 19종은 처음부터 공개한다. 기존 채널상 무작위 획득이 가능한 15종만 전용 밴 편집 대상으로 노출한다. 지정 보상·스타터는 무작위 필터를 통하지 않는다.
- dispatch 연결 명령은 setParty, savePreset/loadPreset, spendDay, openFacility/upgradeFacility, selectPower, cardBans, selectPassive, relicBans, setCarry다. dev.provision/recruit/retire/startTrial/relicAcquired/finishTrial 및 advanceClock은 개발 검증 경로다. 성공/철수/실패는 승인된 회복·부상·연속 기록과 유물 발견의 연결 계약을 시험하며 정식 탐사나 정산을 시작하지 않는다.
- 은퇴 동료는 테스트 관리 목록과 파티에 남는다. 실제 선원실 서사 조우, 정식 인물·이능·카드·지원 효과는 승인 원고 이후 연결된다. 실제 의뢰 기한 판정은 향후 절대 경과 분을 읽는다.

## 32,768 제한과 확장

현 단계는 32,768 문자 역직렬화 한도를 유지하며 파일 입력은 동일한 바이트 상한을 적용한다. 한도를 초과하거나 저장에 실패한 후보는 기존 저장을 바꾸지 않는다. 현재의 11개 localStorage 슬롯에 생성 지도·카드 인스턴스·전투 로그·보상 대기열을 그대로 붙이면 개별 한도와 출처 저장 할당량에 걸릴 수 있다. 3단계에서 최대 25×25 격자와 층별 상태를 측정하고, 4단계 전투 추가 후 UTF-8 바이트·최대 슬롯 수·직렬화/복원 지연을 재측정한다. 노드·타일 ID와 상태 배열을 정규화하고 읽은 원본과 스키마를 보존하는 명시적 이전을 설계한다. 할당량과 트랜잭션이 필요한 경우 신규 캠페인만 IndexedDB를 검토하되 단일 HTML 출처에서의 접근 정책과 JSON 휴대 복원을 별도 검증한다. 기존 저장 엔진은 별도 변경 승인까지 유지한다.
