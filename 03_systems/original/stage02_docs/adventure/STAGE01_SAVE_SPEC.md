# AKASHA PROJECT 모험가 리부트 — 1단계 저장 및 상태 규격

## 실행 경로

- 웹에서 dist/adventure.html은 승인 원고 대기 화면을 제공한다. 개발 검증은 같은 경로의 ?dev=1에서 진행한다. 기존 dist/index.html과 그 개발 실험실은 기존 경로를 사용한다.
- adventure-development.html은 별도 개발용 단일 HTML이다. 외부 파일 요청 없이 직접 열 수 있다. 배포판으로 전환할 때 이 개발용 파일을 포함하지 않는다. 개발 분리는 공개 기능에 대한 연결을 제거하는 방식이며 인증 기능이 아니다.

## 저장 키와 봉투

| 항목 | 계약 |
|---|---|
| 캠페인 ID | akasha-adventure |
| 스키마 버전 | 1 |
| 자동 저장 | akasha-adventure-v1 |
| 수동 저장 | akasha-adventure-v1-slot-1 ~ akasha-adventure-v1-slot-10 |
| JSON | UTF-8, 최상위 campaignId/schemaVersion/payload. 내부 위치·참조·열거형·정수 검증 |
| 편집·불러오기 | 손상 및 타 캠페인 파일은 변경 없이 거절. 성공 명령 후 자동 저장, 수동 불러오기 자체는 자동 저장을 바꾸지 않음. 내보내기는 현재 불러온 상태 기준 |
| 동시 편집 | 확인 시 읽은 슬롯 원문과 저장 직전 원문을 대조. 일치할 때만 단일 키 갱신. 같은 출처의 탭이 실제 쓰기 순간에 경합할 수 있는 브라우저 저장소에는 트랜잭션 잠금을 제공하지 않음 |

등록 확정, JSON 가져오기, 덮어쓰기, 삭제 시 대상 정보를 확인한다. 저장 실패 시 진행 중인 메모리 상태를 교체하지 않는다. 지원 브라우저에서 웹 저장과 파일 HTML 저장은 출처에 따라 독립이므로 이동할 때는 JSON 내보내기·가져오기를 사용한다.

## payload

| 경로 | 값 |
|---|---|
| mode / content | development / SCRIPT_PENDING |
| protagonist.name | 앞뒤 공백 제거한 유니코드 1~18자, 제어 문자 금지 |
| protagonist.speciesId | dev-species-01 또는 dev-species-02. 두 값 모두 개발용이며 효과 없음 |
| protagonist.identityId | mage, psychic, invoker, martial_artist, shaman. 확정 후 변경 명령 없음 |
| protagonist.powerId | strength, prism, ember, gravity. 표시명만 괴력, 광막, 화염, 중력 |
| origin.planetId | 최초 시작 행성. 생성 뒤 변경하는 명령이 없음 |
| location.kind / location.planetId | ship / 현재 행성. 생성 직후는 최초 시작 행성과 같음. 로드 검증은 두 행성이 달라도 각각 확인 |
| progress.rank / progress.merit | trainee / 0 |
| resources.cr / resources.materials | 150 / A 0, B 0, C 0. 이번 단계에는 지급·소비 명령 없음 |
| clock.elapsedMinutes | 0부터 시작하는 안전한 정수 절대 경과 분. 개발 표시의 1일 00:00은 임시 표시 |
| revision | 0부터 시작하는 성공한 상태 변경 수 |

## 개발 시작 행성 및 원고 연결

| planetId | 임시 표시 | 제안 진입점 |
|---|---|---|
| dev-planet-a | 스툴루손 소속 행성 A | dev.prologue.start.a |
| dev-planet-b | 리빌 소속 행성 B | dev.prologue.start.b |
| dev-planet-c | 귀 황국 소속 행성 C | dev.prologue.start.c |

AkashaAdventure.prologueEntry(state)는 origin.planetId로 ID를 고른다. 항행 명령이나 서사 실행은 이번 계약에 없다. 장면 원문과 정식 종족 데이터가 승인되면 별도 문서를 통해 등록한다. 주인공의 궁극적 목표와 외우주 단서의 공개 요구는 SCRIPT_REQ_REBOOT_PROLOGUE_001 v2에 기록한다.

## 기술 인터페이스

- AkashaAdventure.create({name,speciesId,startPlanetId,identityId,powerId})는 개발 시작 상태를 만든다. validate(state)는 저장과 명령 실행에 사용하는 검증이다.
- dispatch(state,{type:'selectPower',powerId})와 dispatch(state,{type:'advanceClock',minutes})만 승인된 상태 명령이다. 등록·종족·최초 행성은 다른 명령으로 바뀌지 않는다. 상태 변경 요청이 실패하면 입력 상태와 저장은 유지된다.
- clockView는 표시용 일·시·분을 계산한다. camera는 7열×5행 기준으로 가장자리와 작은 지도에서 뷰를 제한한다. 아직 실제 탐사 지도 렌더러는 연결되지 않았다. pageSlots는 선택 영역 15칸과 15번 다음을 제공한다.
- AkashaAdventureSave의 encode/decode는 캠페인 저장을 검증한다. open(storage)의 inspect/write/remove는 이 캠페인 키만 다룬다.
- 검증은 node --test tests/adventure-stage01.test.cjs, 브라우저는 NODE_PATH에 playwright-core를 추가하고 node tests/adventure-stage01-browser.cjs, 빌드는 python scripts/package-adventure.py로 실행한다. 기존 게임의 테스트·패키지 체계도 함께 보존한다.
