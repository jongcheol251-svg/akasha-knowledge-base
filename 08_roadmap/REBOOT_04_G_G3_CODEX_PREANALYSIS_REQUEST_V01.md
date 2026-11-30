# AKASHA PROJECT — REBOOT 04-G G2 마감 등록 및 G3 유물109종 사전 기술 분석 요청 v0.1

총감독 승인 이후 Codex에게 전달할 요청서. 《먼빛의 항로 — FAR LIGHT》. 실제 게임 구현 승인 아님.

## 1. 시작 조건 / 작업 제한
기준 main `d9d1313c86af671647d7223519c9e24e83a56a43` (PR #7 병합 확인 시점). 최신 main과 승인 범위를 확인하고 달라진 경우 보고. AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE G2/G3 → CLAUSE_OVERLAYS → KB_MAINTENANCE 순서로 조회. G2-D01/D02 직접 승인과 G2 통합 명세 채택 승인 원문을 첨부 자료에서 확인. **통합 채택 승인 원문 미제공 시 해당 명세는 DRAFT, G2 마감 표시 금지.** 이 요청서는 G2 KB 등록/검증 및 G3 사전 기술 분석에 한정. 신규 구현·실행·밸런스 수정·자산 재생성·구 저장 자동 이관 금지. KB 문서/색인/검증용 변경만 별도 브랜치에서 허용하고 main 병합은 별도 승인.

## 2. G2 등록 및 검증
1. `REBOOT_04_G_G2_D01_D02_APPROVED_V01.md` (직접 승인 2/2), G2 통합 명세 v0.1 및 별도 최종 승인 원문(제공 시)을 고유 경로에 바이트 보존 등록. 기존 반환 CSV, G1 승인 원문, 기존 실패 기록 유지.
2. 루이 기본 패시브 천재 마공학자, 스타터 정의 일반 획득 제외를 조항별 오버레이로 연결. 실제 주인공4능력·동료6인 스타팅 정의를 개별 승인 원문에서 추출, 정의/소유자/판본·초기 지급·기존 승인 예외를 별도 필터 표로 정리. 동명/현재 보유량으로 필터링하지 않는다. 일반 후보 및 지급 양쪽 검사, 0장 허용, 기존 강화/적격 복제, F1 해금·밴·레벨업 규칙 유지. 패시브 기본6종·선택24종 확인. 스타터 목록 누락/예외 불일치만 보고. 임의 획득 수치 변경 금지.
3. G2 반환 584판본, 참조 아트299, 패시브24, 기존 엔진128쌍, 미지정 카드171/패시브24, 충돌17의 기준과 미결 유지. G2-T01~10은 채택 시 신규 계획 NOT_RUN, G1 152 및 기존 공식 검수군 보존. G-OPEN-02 명시 무료 직접 사례0(당시 조사 범위) 유지. G-OPEN-05 정적 매핑/런타임 분리. 기존 T04 FAIL/ART-04 FAIL 이력 보존.
4. KB_MAINTENANCE에 따라 분류/오버레이/색인/현행 기준 프로필, CURRENT_STATUS 및 RESUME를 갱신. 원문 커밋 후 별도 관리 커밋으로 source_commit, previous_approved_profile_commit, protected_blobs 연결. `python3 -B tools/kb_index.py --write`, `python3 -B tools/kb_index.py`, `python3 -B tools/kb_current.py`, `python3 -B tools/kb_validate.py`, `python3 -B tools/kb_validate.py --references` 결과와 종료 코드/해시를 반환. 역사 고정 회귀와 현행 검수 결과 분리, 기존 실패를 숨기거나 기대값만 변경하여 통과시키지 않음.

## 3. G3 기준 자료와 기대 범위
| 자료 | 고정 Git blob |
|---|---|
| 08_roadmap/REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv | 843821a8c912e1f02ddcfd5c24eae8db9bdca087 |
| 07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md | 8ba6ae5b694554bdb6d8afdca182457cdcb36b25 |
| 08_roadmap/REBOOT_04_R_R6_FINAL_INTEGRATION_DRAFT_V01.md | 08ecddaa4afb19d0895e4b6e5fd98adb7a3a9011 |
| 07_approvals/REBOOT_04_R_R6_ACQUISITION_ECONOMY_APPROVED_V01.md | b39b4444e23b380db82f2155e93ea12a340cbca7 |
| 07_approvals/REBOOT_04_R_R6_INTEGRATION_APPROVED_V01.md | bbf92d301bd6970fa4b2d20bea4ae6d340f48d39 |
| 07_approvals/REBOOT_04_R_R6_DESCRIPTION_APPROVED_V01.md | d7ee54141d125adc5828a5d6145ff224d8bef954 |
| 10_asset_index/RELIC_ASSET_REPOSITORY_VALIDATION_V01.json | 56bf2e2b39101938a06d901c063b501dc175e8d0 |

추가 필수: ACTIVE_SOURCE_REGISTRY의 개별 relics와 공통 승인 체인, R1~R5 원문·수정 승인, R6-3 L1/L2/L3 감사 v0.2 및 최신 18종 문구·명칭/분류 승인, G1 채택 명세 §1~9와 D01~D07, G2 승인 및 반환, G-S/G-DR, `10_asset_index/RELIC_ASSET_MANIFEST_V01.csv`, 실제 MONITOR v1.2 반환. 채택 범위와 후속 오버레이 대조. 레지스트리 행만으로 실행 명세 완성 판정 금지.

기대 카탈로그109종(범용 개인36/파티 공유20/직업20/캐릭터22/OPERATOR11; 일반52/희귀35/특별22; PERSONAL89/PARTY20). 기존 40종은 폐기된 정식 카탈로그, 실제 이전 실행/원문·도감 발견 이력의 보존 및 구 저장 전환은 별도. AG01~04 기존 ID/자격/파일명 유지. 현재 109종 이외의 미래 이벤트 유물 창작 금지.

## 4. 분석 요구 사항 — 109종 전수
### 4.1 항목별 매핑
각 code/relic_id 한 행을 기본으로, 효과/반응이 복수인 경우 child effect 표에 연결한다. 다음 필드는 논리적 반환 컬럼 제안(실제 게임 스키마 아님):
`code, relic_id, name_ko, design_group, rarity, ownership_scope, eligibility, acquisition_policy, carry_cost, approved_l1, l2_source, l3_source, source_blob, overlay_source, effect_id, trigger, timing, actor, target, condition, action, value, counter_scope, reset, consume, priority, source_attribution, ko_rule, selection_contract, rng_domain, persist_fields, idempotency_key_concept, engine_mapping_status, engine_source, art_path, art_sha256, test_refs, unresolved_id, runtime_status`.
L1 표시/실제 L2/L3/분기/원문 위치 및 blob/후속 수정 연결; 근거 없이 필드를 채우지 말고 UNKNOWN+reason. 기존 엔진 코드의 실제 대응(있음/없음/충돌/기술 제안)을 읽기 전용 확인. 새 109종을 구현되었다고 보고하지 않는다. 카드·지원·반응 이벤트와 비용/실제 사용/타격·피해/방어/회복/실제 드로우/교란 생성·변환·소멸 등 분리. 카운터·초기화·충전의 단위(턴/전투/층/탐사/거래 등), 유효성·소유자/KO·부활·편성·우선순위·재귀 금지 및 저장/재실행 경계. 명시된 예외 우선, 불명확한 해석만 기획 미결로 분리.

### 4.2 우선 대조 사례 (효과 재설계 아님)
- 비용/사용: P27 과열 연산 장치, P05 세 번째 잠금쇠, P17, P01/P16/P26/S16/AG04, M01 익숙한 주문의 색인(전투2회), M04, AG03, W04, Q04, P22와 G1 §3의 순서. 자연0/할인0/무료 자동/지원 사용/완료 분리. G2에서 미확인된 명시 무료 직접 사용이 유물로 실제 발생하는지 확인. 있을 때만 해당 원문/사례/비용·설치 소유자와 두 선택지 보고. 미발견 시 미결 유지.
- 피해/회복: N02 및 방어 무시 속성(반올림0도 속성 유지), P04 실제 회복 전투2회, P21 최대6/개전HP 상한 폐지, G1-D05 과생명 복원 먼저→P21→기타 승인 승리 회복(최신 HP비율). S17 첫 적격 처치와 마지막 적 처치 정산 구분. RI03 실제 추가 회복 턴5. 전담·KO·동시 전멸·필수 반응 경계.
- 개전/지원/분기: OP11 합동 전술 중계기의 적격 능력/대상·무료·잔량0·소유 및 쿨다운/통신/다른 유물 반응, OP07/08 일반 등급·초기 적, OP06·OP09 등의 기존 오버레이. C01/C04 네 능력 분기를 실제 선택 능력과 연결, L1 안내 문구 단일 효과로 오독 금지. 세부 분기 원문 확인. G2 루이 기본 충전과 개전 유물 순서 경합 검토. 직업/등록 신분/AGENT·OPERATOR 자격 분리.
- 선택·카드 편집: M02 실제 덱 인스턴스, M03 결계의 결정(마법사 전용·첫 턴 유지·교란 허용, 휘발 우선), P23 기억의 책갈피 예약, S18 발굴 허가증 별도 보상, P25 카드 교정 단말기 층 첫 적격 구매. S05 정화의 인장 최소0장 이미 확정, 실제 제거 자격/충전/스킵 유지. S06 개척자의 보급함 필수 선택, 회복 적격 대상 없으면 Cr20, D06/D07 안전 저장/복원, 이월/중복 지급 금지. 기존 보물 부모/자식 사건의 적격성 유지. G2-D02 스타팅 정의 일반 후보 제외를 관련 유물 무작위 카드 후보에도 해당 원문 범위에서 검사; 명시 고유 예외 우선. 생성/복제/강화와 일반 획득 분리.
- 경제/획득: 기존 R1/R6-1 적격 풀, 희귀도 확률(엘리트60/30/10, 보스15/35/50 및 적격 특별 첫 후보 보장, 상점50/35/15, 무작위 보물 유물65/30/5), 정의 균등/무복원/부족/정규화, 소유자 배정/지참/밴, 가격75/120/180 Cr, 제거35/강화45 Cr 및 승인 할인, 보물 유물10% 별개. 무효 후보 허용 등 개별 예외 우선. P28/S18 지참 금지, 지참 등급1/2/3·공유 예산0/2/3/4 유지. 거래/획득 원자성 및 저장 재추첨 금지. 숫자와 정책은 채택 상세 원문으로 재확인하고 새 확률이나 대체 보상 임의 생성 금지.
- 비교 후보: OP11·OP07/08 기존 비교 검수 후보를 유지하되 효과/등급 변경 승인으로 취급하지 않는다. 다른 유물의 과거 평가 점수·구 명칭·시험값도 역사 보존.

### 4.3 자산·저장·기술 미결
실제 assets/relics PNG109개와 최신 레지스트리/manifest의 상대경로, 코드, ID, 파일명, SHA-256/Git blob 및 디코딩 정적 검증. 이전 보고는 109/109 일치, RELIC-REPO-T01~10 PASS, 런타임·원본 ZIP NOT_RUN. 당시 미업로드 표기는 역사 상태로 보존. 이번 접근 불가 시 실제 검증하지 못한 항목을 명시, 독립 재검증을 하지 않고 PASS 복사 금지. 게임 배포 경로·실제 렌더링은 G6/G8 이후 NOT_RUN. 원본 이미지 수정 금지.
구40종과 신109종의 ID/저장/도감 발견·밴·지참·스키마 경계 조사(G-OPEN-16). 자동 효과/ID/자격 전환 금지. 기술적 선택지와 실제 총감독 결정이 필요한 사용자 데이터 정책을 나눠 G7에 이관. 저장 필드의 논리적 요구와 실제 스키마 제안 구분. RNG 상태·결정 후보·확정 거래·선택 대기·반응 재개·카운터 보존/재실행 차단 검수 계획. G-OPEN-06 전수 상세 판정, G-OPEN-07 이미 확정된 정책의 구현 검수, G-OPEN-14 자산 실제 연결, G-OPEN-16 미결 별도. G-OPEN36 전체 추적 이력 삭제 금지.

## 5. 반환 형식 (제안 경로: `09_development/returns/reboot04_g3/`)
| 파일 | 요구 내용 |
|---|---|
| G2_KB_REGISTRATION_VALIDATION_V01.json | 승인/원문 해시, 기준 커밋, 색인/현행·고정 검수, 실패/NOT_RUN, 보호 blob |
| G2_STARTER_ELIGIBILITY_MAPPING_V01.csv | 10개 프로필별 스타터 정의·수량·원문·일반 후보 제외/예외, 승인 효과 미변경 |
| G3_RELIC_MAPPING_V01.csv | 109종 정확한 ID 및 승인 L1/L2/L3/개별 원문·오버레이 연결 |
| G3_RELIC_EFFECT_MAPPING_V01.csv | 다중 효과별 사건/우선순위/카운터/조건/선택/RNG/저장 논리 필드 |
| G3_RELIC_ASSET_VALIDATION_V01.json | 실제 Git blob/PNG/해시 검수 및 미검증 범위 |
| G3_RELIC_CONFLICTS_AND_OPEN_ITEMS_V01.csv | 원문 위치, 승인 vs 기존 실행, 충돌/누락, 기획 결정 vs 기술 처리, 담당 단계 |
| G3_TECHNICAL_REVIEW_V01.md | 집계·정적 결과, 우선 사례 검토, 실제 미결만, 기존 검수/비교 후보 연결 |
| G3_CHATGPT_HANDOFF_V01.md | 최신 기준·다음 읽을 위치·총감독 결정 필요한 항목(선택지와 근거), 기술 이관, 남은 미검증 |
기존 R1-A01~07/V2-T01~10/ADD-T01~04/R3-T01~08/R4-T01~10/R5-T01~08/R5-ADD-T01~05/R6-V01~10, D/E/F, SEL/DRAG, G1·G2 검수군 유지. 새 테스트는 ID·예상 조건·원문·검수군을 연결하되 실제 실행 NOT_RUN. 실제 코드 수정/게임 실행 0건인지 작업 범위 및 git diff로 확인. PR에 작업 커밋, 변경 목록, 검수 증거, 미결, main 미병합 상태를 명시. 승인되지 않은 기획 변경은 제안으로만 반환한다.
