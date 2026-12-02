# REBOOT 04-G · G5 UI 및 입력 체계 Codex 사전 기술 분석 요청서 v0.1

《먼빛의 항로 — FAR LIGHT》 · 2026-11-30 KST

**착수 조건:** 총감독의 G4 통합 채택 및 G5 사전 분석 승인. 본 요청은 승인 전 준비 문서. 기준 main `c870c825876b8770db957d1e1d66e24f0cc3b409`. G4-D01/D02와 통합 명세/최종 승인 원문을 보존·등록한 뒤 분석한다. 기존 실행 REBOOT 03.2 MONITOR v1.2, 원본 소스 ZIP SHA-256 `d947ed0d5b416e71d350782c94954226024428e245157f2bd9a0a0cdd0df9f32`. 원본 불확보 시 해당 비교 BLOCKED/NOT_RUN, 시험 데이터를 승인 기준으로 채택하지 않는다.

## 1. 작업 권한과 기준점

AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE → CLAUSE_OVERLAYS → KB_MAINTENANCE. 채택 승인 및 상세 원문과 변경 조항만 우선한다. 이전 원문·개발 반환·이미지·게임 코드 수정/삭제/재생성 금지. 기존 game 실행/빌드 변경 없이 읽기 전용 정적 분석. 실제 화면 테스트나 구현이 필요한 항목은 NOT_RUN으로 별도 제시한다. 실제 분석 중 발생한 문서/색인/검증 도구 변경만 작업 브랜치에 기록. 신규 main 병합 별도 승인.

고정 출처(기준 main, 상대 경로·blob). 아래 목록은 최소 출처이며 각 카드·캐릭터·유물의 실제 원문과 오버레이를 개별 연결해야 한다.

| 경로 | blob |
|---|---|
| 07_approvals/REBOOT_04_B_TACTICAL_UI_APPROVED_V03.md | 5c5e27d09f15ec0015a14a96d11518091711c070 |
| 07_approvals/REBOOT_04_C_TACTICAL_CARD_UI_APPROVED_V04.md | 88720b9a903fdd6d82afb77a8f38752a5392d7a1 |
| 07_approvals/REBOOT_04_C_ASSET_FINAL_APPROVED_V01.md | e207792f3edacd4179ae37fd163f521a822b96ec |
| 07_approvals/REBOOT_04_CONSISTENCY_AUDIT_APPROVED_V01.md | cd285c03fe21feecfa87c34db700dbcf92f577a6 |
| 07_approvals/REBOOT_04_D_LOUIS_COMBAT_UI_APPROVED_V01.md | 672741bd8f38d9efea6c317f18f372e4f04256b3 |
| 07_approvals/REBOOT_04_D_RUBELIA_COMBAT_UI_APPROVED_V01.md | a6363e327ede07d9288e86f799df4b169747c385 |
| 07_approvals/REBOOT_04_D_BORDEN_COMBAT_UI_APPROVED_V01.md | 48174124e255393f146606d84685dd78bf81b29f |
| 07_approvals/REBOOT_04_D_SIRIUS_COMBAT_UI_APPROVED_V01.md | fbd550108986db22a28facf5cf91ecb7e61e98cd |
| 07_approvals/REBOOT_04_D_RISHA_COMBAT_UI_APPROVED_V01.md | ad15adcf9a4791b0c4e1ec696a4046cf065f78d7 |
| 07_approvals/REBOOT_04_D_BAEKHA_COMBAT_UI_APPROVED_V01.md | 44d81105d89955877fdf54f6da285a0daedc4c9d |
| 07_approvals/REBOOT_04_E_E6_INTEGRATION_APPROVED_V02.md | fee18bf1258fec3cb5539405c04183664eef7fd6 |
| 07_approvals/REBOOT_04_F_F4_KO_PORTRAIT_APPROVED_V01.md | 3fb840d9975d051f4b4e13936b10d8894dc8f6a1 |
| 07_approvals/REBOOT_04_F_F5_ENEMY_PRESENTATION_APPROVED_V01.md | af0a8f43a4b1c05683fb471964943875703cd03b |
| 07_approvals/REBOOT_04_G_COMMON_SELECTION_UI_APPROVED_V01.md | 1093f10720a3c1665d0b1635d964be692421da96 |
| 08_roadmap/REBOOT_04_G_COMMON_SELECTION_UI_DRAFT_V01.md | dfa6afd1a20da55a07fb59c172a8cb13efdcd251 |
| 07_approvals/REBOOT_04_G_CARD_DRAG_DROP_APPROVED_V01.md | 1f240df764480a3cfc8db5fc84693d2a26d78b2c |
| 08_roadmap/REBOOT_04_G_CARD_DRAG_DROP_DRAFT_V01.md | 7e91ffcf9a4955ff0a7b12d0b320904d41813e03 |
| 07_approvals/REBOOT_04_G_CARD_DRAG_DROP_DIRECTIVE_V01.md | 5193fb052602b9835f841d82280c73ab23d01046 |
| 08_roadmap/REBOOT_04_G_G1_COMBAT_ENGINE_INTEGRATION_DRAFT_V01.md | 71a5fd31b3293c05ee5ca54a0f28e2967818fe5c |
| 07_approvals/REBOOT_04_G_G2_FINAL_INTEGRATION_APPROVED_V01.md | e88ad7bfc8cfdbb20e6ce9a9f307895f185854db |
| 07_approvals/REBOOT_04_G_G3_FINAL_INTEGRATION_APPROVED_V01.md | bed2083517c8339c052635faa40a6d942dcfe4c8 |

G1 D01~D07/D04-ADD/FINAL, G2-D01/D02, G3-D01, G4-D01/D02 및 FINAL과 채택 상세·오버레이 전부 적용. E1~E5, F1~F6, R1~R6 관련 조항 및 G-OPEN 36 추적 원문. G4 최종 명세의 출처표, G2 카드584/패시브24, G3 유물109/효과145, G4 능력12/편성17/통신294/이벤트23/프레임126을 재사용. 새 정식 엔진 ID가 없으면 미지정으로 남긴다. 기술표의 문구가 원문과 충돌할 때 원문 우선, 실제 불일치를 보고한다.

## 2. 화면 및 입력 공통 분석

- 04-B 기본 배치에 C v0.4/E6 v0.2/후속 오버레이 적용: HEADER, OPERATION, ENEMY, AGENT, OPERATOR, TACTICAL LOG, HAND & ANALYSIS, CONTROL. AGENT 2×2 고정, 주인공 첫 슬롯, 나머지 편성순, 빈칸 비활성, KO 위치 유지. PC 좌측 AGENT/우측 OPERATOR, 손패·상세 좌우. 모바일 AGENT 우선 2×2/OPERATOR 아래, 손패 영역 상세 전환. 전장과 OPERATION 보존. 전투 OFFLINE/STANDBY 독립 영역, 탐사 미편성은 E1 혼합형. 각 화면/모드/대상 상태의 실제 기존 소스 DOM/CSS/입력 위치를 출처와 대조. 화면 폭·카드 폭·스크롤·글자·히트 영역·색 대비 실측 필요를 별도 기술 계획으로 기록(320 CSS px 및 넓은 PC 포함). 65/35, 800px 등 기존 제안 치수는 실측/승인 전 고정하지 않는다. 확정 디자인과 미확정 구현 수치 구분.
- 슬롯01~10 손패 5×2, 11 이전/12 다음 동료, 13 지원, 14 턴 종료, 15 메뉴. 기존 일반 대화 1번 진행 및 15번 메뉴. 마우스·키보드·터치·포커스·스크롤의 동일 명령 계약. 조회/선택/실행 구분, 입력 잠금·이중 클릭·stale 명령·타이밍. F4 현재 조작 KO 시 첫 생존 자동 선택, KO 클릭 조회만, 11/12 KO 제외, 빈 슬롯 제외; 부활 대상 지정과 일반 선택 분리. 모든 AGENT KO 시 조작 없음. 실제 지원/카드 대상 지정 중 패널 클릭은 대상 지정, 조작 캐릭터 변경 없음.
- 턴 종료 경고 04-B §05-3 실제 승인 문구와 환경설정 유지. 남은 순발력 검사 대상/매 시도 정책/추가 인물 목록/기본값 등 승인과 제안 구별; 실제 재현 가능한 경계만 결정 상정. 적 턴·재생·필수 선택 중 임의 실행 금지. F5 재생 속도/간략/건너뛰기 동일 엔진 결과, 재생 완료 또는 동기화 후 입력 허용. UI 타이머/애니메이션/hover가 룰·RNG·보상·로그 변경 금지.
- 카드 UI 최신: 강화 카드명 전체 초록 및 +, 동일 아트/희귀도 프레임; 조건 충족 노란색 외곽/문구, 실제 조건 해제 즉시 복귀. 루이 고유 위젯 금빛/청색 별개, 지원 외부 출처 보라와 기호. 공개 원문·대상·비용·상태·실제 사용 불가 이유; 숨은 정보/무작위 결과 선공개 금지. 정확한 색상/대비는 제안과 승인 구분. AUD-02/E5 4종 폰트 우선, 구 Pretendard는 역사적 실행본. 글리프·라이선스·실제 자산 G6. 예상 피해는 엔진의 공개 계산 가능 범위에서만, 기존 승인 범위 밖 수치 추정 금지.

## 3. 공용 선택 전수 매핑 — G-S01~07

G2 299정의/584 표시 판본을 모두 원문별로 대조한다(주인공76·공용40·동료169·생성2·교란12; 생성/교란 판본 차이 유지). 기존 기술 매핑의 판본/정의/소유자 키를 사용하며 단순 텍스트 일치나 이름으로 대상 규칙을 추측하지 않는다. 선택 없음/자동/단일 적·아군·자신/광역·무작위/복합 수량·순서·카드 존/조건 분기 등 실제 유형과 사용 전후 단계. 기본/강화 차이, 생성·교란의 직접 사용·자동 발동 가능 여부, 참 재사용과 선택 없는 스냅샷, 확정 이후 발생한 필수 선택 등 개별 원문 우선. 공용 카드/동료 개인 카드 및 소유·스타터 자격 G2 유지. 같은 정의의 인스턴스 각각 식별, 뽑을 더미 비공개 순서 미노출.

3개 렌더러 CARD/TARGET/OPTION, INLINE_TARGET은 TARGET 표현 방식. HAND & ANALYSIS 일시 전환, 전장/통신 유지. 탐사/상점/보상/지참 등 기존 화면 내 공용 계약. 정확히 N/최대N/0~N/순서/분배/다단계; 승인 수량만, 0 확인과 스킵·취소 구분. 확인/뒤로/취소/건너뛰기/필수 선택 각각 원문, 필수에 취소·스킵 없음. 후보 없음은 엔진 원문 처리, 자동 지급/무한 대기 금지. 자동 최저HP/무작위/전원 효과를 수동화하지 않음. 단일 후보 자동 확정은 일반 원칙 아님, R1 사전 선택 등 명시 예외. ESC 상세 닫기→미확정 뒤로/취소 가능→필수 안내; 평상시 메뉴, 선택 중 메뉴/턴 종료 금지. 원문과 기술 구현의 구체 우선순위 충돌은 근거 제시.

G-S05 16개 개별 유물 선택(P13/P23/P24/P28/S05/S06/S15/S18/M02/M03/M04/H01/N03/N04/Q01/W03)을 출발점으로 하되 최신 v0.4 명칭/효과와 G1/G3 오버레이를 적용. 유물109종/효과145행 전체에서 수동/자동/무선택/획득 공통·대상·스킵·소비·재검사를 분리. S05 최소 덱0 및 실제 제거에만 소비/스킵 가능, S06 각 층 첫 적격 새 보물(자기 부모·하위 제외) 필수 선택, 회복 무자격 Cr20만, 안전 저장·이월 및 중복 지급 금지. M03 최신 결계의 결정, 교란 허용/휘발 우선. S18 부모 지급 후 별도 큐, R1 소유자(적격 KO 가능)와 전투 생존 대상 구분. G2-D02 초기 스타터 보존 및 일반 후보/지급 제외. OP11 자동 추첨, P25 구매 강화·P28 명시 복제 예외 및 거래 원자성. 나머지 카드/유물/지원/탐사 선택 원문 범위 확인.

SelectionRequest/Response의 기술 필드는 G-S04 제안 유지: request/revision/stage/command/원인/후보 토큰, entity/instance, 허용 action, 수량 및 순서, 공개 preview, continuation. 실제 판정 엔진 권한, 후보/턴/자격/생존/가격/비용/단계 재검사, 1개 활성 선택 및 FIFO·부모 자식 사건. 확정 전 임시 선택과 이미 지불된 본효과 분리. 중복 명령/실패 rollback/재실행·RNG 방지. D06에 따라 미확정 카드 대상/드래그/보든 운 예약은 로드 해제, 명시적 엔진 필수 선택 대기는 확정 효과/후보/RNG/재개 정보 보존; 임시 UX 복구 제안을 승인 규칙으로 승격 금지. 실제 스키마 및 임의 중간 반응 저장 금지 G7 연계.

## 4. 드래그 및 지원 입력 — G-DR01~04

기존 클릭→유효 대상 지정→발동 유지. 유효 단일 적/아군/자신 스프라이트 드롭 즉시 기존 사용 명령, 추가 확인 없음. hover 공개 효과/현재 대상/비용/유효성 갱신, 원본 손패 및 엔진 상태 무변경. 복합 선택은 필요한 선행 단계 보존 후 공용 UI 연결, 선행 선택 생략 금지. 잘못된 드롭/ESC/pointercancel/포커스 상실은 미확정 취소, 비용/RNG/카운터/대사 무변경, 확정 결과 소급 취소 금지. 드래그 중 다른 카드/동료 전환/지원/턴 종료 잠금 및 클릭 이벤트 중복 방지. 정확한 드래그 임계값, 히트박스, 장식·겹침, 터치 스크롤과 드래그, 작은 화면 기술 실측 필요.

**광역/무작위/대상 없음의 별도 드롭 지원은 미결**: 기존 클릭 동작 그대로 유지, 특정 스프라이트 드롭으로 자동 대상을 임의 단일화하거나 RNG 조작 금지. 구체 드롭 정책이 필요하면 현행 사용 예와 A/B의 UX·구현 영향 제시, 임의 결정 금지. 지원 드래그 자체도 승인 확인 없이 추가 금지. 패드 신규 조작은 기존 범위 확인 후 분리.

G4 12능력/17편성/109유물 교차표 적용: 6 발동(지정 아군4/적1/리샤 전원1), 상시6 별도. 일반 지원 슬롯13 선택/확정/취소, 조회 가능, 1회 소비 및 AP 무소비, t+2/OP06 t+3, 소진 후 상시 유지. OP11 잔량0 무료 후보, 자동 대상, 유효 후보 없음→정상 지원 자격 확인, 실제 유료 지원 1→0과 무료0→0 구분. OP11 차용 전용 대사 생략(D01 B), 사실 기반 UI/전술 로그의 실제 OPERATOR/능력/원 인물/대상/효과 분리. 일반 대상 선택과 OP11 무작위 추첨을 섞지 않음. D02 A 현재 탐사 통신 기록 보관·귀환 정산 종료, 저장 경계 G7. OPERATION은 비차단 및 필수 시스템 정보 별도, FIELD 원고 미확인은 후속; 대사 임의 생성 금지.

## 5. 고유 기믹 및 표현 상태 매핑

04-D 6인 및 주인공 4능력의 실제 상태 필드/표시/행동/취소/비용/수치/선택 계약. 루이 충전 토글 4상태 및 개전 기본 패시브, 별도 축적량 없음. 루벨리아 오닉스/페블스 배치·명령, 보든 행운 및 불발/성공/대박·확정 전 예약, 시리우스 교란 실제 위치/공개 범위와 카드 자체 조건, 리샤 끈기 및 전담 실제 대상·기존 보호 상태, 백하 소드캐리어3/참 전투 누적 및 수량/자신 대상 최신 판정. 주인공 근력/중력/광막/화염 공식 명칭과 원문 실제 고유 자원/상태, 임의 상한 금지. G1/D04-ADD 전담 대상 범위가 G-S06 역사 예시를 대체, 단일 공격 한정으로 축소 금지. 전투 상태 KO/Pained/Wound 및 통신 표정 독립. E5 원본84 미확보와 42 확인, 124+2 구조는 G6에서 원본/해시 검수; 이 단계 재생성 또는 임의 자산 대체 금지. 실제 적 행동 예고·타격별 결과/반응·재생 커서·다음 파티 입력 잠금과 기존 공개 정보 규칙 연결.

## 6. 반환 자료(신규 경로 제안, 내용은 기술 분석 결과)

`09_development/returns/reboot04_g5/` 아래 고유 파일. 모든 행에 source path/blob/section 또는 JSON pointer, 승인 overlay, 적용 scope, 실제 엔진/DOM/입력 근거 또는 미확인, 상태, test refs, 미결 번호 포함. G0 추적 필드/상태 규칙 유지, 기술표를 새로운 승인 원문으로 간주하지 않는다.

| 파일 | 요구 내용 |
|---|---|
| G4_KB_REGISTRATION_VALIDATION_V01.json | 직접 승인/최종 승인/통합안/요청서/체크포인트 해시·원본 검증, 현행 KB 및 역사적 실패 분리 |
| G5_UI_LAYOUT_AND_INPUT_MAPPING_V01.csv | 화면/영역/슬롯/상태/명령/입력 우선순위, PC/모바일 승인·제안·실측 필요 구분 |
| G5_CARD_SELECTION_MAPPING_V01.csv | 584 판본 전수, 299 정의 연결, 대상/수량/순서/존/단계/수동·자동/취소·스킵·드롭/예외/엔진 ID |
| G5_RELIC_SELECTION_MAPPING_V01.csv | 109 정의, 145 효과 연결 및 16개 직접 선택, 획득/소유자/거래 및 후속 큐 |
| G5_SUPPORT_AND_WIDGET_MAPPING_V01.csv | 지원12, 17편성 참조 및 6인·4능력 UI 상태/행동/OP11 예외 |
| G5_SELECTION_INPUT_CONTRACT_V01.md | 승인 기능 요구와 기술 스키마 제안 구분, 상태 전이·잠금·취소·중복·안전 경계·공개 preview |
| G5_CONFLICTS_AND_OPEN_ITEMS_V01.csv | 신규 기획 결정 / 조건부 / 기술 / 기존 해결 / 역사 / 비교 후보 분리, 구체 사례·원문 및 대안 |
| G5_VALIDATION_PLAN_V01.md | 기존 SEL-T01~10, DRAG-T01~07, E/F/D/R/G1~G4 보존, PC/320px/터치/키보드·접근성·실제 화면과 판정 검수 계획, 실행 NOT_RUN |
| G5_TECHNICAL_REVIEW_V01.md | 전수 범위/수량, 누락·충돌, 구 실행 차이, 실제 미확보 자료/제약, 기술 이관 |
| G5_CHATGPT_HANDOFF_V01.md | 신규 총감독 판단만 요약, 사례 없는 가상 문제 재심사 금지, G6/G7/G8 재개 출처 및 체크포인트 |

위 파일명과 기술 필드 형식은 작업 계획 제안이다. 승인 없이 UI 디자인/원고/효과 변경 금지. 분석에서 수량 불일치 또는 출처 부재 발견 시 누락을 숨기지 말고 보고. 실제 좁은 화면 레이아웃·입력·애니메이션·자산·저장 및 성능 테스트는 사전 정적 분석과 구분. 기존 실패를 PASS로 덮지 않음. 실제 실행 기준을 갱신하지 않는다.

## 7. 검증 및 PR

KB_MAINTENANCE에 따라 원본/신규 파일 경로·해시·blob 검증, 승인 출처 커밋과 현행 관리 커밋 분리, 보호 목록 누적. CURRENT_STATUS/RESUME/QUICK_INDEX/ACTIVE_SOURCE_REGISTRY/CLAUSE_OVERLAYS/현행 프로필 및 분류 갱신. `python3 -B tools/kb_index.py --write`, `python3 -B tools/kb_index.py`, `python3 -B tools/kb_current.py`, `python3 -B tools/kb_validate.py`, `python3 -B tools/kb_validate.py --references` 결과와 종료 코드, 신규 깨진 링크 및 이전 기준 비교를 반환. 기존 고정 PR #5 T04 FAIL과 후속 트리에서의 고정 T04/T09/T12 실패(이전 main 비교)를 보존하고 현행 PASS와 구별. 실제 실패 원인을 기록, 오류가 발생하면 독립적으로 보고. main 미병합 PR 제출, 게임 코드/효과/수치/원고/이미지 변경 0 확인. 이후 ChatGPT 기획 검토 및 총감독 결정에 따라 G5 마감, G6→G7→G8, 실제 구현은 별도 승인 후.
