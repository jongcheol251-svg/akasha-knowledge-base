# EN-10 기술 이관 · 2026-12-12 KST

검토 브랜치 integration/en-combat-handoff. main 62eb304d8965179e5a05fd195eadbf77f9a5d3eb, EN 9cfc5f166ba4e548a1bfa3eaf0b2a6d54aaefb6f, 공통 조상 c870c825876b8770db957d1e1d66e24f0cc3b409. 두 부모를 유지한 e7e2c21c0020d9f2fac17e9a8e1459d6e1e3803b에서 추가된 것은 EN 원문 166개뿐이다. EN 디렉터리의 기획 HEAD 대비 diff 0. [SHA-256·Git blob](EN_SOURCE_PROTECTION.csv) 참조. 탐사 브랜치 2003ad3d 및 b76c5b86을 덮거나 병합하지 않았다. [링크 후보 2개](EN_REFERENCE_REVIEW.csv)는 Q-N09 7행 배열 뒤 괄호 설명이다. 승인 프로필 수량과 게임 저장·릴리스는 변경하지 않았다.

## 재개 순서

1. [진행 §72~74](../EN_PROGRESS_CHECKPOINT_V01.md), [직접 지정](../EN-2/EN2E_DIRECTOR_NAMING_OVERRIDE_V02.md), [이관 원문](../EN-9/EN9_CODEX_COMBAT_CONTENT_HANDOFF_V01.md)을 적용한다. [66개 명칭·정의](EN_ENEMY_ID_NAME_MAPPING.csv)는 27/9/15/15, 기존 13/5/7/10과 신규 14/4/8/5다. 행성당 기본 9/3/5는 배분 가설이다. 기존 35개 키는 로컬 original.units와 원명까지 일치했다. legacy·previous·art_alias는 검색용이다. 저장 키는 그대로 둔다. DIRECTOR_SPECIFIED 한글 14개 및 Flatland Maker만 직접 지정이다. 감금 전환과 개명 지시를 받은 Q-B01의 속박의 집행자와 Chain Warden은 후보이다. 신규 31개 engine 공란은 미등록이다.
2. [기믹 대조](EN_MECHANIC_IMPLEMENTATION_TRACE.csv)는 ECI01의 실제 HP·슬롯·효과·자원과 최신 기대 사건을 병기했다. historical_P1_only는 변경 전 비교로만 읽는다. [세부 원문 행](EN_DETAIL_LOCATORS.csv)은 부모 포함 검색 보조이며 승인 판정이 아니다. 원문 EN3E P0/P1 → EN4A~D 및 Q-N09 V02 → EN5H V02와 EN5 마감의 정비 V03, 수막 V03 → EN5D V02 및 호흡 V04, 생산 지시, 감금/추격 V02와 보상 V03, 조기 흉조 V02를 함께 읽는다. EN5G의 BG-B01~05는 미채택이다.
3. [실행 결과](EN_VALIDATION.md)와 [미결](EN_OPEN_DECISIONS.md)에서 M02·흡수·허용량을 먼저 재현한다. G1 판정을 유지하고 개별 사건을 분리한 뒤 저장 왕복과 재생을 확인한다. [시험 원문](EN_TEST_LINKS.csv)의 E01~48, EN-T, P0-T, BG-T, EH-T, VX, V04는 구 조건도 보존한다. EH-T06은 V03, EH-T08은 반복 창, VX01은 V04로 대체한다. V-DEF 51 및 V-MINION 15는 기믹 표에서 조회한다.
4. [조우 83개](EN_ENCOUNTER_VALIDATION_RESULTS.csv)는 L28/H26/Q29, BASE 3, COMPARE 49, STRESS 5, STRESS_HOLD 4, HOLD 3, TECH_HOLD 10, GRADE_HOLD 3, HISTORICAL_LINK 3, ALTERNATE 3이다. 원본과 연결표의 ID·지역·상태 일치. HOLD 계열 20건 BLOCKED, 나머지 63건 NOT_RUN. 기본 51종 모두 연결, 권속은 부모로 연결했다. ECI01의 동명 프리셋과 자동 등치하지 않는다. ED4-Q-04A/B는 상호 대안, EC5-L01/02는 지역 풀을 확정한 뒤 실행한다. [재현 기준](../EN-6/EN6E_REPRODUCIBLE_VALIDATION_SPEC_V01.md)에 따라 동일 seed·덱·성장, 4능력 솔로와 1~4인, 지원·유물 0과 적격 보유를 분리한다. 동종 동기/교대, 초반 학습과 후반 혼합, 지연 10/15/20, 소환 파밍·무진행, HP/AP/첫 KO/회복·탐사 비용을 기록한다. 인원 자동 보정이나 확률·경제 확정 없음.
5. [이미지 인벤토리](EN_ASSET_INVENTORY.csv) 및 [상태 계약](EN_PORTRAIT_STATE_CONTRACT.md)을 W07/08에 연결한다. 63그룹 318장(L117/H88/Q113) 중 일반 슬롯 300, 추가 제출 9, DEPLOY 보존 1, 선택 추가 8이다. 자료실에는 외부 원본의 식별자와 측정값만 등록한다. 원본 대량 복제·LFS·가공본 등록 없음. 외부 폴더가 있어야 복원 가능하다.

연구 마감과 이미지 제작 보고를 인수했다. 기술 등록은 색인 및 검토용 데이터까지다. EN 신규 엔진 구현·실화면·전수 전투·밸런스·EN10 최종 승인·출시는 각각 미완료다. 정식 활성과 main 병합은 별도다.
## 자료실 검증 기준

고정 KB-CLEAN의 T04·09·12는 원격 main 62eb304d를 별도 체크아웃해도 실패했다. T04는 역사 경로와 외부 참조 외에 이번 원문 Q_N09 7행 배열 표기 두 곳을 링크로 추가 검출한다. 문맥은 슬롯 예시이며 Markdown에서 링크로 렌더링될 수 있다. 원문을 수정하지 않고 [진단](EN_REFERENCE_REVIEW.csv)을 남긴다. T09는 G1 ENGINE 당시 문구를 재개 문서에서 요구하며 조회 오류는 0건이다. T12는 고정 시점 이후 하위 폴더 신규 파일을 허용하지 않는다. 세 판정과 도구를 그대로 유지한다. 현행 승인 프로필은 별도 관리 커밋에서 기존 핀을 유지하고 EN 전체를 추가한다. 보호는 채택이 아니다.
