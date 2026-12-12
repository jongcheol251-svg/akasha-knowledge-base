# FAR LIGHT — EN-6E 재현용 검수 명세 및 기술 인계 V01

- 총감독 “확인하였다. 다음을 진행하라.” 2026-12-01 KST / 기준 ea6fa409b5ab715b8e3094f8510bddd776b175e1 / main c870c825876b8770db957d1e1d66e24f0cc3b409. [개발 순서](EN6_ENEMY_FIRST_DIRECTOR_GUIDANCE_V01.md) 우선, 엔진 개발/G4 순서 변경 없음. EN-6E 문서 준비 완료 후보, 실제 실행·Codex 전달·반환·기술 구현 모두 없음. [조우 83개 연결표](EN6E_ENCOUNTER_VALIDATION_CROSSWALK_V01.md) 및 [51 정의/권속15 기대 사건·14 대표 재현 벡터](EN6E_VALIDATION_EXPECTED_EVENTS_V01.md). 51/51 기본 정의, 83/83 연구 ID 연결, 실제 실행 케이스 수/통과율 아님. 권속15 연구 정의 및 두 신규 교란의 정식 ID 미등록. 
- [EN0G](../EN0G_VALIDATION_PLAN_V01.md), [3E P0](../EN-3/EN3E_P0_EVENT_CONTRACT_REVIEW_V01.md), [5G BG-T](../EN-5/EN5G_BOSS_RULES_INTEGRATION_REVIEW_V01.md), [5H EH-T](../EN-5/EN5H_ELITE_EXCLUSIVE_RULES_REVIEW_V01.md), [5H V02](../EN-5/EN5H_ELITE_DIRECTOR_APPROVAL_FEEDBACK_V02.md), [5 마감](../EN-5/EN5_DIRECTOR_RESEARCH_CLOSURE_V01.md), [6A](EN6A_ENCOUNTER_BALANCE_BASELINE_V01.md), [G1](../../REBOOT_04_G_G1_COMBAT_ENGINE_INTEGRATION_DRAFT_V01.md). E01~48/EN-T/G-OPEN/기존 개별 ID 보존, 새로운 V-*는 참조 및 대표 재현 명세이지 기존 상세 테스트 대체/삭제 아님. EH-T06은 승인 정비 V03, EH-T02/04/08 최신 변경 우선. 
## 1. 실행 게이트 (미충족)
| 게이트 | 요구 자료/결정 |
|---|---|
| GATE-E1 | 실제 전투 엔진 코드/빌드·실행 명령, 승인된 G1/G2/G3/G4 버전 및 데이터 스냅샷 |
| GATE-E2 | 실제 카드/유물/지원/에이전트 HP/AP/획득 적격·덱, 적/권속/교란 정식 ID 매핑 |
| GATE-E3 | P0 및 미결 계약 해결, 시험할 가설/대조 버전 구분 |
| GATE-E4 | seed·시작 상태·안전 저장/로그 수집·재생·실패 재현 |
| GATE-E5 | 수동 정책 및 자동 정책의 능력 검증, 결과 기록/정산 전후 측정 |
- 엔진 미제작이므로 게이트를 통과했다고 주장 금지. 모든 현재 실제 상태 NOT_RUN. 향후 실행 시 불충족 이유 BLOCKED, 실제 입력/기록 부적격 INVALID, 실제 기대 사건 불일치 FAIL, 실제 실행 및 기대 사건 전부 일치 PASS. 예상값 일치가 재미/수치 승인 아님. 실행 실패/버그/기술 미구현과 밸런스 패배 구별. 연구 조우의 HOLD/STRESS/ALTERNATE/역사 상태와 실행 결과 상태는 별도 필드.
## 2. 재현 입력 계약(논리 필드, 구현 스키마 아님)
| 항목 | 요구 |
|---|---|
| 출처 | fixtureId/variantId, 명세 commit+blob, ruleset/approvalOverlay, runtimeBuild |
| 시작 | seed 및 RNG 상태/알고리즘 버전, 각 AGENT ID/능력/HP/maxHP/AP/덱 카드 인스턴스·강화/설치/상태, 지원/유물, 적 instance/life/definitionId/HP/slot/counter/예약/초기 권속/배치 |
| 조작 | policyId/version, 각 행동 순서/카드/소유자/표적/실제 지불·특수 명령/선택 응답/턴 종료 |
| 기대 | 실제 사건 종류/전후 값·금지 사건·순서/종료 원인/정산 횟수, 미결 대조 ID |
| 재생 | 안전 경계 스냅샷/재개 시 seed·후속 사건·선택 요청 ID 동일, 임의 중간 반응 저장 금지 |
- 고정된 실제 데이터가 없으면 입력 필드를 UNRESOLVED로 두고 실행 금지. 합성 단위 테스트는 별도 유형 UNIT_CONTRACT, 실제 승인 덱 사용 전투는 ENCOUNTER_PLAY, 미채택 가설은 EXPERIMENT; 데이터/정산 격리. 초기 슬롯 변경 시 선행 예약/상태 소급 생성 없음. 실제 데이터 연결 전 임의 기본 공격 카드/무료 명령/공통 상태를 만들지 않음.
## 3. 시험 정책
- 4능력(근력/광막/화염/중력) 각각 솔로 및 2/3/4인 적격 구성, 동일 조우/seed/성장·지원0/유물0 대조 및 실제 적격. 권장 층별 성장, 보조 대조와 초과 난도 STRESS 구분. 입력 조합의 실제 수는 데이터 확정 후 계산. 
- 동일 시작 상태에서 본체 집중/위협 선처치/광역/간접/기믹 우선/방어 준비, 추격 처치·탈출·혼합, 의도 지연10/15/20단계, 반복 소환·소멸·회복·기절 파밍, 정상 클리어 비교. 실제 덱에 없는 행동 강요 금지. 한 정책이 실패해도 조우 불가능 결론 금지. 
- 수동 플레이: 재미/직관성/예고/정확한 판단 시점/실제 체감 난도. 자동 정책: 정책 버전 및 합리성 검증, 고정 시드 목록/동일 쌍 비교, 시드 선택 편향 방지. 시드 수·표본 수·실제 성공률 미확정, 이후 엔진 및 비용 기반 설계. 단일 사례/평균만으로 통과 금지.
## 4. 기술 우선순위
| 우선 | 대상 | 차단 계약 |
|---|---|---|
| P0 | 큰물주머니/속박/추격/도술사 | 특수KO·비KO 참여·비KO 승리 동일 보상·필수 선택 저장 및 시점 |
| P0 | 기존·신규 권속/승패/정산 | 실제 KO·정지·희생·부활·링크/최초 처치·양측 전멸·필수 반응 |
| P0 | EL01/EL04/M02/B06/루이·들불·S17 | 피해 상한·근력·봉쇄 실제 소멸/완전 교착·반격 방향 U·자동 카드 규약·처치 적격 |
| P1 | 구역/교란/안개/정비/피난/선봉 | 비카드 AP·대상 적격·실제 카드 변환·RNG/표시·행동 대체/순서·공동 표적 |
| P2 | 전체83 연구 조우 | 지역/등급/지원0/유물0/4능력 솔로·1~4·지연·탐사 비용·조우 정책 비교 |
- P0 미해결 조우의 실제 출시/정식 배치 승인 보류. BG-B01~05 비교 후보 미채택, 기존 B2 및 정비 역사 원형과 최신 승인 분리. 수치 정수/성장/상태 훅 및 외형/명칭/지역 미결은 별도 기록. 기존 기술 의무 목록 보존.
## 5. 결과 반환 양식(빈 양식, 결과 아님)
| 필드 | 기록 |
|---|---|
| runId / fixture / variant / seed / policy / runtime | 미실행 |
| spec / data / build / replay / log 참조 | 미확보 |
| executionStatus | NOT_RUN |
| contractExpected / actual / mismatch / firstDivergenceEvent | 미실행 |
| resultReason / win / turns / firstEnemyKO / firstAgentKO | 미실행 |
| HP start / max / beforeSettlement / afterSettlement | 미실행 |
| grossHpLoss / heal / netLoss / AP by action / draw / disruption | 미실행 |
| summon/KO/stop/sacrifice / settlementId / reward | 미실행 |
| repro steps / issue / candidate change / rerun / approval | 미실행 |
- 전투 결과 확정 전후 순 HP 손실률 및 실제 누적손실/회복, 탐사 비용 따로 기록. 패배/교착/중단을 표본에서 제외하지 않음, 실행 오류는 별도 분모. 테스트 결과가 나오면 실제 로그·입력/재생/버전 및 기대와 다른 최초 사건을 함께 제출, 한 번에 한 수치 축 조정, 승인 후 재검수. 실제 코드/저장소 구조와 실행 명령은 향후 확인.
## 6. 인계
- EN-6F: 12지역/83 ID 주안·대안·역사·HOLD/STRESS 종합, 배치 집중·지역 풀 공백·등급/보상 미결과 연구 마감 요청. EN-7~10 제작 기존 순서. 엔진 후속 실제 검수/정산/배치 승인 미결로 보존, 적 콘텐츠의 기획 마감과 런타임 마감 분리. 공식 원문/코드/자산/main 불변. 
