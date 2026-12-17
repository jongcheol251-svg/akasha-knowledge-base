# CX-IMP-02

Node 24에서 node integrate.cjs 로 out/CX-IMP-02.html을 만든다. out과 review가 없으면 먼저 생성한다. base의 04-I 단일 파일에서 엔진·거래·UI·앱 등 지정 모듈을 분리해 cx 소스로 교체하고 승인 아트를 내장한다. 원본에서 동일 위치를 찾지 못하면 중지한다. cx의 완성 소스가 입력이며 이전 IMP01은 필요 없다.

기본 진입은 타이틀의 CX 에이전트 전투다. 탐사 연결은 개발 도구 → 3단계 개발 검증 → 탐사 시드 241202 → 지도 준비 → 탐사 진입 → 왼쪽 두 칸 → 편성·조우 선택 → 전투 진입 → 승리 후 탐사 결과 반영이다. 기존 지도 시연에 연결한 개발 경로다. 정식 캠페인 항행은 여전히 잠겨 있다.

Node 검사 순서는 variants.cjs, contracts.cjs, clauses.cjs, safety.cjs, growth.cjs, runs.cjs, size.cjs, legacy.cjs이다. map.cjs와 savecheck.cjs는 Playwright와 Windows Chrome/Edge가 필요하며 빈 브라우저 컨텍스트를 쓴다. savecheck는 전용 시험 페이지에서 저장 교체 시점에 렌더러를 강제 종료한다. 실제 프로필과 연결하지 않는다.추가 계속점 검사 node branches.cjs. 이번 판본의 단일 게임 빌드는 node integrate.cjs 명령만 사용한다.
