# ChatGPT 전달용 콘텐츠 규격 v1

원고는 BOM 없는 UTF-8 JSON으로 받는다. 실제 보이는 문장을 data나 app.js 안에서 재작성하지 않고 story/approved에 그대로 보관한다. 현재 규격의 완전한 비서사 예시는 story/samples/pipeline.json에 있다. 이는 승인 원고가 아니다.

## 파일과 승인

- story/drafts는 검토 자료, story/approved는 사용자 승인 파일을 보관한다.
- 파일은 schemaVersion 1과 scenes 배열을 가진다. 파일명은 영문·숫자·점·밑줄·하이픈과 .json 확장자를 쓴다.
- 승인 후 story/manifest.json의 approved 배열에 id, file, status, sha256, approval을 기록한다. file은 approved/파일명.json, status는 approved다. approval에는 by=user, version, reference가 필요하다. reference에는 사용자가 승인한 메시지·문서의 식별 근거를 적는다.
- SHA-256은 승인받은 원본 파일의 바이트를 기준으로 한다. scripts/build-story.cjs는 이를 계산해 비교하며 기존 승인값을 갱신하지 않는다. 공백 변경도 실패한다.
- .gitattributes는 승인 JSON의 Git 줄바꿈 자동 변환을 막는다. 배포용 JSON도 원본 바이트를 그대로 복사한다.
- 승인 파일 추가·삭제, 미등록 파일, 중복 장면, 미작성 장면 연결과 화자 오류를 검사한다. manifest의 pending 목록에서 실제 승인된 장면을 제거한다.
- 사용자 재승인을 거쳐야 승인 파일과 해시를 갱신할 수 있다. 테스트용 임시 승인 자료는 테스트 중에만 생성하며 게임 원고로 등록하지 않는다.

## 장면

| 필드 | 형식과 의미 |
| --- | --- |
| id | 고유 장면 ID. 예약 ID는 CONTENT_REQUEST.md 참조 |
| track | prologue, main, faction 중 하나 |
| title | 화면에 보이는 승인 제목 |
| once | 생략 시 일회성. false이면 반복 진입 허용 |
| when | 등장 조건. 생략하면 조건 없음 |
| onEnter | 진입 시 진행 효과 배열. 생략하면 없음 |
| blocks | 순서대로 표시할 본문 배열. 최소 1개 |
| choices | 선택지 배열. 최소 1개 |

일반 흐름은 Story.enter(state, catalogue, sceneId), Story.view(state, catalogue), Story.choose(state, catalogue, choiceId)다. 앱은 현재 장면을 저장 데이터에서 읽어 렌더링한다. 신규 프롤로그의 등록·전투·지도 이벤트에 연결하는 작업은 실제 원고 승인 후 진행한다.

## 본문과 발화

| 필드 | 형식과 의미 |
| --- | --- |
| kind | narration, speech, system 중 하나 |
| text | 승인 원문 문자열. 줄바꿈은 JSON의 \n 사용 |
| speakerId | speech에서 필수. characters.json에 등록된 내부 ID |
| identityField | 표시할 신원 필드. 생략 시 name |
| when | 해당 본문만 표시하는 조건 |

narration은 서술, speech는 실제 발화, system은 플레이어 조작·규칙 안내다. system을 세계관 서술이나 대사 작성의 우회 수단으로 사용하지 않는다.

모든 문장을 일반 텍스트로 출력한다. HTML/Markdown을 해석하지 않으며 변수 치환·trim·어휘 수정도 하지 않는다. 글머리·강조 등 추가 서식이 필요하면 원문을 고쳐 넣기 전에 구조 확장을 요청한다. 원고의 text에는 화자의 이름 표기를 포함하지 않고 speakerId를 쓴다.

대사는 가급적 바깥 큰따옴표 없이 전달한다. 렌더러는 큰따옴표 한 쌍을 붙인다. 원문 전체가 이미 “ ” 또는 " " 한 쌍으로 감싸져 있으면 그대로 출력한다. 내부 인용은 수정하지 않는다. 줄바꿈과 공백은 pre-wrap으로 보존한다.

## 선택지

| 필드 | 형식과 의미 |
| --- | --- |
| id | 같은 장면 안에서 고유한 선택 ID |
| kind | dialogue이면 주인공 실제 발화, action이면 행동 선택 |
| text | 승인 원문. dialogue에만 큰따옴표 적용 |
| target | 다음 승인 장면 ID. null이면 장면 종료 |
| when | 선택지가 표시되는 조건 |
| effects | 선택한 뒤 기록할 진행 효과 |

화면에서 숨긴 선택을 직접 실행해도 조건을 다시 검사한다. 선택 효과를 임시 상태에 적용한 뒤 다음 장면의 조건을 검사하며 실패하면 현재 상태를 변경하지 않는다. 선택 결과와 완료 장면을 기록한다.

## 조건

모든 조건 키는 AND로 결합한다. all 배열은 모두, any 배열은 하나 이상, not 객체는 부정을 의미한다.

| 조건 | 값 |
| --- | --- |
| side | hero 또는 villain |
| region / pos | 기존 지도 내부 ID / 셀 좌표 문자열 |
| day / minute / grade | min과 max를 선택적으로 갖는 정수 범위. 경계 포함 |
| flag | track, key, value 객체. 해당 트랙의 플래그와 정확히 비교 |
| completed | 이전 장면 ID |
| choice | scene과 id 객체. 이전 선택과 비교 |
| relation | id와 선택적 min/max. 지정 인물의 관계 값 |
| clue | 발견한 단서 ID |
| revealed | id와 field. 해당 인물 정보 공개 여부 |

minute는 0~1439, day는 기존 절대 일차, grade는 F=0, E=1 등 기존 엔진 수치다. 20시 이후 다음날 08시 전처럼 자정을 넘는 조건은 any로 두 범위를 표현한다. 새 지역 이름을 코드에서 임의 생성하지 않는다.

## 진행 효과와 신원 공개

| type | 추가 필드 | 처리 |
| --- | --- | --- |
| flag | track, key, value | 해당 트랙 플래그 값 설정 |
| reveal | id, field | 해당 정보 공개 |
| clue | id | 단서 획득 기록 |
| relation | id, value | 해당 인물 관계 값을 지정 |

flag 값은 문자열·불리언·유한 숫자다. 임의 JavaScript 실행과 저장 객체 경로 접근은 지원하지 않는다. 전투·보상·등록·지도 이동은 기존 게임 엔진의 연결 지점에서 처리하며, 원고의 effects로 임의 상태를 직접 수정하지 않는다.

guide_yura의 name, species, occupation, remnant, caritas는 독립 공개 정보다. 렘넌트를 공개해도 카리타스는 공개되지 않는다. legacy npcKnown/guideMet/guideAid로 이미 알던 본명은 본명에 한해 이어받는다. 과거 경력과 플레이어 진영은 별도다.

onEnter의 reveal은 해당 장면을 표시하기 전에 적용된다. 자기소개 이전 발화와 이후 발화의 이름 표기를 다르게 해야 하면 장면을 나누고 공개 효과를 그 연결에 둔다. 어느 장면에서 공개할지는 승인 원고가 결정한다.

## 저장과 배포

새 진행은 선택적 state.story에 version 1, current, tracks, completed, choices, revealed, clues, relations로 저장한다. 기존 save version 1과 neon-oath-v1 자동 저장, 1~10번 슬롯 키를 계속 사용한다. story가 없는 구세이브를 읽을 수 있으며 사용 전까지 새 상태를 추가하지 않는다.

외부 웹 실행은 dist/story의 JSON을 fetch한다. 단일 HTML은 같은 소스로 생성한 story-content.js의 내장 데이터를 읽는다. 일반 모드는 승인 파일만 로드하고 개발 샘플은 ?dev=1의 명시적 검증 실행에서 연다. pending은 실행 가능한 장면이 아니다.

node scripts/build-story.cjs로 승인 검사와 콘텐츠 생성을 실행한다. --check는 생성물과 원본의 일치를 검사한다. Python 패키징도 이 검사를 먼저 실행한다. story 디렉터리는 배포본과 소스 ZIP에 포함되며 drafts와 원본 XML은 일반 게임 데이터 로더가 읽지 않는다.

## v0.7.0 연결 규격 추가

프롤로그 v1.2의 원본 schemaVersion 1과 필수 필드는 유지했다. story/manifest.json에 승인 파일 1개와 13개 장면을 등록했다. 이전 미작성 목록은 해제했다.

characters.json에서 실제 이름 미정인 등록관의 name은 null을 허용한다. 공개 전 관찰·역할 호칭은 publicLabel로 관리한다. 서유라의 공개 전 호칭은 승인된 ‘모자를 쓴 여자’다. 실제 신원 공개는 여전히 reveal 효과만 처리한다.

Story.choose(state, catalogue, choiceId, {defer:true})는 승인 선택을 기록하고 target 실행을 보류한다. 다음 장면 ID 자체는 원고에서 읽은 값 그대로 반환한다. Sky 연결부가 campaign.wait에 목표 장면·조건·목적지 셀을 저장한다. 실제 이동·전투·휴식이 성공하면 Story.enter를 호출한다. 엔진이 허가한 재도전에 한해 enter의 {replay:true}를 사용한다. 원본 when·effects·onEnter·once·target은 변경하지 않는다.

추가 저장 상태 campaign(version 1)은 원고 버전, 실행 단계, 등록 프로필, 이동 대기, NPC의 following/stationary/unavailable, 교전 결과·중계·진영·정산 이력, 최초 정산과 숙박 처리 상태를 가진다. 기존 story(version 1)과 슬롯 키는 유지한다.

화면용 목표는 HANDOFF의 승인 표를 story/prologue-ui.json에 보관한다. 현재 목표와 퀘스트가 campaign·story·기존 의뢰 플래그를 조회하며 별도 완료 플래그를 저장하지 않는다. 추가될 동행 상태 서술은 별도 승인을 받은 뒤 ui.companion.following에 연결할 수 있다. 현재는 미작성 상태로 두며 임의 문장으로 채우지 않는다.


## v0.7.1 순차 표시 규격

원고의 blocks, choices, when, effects는 변경하지 않는다. Story.view는 유효 블록/선택지를 반환하고 렌더러가 한 블록만 표시한다. Story.reading/advance는 state.presentation(version 1)의 key, index, completed, choicesVisible만 변경한다. index는 현재 조건을 통과한 블록 배열의 0부터 시작하는 위치다. key는 story:<장면 ID>다. 마지막 유효 블록에서만 completed/choicesVisible이 true가 된다. 조건을 통과하는 블록이나 선택지가 없으면 콘텐츠 오류를 표시한다.

Story.enter/choose가 성공하면 표시 진행도를 비운다. 블록 진행에서는 enter를 호출하지 않는다. presentation이 없는 과거 저장은 첫 유효 블록에서 시작한다. 기존 저장 버전과 자동 저장 및 10개 슬롯 키는 유지한다. legacy:<진영>:<화면 제목>:<내용 해시> 키는 기존 NPC/사건 표시에도 같은 읽기 방식을 적용하기 위한 어댑터다.

마우스, 숫자 단축키, Enter/Space, 등록 제출은 같은 입력 관문을 통과한다. 전환 동안 중복 실행을 차단한다. Enter/Space는 본문/빈 영역에서 다음으로 진행하며 입력창, 링크, 다른 대화상자 등에서는 본래 조작을 유지한다. 입력 반복 이벤트는 진행하지 않는다. 운영체제의 동작 줄이기 설정에서는 페이드를 생략한다. 승인 원고의 문장, 화자 공개 규칙 및 따옴표 처리는 기존 규격을 따른다.


## v0.7.2 장소 원고와 지도 좌표

스토리 blocks와 별도로 story/locations/manifest.json에 승인 장소 파일과 원본 SHA-256, approval.by=user, 버전·승인 근거를 등록한다. location 파일은 schemaVersion=1, places 객체를 가진다. 키는 `지역 ID:placeId`다. 특별 장소는 기존 맵의 랜드마크 ID(R/y 등)를 쓰고 일반 길은 현행 좌표를 쓴다. 좌표와 의미 ID를 분리하여 재배치 후에도 R/y의 원고를 유지한다.

각 장소에는 regionId, cellId, name, background, facilities(문자열 배열), conditional({text,when} 배열), firstEntry(문자열 배열)를 둔다. 원문을 HTML로 해석하거나 교정하지 않는다. conditional은 기존 Story.matches의 조건 규격이다. firstEntry는 최초 실제 방문에서만 표시하며 대화 복귀에서는 재생하지 않는다. 첫 방문 상태는 city.placeEntries/placeVisit에 기록하고 대화 종료 때 표시 상태를 해제한다.

Exploration.describe는 별도 승인 장소 원고를 우선 조회하고 없으면 기존 셀 설명을 읽는다. 둘 다 없으면 새 서술을 생성하지 않는다. 이 경우 UI는 실제 지역 분류와 이동할 수 있는 방향 등 상태 정보를 표시하며 필요한 원고는 CONTENT_REQUEST.md에 기록한다. 새 NPC 발화나 서술의 대용으로 시스템 안내를 작성하지 않는다.

지도 3의 실제 좌표는 CityData.maps, 기존 좌표의 대응표는 Exploration.migrations에 있다. 원고의 장소 ID와 프롤로그 v1.2 문장은 변경하지 않는다. 미니맵 카메라의 x/y는 실제 이동 좌표와 별도로 계산하는 표시 값이다. 카메라는 저장 위치를 움직이지 않는다. 기존 Story.current, presentation, campaign.wait, campaign.npcs와 위치/목표는 서로 분리한다.

## v0.7.6 승인 원고 교체

프롤로그 v1.3은 단계 01-B의 승인을 받아 prologue.orientation의 blocks[6].text만 교체했다. v1.2 원본은 story/archive에 보존하며 실행 목록은 story/manifest.json의 v1.3만 등록한다. 장면과 조건이 동일하므로 v1.2 읽기 위치를 유지한 채 campaign.manuscript만 1.3으로 갱신한다.
