# FAR LIGHT 3단계 저장 명세

기존 캠페인 ID akasha-adventure, 스키마2 및 2단계 저장 키 akasha-adventure-v1과 그 슬롯은 그대로다. 승인 원고를 진행하는 신규 형식은 같은 캠페인 ID/스키마에 profile = far-light를 구별자로 붙인다. 실제 저장 충돌을 막기 위해 같은 키 계열의 akasha-adventure-v1-formal을 자동 저장으로, 그 뒤의 -slot-1 ~ -slot-10을 수동으로 사용한다. 개발 항행·의뢰·탐사 확인 저장은 akasha-adventure-v1-stage03-test 한 곳에서 독립 관리한다. 다른 프로필은 가져오기에서 거절되며 기존 dev 데이터를 정식 프로필로 자동 이관하지 않는다.

정식 payload는 scene, page, draft, ship, history, seen, position을 담는다. history는 승인 장면과 블록, 선택 ID 및 최초 이름 입력이다. 복원은 승인 콘텐츠에서 이력의 결정적 재생으로 등록 상태와 장면을 재검증한다. 등록 전 ship은 null, 등록 후 능력 선택 전에는 ship.protagonist.powerId가 null이다. 세부 게임 저장 ID와 승인 장면 선택 ID는 매핑을 통해 분리한다. 자원 150 Cr 및 초기 시설은 등록 명령에만 부여되며, 읽기나 메뉴 전환으로 재적용되지 않는다. 정식 진행은 이력으로 고정되고 완료 후 시작 행성과 등록 정체성이 일치해야 한다. 별도 메뉴인 개인 공간은 기존 능력 전환을 사용한다.

저장은 확인한 원문과 자동 저장을 대조한 후 단일 localStorage 키에 쓴다. 저장 오류 시 화면 상태는 커밋 이전에 남는다. 동시 탭 경합에 대한 브라우저 차원의 트랜잭션은 없다. 가져오기 상한은 UTF-8 32,768바이트며 디코더는 JS 문자열 32,768 코드 단위를 검사한다. 현 단계 300조합 완료 샘플의 최대는 4,025 UTF-8바이트였고 지도 단독의 최대 샘플은 1,611바이트였다. 전투 및 정식 탐사·정산을 결합한 최대 세이브는 후속 단계에서 재측정한다.

빌드 명령은 python scripts/far-light-build.py다. 웹 진입은 dist/far-light.html, 검증 모드는 dist/far-light.html?dev=1이다. 배포 전 승인된 정식 리소스만 별도 검토해야 한다.
