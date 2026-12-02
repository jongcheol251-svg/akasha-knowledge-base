# 현행 원문 안의 구 조항과 검수 범위

ACTIVE는 파일의 조회 상태다. 동일 파일에서도 아래 조항별로 후속 승인을 적용한다. [추가 유물·표정·카드 오버레이](SUPERSESSION_AND_CONFLICT_REPORT.md) · [인물별 원문 ID와 대체 범위](07_approvals/CLAUSE_HISTORY.json)

| 원문 위치 | 당시 조항 | 후속 근거 | 현재 적용·대체 범위 | 유지 범위 | 미결·검수 |
|---|---|---|---|---|---|
| [시스템 L10·13](03_systems/AKASHA_MASTER_SYSTEM.md) | 40 유물 및 구 계통 호환 검토 | [F1 구 유물 폐기](07_approvals/REBOOT_04_F_F1_BOUNDARY_APPROVED_V02.md) · [R6-E01~05](07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) | 신규 109종과 개별 자격. 구 40종 효과·계통 자격 자동 계승 폐기 | 기존 실행 반환·저장 자료 및 최초 발견 기록(L6) | 저장·도감·밴·지참 전환은 G-OPEN-16 |
| [시스템 L10 관통](03_systems/AKASHA_MASTER_SYSTEM.md) | 관통을 별도 키워드로 열거 | [F2 총감독 추가 지시](07_approvals/REBOOT_04_F_F2_DAMAGE_DEFENSE_HEAL_APPROVED_V01.md) | 일반 공격 피해의 방어 무시 속성 | 완전·부분 무시 구분과 기존 비율·공격 사건 | 부분 무시 반올림은 D01 확정. 구 ID와 실제 판정 검수는 G2/G7 |
| [시스템 L10 카드](03_systems/AKASHA_MASTER_SYSTEM.md) | 전용76·공용40 및 신규 동료 미결 | [04-C 자산 최종 승인](07_approvals/REBOOT_04_C_ASSET_FINAL_APPROVED_V01.md) | 두 수량은 주인공·공용 범위. 동료169 포함 기본285, 생성2·교란12 별도 | 기본/강화·소유자·획득 필터 확인 | 171 null·레거시 중복17 및 실제 연결 |
| [시스템 L4·6 저장](03_systems/AKASHA_MASTER_SYSTEM.md) | schema2·안전 저장·레거시 자동 이관 금지 | [G-S04](07_approvals/REBOOT_04_G_COMMON_SELECTION_UI_APPROVED_V01.md) · [F1 구 유물 폐기](07_approvals/REBOOT_04_F_F1_BOUNDARY_APPROVED_V02.md) · [R6-E01~05](07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) | 선택 대기·확정·재검사와 신규 유물 전환은 후속 명세 대상 | 03.2 실행·저장 기준, 발견 기록 | D06에서 안전 경계·RNG·멱등 원칙 확정. 신규 스키마와 실제 호환 검수 별도 |
| [01_SYSTEM_SPEC §2·7·12](03_systems/original/01_SYSTEM_SPEC.md) | 기본 편성·개별 전투 자원·구 카탈로그와 저장 | [F6](07_approvals/REBOOT_04_F_F6_INTEGRATION_APPROVED_V01.md) · [F1 구 유물 폐기](07_approvals/REBOOT_04_F_F1_BOUNDARY_APPROVED_V02.md) · [R6-E01~05](07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) | §7 구 수량·자격에 F/R 후속 승인 적용 | 신분/능력 분리, 전열별 자원과 기존 저장 경계. 시험값은 원문 상태 유지 | 개별 예외는 F1~6 및 G1 원문 대조 |
| [공식 검수 §D D01~D06](09_development/checkpoint/CODEX_ACCEPTANCE_TEST_SPEC.md) | D01 유물40, D04 구 지원 유물, D05 기존 6×7 초상화 | [F6 통합](07_approvals/REBOOT_04_F_F6_INTEGRATION_APPROVED_V01.md) · [E5 표현](07_approvals/REBOOT_04_E_E5_PRESENTATION_APPROVED_V01.md) · [F1 구 유물 폐기](07_approvals/REBOOT_04_F_F1_BOUNDARY_APPROVED_V02.md) · [R6-E01~05](07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) | D01 현행109, D04 구 유물 예외 역사 보존, D05 승인 표정 매핑과 신규 프레임 적용 | D01 공통 전투·카드 / D02 전열 6인 / D03 후열·지원 / D04 능력별 상호작용 / D05 통신·표정 / D06 EVS·실전 시뮬레이션 | REBOOT 04 실제 검수 NOT_RUN |
| [R6 준비 §미래 확장](08_roadmap/REBOOT_04_R_R6_PREPARATION_AND_EVENT_EXPANSION.md) | 이벤트 한정 카드·유물과 확장 필드 제안 | [R6-E05 이관](07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) | 행성·구역 이벤트 전용 확장 의향을 후속 추적 | 현재 109종과 기존 히든 비노출 | 효과·등급·필드·획득 정책·일정 별도 승인 |
| [전열 색인 characters[].mechanic / operator_ability_status](02_characters/FRONTLINE_INDEX.json) | 루이 충전·후열 pending | [04-D 루이](07_approvals/REBOOT_04_D_LOUIS_COMBAT_UI_APPROVED_V01.md) · [E3 연동](07_approvals/REBOOT_04_E_E3_ABILITY_LINK_APPROVED_V01.md) | 루이의 전투/지원 모드 활성 판정. 승인 후열 12종 원문 조회 | 전열 카드 수·고유 원문 위치 | 실제 엔진 연동·캐릭터별 예외 |
| [공용 선택 레이아웃](08_roadmap/REBOOT_04_G_COMMON_SELECTION_UI_DRAFT_V01.md) | Pretendard 계승 | [AUD-02 / FB-14](07_approvals/REBOOT_04_CONSISTENCY_AUDIT_APPROVED_V01.md) · [G-S01~07](07_approvals/REBOOT_04_G_COMMON_SELECTION_UI_APPROVED_V01.md) | Chakra Petch·D2Coding·IBM Plex Sans KR·Noto Serif KR | 공용 선택 계약·손패 분석 영역·취소/스킵 구분 | 실제 글리프·크기·라이선스·모바일 검수 |
| [04-C 반환 ART-04](09_development/returns/REBOOT_04_C_CARD_ASSET_CLOSEOUT_REPORT_V12.md) | 보정13종 적용 대기 | [04-C 최종](07_approvals/REBOOT_04_C_ASSET_FINAL_APPROVED_V01.md) | 보정13종 적용 승인 | 원본 규격 FAIL 286/299, 보정 실물 직접 검토 범위 | 실제 연결 NOT_RUN |
| [적 원문 §1·8](03_systems/original/stage02_docs/enemies-v1.0/AKASHA_ENEMY_COMBAT_DESIGN_v1.0.md) | L24의 당시 획득 카드 116·유물40 | [04-C 자산 승인](07_approvals/REBOOT_04_C_ASSET_FINAL_APPROVED_V01.md) · [R6 최종](07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) | 116은 주인공·공용 범위, 현행 유물은 109종 | 적35 및 §8 교란 12행·전하 별칭 | 자산과 고유 엔진 정의 전수 연결은 G2 |
| [리샤 원문 L10](02_characters/risha/RISHA_V08_APPROVED.md) · [지원 L18·22](02_characters/approved_operator/OPERATOR_ABILITIES_APPROVED.md) | 공격·관통·간접 나열, 두 지원 능력의 관통 제외 | [F2 추가 지시](07_approvals/REBOOT_04_F_F2_DAMAGE_DEFENSE_HEAL_APPROVED_V01.md) | 방어 무시 속성으로 예외 검사 | 실제 HP 피해와 비용 지출 구분, 방어선 분석·수호자의 조언의 기존 제외 | 부분 무시 및 개별 카드 경계 대조 |
| [04-C UI L12](07_approvals/REBOOT_04_C_TACTICAL_CARD_UI_APPROVED_V04.md) | Pretendard 계승 | [AUD-02](07_approvals/REBOOT_04_CONSISTENCY_AUDIT_APPROVED_V01.md) | 차기 구현 서체 4종 적용 | 절삭형 이중 프레임·희귀도 텍스트 등 기존 표시 | 실제 입력·렌더링 실측 |
| [전투 효과 가치 기준 EVS §1~3·5~6](03_systems/original/stage02_docs/AKASHA_BALANCE_EVS.md) | 내부 EV 계산·효율/상태 평가·누적 소모전·반복 실험. §4 및 구 구현 부록에 당시 시험값 수록 | [공식 검수 §D의 D06](09_development/checkpoint/CODEX_ACCEPTANCE_TEST_SPEC.md) · [F6 통합 검수](07_approvals/REBOOT_04_F_F6_INTEGRATION_APPROVED_V01.md) | D06에서 내부 EV 계산과 실전 비교의 방법으로 조회. 실제 판정·카드/적/유물 효과 및 대상은 해당 최신 승인 원문 적용 | 반올림 전 계산, 조건/기회비용의 별도 기록, 완막과 순 HP 손실의 구분, 여러 시드의 결과·무한 연쇄·경제/밸런스 기록 | §4 및 구 구현 부록의 시험값은 역사적 기준선. D06 런타임 NOT_RUN |

## G1 최종 승인과 후속 적용

[최종 승인](07_approvals/REBOOT_04_G_G1_FINAL_INTEGRATION_APPROVED_V01.md)으로 [통합 명세](08_roadmap/REBOOT_04_G_G1_COMBAT_ENGINE_INTEGRATION_DRAFT_V01.md)의 검토 대기 표기를 승인 상태로 대체한다. 아래 변경 조항과 기존 F/R/E/개별 승인 중 유지 범위를 함께 적용한다. 발췌의 주변 제안과 승인 전 체크포인트는 해당 시점의 기록이다.

| 승인 | 적용 조항 및 범위 | 후속 확인 |
|---|---|---|
| [D01](07_approvals/REBOOT_04_G_G1_D01_DAMAGE_BYPASS_APPROVED_V01.md) | 명세 §2. 지정률 내림·고정량 상한·실제 무시 0이어도 속성 검사. F2의 공격 판정 및 기존 예외 유지 | 카드·UI 문구, 구 식별자, 실행 검수 |
| [D02](07_approvals/REBOOT_04_G_G1_D02_CARD_COST_APPROVED_V01.md) | §3. 명시 무료 우선, 자연 0과 자동 사용 구분. 준비 운동·준비된 전술 및 유물 충전 경계. 유물 표시명은 승인 v0.4 | §9.2 명시 무료 직접 소비 미결 |
| [D03](07_approvals/REBOOT_04_G_G1_D03_STATUS_REACTION_APPROVED_V01.md) | §2·4·5. 유효 상태·자연/강제 틱·가시/출혈과 사건 경계. F3 개별 승인 유지 | 카드별 개별 사건 및 검수 |
| [D04](07_approvals/REBOOT_04_G_G1_D04_STACK_KO_APPROVED_V01.md) | §5·6. 설치, 해체 주술, KO 보존 및 완료, 어검방진·호위 검진 자기 대상. F4 필수 완료/출혈 유지 | 상태·카드·대기 중 해소 검수 |
| [D04-ADD](07_approvals/REBOOT_04_G_G1_D04_RISHA_DAMAGE_INTERCEPTION_APPROVED_V01.md) · [D05](07_approvals/REBOOT_04_G_G1_D05_SETTLEMENT_ENEMY_APPROVED_V01.md) | §6·7. 리샤 전담에 적 광역·복수·다중 공격 포함, 간접 피해·체력 소모 제외. 유인 및 상태 지정 조건 보존. 승리 정산과 적 개별 조항 | 전담·타격·원대상 상태·승리의 실행 검수 |
| [D06](07_approvals/REBOOT_04_G_G1_D06_RNG_SAVE_APPROVED_V01.md) | §1.3·8. 능력 근력/중력/광막/화염, 에이전트(AGENT)/오퍼레이터(OPERATOR), OPERATION. 정의 ID와 저장 키 유지. RNG·안전 저장·재생·재귀 경계 | 데이터 스키마·이관 정책·실제 재현 |
| [D07](07_approvals/REBOOT_04_G_G1_D07_OPEN_ITEMS_APPROVED_V01.md) | §5·8·9. 최소 덱 0장. 기존 제거 자격·가격 유지. S06 필수 선택 및 안전 저장. 수정된 D07-1이 초안의 G3 이관안을 대체 | 36개 추적 항목은 원래 상태와 단계별 검수를 유지 |

## G2 최종 승인과 후속 적용

[총감독 최종 승인 기록](07_approvals/REBOOT_04_G_G2_FINAL_INTEGRATION_APPROVED_V01.md)으로 [채택 통합 명세](08_roadmap/REBOOT_04_G_G2_CARD_PASSIVE_INTEGRATION_DRAFT_V01.md)의 승인 대기 상태를 대체한다. [G2-D01/D02](07_approvals/REBOOT_04_G_G2_D01_D02_APPROVED_V01.md)의 직접 결정과 아래 적용 범위를 함께 조회한다.

| 승인 | 적용 범위 | 후속 검수 |
|---|---|---|
| G2-D01 | 천재 마공학자를 루이의 기본 패시브로 지정. 기존 04-D 승인서와 반환 CSV의 기본 후보·미결 표기를 대체. 효과는 개전 충전으로 유지 | G2-T01/T02, 실제 모드 선택 및 안전 복원. 세부 해금 단계·비용은 05 |
| G2-D02 | 주인공·동료 스타터 정의를 레벨업/상점/일반 무작위 카드 보상 후보·지급에서 제외. 명시 개별 승인 예외, 초기 지급, 기존 강화·적격 전투 복제 및 최소0장 유지 | G2-T03~06과 [45개 정의 근거](09_development/returns/reboot04_g3/G2_STARTER_ELIGIBILITY_MAPPING_V01.csv). 이름·현재 소유량으로 필터링하지 않음 |
| G2 통합 채택 | G2-T01~10 계획 채택. G1 및 공식 검수군, 기존 실패, 미결과 비교 후보를 유지 | G2-T01~10 및 G3 실제 검수 NOT_RUN |

## G3 최종 승인과 후속 적용

[총감독 최종 승인](07_approvals/REBOOT_04_G_G3_FINAL_INTEGRATION_APPROVED_V01.md)으로 [G3 채택 명세](08_roadmap/REBOOT_04_G_G3_RELIC_INTEGRATION_DRAFT_V01.md)의 검토 대기 상태를 대체한다. G3-PLAN-01~08은 채택된 검수 계획이며, 구현·저장·밸런스·배포의 실제 검수는 NOT_RUN이다.

| 승인 | 적용 범위 | 후속 |
|---|---|---|
| [G3-D01 B안](07_approvals/REBOOT_04_G_G3_D01_LEGACY_DISCOVERY_APPROVED_V01.md) | 신규 도감은 승인109종, 구 발견 기록은 기존 캠페인에서 열람. 기존 저장·원문 보존, 구 효과/ID/자격/발견·밴·지참 자동 승계 금지 | G-OPEN-16 표시는 해결. 구 데이터 접근·호환·실제 스키마는 G7 |
| G3 최종 통합 | R1~R6, F/G1/G2 기존 조항을 유지하며 109종/145행 기술 참조, G3-PLAN-01~08 채택 | G-OPEN-02는 실제 무료 직접 카드 사례 대기. G-OPEN-07은 확정. G-OPEN-06/14 기술 검수 유지 |
| G4 분석 착수 | E1~E6·G1~G3의 지원/편성/통신 작동 조건을 연결. OP11 실제 OPERATOR와 차용 능력 소유자를 구분 | [G4 기술 분석](09_development/returns/reboot04_g4/G4_TECHNICAL_REVIEW_V01.md), 차용 발화 및 장기 보관은 기획 검토 |

## G4 최종 승인과 후속 적용

| 근거 | 현행 적용 | 범위 및 검수 |
|---|---|---|
| [G4-D01 B](07_approvals/REBOOT_04_G_G4_D01_D02_APPROVED_V01.md#2-g4-d01-b--op11-차용-지원-통신) | OP11 차용 자체 전용 발화 후보 생략. 실제 OPERATOR·차용 능력·원 인물·대상·실제 효과를 기존 사실 표시/전술 로그에 연결 | 다른 적격 통신 E4/완료 최대1. 0→0 소진 아님. 일반 지원 경계 유지 |
| [G4-D02 A](07_approvals/REBOOT_04_G_G4_D01_D02_APPROVED_V01.md#3-g4-d02-a--현재-탐사-한정-통신-기록) | 현재 탐사 통신 전문·반복 방지 및 귀환 통신 보관. 귀환 정산 완료 때 해당 탐사 기록 종료 | 이전 저장 소급 변경 금지. 서사/결과 분리. G-OPEN-36 실제 저장·종료 검수 G7 |
| [최종 승인](07_approvals/REBOOT_04_G_G4_FINAL_INTEGRATION_APPROVED_V01.md) · [채택 상세](08_roadmap/REBOOT_04_G_G4_SUPPORT_FORMATION_COMMUNICATION_INTEGRATION_DRAFT_V01.md) | 역사 대기 표기를 채택 상태로 대체. G4-PLAN-01~06 승인, 런타임 NOT_RUN. 발화/저장 정책 해결 | G-OPEN 36개 유지. G4-COND-01 실제 경합, G-OPEN-02 실제 무료 직접 사례, G-OPEN-17 FIELD 원고. E5 42 일치/84 미확보 G6 |
| [G5 분석](09_development/returns/reboot04_g5/G5_TECHNICAL_REVIEW_V01.md) | 04-B/C/D, E6·F4/F5, G-S/G-DR 및 G1~G4 교차 대조. 선택 및 입력 기술표는 검토 자료 | G5-DEC-01 별도 드롭 미결. 320 CSS px 및 실제 신규 UI·입력 NOT_RUN |

## G5 최종 승인과 후속 적용

| 근거 | 현행 적용 | 범위 및 검수 |
|---|---|---|
| [G5-D01 B](07_approvals/REBOOT_04_G_G5_D01_COMMON_DROP_APPROVED_V01.md) | G5-DEC-01 해결. 광역·무작위·무대상 **본 사용** 전용 중립 드롭 영역을 승인. 기존 클릭과 단일 적/아군/자신 스프라이트 및 실제 엔진 대상 선정을 유지 | [당시 분석](09_development/returns/reboot04_g5/G5_SELECTION_INPUT_CONTRACT_V01.md)의 클릭만 유지 조항을 이 범위에서 대체. 임계값·치수·위치·실제 입력 및 장식 간섭 기술 검수. 지원 드래그·신규 패드는 승인 범위 외 |
| [G5 최종 채택](07_approvals/REBOOT_04_G_G5_FINAL_INTEGRATION_APPROVED_V01.md) · [상세](08_roadmap/REBOOT_04_G_G5_UI_INPUT_INTEGRATION_DRAFT_V01.md) | 어검방진 수량→자신 포함 유효 아군 순서 유지. 사용 전후 필수 선택·재검사·취소·멱등·비용·잠금 유지 | G5-T01~08 및 G5-T02-B01~03, G5-T07-B01 채택 NOT_RUN. 과거 역순 예시는 실제 충돌 시 조건부. G5-COND-01/02, G-OPEN-02, G4-COND-01, G-OPEN-17 유지 |
| [G6 전수 대조](09_development/returns/reboot04_g6/G6_TECHNICAL_REVIEW_V01.md) | E5 126 모두, UI 7 모두 SHA-256 일치 로컬 확인. G4 당시 E5 42/84 기록 보존. 원본과 배포 상태는 독립 | 기존 승인 원문·효과·수치·대사·자산 보존. 실제 배포·코드·UI 실행 NOT_RUN. 표현/입력·저장 경계 G7 및 G8에 연결 |

## G6 최종 승인과 후속 적용

| 근거 | 현행 적용 | 연결·검수 |
|---|---|---|
| [G6-D01/D02 A](07_approvals/REBOOT_04_G_G6_D01_D02_ENEMY_PORTRAIT_APPROVED_V01.md) · [최종 채택](07_approvals/REBOOT_04_G_G6_FINAL_INTEGRATION_APPROVED_V01.md) | 신규 실제 음원·추가 VFX 채택은 별도 후속. E5, F4/F5·TFX, 수치·프레임·로그·광원·텍스트/파형 유지. | 이전 [G6 반환](09_development/returns/reboot04_g6/G6_TECHNICAL_REVIEW_V01.md)의 선택안 중 A를 적용. 음향·VFX는 판정/RNG와 독립. 포트레잇126/UI7 로컬 일치와 실제 배포 분리 |
| 적 포트레잇 직접 지시 §1~3 | 적 UI에 **1024×1024 원본을 수용하는 공간** 필수. 정사각 원본 비율과 적 정보·입력의 공존을 G5/G6과 연결 | G6-ENEMY-T01~03 채택 NOT_RUN. 제작 중 원본과 트리거·지속·우선·복귀·KO/저장 세부는 연구/승인 대기. 설명용 예시 제외 및 아군 F4 자동 전용 없음 |
| [G6 채택 명세](08_roadmap/REBOOT_04_G_G6_ASSET_AUDIO_PRESENTATION_INTEGRATION_DRAFT_V01.md) · [G7 기술 분석](09_development/returns/reboot04_g7/G7_TECHNICAL_REVIEW_V01.md) | G6-PLAN-01~08과 추가 적3 채택, 신규 저장 G7-T01~12는 제안. G1-D06/F5/G3-D01/G4-D02/G5 B안 유지 | 구 캠페인·개발 fixture·신규 규칙 저장 분리. Q18/C06·설정·재생·동시 탭 및 저장 경계 기술 이관. 36행·공식 검수·원본 ART-04/역사 실패 보존 |

## G7 최종 승인과 G8 직접 서체 지시

| 후속 근거 | 현행 적용 | 보존·검수 |
|---|---|---|
| [G7 직접 승인](07_approvals/REBOOT_04_G_G7_FINAL_INTEGRATION_APPROVED_V01.md) · [통합 명세](08_roadmap/REBOOT_04_G_G7_SAVE_REGRESSION_INTEGRATION_V01.md) §1, §6 | G7 기술 반환과 G7-T01~12 채택. 위 G6/G7 도입 행의 G7 제안 표기를 채택 상태로 오버레이 | 반환 원문·과거 기준과 실패 보존. 승인된 계획의 신규 런타임 NOT_RUN |
| [G1-D06](07_approvals/REBOOT_04_G_G1_D06_RNG_SAVE_APPROVED_V01.md) · G7 §2~5 | 독립 RNG·안전 저장·필수 선택·재생·거래·통신, 구 캠페인 보존, 자동1·수동10 및 현재 32,768 UTF-8 정식 경계 유지 | 구 개발 UTF-16과 구40/신109 분리, 새 한도·스키마·백엔드는 미확정. 실제 접근 장애/용량 결격으로 확인될 때 G7-POLICY-01/02. G7-T01~12 |
| [G8 서체 직접 지시](07_approvals/REBOOT_04_G_G8_DIRECTOR_FONT_SCOPE_APPROVED_V01.md) · [자산 표](09_development/returns/reboot04_g8/G8_ASSET_AND_RELEASE_READINESS_V01.csv) | 기존 승인 역할·굵기로 Chakra Petch, IBM Plex Sans KR, D2Coding, Noto Serif KR 실제 적용은 REBOOT 04 필수. G6/G7 서체 일부 확보·후속 문구는 해당 시점 이력에서만 사용 | 공식 TTF7 및 OFL4 확보와 SHA-256 고정. 자체 웹/오프라인, 실제 글리프·모바일 가독성 및 G6-PLAN-05는 구현 승인 이후의 04 완료 필수. 05/06 이관 없음 |
| [G8 요청](08_roadmap/REBOOT_04_G_G8_CODEX_PREANALYSIS_REQUEST_V01.md) · [지시서 초안](09_development/returns/reboot04_g8/G8_CODEX_IMPLEMENTATION_SPEC_DRAFT_V01.md) | G8 준비와 별도 실제 구현 승인 분리. 04 전투/결과 계약, 05 실제 캠페인·경제 정산, 06 확장 유지 | 기존 첨부 승인 원문·효과·수치·대사·자산·사용자 저장 보호. 적 예시 제외. 적 원본 수용 공간과 전환 연구 상태 유지 |

## G8 최종 채택과 REBOOT 04 실제 구현

| 후속 근거 | 현행 적용 | 보호와 검수 |
|---|---|---|
| [G8-FINAL-01~03](07_approvals/REBOOT_04_G_G8_FINAL_IMPLEMENTATION_APPROVED_V01.md) §1~2 · [실제 구현 지시](09_development/checkpoint/REBOOT_04_CODEX_IMPLEMENTATION_DIRECTIVE_V01.md) | G0~G8 기획 마감. 앞의 G8 초안 검토 대기·실제 구현 승인 대기를 채택·구현 승인으로 오버레이 | 기존 초안과 산출물의 원래 DRAFT/DESIGN_REVIEW_ONLY/NOT_RUN 기록과 정책 보존. PR #13 승인/병합은 신규 PR에 적용하지 않는다 |
| [실제 검수 결과](09_development/returns/reboot04_implementation/IMPLEMENTATION_VALIDATION_REPORT.md) · [W01~W11 실측](09_development/returns/reboot04_implementation/WORKSTREAM_RESULTS.csv) | 기준 MONITOR 보호 및 별도 개발 후보. 공식 서체4종 실장·G6-PLAN-05 후보 PASS, 적 1024×1024 원본 공간 확인 | W02~W08 일부 및 W10 통합 미완료, W11 완료 차단. 적 예시 제외 및 전환 연구 대기. 실제 출시와 REBOOT 05 별도 승인 |

## FB-R04-01~04 전투 UI 후속 승인

| 후속 근거 | 현행 적용 | 보존 |
|---|---|---|
| [FB-R04-01](07_approvals/REBOOT_04_FB_R04_01_04_APPROVED_V01.md) | 적 중앙 상단, AGENT 2×2 및 독립 OPERATOR, 고정 OPERATION, 컴팩트 로그와 전체 열람, HAND/ANALYSIS | 15슬롯과 적 1024×1024 원본 공간. 승인 표기·역할·표현 유지 |
| [FB-R04-02](07_approvals/REBOOT_04_FB_R04_01_04_APPROVED_V01.md) | 클릭/탭 조회 및 부적격 분석. 명시 사용·유효 대상 확정만 판정 | 04-C·G-S·G-DR의 비용·수동 대상·필수 단계 유지 |
| [FB-R04-03](07_approvals/REBOOT_04_FB_R04_01_04_APPROVED_V01.md) | G5-D01 B 중립 박스 조항을 실제 적/아군 패널 드롭으로 대체. 자동 효과의 원래 대상은 패널 위치와 독립 | 기존 승인 원문과 구 기대값을 역사로 보존, 무작위·범위·대상·단계 유지 |
| [FB-R04-04](07_approvals/REBOOT_04_FB_R04_01_04_APPROVED_V01.md) · [보충 검수](09_development/returns/reboot04_followup/FB_SUPPLEMENTARY_RESULTS.csv) | 드래그 적격·현재 패널 강조, ANALYSIS 및 취소/이탈 정리. 실제 확정에서 재검사 | 표현은 비용/RNG 미소비. 기존 전체 효과와 저장 계약 유지. W11 BLOCKED |
| [FB-R04-05~08](08_roadmap/REBOOT_04_FB_R04_05_08_PLANNING_BACKLOG_V01.md) | 별도 상세 기획 목록에만 등록 | 제작·원고·아트·실제 구현 및 단계 확정 대기 |
