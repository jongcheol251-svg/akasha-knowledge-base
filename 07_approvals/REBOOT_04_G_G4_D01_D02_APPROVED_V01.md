# REBOOT 04-G · G4-D01/D02 직접 승인 기록 v0.1

《먼빛의 항로 — FAR LIGHT》 · 2026-11-30 KST

## 1. 총감독 직접 결정 원문

> G4 총감독 결정
> G4-D01: B
> G4-D02: A
> PR #9 main 병합: 승인

## 2. G4-D01 B — OP11 차용 지원 통신

- 차용 지원 성공 자체의 전용 발화 후보를 생성하지 않는다. 기존 실제 OPERATOR 또는 능력 원소유자의 자기 능력 대사를 임의 대용하지 않는다. 신규 대사 작성 없음.
- 실제 지원 사용자(OPERATOR), 차용 능력 및 원 인물, 유효 대상, 실제 효과를 구분하여 기존 사실 기반 지원 표시와 전술 로그에 연결한다. 별도의 신규 통신 문구 승인이 아니다.
- 다른 적격 통신 후보는 기존 E4 우선순위와 완료 단위 최대1 규칙으로 처리한다. 미출력 후보는 큐에 남기지 않는다.
- OP11의 기존 효과·자격·균등 추첨·잔량0 허용·확정 시 무료 기회 소비·쿨다운(t+2, OP06 t+3) 및 후속 유물 반응은 변경하지 않는다. 실제 지원 1회로 집계하며 0→0은 소진 전환이 아니다. 일반 지원 및 정상 지원 대체 경계는 기존 원문 유지.
- 추후 차용 전용 원고가 필요하면 별도 창작·승인한다.

## 3. G4-D02 A — 현재 탐사 한정 통신 기록

- 현재 탐사에서 실제 채택·출력 시작한 통신 전문 및 반복 방지 기록을 보존한다. G1-D06-6에 따른 안전 저장·복원, 타이핑 중 로드 시 전문 표시와 신규 발화 집계 금지를 유지한다.
- 귀환 통신까지 기록하고 탐사 종료·귀환 정산 완료 확정 시 현재 진행의 해당 탐사 통신 기록을 종료한다. 귀환 후 별도 장기 통신 보관소를 만들지 않는다.
- 이전 저장 파일을 소급 삭제하거나 수정하지 않는다. 정식 서사 대화 및 탐사 결과 기록과 분리한다. 미출력 후보·미발견 정보는 기록하지 않는다.
- 실제 종료 경계, 안전 저장, 용량 및 재개 검수는 G7로 이관한다. 구체 저장 스키마·한도 수치는 새로 확정하지 않는다.

## 4. 고정 근거와 병합 검증

- PR #9 승인 head `a5ff8c616664878c21df4ecd92c9230b1d755bf6`, base `e18cd20609bac4eebc51025a870e05a5971a44de` 확인 후 일반 merge 실행. 병합 SHA `c870c825876b8770db957d1e1d66e24f0cc3b409`.
- GitHub 재조회: PR CLOSED/MERGED, main HEAD=병합 SHA, 부모 두 SHA는 위 base와 head에 일치.
- G4 기획 인수인계 `09_development/returns/reboot04_g4/G4_CHATGPT_HANDOFF_V01.md` blob `62be0d00d84a7af100ac9e1ddc721596ab03efec`.
- G4 기술 분석 `09_development/returns/reboot04_g4/G4_TECHNICAL_REVIEW_V01.md` blob `572f76a0c50db04ed82edf40460d53b2b3179dbf`.
- G4 미결표 `09_development/returns/reboot04_g4/G4_CONFLICTS_AND_OPEN_ITEMS_V01.csv` blob `562be83763cf3a362ceb272f1bd718949b00190e` (G4-DEC-01/02).
- E4 승인 `07_approvals/REBOOT_04_E_E4_COMMUNICATION_APPROVED_V01.md` blob `3d86f1d882939030fd33ee78f44155e69be98703`.
- G1-D06 승인 `07_approvals/REBOOT_04_G_G1_D06_RNG_SAVE_APPROVED_V01.md` blob `0047e759aa2a1bd380a9c5f7a2004b812e491317`.
- OP11 상세 `08_roadmap/REBOOT_04_R_R6_DESCRIPTION_AUDIT_DRAFT_V02.md` L154/L267 blob `76ada17f3f3c894ac79caa65f678b2b4d1734fa1`.

## 5. 체크포인트 및 다음 작업

G4-DEC-01/02의 기획 선택 확정. G-OPEN-36 장기 보관 정책 확정, 실제 저장 경계 검수 G7. G4-COND-01(assigned/cooldown/no_charges 동시 경합)은 실제 사례 확인 시 검토. G-OPEN-02 명시 무료 직접 카드 조건부 유지. G-OPEN-17 FIELD 원고 미확인 범위 유지. E5 원본 미확보84프레임은 G6; 42개 실물 확인과 구별. G-OPEN-36 포함 기존 36개 추적 행 및 역사적 실패 기록 보존.

G4 최종 통합 명세 작성 및 별도 채택 승인 대기. G4-PLAN-01~06은 Codex 제안 계획이며 아직 통합 채택 대기, 실행 NOT_RUN. 기존 G1/G2/G3 및 E/D/F/R 검수군 유지. 실행 기준 REBOOT 03.2 MONITOR v1.2. 실제 구현은 G8 이후 별도 승인.

재개: AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE → CLAUSE_OVERLAYS → KB_MAINTENANCE. 이후 G4 인수인계/기술 분석/매핑표와 E1~E6, G1~G3 오버레이 및 본 승인 기록을 대조하고 G4 통합 명세 및 G5 UI·입력 사전 분석 요청서를 작성한다.

등록 예정 경로 `07_approvals/REBOOT_04_G_G4_D01_D02_APPROVED_V01.md`. 본 기록은 로컬 승인 전사이며 아직 신규 KB 등록하지 않았다. PR #9 병합 외 저장소 변경 및 게임 구현 없음. Codex 검증 스크립트 독립 재실행 없음.
