# REBOOT 04-G · G5 최종 통합 승인 v0.1

《먼빛의 항로 — FAR LIGHT》 · 2026-12-02 KST

## 총감독 직접 승인 원문

> G5 최종 통합 명세를 승인하고 G5 기획을 마감한다. 승인 기록의 KB 등록과 G6 자산·음향·표현 Codex 사전 기술 분석을 승인한다.

## 채택 범위

- `REBOOT_04_G_G5_UI_INPUT_INTEGRATION_DRAFT_V01.md` v0.1 채택 및 G5 기획 마감. 작성 당시 승인 대기 표기와 기존 분석 원문은 보존하며 본 승인으로 상태를 갱신한다.
- `REBOOT_04_G_G5_D01_COMMON_DROP_APPROVED_V01.md`의 G5-D01 B안 유지: 기존 클릭 및 유효 단일 적/아군/자신 스프라이트 드롭과 병행하여 광역·무작위·무대상 본 사용에 중립 공용 드롭 영역 제공. 기존 대상 선정 및 필수 선행/후속 선택, 재검사·취소·멱등·잠금 규칙 유지. 지원 드래그 및 신규 패드 기능은 승인 범위 외. 정확한 위치·치수·히트 영역·임계값은 실측 대상이다.
- 어검방진은 04-D §3 수량→유효 아군 지정 순서 유지. G-S/G-DR 역순 예시는 역사 보존, 실제 충돌 확인 시 조건부 검토. 기존 G1~G4, 04-B/C/D/E/F/R, G-S/G-DR 승인 조항과 카드299정의/584판본, 유물109/145효과 및 수동 선택16종, 지원12·편성17·위젯10, UI 8영역/15슬롯 기술 참조 유지. 승인 원문과 오버레이 우선. 효과·수치·대사·이미지 변경 없음.
- G5-T01~08과 보충 G5-T02-B01~03, G5-T07-B01 채택. 모두 NOT_RUN. 기존 SEL-T01~10, DRAG-T01~07, D/E/F/R 공식 검수, G1 152건, G2-T01~10, G3-PLAN-01~08, G4-PLAN-01~06 및 실패 이력을 보존한다.
- G-OPEN 36개 추적 유지. G5-DEC-01 정책 해결, 배치 실측 기술 미결. G5-COND-01/02, G-OPEN-02, G4-COND-01, G-OPEN-17은 기존 조건부/미확인 상태 유지. E5 126프레임 중 42 동일 바이트 확인/84 미확보, 동료 UI7종 실물 위치, 승인 서체4종, 음향·VFX·라이선스 및 배포 검증은 G6. G7 저장·복원, 구 캠페인 호환 및 귀환 통신 종료 검수 유지.
- KB 등록·검증 및 `REBOOT_04_G_G6_CODEX_PREANALYSIS_REQUEST_V01.md`에 따른 읽기 전용 G6 사전 기술 분석 착수 승인. 원본 미확보/미선정은 명시하고 임의 재제작·신규 효과·대사·자산 채택 금지. 신규 main 병합 및 실제 게임 구현은 별도 승인 대상이다.

## 원문 고정

기준 main: `cc3d1f33852f5ef465e5a4808df97cb2eab4e596` (PR #10 병합 확인 기록). G5 분석 head `b0609d8b1918b094fc40b8d0687a6f8758b6ee62`.

| 원본 | SHA-256 |
|---|---|
| `REBOOT_04_G_G5_D01_COMMON_DROP_APPROVED_V01.md` | `2b36975731bc9a0640056a20a135f2b164afea18fd921228526ec4a65e202543` |
| `REBOOT_04_G_G5_UI_INPUT_INTEGRATION_DRAFT_V01.md` | `69509c9aedc302003f8db064f4166f648c03d82ebff27b146cfde738294e78f8` |
| `REBOOT_04_G_G6_CODEX_PREANALYSIS_REQUEST_V01.md` | `61e7b43d18520718ad2f2823a36f7a6d1469099523232f631c0cdb942334b2ef` |
| `G5_CLOSEOUT_CHECKPOINT_V01.md` | `91d120a80e3bae28bda94945b027a0abdb73eb3c43cc009de4a0da75c321e162` |
| `G5_CLOSEOUT_SHA256SUMS_V01.txt` | `93746ea28dd39cbdd9ea22709cafe1c16f20f8630dba20f19a1f60a867d3a9c1` |
| `AKASHA_G5_CLOSEOUT_G6_PREANALYSIS_V01.zip` | `89c47e3955001c891db8e52d2fe17fb97fcdc4cefaac0dc92850f8e17ffdb55a` |

## 등록 및 재개

본 승인서와 세부 승인서는 `07_approvals/`, 채택 명세 및 G6 요청서는 `08_roadmap/`, 기존 및 최종 체크포인트·체크섬은 `09_development/history/reboot04_g5_closeout/`에 신규 등록한다. 원본 바이트 보존, 출처·조항별 오버레이·현행 프로필·색인·CURRENT_STATUS·RESUME 갱신 및 검증 후 PR 반환. 기존 G5 요청서의 공용 선택 승인서 blob 오기 및 정정 대조 기록을 보존한다.

G6 재개: AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE → CLAUSE_OVERLAYS → KB_MAINTENANCE. G5 직접/최종 승인 및 채택 명세 §3~7, G6 요청서 §1~6의 고정 자료 및 반환 요구사항을 확인한다. 현재 실행 기준 REBOOT 03.2 MONITOR v1.2. 기존 정적 검증과 실제 원본 확보, 배포, 런타임 검수를 구분한다. 신규 KB 등록 및 G6 분석은 아직 미수행. 신규 게임 구현 NOT_RUN.
