# REBOOT 04-G · G4 지원·편성·통신 최종 통합 명세 v0.1

《먼빛의 항로 — FAR LIGHT》 · 2026-11-30 KST

**상태:** D01/D02 직접 승인 완료 / 본 통합 명세 및 G4-PLAN-01~06 채택 승인 대기 / 구현·런타임 NOT_RUN.
기준 main `c870c825876b8770db957d1e1d66e24f0cc3b409` (PR #9 병합, head `a5ff8c616664878c21df4ecd92c9230b1d755bf6`). 실제 실행 기준은 REBOOT 03.2 MONITOR v1.2. 본 문서는 새 효과나 수치의 승인, 게임 구현 착수 또는 실행 성공을 의미하지 않는다.

## 1. 규범 출처와 적용 순서

총감독 직접 승인 `07_approvals/REBOOT_04_G_G4_D01_D02_APPROVED_V01.md`(등록 예정, 첨부 원본)를 아래 두 조항에 적용한다. E1~E6의 승인 및 개별 능력 원문, F1~F6, G1/G2/G3 채택 상세와 후속 오버레이가 규범이다. 기존 원문 바이트 및 과거 판정 보존. G4 기술 반환은 원문 연결 및 구현 후보이며 충돌 시 승인 원문이 우선한다. 시험용 ID·목업·과거 실행 수치·제안 스키마를 승인 데이터로 승격하지 않는다.

고정 출처(모두 위 main 기준 상대 경로, Git blob):

| 경로 | blob | 범위 |
|---|---|---|
| 02_characters/approved_operator/OPERATOR_COMMON_APPROVED.md | d377b705e6c2c04712f6a8d6a31adfd0b9c55767 | 공통 자격, 지원 |
| 02_characters/approved_operator/OPERATOR_ABILITIES_APPROVED.md | e2532450c071235d8ba203b968ae9487b56beb7a | 12종 원문 전문 |
| 07_approvals/REBOOT_04_E_E1_OPERATOR_UI_APPROVED_V01.md | d3003c4ad3835dffd4bdfef10efdc3f36c1fe81a | 역할·패널 |
| 07_approvals/REBOOT_04_E_E2_SUPPORT_FLOW_APPROVED_V01.md | 2b0635a1a117d59b07e4e733790468ba09e1a735 | 확정·취소 |
| 07_approvals/REBOOT_04_E_E3_ABILITY_LINK_APPROVED_V01.md | 2cb1987baab9f88c74fba960c7f1be06c12c7e37 | 교차 연동 |
| 07_approvals/REBOOT_04_E_E4_COMMUNICATION_APPROVED_V01.md | 3d86f1d882939030fd33ee78f44155e69be98703 | 19순위·통신 |
| 07_approvals/REBOOT_04_E_E5_PRESENTATION_APPROVED_V01.md | 912892c7521698eec70fe40f384637977cdc3159 | 연출·원고 |
| 07_approvals/REBOOT_04_E_E5_PORTRAIT_ASSET_APPROVED_V01.md | ddd63d3864daa7b4f42b007985709c36f5194da3 | 126프레임 |
| 07_approvals/REBOOT_04_E_E6_INTEGRATION_APPROVED_V02.md | fee18bf1258fec3cb5539405c04183664eef7fd6 | 최신 2×2 |
| 07_approvals/REBOOT_04_F_F4_KO_PORTRAIT_APPROVED_V01.md | 3fb840d9975d051f4b4e13936b10d8894dc8f6a1 | KO 조작·표정 |
| 07_approvals/REBOOT_04_G_G1_D06_RNG_SAVE_APPROVED_V01.md | 0047e759aa2a1bd380a9c5f7a2004b812e491317 | 안전 저장·통신 복원 |
| 08_roadmap/REBOOT_04_G_G1_COMBAT_ENGINE_INTEGRATION_DRAFT_V01.md | 71a5fd31b3293c05ee5ca54a0f28e2967818fe5c | G1 채택 상세 |
| 07_approvals/REBOOT_04_G_G2_FINAL_INTEGRATION_APPROVED_V01.md | e88ad7bfc8cfdbb20e6ce9a9f307895f185854db | G2 채택 |
| 07_approvals/REBOOT_04_G_G3_FINAL_INTEGRATION_APPROVED_V01.md | bed2083517c8339c052635faa40a6d942dcfe4c8 | G3 채택 |
| 08_roadmap/REBOOT_04_G_G3_RELIC_INTEGRATION_DRAFT_V01.md | 0a5d86b5a5f24b34d8c3fd4c6f40f8f6e92884ab | G3 채택 상세 |
| 08_roadmap/REBOOT_04_R_R6_DESCRIPTION_AUDIT_DRAFT_V02.md | 76ada17f3f3c894ac79caa65f678b2b4d1734fa1 | OP11 등 L2/L3 |
| 07_approvals/REBOOT_04_R_R5_FINAL_APPROVED_V02.md | eb851530c0655f564959068ffc1540aa6987cc72 | OP07~11 |
| 02_characters/approved_operator/OPERATOR_DIALOGUE_APPROVED.json | 21f385d1d2e7f3ce36f711885505dad1ff048de7 | 원고 정본 |
| 05_scenarios/approved/operator_expressions/OPERATOR_DIALOGUE_WITH_EXPRESSIONS_E5_APPROVED_V01.json | ce454ce788d6025354e1a6b0c40a18f692bd6abe | 최신 표정 적용 |
| 06_art_ui/PORTRAIT_REGISTRY_CURRENT.json | e5b9f34aedb8159e98061b4219acc0d6298ed148 | 기존 정지 참조, E5 최신 오버레이 필요 |

### G4 기술 참조(09_development/returns/reboot04_g4/)

| 파일 | blob | 적용 |
|---|---|---|
| G4_TECHNICAL_REVIEW_V01.md | 572f76a0c50db04ed82edf40460d53b2b3179dbf | 분석·계획6종 |
| G4_CHATGPT_HANDOFF_V01.md | 62be0d00d84a7af100ac9e1ddc721596ab03efec | 인수인계 |
| G4_CONFLICTS_AND_OPEN_ITEMS_V01.csv | 562be83763cf3a362ceb272f1bd718949b00190e | 결정/미결 |
| G4_FORMATION_SUPPORT_MAPPING_V01.csv | 0e4f4acfd61d5cc9cb45253ba6cba027c542ef74 | 17행 |
| G4_OPERATOR_ABILITY_MAPPING_V01.csv | 5b5e8c2fd5ebd08dcf885c2d466d8145e6dc2374 | 12행 |
| G4_COMMUNICATION_MAPPING_V01.csv | 1daa155bc8871d7e96e7e6eca439a426bfa3247a | 294행 |
| G4_COMMUNICATION_EVENT_MAPPING_V01.csv | b6153c0e9232dce9e3bff44226f1b0535d0de487 | 23행, 승인 순위19와 기타 사건 구분 |
| G4_SUPPORT_RELIC_INTERACTIONS_V01.csv | 07aac4cdaf89ee706f77b9dc27c7db8b28c50024 | 109행 |
| G4_PORTRAIT_AND_PRESENTATION_HANDOFF_V01.csv | ec76b6db7e9771b791dbcc8be7534fe7e9e59ec8 | 126행 |
| G4_STATIC_EVIDENCE_V01.json | c9d7dcfa988a6f8ac52b1d950cd66b7c1f3b47f9 | 증거 집계 |
| G3_KB_REGISTRATION_VALIDATION_V01.json | 7511050441f362ae9d83a270b2965cc3e7fb65e7 | 기존 등록 검증 |

## 2. 편성과 지원 흐름

17행 매핑을 원문과 함께 사용한다. 주인공 AGENT 고정 비용0, 전열 1~4명 및 후열 최대1명, 전체 등급별 비용 5/8/11, 동일 인물 중복 금지. 탐사 출발 전 함선 편성, 탐사 중 고정. 작전실 개방 후 OPERATOR 가능, 영입/부상/피로/편성/프리셋 재검사는 기존 원문 적용. 역할 전환에 의한 연속 참가 비용 초기화 금지. OPERATOR는 일반 HP/AP/덱/손패/피격 없음, 탐사 실패 부상 면제, 피로도는 기존 동일 규칙. AGENT 일반 KO와 정산 부상은 구별한다.

| 동료 | AGENT | OPERATOR |
|---|---:|---:|
| 루이 | 2 | 2 |
| 루벨리아 | 3 | 2 |
| 보든 | 2 | 1 |
| 시리우스 | 2 | 2 |
| 리샤 | 3 | 2 |
| 백하 | 3 | 2 |

작전실 미개방 0회, 개방2회, 강화 I~V 3/4/5/6/7회. 잔량은 탐사 전체, 층/전투 종료에 회복하지 않으며 신규 탐사 초기화(개별 승인 유물 예외 별도). 일반 발동은 파티 턴 유효 확정에서 1회 소비, AP 소비 없음. t 사용 후 t+1 불가, t+2 가능; OP06 t+3. 전투 종료 쿨다운 초기화, 상시 능력은 소진 후 유지. 조회/취소/무효 명령의 소비·대사·RNG 변경 금지, 실제 실패 시도 원고는 E4 조건만 적용. 지정형 지원은 유효 대상 선택 즉시 확정, 리샤는 전원 자동. 최대HP 대상 루벨리아(재생), 교란 없는 백하(기량), 드로우 금지 루이(AP), 면역 적 보든도 해당 원문에 따라 유효. 실제 명령 재검사 및 중복 방지.

E1/E2의 OFFLINE/STANDBY/READY/COOLDOWN/DEPLETED 및 ENEMY TURN/NO TARGET 사유와 상세 상태를 유지하되 OP11 잔량0의 무료 실행 가능은 G3 후속 예외. 단순 잔량 검사로 전체 지원 버튼을 비활성화하지 않는다. 탐사 미편성/미개방 OPERATION만, 전투 양 영역 유지. OPERATION 발화자와 OPERATOR 편성 인물 독립. 정확한 입력 및 표시 구조 G5 기술 검토.

## 3. 승인 능력12종 및 교차 연동

아래 표는 구현 탐색용 요약으로, 정확한 조건·대상·예외·출처는 OPERATOR_ABILITIES_APPROVED.md 및 E3, F/G1/G2/G3 최신 오버레이 및 12행 매핑을 함께 읽는다. 발동 지원은 독립 행동, 카드 사용·정령 명령·전열 패시브 자동 이식 아님. 능력 엔진 ID 12종은 승인된 실제 매핑 미확인; lookup key 및 MONITOR 구 액션을 승인 ID로 오인하지 말 것.

| 동료 | 발동(효과 요약) | 상시(효과 요약) |
|---|---|---|
| 루이 | 모든 톱니바퀴는 맞물린다! — 지정 생존 아군 AP2, 드로우3 | 해체 분석 — 적격 카드 처치별 해당 아군 드로우1, 전투 종료 생략 |
| 루벨리아 | 생명의 샘 — 지정 생존 아군 HP12·재생3 | 평온한 휴식 — 치료 구역 최대HP30→40%, 기존 회복/부활·30분 유지 |
| 보든 | 집중 조명 — 지정 생존 적 약화2→취약2→무방비2 | 특종의 가치 — 전투 승리 Cr+20%, 지급건별 내림 |
| 시리우스 | 전술 지휘 — 지정 생존 아군 근력3, 전투 지속 중첩 | 방어선 분석 — 적격 개별 공격 타격 직전 +2 기본 피해 |
| 리샤 | 서로의 방패 — 생존 아군 전원 방어7·보호1, 기량 보정 제외 | 수호자의 조언 — 실제 피격자별 첫 적격 공격 직전 방어5 |
| 백하 | 현장 정비 — 지정 생존 아군 기량3 후 세 영역 교란 소멸 | 자원 감별 — 일반 채집 종류별 재료+1 |

- 루이 지원의 실제 교란 드로우는 시리우스 기존 반응과 연결, 드로우 금지 시 AP만. 해체 분석은 카드 귀속 직접/즉발 간접/카드 볼트, 광역 적격 처치별, 다중 카드 완료 후, 부활 적 최초 처치만, 자연 지속/가시/독립 자동/유물 독립/자폭 제외. 보든 카드 효과 드로우 카운터에는 지원 자체 드로우를 넣지 않으며 상시·패시브 드로우의 개별 출처는 G1/G2 확정 근거로 판정(기술표의 포괄 표현으로 기존 조건 확대 금지).
- 루벨리아 회복은 실제 HP 증가만 리샤 회복 기록, 재생 독립. 오닉스 지원은 별도 전열 슬롯/정령 명령 완료 아님. 보든 승리 Cr과 독립 유물 지급 S03을 섞지 않으며 백하 일반 채집과 S02, 치료 비율과 OP02 시간은 별개. 기존 제외/실패 손실·화물 규칙 유지.
- 방어선 분석 및 수호자의 조언의 방어 무시 제외는 G1 유효 속성(반올림 후 실제 무시량0도 제외) 적용. 전담/유인 이후 실제 피격자, 타격 직전 상태, 카드 귀속 및 기존 공격 예외를 구분. 수호자의 조언은 부활로 기회 재충전하지 않는다. 백하 현장 정비는 기량 적용 뒤 손패/뽑기/버림 교란 스냅샷, 소멸 중 새 생성 제외, 변환/카드 사용 아님.
- G2 루이 기본 패시브 개전 충전 및 L03은 실제 AGENT 모드 확정 사건이다. OPERATOR/차용으로 전열 자원을 이식하지 않는다. G2-D02 일반 획득 후보·지급 스타터 제외와 개별 승인 예외 유지.

### OP11 및 유물 109종 연동

G3 효과145행/유물109종 및 G4 교차표 전체를 연결. Codex 보고상 83종에 직접·후속·편성·노출 또는 제외 관계 기록, 26종은 별도 G4 근거 미확인. 이 수는 신규 유물 효과 수가 아니다. OP11 출발 자격 및 현재 생존 비주인공 AGENT의 유효 발동 능력만 후보, 능력 균등 추첨 후 적격 대상 균등 추첨(리샤 전원). 조회/취소/무효 시 난수 및 충전 미소비. 실제 OPERATOR가 사용자, 차용 능력 ID/원 인물/대상 별도, 실제 지원1회. 첫 성공 확정 무료, 잔량0 허용, 기존 쿨다운, 후보 없음 시 정상 지원 검사; 정상 지원이 먼저 확정되면 이번 전투 무료 기회 종료. OP09 확정에서 연속 기록 초기화, AG03/OP01/OP04는 각각 승인된 실제 완료/반응 조건 및 시점 유지. 지원 자체로 P05/P27 등 카드 사용 조건 충족하지 않음. OP07/08 일반 등급 및 기존 초기 적 규칙 유지, 비교 후보는 실측 전 미채택. 구40종 안테나/예비 전력 효과 이식 금지.

**G4-D01 B안 (직접 승인):** OP11 차용 성공 자체의 전용 발화 후보를 비운다. 실제 OPERATOR의 자기 능력 대사 또는 차용 능력 원 인물의 대사를 대용하지 않는다. 기존 사실 기반 UI/전술 로그에 실제 사용자, 능력과 원 인물, 유효 대상, 효과 표시. 다른 적격 후보는 기존 E4 우선순위/완료 단위 최대1 적용. 신규 대사 없음. 일반 마지막 유료 지원 양수→0은 소진 사건, OP11 무료 0→0은 소진 전환도 횟수 부족 실패도 아님. 판정/후속 반응 불변.

## 4. 통신·기록·표현

정본 원고294(6인 각49, 기본246+추가48). Codex 정적 대조상 ID/본문/화자/group/trigger/condition 차이0, 조건 있음18(positive12, challenge_or_unresolved6), E5 표정 변경36 및 유지258. 채택 E5 JSON 적용; 구 매핑·원본 보존. 294는 REMOTE 원고이며 전체 FIELD 원고 수가 아니다. 미확인 FIELD 원고를 임의 창작/재사용하지 않으며 공개 상태 기반 필수 SYSTEM UI는 유지한다.

OPERATION의 REMOTE COMMS(보라), FIELD COMMS(청), SYSTEM MESSAGE(청회색). 비차단, 시간/자원 소비 없음. 한 이동/사건 완료 단위 실제 후보 수집 후 최대1, 미출력 큐 및 지연 발화 없음, 발견/결과 반영 독립. 동순위 유효 후보/대사 전용 RNG, 직전 실제 출력 반복 회피 가능 시 적용. 탐사/층/셀/일반 적 층별 최초 및 히든 실제 발동 조건, 시도별 반복 제한은 E4 유지.

| 순위 | 사건 | 순위 | 사건 |
|---:|---|---:|---|
|1|아군 전투 불능|11|보스 발견|
|2|아군 중상|12|엘리트 발견|
|3|탐사 실패/긴급 귀환|13|치료 구역 발견|
|4|히든 셀 발동|14|보물 발견|
|5|보스 격파|15|상점 발견|
|6|귀환|16|채집 지점 발견|
|7|지원 횟수 소진|17|일반 적 발견|
|8|지원 능력 발동|18|에이전트 전용 카드 발화|
|9|다음 층 진입|19|에이전트 일반 상황 발화|
|10|탐사 시작||| 

KO 또는 생존 HP25% 이하 아군 존재 시 치료 발견은 10과11 사이 승격. 중상/KO 통신 전투 종료 판정. assigned는 실제 신규 편성 확정, cooldown 실제 시도 동일 구간 최대1, no_charges 실제 시도 탐사당 최대1. 번호 없는 세 사건의 실제 동시 완료 단위 경합은 G4-COND-01로 유지(임의 순위 신설 금지). 조회/취소는 무발화, 사용 불가 이유는 항상 조회 가능. 필수 시스템 경고 누락 금지.

**G4-D02 A안 (직접 승인):** 현재 탐사의 실제 채택·출력 시작 통신 전문과 반복 방지 기록 보존. 타이핑 교체에도 전문 유지, 로드 시 전문 표시, 신규 발화/난수/집계 금지. 귀환 통신 포함, 탐사 종료 및 귀환 정산 완료 확정에서 해당 현재 진행의 통신 기록 종료. 별도 장기 보관소 없음. 이전 저장 파일 소급 변경/삭제 금지, 정식 서사·탐사 결과 및 전술 로그와 구분. 미출력/미발견 기록 금지. 실제 종료 경계, 저장 용량·스키마·복원 G7; 임의 수치 한도 미설정.

표현: E5 활성65표정/124프레임(59쌍+6 single), curious 보존2, 총126. 루이 eureka 최신, curious 호환 보존; 루벨리아 happy 신규 Open과 기존 Closed, 루벨리아/시리우스 Wound 실검수. F4 KO > Pained > Wound > 기본/현재 전투 표정, Pained 실제 양수 HP 피해 후 생존 시 기본0.5초 Single/no blink, 완막/HP 비용/최대HP 초과 제거 제외, KO 우선, Wound 생존 HP*4<=현재 유효 최대HP 즉시 재평가. 전투/통신 표정 독립. E5 타이핑/깜박임/음향/폰트·설정 유지, 표현 난수/시간이 엔진 판정 변경 금지. 126 중 42 실제 KB 바이트 일치라는 Codex 증거, 84 원본 미확보(감사 메타데이터만), G6에서 원본 확보/해시/디코딩/배포 검수; 재생성 금지. 기존 정지 레지스트리를 최신 E5 전체 자산 실물로 간주하지 않음.

## 5. 검수 계획 및 이관

G4-PLAN-01~06은 Codex 제안 계획을 본 통합 채택 시 유지한다(모두 NOT_RUN). 정확한 기대값은 기술 분석서와 기존 원문 우선.

| ID | 검사 | 참조 |
|---|---|---|
| G4-PLAN-01 | 편성, 비용, 첫 슬롯, 작전실, 피로/부상, 중복·프리셋 재검사 | E-T01, D03 |
| G4-PLAN-02 | 일반/무료 지원, 대상·취소, 적 턴, 대기·소진, OP11 잔량0 | E2, E-T02/06, G3-PLAN-02 |
| G4-PLAN-03 | 12종 개별 출처, 전담/KO/면역, 실제 드로우·회복·소멸·상시 | E3, F2~4, E-T03, D04 |
| G4-PLAN-04 | OP11/06/09, AG03/OP01/OP04, 0→0/양수→0 및 D01 발화 생략·사실 표시, 난수 재실행 금지 | R6-V02/V04, G1-D06, E-T03/04 |
| G4-PLAN-05 | 19순위, 치료 승격, 히든, 최대1, 반복, 로드 전문, D02 귀환 종료 및 기존 저장 보존 | E4, E-T04, G1-D06-6, D05 |
| G4-PLAN-06 | E5 원고294/표정36 변경, 124+2, 원본 실물, Pained/Wound/KO 및 좁은 화면 | E5, E-T05/06, F4, D05 |

위 D01/D02 검수 보강은 기존 계획의 적용 범위이며 실행 결과 아님. G1 152건, G2-T01~10, G3-PLAN-01~08, E-T01~06, E2 세부, 공식 D/F/R/SEL/DRAG 및 기존 실패 보존. G-OPEN 36개 원래 추적행을 삭제하지 않는다.

| 항목 | 상태/재개 |
|---|---|
| G4-DEC-01 | RESOLVED_BY_APPROVAL D01 B, UI/로그 실제 연결 G5/G7/G8 |
| G4-DEC-02 / G-OPEN-36 | RESOLVED_BY_APPROVAL D02 A, 종료·저장 기술 G7 |
| G4-COND-01 | 실제 동일 완료 단위 경합 확인 시 결정, G5 |
| G-OPEN-02 | 명시 무료 직접 카드 사례 미확인, 조건부 유지 G8 |
| G-OPEN-09 및 G4-TECH-02/04 | 선택·지원 상태·입력·편성 G5 |
| G-OPEN-10 및 G4-HIST-01 | 원본84·표정/배포/음향/폰트 G6 |
| G-OPEN-17 | FIELD 원고 승인 자료/공개 조건 미확인, 후속 콘텐츠, 임의 생성 금지 |
| G-OPEN-16 | 기존 G3 B안 유지, 구 저장 기술 G7 |
| G4-TECH-01/03 | 정식 능력 ID·이벤트/카운터/반응·멱등 G7/G8 |
| G4-CMP-01 | OP11 및 OP07/08 비교 후보, 실측 후 별도 승인 |

## 6. 채택 요청 및 한계

총감독에게 본 v0.1 통합 채택, G4 기획 마감, KB 등록 및 G5 읽기 전용 사전 분석을 일괄 요청한다. 새로운 효과/수치/대사/자산 승인이나 전체 구현 승인이 아니다. G4 반환의 전수 대조와 실물 검사 결과를 활용했으며 ChatGPT는 고정 출처 및 일부 원문과 행 수를 확인한 것에 한정, 독립 스크립트·전수 원문 대조·이미지 디코딩은 반복하지 않았다. 대화 일부 요약 상태를 확인하고 파일과 KB 원문에 근거하여 작성했다. 신규 GitHub 변경 없음. G4-D01/D02 로컬 원본과 본 통합안, G5 요청서·체크포인트를 별도 보존한다. 실행 기준 및 모든 신규 런타임 NOT_RUN.
