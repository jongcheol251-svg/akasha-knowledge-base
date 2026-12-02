# REBOOT 04-G · G5-D01 공용 드롭 영역 승인 v0.1

《먼빛의 항로 — FAR LIGHT》 · 2026-12-02 KST

## 1. 총감독 직접 결정 원문

```text
G5 총감독 결정
G5-D01: B
PR #10 main 병합: 승인
```

## 2. 채택 범위

- G5-D01은 Codex G5-DEC-01의 B안이다. 광역·무작위·대상 없는 카드 사용에 별도의 중립 공용 사용 영역을 제공한다. 기존 클릭 경로 및 승인된 단일 적/아군/자신 스프라이트 드롭을 유지한다.
- 공용 사용 영역은 기존 카드 사용 명령과 원래 대상 선정 규칙으로 연결한다. 광역을 단일 대상으로 바꾸거나 무작위 결과를 사용자 지정·사전 공개하지 않는다. 협상 결렬처럼 최초 단일 대상이 필요한 카드는 그 단계에서 기존 단일 대상 드롭을 유지한다. 필수 선행 선택 및 확정 후 선택은 생략하지 않는다.
- 기존 G-S01~07, G-DR01~04의 공개 정보, 취소·재검사·멱등·입력 잠금 및 원문별 소비 경계를 유지한다. 부적격 드롭/미확정 취소는 비용·RNG·카운터·대사를 변경하지 않는다. 지원 드래그와 신규 패드 기능은 본 승인 범위에 포함되지 않는다.
- 공용 영역의 정확한 위치·크기·표시 시점·히트 영역·임계값은 아직 확정하지 않는다. PC/320 CSS px, 터치 스크롤·오발·취소, 키보드 동등 경로, 클릭/드롭 중복 명령 방지 및 동일 결과를 검수한다. 세부 UI는 기존 승인 레이아웃을 보존하는 범위에서 기술 검토한다.
- 카드 효과·비용·수치·자산·대사·유물 및 지원 규칙 변경 없음. 이 결정은 입력 방식 승인이지 구현 또는 런타임 검수 완료가 아니다.

## 3. 고정 출처 및 병합 검증

저장소: `jongcheol251-svg/akasha-knowledge-base`

PR #10: https://github.com/jongcheol251-svg/akasha-knowledge-base/pull/10

- 승인 대상 head: `b0609d8b1918b094fc40b8d0687a6f8758b6ee62`
- 병합 전 main: `c870c825876b8770db957d1e1d66e24f0cc3b409`
- 병합 후 main / merge commit: `cc3d1f33852f5ef465e5a4808df97cb2eab4e596`
- GitHub 재조회: CLOSED/MERGED, main SHA 및 두 부모 커밋 일치.

| 기준 main 내 경로 | Git blob |
|---|---|
| `09_development/returns/reboot04_g5/G5_CHATGPT_HANDOFF_V01.md` | `7331a4e99920818351309681dac18524013e071a` |
| `09_development/returns/reboot04_g5/G5_TECHNICAL_REVIEW_V01.md` | `8130d21489493dde48978545fea849ba9fb36938` |
| `09_development/returns/reboot04_g5/G5_CONFLICTS_AND_OPEN_ITEMS_V01.csv` | `2eaf404a226b7a9efe809628ea05b1802c1a2a6d` |
| `09_development/returns/reboot04_g5/G5_SELECTION_INPUT_CONTRACT_V01.md` | `086184d66ac23500826284b99227da5566d1b21a` |
| `09_development/returns/reboot04_g5/G5_VALIDATION_PLAN_V01.md` | `09007d62bb5e91d2a6538fcce43cfcd4daba0d0a` |
| `07_approvals/REBOOT_04_G_CARD_DRAG_DROP_APPROVED_V01.md` | `1f240df764480a3cfc8db5fc84693d2a26d78b2c` |
| `07_approvals/REBOOT_04_G_COMMON_SELECTION_UI_APPROVED_V01.md` | `1093f10720a3c1665d0b1635b964be692421da96` |
| `07_approvals/REBOOT_04_D_BAEKHA_COMBAT_UI_APPROVED_V01.md` | `44d81105d89955877fdf54f6da285a0daedc4c9d` |

G5 요청서 L28의 공용 선택 승인서 blob 오기 기록은 보존하고 위 실제 blob을 사용한다.

## 4. 미결·검수 및 다음 재개 체크포인트

- G5-DEC-01의 기획 정책은 B안으로 해결. 구 G5 계약·검수안의 기존 클릭만 유지 문구는 역사적 분석 기준으로 보존하고, 후속 통합 명세에서 B안 오버레이 및 G5-T02/T07 보충 검수안을 작성한다.
- 어검방진은 04-D §3 수량→자신 포함 유효 아군 지정 유지. G-S06/G-DR 예시의 역순은 실제 충돌 시 조건부 재검토한다. G5-COND-01 턴 종료 경고 세부, G-OPEN-02 명시 무료 직접 사용, G4-COND-01 실제 통신 경합, G-OPEN-17 FIELD 원고 미확인 유지.
- G6: E5 126프레임 중 실제 바이트 미확보84, 폰트4종, 원본·해시·라이선스·배포·VFX·음향 검수. G7: 저장·복원·귀환 정산 및 구 캠페인 호환. G-OPEN 36개와 기존 실패 이력 보존.
- 기존 실행 REBOOT 03.2 MONITOR v1.2. G1 152건, G2-T01~10, G3-PLAN-01~08, G4-PLAN-01~06 및 G5-T01~08 계획·기존 SEL-T01~10/DRAG-T01~07 신규 런타임 NOT_RUN. Codex의 정적 매핑을 독립적으로 전수 재검사한 것은 아니다.
- 재개 순서: AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE → CLAUSE_OVERLAYS → KB_MAINTENANCE. 병합 main의 G5 기획 인수인계·기술 검토·선택 계약·검수 계획 및 본 직접 승인서를 읽고 G5 최종 통합 명세와 G6 사전 기술 분석 요청서를 작성한다. G5 전체 채택과 G6 분석 착수는 별도 총감독 승인 대상이다.
- 등록 예정: `07_approvals/REBOOT_04_G_G5_D01_COMMON_DROP_APPROVED_V01.md`. 본 파일은 신규 로컬 승인 기록이며 아직 KB 미등록. PR #10 병합 외 추가 저장소 변경 및 게임 구현 없음.
