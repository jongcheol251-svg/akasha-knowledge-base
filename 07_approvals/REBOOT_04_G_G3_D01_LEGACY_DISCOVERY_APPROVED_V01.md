# REBOOT 04-G · G3-D01 구 유물 발견 기록 정책 승인 v0.1

《먼빛의 항로 — FAR LIGHT》 · 2026-11-30 KST

## 1. 총감독 직접 결정 원문

```text
G3 총감독 결정
G3-D01: B
PR #8 main 병합: 승인
```

## 2. 채택 정책 (G-OPEN-16의 사용자 노출 부분)

- 신규 캠페인 유물 도감은 현행 승인 109종만 표시한다. 구 40종의 별도 역사 도감을 신규 UI에 제작하지 않는다.
- 구 발견 기록은 기존 캠페인에서만 열람하는 B안이다. 기존 저장과 개발 원문 및 최초 발견 기록 자체는 보존한다.
- F1의 구 유물40종 전면 폐기 및 신규 카탈로그에 구 효과·수치·이름·분류·ID·획득 자격 자동 승계 금지를 유지한다. 신규 도감 집계와 신109의 밴·지참 자격에 구 발견을 자동 합산하지 않는다.
- G7에서 구 저장 스키마, 기존 캠페인 열람 가능 방식, 구 밴·지참 데이터의 보존 및 호환 범위를 기술 검토한다. 기존 저장 자동 전환, 물리 삭제, 구 실행 환경의 신규 구현은 이번 승인에 포함하지 않는다. 별도 사용자 정책이 필요한 전환은 총감독에게 상정한다.
- 유물109종의 효과·수치·자격·이미지·기존 승인 원문 변경 없음.

## 3. 근거와 기준 판본

저장소: `jongcheol251-svg/akasha-knowledge-base`.

- `07_approvals/REBOOT_04_F_F1_BOUNDARY_APPROVED_V02.md` §Q10 유물, blob `5b69ded692be909c3a86091ae782cb3caf8ca653`.
- `07_approvals/OPEN_ITEMS.md` Q16 최초 발견 보존, blob `64d4ffc394adcf23d7274fe91ecd7e9c3982c0c2`.
- `08_roadmap/REBOOT_04_G_G1_COMBAT_ENGINE_INTEGRATION_DRAFT_V01.md` L238 저장 정책, blob `71a5fd31b3293c05ee5ca54a0f28e2967818fe5c` (G1 최종 승인으로 채택).
- `09_development/returns/reboot04_g3/G3_CHATGPT_HANDOFF_V01.md` 항목2 B안, blob `5313734ea32e0bbc5c67c7390b6eb93878d2bbc4`.
- `09_development/returns/reboot04_g3/G3_RELIC_CONFLICTS_AND_OPEN_ITEMS_V01.csv` G-OPEN-16, blob `43f6c20f1a451ea0f2500cf0d5db0e7782f87e72`.
- `09_development/returns/reboot04_g3/G3_TECHNICAL_REVIEW_V01.md` 레거시 저장 및 G3-PLAN-08, blob `bc4d96b2db437a123c569ccf0079a4957870d200`.
- `08_roadmap/REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv` 109종, blob `843821a8c912e1f02ddcfd5c24eae8db9bdca087`.

## 4. PR #8 병합 확인

- 승인된 head `3c3f71af20af1d5c5db62cee7c0c3d248414b136`, 이전 main `d9d1313c86af671647d7223519c9e24e83a56a43` 확인 후 일반 merge 실행.
- GitHub 병합 성공 및 PR CLOSED/MERGED, main `e18cd20609bac4eebc51025a870e05a5971a44de` 재조회 일치. 두 부모 커밋은 위 base와 head.
- CURRENT_STATUS blob `94698f084844f7893bda29905ce71dd274d6326c`, RESUME blob `abe0fd33fa912d1f1d7d2f6f81be0d6449a1e95b` 확인. G2 등록 완료 및 G3 분석 상태.
- [PR #8](https://github.com/jongcheol251-svg/akasha-knowledge-base/pull/8). 이번 병합에는 G3-D01 신규 승인 기록 자체가 포함되어 있지 않다.

## 5. 검수 및 체크포인트

- G-OPEN-16: 사용자 노출 정책 승인 해결, 저장 호환 기술 및 필요한 추가 정책은 미결 유지. G-OPEN-02: 명시 무료 직접 카드 사례 0, 기존 조건부 미결 유지. G-OPEN 36개 추적 행 삭제 금지.
- G3-PLAN-08 및 기존 R6-V10/G1-SAVE와 연결하여 신 도감109종, 구 기록 보존, 신규 후보/밴/지참에 구 ID 자동 적용 금지, 저장 오류/중복 지급 방지를 검수한다. 실제 검수 NOT_RUN. 기존 G1 152건, G2-T01~10 및 R/G 공식 검수군, 기존 실패 이력 유지.
- G3 분석표109종/효과145행은 Codex 정적 분석 결과이며 런타임 검증 아님. G3-PLAN-01~08은 검수 제안 상태이며 통합 채택 전이다.
- 다음 재개: AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE G3 및 G4 → CLAUSE_OVERLAYS → KB_MAINTENANCE. G3 기술 분석 및 109/145 매핑과 D01 본 승인 기준으로 G3 최종 통합 명세 작성 및 총감독 채택 요청. 이후 G3 승인 등록 및 G4 지원·편성·통신 사전 기술 분석. 실제 구현은 G8 이후 별도 승인.
- 본 문서 등록 예정 경로 `07_approvals/REBOOT_04_G_G3_D01_LEGACY_DISCOVERY_APPROVED_V01.md`. 신규 승인 파일의 GitHub 등록은 아직 하지 않았다. 기존 원문 수정, 게임 구현, 실행 검증 없음.
