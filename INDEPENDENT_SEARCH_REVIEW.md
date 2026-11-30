# 독립 세션 자료 검색 기록

저장소 기준 상대 경로로 표기했다. 작업 트리의 AGENTS.md → CORE_CONTEXT.md → CURRENT_STATUS.md → 08_roadmap/RESUME.md → QUICK_INDEX.md를 순서대로 읽은 다음 ACTIVE_SOURCE_REGISTRY.json의 구조·출처·적용 범위를 조회했다. 이후 QUICK_INDEX의 직접 링크와 CLAUSE_OVERLAYS.md에서 원문으로 들어갔다. 온라인 검색, 다른 세션 기록, 자료실 자체를 검수한 종전 보고서와 스크립트는 사용하지 않았다.

아래에서 승인 파일명은 모두 `07_approvals/` 기준이다. **등록표**는 `08_roadmap/REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv`다. 각 행의 ‘검색 경로’는 실제로 따라간 링크 또는 사용한 검색어와 도달한 조항을 적었다.

| 질문 | 검색 경로와 채택 원문 | 확인한 답과 구판 처리 |
|---|---|---|
| 1. 현재 작업 단계 | CURRENT_STATUS.md ‘재개’ → 08_roadmap/RESUME.md 2~4항 → 08_roadmap/REBOOT_04_G_ENTRY_AND_TRACEABILITY_DRAFT_V01.md 검색어 G1, §2 G1 ENGINE·§3 | REBOOT 04-G G1 공통 전투 엔진 통합 명세 단계. 04-C/D/E/F/R 기획 마감. KB 정리 총감독 승인 후 ChatGPT가 F1~F6 원문을 대조해 재개한다. G0 미결 17건은 남아 있고 구현 승인은 별도다. |
| 2. 유물 수·분류 | QUICK_INDEX ‘유물 109종 v0.4’ 및 ‘R6-E01~05’ → REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md R6-E01·등록표. CSV 마지막 열을 집계 | 109종. 범용 개인 36, 파티 공유 20, 직업 전용 20, 캐릭터 전용 22, OPERATOR 전용 11. 일반 52·희귀 35·특별 22, 소유는 PERSONAL 89·PARTY 20. 구 40종·6분류 제외. |
| 3. M01 횟수 | R6 승인에서 M01 검색 → REBOOT_04_R_R6_ACQUISITION_ECONOMY_APPROVED_V01.md ‘M01 최신 총감독 승인 오버레이’ 및 등록표 M01 | 전투당 총 2회. 같은 턴 두 번도 가능하다. 같은 정의의 카드를 직접 다시 사용할 때 이번 순발력 비용을 1 줄이고 실제 적용·확정 시 소비한다. 예전 1회 문구는 대체됐다. |
| 4. M03 명칭·교란 | M03 검색 → REBOOT_04_R_R6_VISUAL_NAMES_AND_GROUP_MERGE_APPROVED_V01.md M03 행, REBOOT_04_R_R6_DESCRIPTION_APPROVED_V01.md M03 조항, 등록표 M03 | ‘결계의 결정’. 전투 첫 턴 종료에 원하는 수의 손패 선택, 이번 정리에 한해 전투당 1회 유지. 교란 카드도 선택할 수 있다. 휘발·강제 이동·종료 교란 효과·손패 상한은 적용된다. 희귀 마법사 전용. 구 명칭 ‘접힌 결계도’ 제외. |
| 5. P21 회복 상한 | P21 검색 → REBOOT_04_R_R6_DESCRIPTION_APPROVED_V01.md P21 조항, 등록표 P21 | 개전 HP 상한 폐지. 승리 정산 때 생존 소유자가 유효 최대 HP까지 최대 6 회복. KO 부활 없음. 08_roadmap/REBOOT_04_R_R6_DESCRIPTION_AUDIT_DRAFT_V02.md §6의 개전 HP 기준선은 후속 승인이 대체했다. |
| 6. W04 최종명 | W04 검색 → REBOOT_04_R_R6_VISUAL_NAMES_AND_GROUP_MERGE_APPROVED_V01.md 첫 단락·W04 행 및 등록표 W04 | 총감독 지정 ‘순환하는 기맥’. 종전 ‘기혈 순환도’와 제안 ‘기혈 순환 문양’을 구분했다. |
| 7. AGENT 전용 4종 | AG01 검색 → REBOOT_04_R_R6_VISUAL_NAMES_AND_GROUP_MERGE_APPROVED_V01.md AG01~04 조항 및 등록표 4개 행 | AG01~04 모두 범용 개인(GENERAL_PERSONAL) 36종에 포함. 개별 적격 조건은 유지한다. AG01/02/04는 출발 전열 2인 이상, AG03은 출발 OPERATOR 편성 필수. |
| 8. 승인 폰트 | QUICK_INDEX ‘현행 4종 서체 AUD-02’ → REBOOT_04_CONSISTENCY_AUDIT_APPROVED_V01.md AUD-02/FB-14 | 전술 수치·영문 제목 Chakra Petch, 로그·시스템 D2Coding, 일반 UI·대사 IBM Plex Sans KR, 주요 독백·장 제목 Noto Serif KR. Pretendard는 기존 실행 기록. 차기 구현용 서체의 실물 검수는 별도다. |
| 9. 카드 사용 조작 | QUICK_INDEX ‘클릭·드롭’ → REBOOT_04_G_CARD_DRAG_DROP_APPROVED_V01.md G-DR01~04 및 REBOOT_04_G_CARD_DRAG_DROP_DIRECTIVE_V01.md 직접 결정 | 기존 카드 클릭 선택 후 대상 지정을 유지하며 드래그도 병행한다. 효과 분석 칸에 프리뷰를 표시하고 유효한 단일 아군·적·자신 스프라이트에 놓으면 추가 확인 없이 기존 사용 명령 실행. 잘못된 드롭·ESC·포커스 상실은 미확정 취소. 복합 선택은 공용 UI, 광역·무작위·무대상 별도 드롭은 미결. 실제 입력 검수 NOT_RUN. |
| 10. 관통의 유형 | CLAUSE_OVERLAYS.md ‘시스템 L10 관통’ → REBOOT_04_F_F2_DAMAGE_DEFENSE_HEAL_APPROVED_V01.md ‘총감독 추가 지시’ | 독립 피해 유형을 폐지하고 일반 공격 피해의 방어 무시 속성으로 통합했다. 완전 무시는 방어도와 잔광을 우회하며 공격 보정·사건은 유지. 부분 무시는 기존 비율을 유지하고 반올림은 미결. |
| 11. 실제 구현 반환 | CURRENT_STATUS.md ‘실행’의 원문 링크 → 09_development/returns/reboot03_2/AKASHA_REBOOT_03_2_IMPLEMENTATION_REPORT_MONITOR_V12.md 제목·기준 파일 | REBOOT 03.2 FAR LIGHT MONITOR v1.2. 이 질문에서는 이전 개발 반환 자체가 실행 근거다. 보고서 §1의 v1.1은 기준 소스다. |
| 12. REBOOT 04 신규 구현·검수 | CURRENT_STATUS.md ‘실행’ → 08_roadmap/RESUME.md 4항 및 REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md 도입·R6-E05 | 구현 승인 대기. 신규 실행·플레이테스트 및 구현 결과 검수 NOT_RUN. 기존 03.2 반환과 04 기획·자료 대조 기록은 각각 독립적이다. |
| 13. 공식 검수 축 | QUICK_INDEX ‘공식 D01~D06 원문 §D’ → 09_development/checkpoint/CODEX_ACCEPTANCE_TEST_SPEC.md §D ‘4단계 (후속)’ 17~23행, CLAUSE_OVERLAYS.md ‘공식 검수 §D’ | D01 공통 전투·카드, D02 전열 6인, D03 후열 편성·지원, D04 능력별 상호작용, D05 통신·표정, D06 EVS·실전 시뮬레이션. 원문 축을 유지하고 D01 유물 수·D04 구 지원 유물·D05 표정 기대값에는 후속 승인 적용. |
| 14. ACTIVE 시스템의 유물40 | CLAUSE_OVERLAYS.md ‘시스템 L10·13’ → 03_systems/AKASHA_MASTER_SYSTEM.md L10 → REBOOT_04_F_F1_BOUNDARY_APPROVED_V02.md 기존 유물40종 폐기 조항 및 REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md R6-E01~05 | 해당 조항에는 F1의 구 효과·계통 자격 폐기 및 후속 R6 최종 109종·개별 자격·v0.4 등록표를 적용한다. 파일의 ACTIVE 표기가 옛 수량을 재승인하지 않는다. 기존 실행·저장·발견 기록을 보존하며 구 저장 전환은 G-OPEN-16 미결. |
| 15. 요약으로 정확한 원문 인용이 어려울 때 | 시작 문서 CORE_CONTEXT.md ‘원문 확인과 대화 연속성’ | 요약이 시작되거나 이전 원문의 정확한 인용이 어려워지면 작업을 멈추고 즉시 총감독에게 알린다. 중요 승인마다 문서·판본·변경 조항·미결·다음 읽을 위치와 재개 지점을 체크포인트에 남긴다. 확인할 수 없는 수치·조건은 출처와 함께 미결로 둔다. |

15개 질문 모두 원문에 도달했다. 일부 채택 상세안이나 이전 승인에 남은 표기는 현행 명칭·분류·효과와 달라 해당 항목마다 최신 승인을 대조했다. 이 검색은 저장소 안에서 근거를 다시 찾는 검수로, 게임 실행이나 미결 판정 확정을 수행한 기록은 아니다.
