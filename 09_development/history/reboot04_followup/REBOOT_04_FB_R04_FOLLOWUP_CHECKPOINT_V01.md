# REBOOT 04 — 제1차 실제 구현 후속 체크포인트 v0.1

2026-12-02 KST · 《먼빛의 항로 — FAR LIGHT》

## 현재 상태 및 재개 기준

- 04-G G0~G8 기획 마감 및 G8-FINAL-01~03 실제 구현 승인 유지. PR #13 병합 main `f210de5ec8c2a8bdf9d882ef7a189f35e2643b80`.
- 제1차 REBOOT 04 개발 후보 PR #14 OPEN/미병합, head `78e07c283d033687111f43237944a08c4792441f`, tree `735f80b6008cde81d73acdee52d532bb06476bad`. 이번 조회 head/base 일치. PR14 병합 승인 없음. 기존 정식 실행 기준 MONITOR v1.2 보호. 제1차 후보 HTML/ZIP 및 실제 테스트 상태는 반환 보고에서 확인. W01/W09 PASS, W02~W08/W10 PARTIAL, W11 BLOCKED. 전체 구현/릴리스 미완료.
- 총감독 직접 승인 원문은 동봉 `REBOOT_04_FB_R04_01_04_APPROVED_V01.md` §1. 변경 조항: 기존 전투 배치 복구 및 컴팩트 로그/전체 열람, 카드 조회·사용 분리, G5-D01 B안의 별도 중립 영역을 적/아군 위치 드롭으로 대체, G-DR01의 드래그 대상/hover 및 ANALYSIS 반응 복구. 그 외 판정·대상·비용·선택·자산·저장 계약 유지.
- 동봉 `REBOOT_04_CODEX_FOLLOWUP_UI_IMPLEMENTATION_DIRECTIVE_V01.md` §2에 고정 원문 및 코드 위치, §3~6에 수정 상세, §7에 신규 보충 검수 12종(NOT_RUN), §8~9에 W01~W11 및 반환 요구. 기존 803행과 역사 검수 상태 보존 및 현재 기대값 오버레이. G6-PLAN-05 최종 재실행 필수.
- 동봉 `REBOOT_04_FB_R04_05_08_PLANNING_BACKLOG_V01.md`: 등록증, 주인공 후드 실루엣5종, 최초 이능 설명/재선택, 목표와 함선 상태 묘사. 모두 별도 상세 기획 및 채택 대기. 실제 제작/구현·프롤로그 변경 금지. 적 전환 연구 및 신규 음향/VFX, FIELD/주인공 Pained/Wound 미확인, 저장 최악 상태 실측 및 G7 조건부 정책 등 기존 미결 유지.

## 다음 읽을 위치 및 재개

AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE → CLAUSE_OVERLAYS → KB_MAINTENANCE. 고정 PR14 `09_development/returns/reboot04_implementation/IMPLEMENTATION_VALIDATION_REPORT.md`, `WORKSTREAM_RESULTS.csv`, `ACCEPTANCE_EXECUTION_TRACE.csv`, 실제 source_delta UI/CSS 및 본 승인서/지시서를 읽는다. G8 W01~W11 의존성 유지. Codex가 원본/작업본 SHA 확인 후 신규 승인 및 기획 목록을 등록하고 FB01~04 실제 수정, 남은 W02~08/W10 전체 구현 및 W11 검수를 계속한다. 신규 승인 없는 설계 변경, main 병합, 릴리스, 05/06 진입 금지. 실제 검수 결과 및 후속 PR 반환 후 총감독 검토.

정확한 원문 확인이 불가능하거나 대화가 요약되면 진행 작업을 멈추고 총감독에게 알린다. 이번 처리에서는 고정 GitHub 원문과 코드, 기존 로컬 G8 승인/지시서를 조회했다. 로컬 HTML/ZIP 및 실제 이미지·서체·런타임은 독립적으로 재검증하지 않았다. 신규 승인/지시/기획 목록 및 체크포인트 작성만 수행. GitHub 변경 및 실제 구현 미수행. 새 파일 SHA-256 및 ZIP 무결성은 동봉 체크섬과 패키지 검사로 확인한다.
