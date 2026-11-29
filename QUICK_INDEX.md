# FAR LIGHT · 빠른 찾기

현재 구현은 **03.2 MONITOR v1.2**, 기획 재개는 **04-C 카드 디자인**이다.

- [진행 상태](CURRENT_STATUS.md)
- [플레이 피드백 v1.0 및 04단계 편입](08_roadmap/PLAYTEST_FEEDBACK_V1_0.md)
- [확정 세계관](01_canon/AKASHA_MASTER_CANON.md)
- [국가·행성·종족](10_asset_index/catalog/01_canon.md)
- [카드·패시브](04_cards/README.md)
- [공통 전투](03_systems/original/stage02_docs/AKASHA_COMBAT_RULEBOOK.md)
- [오퍼레이터](02_characters/approved_operator/OPERATOR_ABILITIES_APPROVED.md) · [표정 승인 근거](07_approvals/APPROVAL_OVERLAY_V12.json)
- [승인 원고](10_asset_index/catalog/05_scenarios.md)
- [UI·미술](10_asset_index/catalog/06_art_ui.md) · [현행 동료 초상화](06_art_ui/PORTRAIT_REGISTRY_CURRENT.json)
- [최신 4-B 승인](07_approvals/REBOOT_04_B_TACTICAL_UI_APPROVED_V03.md)
- [대체 관계](07_approvals/CLAUSE_HISTORY.json)
- [미결](07_approvals/PHASE_D_4A_INITIAL_REVIEW.md)
- [원본 자산](10_asset_index/ASSETS.json)
- [v1.0 초기 구축](09_development/BUILD_REPORT.md) · [v1.1 접근성 검수](09_development/KB_V11_BUILD_REPORT.md) · [검토 후속 조치](09_development/KB_REVIEW_FOLLOWUP.md)

## 초기 동료

[루이](02_characters/louis/README.md) · [루벨리아](02_characters/rubelia/README.md) · [보든](02_characters/borden/README.md) · [시리우스](02_characters/sirius/README.md) · [리샤](02_characters/risha/README.md) · [백하](02_characters/baekha/README.md)

[작업별 읽기 순서](08_roadmap/TASK_CONTEXT_GUIDE.md) · [전체 자료 검색](MASTER_INDEX.md)


## 2026-11-29 정합성 점검 승인
총감독 승인: 차기 구현 폰트 Chakra Petch / D2Coding / IBM Plex Sans KR / Noto Serif KR. 기존 Pretendard 실행 이력 보존. OPERATION/OPERATOR 분리 유지, 미개방·미편성 표시 범위는 04-E 목업 이후 결정. 주인공은 자신이 신비술사라는 사실을 확신하지 않고 짐작한다. 기존 독백 수정본 보존, 삽입 및 원고 개정 별도. 카드 조건 강조 공통 노란색 최신 승인 우선. 04-C/D 승인 완료, 04-E E1 재개. 실제 구현 미실시.
[정합성 점검 승인 원문](07_approvals/REBOOT_04_CONSISTENCY_AUDIT_APPROVED_V01.md)


## FB-16 — 캐릭터 공통 원고 규격 및 먼빛 합류 연출 (2026-11-29)
총감독 방향 승인: 정식 합류 인사 및 영입 결말 중복 방지, CHARACTER SCRIPT STANDARD v1.0, 함선/전열 공통 대사, 특수 관계 중심 선택적 조합 대화. 세부 원고·수량 미확정. 04-E 발화/출력 규격, 04-G 데이터 구조, 후속 영입/함선/휴식/알피 및 변경우주 캐릭터 확장에 편입. 기존 승인 원고와 후열294개 보존. 공식 단계 변경 없음, 04-E E1 유지. 구현 미실시. [독립 규격 기록](08_roadmap/CHARACTER_SCRIPT_STANDARD_V1_0.md).


## FB-17 — 탐사 편성 역할 명칭 재정립 (2026-11-29)
총감독 직접 승인: 기존 전열의 공식 명칭은 에이전트(AGENT), 후열 지원의 공식 명칭은 오퍼레이터(OPERATOR) 유지. 에이전트는 현장 탐사·전투 수행 역할(주인공 포함 최대4명), 오퍼레이터는 원격 지원 역할(최대1명). 직업/신분 또는 고정 캐릭터 분류가 아니며 기존 편성·코스트·능력·전투 규칙 유지. OPERATION 통신 영역 명칭과 구분. 기존 전열 공통 대사는 에이전트 공통 대사, 전열 편성은 에이전트 편성으로 표기. 모험가·동료·아군 등 문맥상 자연스러운 표현 유지. 04-E 목업 및 신규 원고부터 적용, 04-G에서 UI 문구 및 내부 식별자 호환 검토. 기존 승인 원문과 역사적 기록, 엔진 ID는 일괄 치환하지 않음. 실제 게임 구현 미실시. 공식 단계 변경 없이 04-E E1 유지.


## 2026-11-29 04-E E1 승인
총감독 승인: AGENT/OPERATOR 독립 편성, 지원 잔량·발동·상시 능력 상태 패널, 상단 OPERATION 독립 영역. A안 혼합형(탐사 미개방/미편성 OPERATOR 숨김, 전투 고정). 추가 요청: COOLDOWN 재사용까지 남은 턴 표시. 기존 t+2 규칙 유지, 사용 직후2턴/다음 파티 턴1턴 표시 제안. [E1 승인 원문](07_approvals/REBOOT_04_E_E1_OPERATOR_UI_APPROVED_V01.md). E1 완료, 다음 E2 지원 능력 사용 흐름. 구현 미실시, 04-C/D 및 기존 승인 원문 유지.


## 2026-11-29 04-E E2 승인
총감독 7/7 승인, 추가 요청 없음. 슬롯13/지원 분석, 지정형 대상 선택 즉시 확정, 리샤 무대상 즉시 발동, 조회/사용 분리, 사용 불가 사유, 잔량/쿨다운 독립, 승인 통신 연동. [E2 승인 원문](07_approvals/REBOOT_04_E_E2_SUPPORT_FLOW_APPROVED_V01.md). E1/E2 마감, E3 능력12종 교차 연동 재개. 04-C/D 및 기존 능력/원고 유지, 실제 구현·검수 NOT_RUN.


## 2026-11-29 04-E E3 승인
총감독 6/6 승인. 능력12종 유지, 독립 지원 사건 및 실제 반응 연동, 수호자의 조언 개별 상태 조회, 외부 효과 출처 표시, 자동 방어도/유물 미결 04-F/G 이관. 보든 카드 효과 드로우 카운터는 오퍼레이터 지원 드로우 제외(A안). [E3 승인 원문](07_approvals/REBOOT_04_E_E3_ABILITY_LINK_APPROVED_V01.md). E1~E3 마감, E4 통신 이벤트·발화 우선순위·기록 재개. 기존 카드/능력/원고 보존, 구현 NOT_RUN.


## 2026-11-29 04-E E4 승인
총감독 7/7 승인, 마지막 지원 소진 발화 A안. 통신 3유형, 통합 우선순위, 사건당 최대1 및 미출력 큐 없음, 쿨다운 구간별1/횟수부족 탐사별1, 히든 조건, 통신 기록 분리, FB-16 연동 확정. 정적 대조 294개/42개 등록 참조 이상 없음(검사 필드 범위는 승인 문서 참조). [E4 승인 원문](07_approvals/REBOOT_04_E_E4_COMMUNICATION_APPROVED_V01.md). E1~E4 마감, E5 눈 깜박임/타이핑/전자음/공통 대화 연출 재개. 실제 구현 NOT_RUN.


## 2026-11-29 04-E E5 신규 포트레잇 자산 디자인 승인
총감독 7/7 승인. 루이 eureka/curious neutral 통합 및 기존 보존, 볼트 동시 깜박임, 루벨리아 happy Open, 루벨리아·시리우스 wound 사용 및 실검수, pained single/no blink, wound 시각 연출만. Codex 감사130 제출/126 고유, 활성 후보124프레임. 원본 감사 결과 보존, 디자인 승인과 실행 검수 구분. [자산 승인 원문](07_approvals/REBOOT_04_E_E5_PORTRAIT_ASSET_APPROVED_V01.md). E5 진행 중: 294개 통신 표정 재검토 및 전체 연출 승인 대기. 기존 레지스트리/대사/엔진 미변경.


## 2026-11-29 04-E E5 최종 승인
총감독 10/10 승인, 294개 매핑 중36 변경/258 유지. 신규 승인 JSON OPERATOR_DIALOGUE_WITH_EXPRESSIONS_E5_APPROVED_V01.json 별도 보존(차기 구현 기준), 기존 매핑/원고 불변. 눈 깜박임3~7초/130ms, Pained single, 타이핑38ms, 채널별 음향, 폰트4종 및 환경설정. [E5 승인 원문](07_approvals/REBOOT_04_E_E5_PRESENTATION_APPROVED_V01.md). E1~E5 마감, E6 통합 목업/기획 검수 재개. 원본 배포/실행 검수 NOT_RUN. 04-E 전체 마감은 E6 승인 이후.


## 2026-11-29 04-E E6 v0.2 최종 승인 및 04-E 마감
총감독 8/8 승인. AGENT 2×2 고정, 클릭 손패 전환, 미편성 빈칸/KO 위치 유지, 선택/대상 분리 및 기존 조작자 유지, PC 좌우/모바일 하단 OPERATOR 및 손패 전환, E1~E5 유지, E-T01~06 검수군 채택. [E6 승인 원문](07_approvals/REBOOT_04_E_E6_INTEGRATION_APPROVED_V02.md). **04-E 기획 완료, 04-F 공통 미결 재개**. 기존 승인 효과/원고 및 실행본 REBOOT03.2 유지. 실제 통합 구현 및 검수 NOT_RUN. 04-F Q10~12 등 원문 재조회 → 04-G → 총감독 구현 승인 → Codex 구현 → 05 → 06 순서 유지.


## 2026-11-29 04-F F1 총감독 수정 및 승인
[F1 v0.2 공식 승인](07_approvals/REBOOT_04_F_F1_BOUNDARY_APPROVED_V02.md). 공용40종 모든 AGENT, 정확한 전용 소유권, KO 레벨업 보상 허용/HP 불변 등 나머지 제안 승인. **기존 유물40종 전면 폐기 후 신규 창작**(기존 계통 A안 및 구 카탈로그 정식 호환 전제 대체, 역사 원문/현행 실행본 보존). 일반/희귀/특별, 전투·탐사·유틸, 캐릭터/직업 전용, STS2 등 벤치마킹. 직업: 루이 마법사, 루벨리아 주술사, 보든/시리우스 비이능력자, 리샤 초능력자, 백하 무술가. 신성술사 세계관 존재/현재 해당 원작 플레이어 캐릭터 없음. 주인공 직업 유물 자격 및 새 카탈로그 수량·효과·기존 연구실/보상/저장 전환 세부 미결. 구 중계 안테나/예비 전력 효과 자동 계승 금지. 먼빛 시설 강화로 전체 성장/캐릭터별 카드 해금/최초 탐사 진입 N장 강화 시작 방향 확정, 세부 N/선택/비용/시설 05 검토. F1 방향 승인 완료, F2 공통 피해·방어·회복 재개. 신규 유물 별도 설계 범위 및 순서 추후 확정, 공식 단계 변경 없음. 실제 구현 NOT_RUN.


## 2026-11-29 04-F F2 승인
총감독 9/9 승인, 어검방진 B안(소드캐리어별 개별 기량/무방비/버림). '관통 피해' 별도 피해 유형 폐지, 공격 피해의 방어 무시 속성 및 직관적 문구로 통합, 기존 효과/예외 유지, 04-G 전체 표기/식별자 전환 검토. 직접 카드 방어 기량 적용, 자동/지원 제외, 무방비 일반 획득, 개별 보정 유지, 실제 회복/최대HP/체력 소모 구별, 불굴의 의지 체력 소모 제외. [F2 승인 원문](07_approvals/REBOOT_04_F_F2_DAMAGE_DEFENSE_HEAL_APPROVED_V01.md). F1~F2 완료, F3 상태이상 및 반응 처리 재개. 신규 유물 개편 결정 유지. 실제 구현 NOT_RUN.


## 2026-11-29 04-F F3 승인
총감독 10/10, 대지의 반격 B 간접 피해, 정령과의 교감 A 라운드당1회, 실전 감각 B 현재 공격 후 근력 지급. 기존 상태/턴 순서, 최종 대상→선행→타격→후행→행동 완료, 페블스 방어 무시 공격 포함/수호자의 조언 제외, 오닉스 실제 공격·간접 피해/체력 소모 제외, 자기 정령 대상 허용, 해체 주술 직접 선택, 교란 스냅샷, 보든 패시브 드로우 제외/알고리즘 예외, 자동 공격/카드 사용/생성 구분, 기존 재귀 차단 및4096 안전 한도 승인. [F3 승인 원문](07_approvals/REBOOT_04_F_F3_STATUS_REACTION_APPROVED_V01.md). F1~F3 완료, F4 KO/부활/동시 전멸/표정 연출 재개. 설치별 중첩/자기 소멸, 재사용 경계 및 실제 엔진 검수 미결 유지. 신규 유물 전면 개편 유지, 실제 구현 NOT_RUN.


## 2026-11-29 04-F F4 승인
총감독 12/12 승인. HP0 KO/파티 전멸 실패, 2×2 KO 위치 유지/첫 생존 자동 조작, 카드·지속 자원 보존/일반 발동 정지 및 개별 예외, 동시 전멸 패배, 이미 확정된 필수 반응 후 결과 확정, 대지의 반격 예약 확정 후 대상 KO에도 처리, 기존 치료/부상 유지. Pained 실제 공격·간접 HP 피해/체력 소모 제외/Single 0.5초 갱신, Wound 생존 HP*4<=유효 최대HP, KO>Pained>Wound>기본, 통신 독립. [F4 승인 원문](07_approvals/REBOOT_04_F_F4_KO_PORTRAIT_APPROVED_V01.md). F1~F4 완료, F5 적 행동 순차 연출 재개. 실제 PNG/엔진/타이머/저장 검수 NOT_RUN, 신규 유물 전면 개편 유지.


## 2026-11-29 04-F F5 승인
총감독 10/10 승인. 적 행동/필수 반응 순차 출력, 단일·다중·광역·강화 구분, 실제 대상/수치/출처, F3/F4 연계, 1배속/2배속/간략/현재 적 턴 연출 건너뛰기, 엔진 판정과 화면 재생 독립, 입력 잠금/공개 정보 조회, VFX 연결 지점, F5-T01~10 채택. [F5 승인 원문](07_approvals/REBOOT_04_F_F5_ENEMY_PRESENTATION_APPROVED_V01.md). F1~F5 완료, F6 통합 검토 재개. 신규 유물 전면 개편 유지, 구 유물 자동 이관 금지. 실제 엔진/PNG/VFX/재생 검수 NOT_RUN.


## 2026-11-29 04-F F6 최종 승인 / 04-R 신설
총감독 10/10 승인 및 A안. 지속 설치/자기 소멸 제외/불굴 충전/종료 손패 스냅샷/만검귀일 실제 사용+현재 소멸 더미/백하 드로우 차단 정화·면역 불가/타격 KO 중단/F-T01~06 채택. 만검귀일 기본·강화 표시 최신 오버레이: “이번 전투에서 사용하여 소멸된 '참'의 개수만큼, 해당 '참'을 지정한 적에게 다시 사용. 소멸.” 효과·비용 불변, 원문 역사 보존, 04-G 표시 매핑. [F6 승인 원문](07_approvals/REBOOT_04_F_F6_INTEGRATION_APPROVED_V01.md). **04-F 기획 마감 → 04-R 신규 유물 전면 개편(R1~R6) → 04-G → 총감독 구현 승인 → Codex04 → 05 → 06.** 기존40종 폐기 결정 유지, 신규 카탈로그 미승인. R1 공통 규칙 및 철학 검토 중. 실제 구현 NOT_RUN.


## 2026-11-29 04-R R1 기본 승인 / 배정 상세 검토
총감독 10/10 승인, 목표100종(일반48/희귀32/특별20; 범용28/파티20/직업20/캐릭터22/역할10), 주인공 A안, 실제 직업 신비술사(다른 신비술사 플레이어 캐릭터 등장 불가; 주인공 전용4종이 실질적 신비술사 전용, 등록 신분 서사 전용/스포일러 보호). 신성술사 전용 유보, 기존 소유/획득/연구실 정책 및 지참 제한 계승. [R1 기본 승인](07_approvals/REBOOT_04_R_R1_FOUNDATION_APPROVED_V01.md). 총감독 추가 지시로 개인 귀속/파티 공유 상세 명세 완성 필요. [R1 배정 보충 검토안](08_roadmap/REBOOT_04_R_R1_RELIC_ASSIGNMENT_DRAFT_V01.md)은 신규 세부 제안이며 승인 전. R1 기본 승인 완료, 배정 보충 확정 후 R2(범용28+파티20) 진행. 기존 실행본/카드/구 유물 원문 미변경, 실제 구현 NOT_RUN.
