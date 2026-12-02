# REBOOT 04-G · G8 최종 통합 및 실제 구현 승인 v0.1

《먼빛의 항로 — FAR LIGHT》 · AKASHA PROJECT · 2026-12-02 KST

## 1. 총감독 직접 승인 원문

```text
G8-FINAL 총감독 결정
G8-FINAL-01 최종 명세 채택 및 기획 마감: 승인
G8-FINAL-02 PR #13 main 병합: 승인
G8-FINAL-03 REBOOT 04 실제 구현 착수: 승인
```

## 2. 채택 및 권한 범위

- G8-FINAL-01: `09_development/returns/reboot04_g8/G8_CODEX_IMPLEMENTATION_SPEC_DRAFT_V01.md`의 v0.1 원문과 연결된 요구사항·작업 단위·데이터 계약·검수·자산·미결 추적표를 채택한다. G0~G8 통합 기획 마감. 원문의 DRAFT, DESIGN_REVIEW_ONLY 및 당시 NOT_RUN 상태는 역사적 기록으로 보존한다. 이 승인서로 기획 채택과 구현 착수 권한을 갱신하며, 원문의 효과·수치·대사·자산·검수 기대값 자체는 변경하지 않는다. 원문 및 명시적 승인 오버레이가 기술 파생표보다 우선한다.
- G8-FINAL-02: PR #13의 검토 대상 head `6f31617c00e3c2e20e7b9f785d73204d4b5104f5`와 이전 main `c6faa11885d5a44e7c6bca48cf3a5b4e2e6e0713` 일치 확인 후 일반 merge 실행. PR CLOSED/MERGED 및 main `f210de5ec8c2a8bdf9d882ef7a189f35e2643b80` 재조회 일치. 두 부모는 위 base와 head. https://github.com/jongcheol251-svg/akasha-knowledge-base/pull/13
- G8-FINAL-03: W01~W11에 따른 REBOOT 04 실제 게임 구현·빌드·격리 실행 검수·개발 산출물 작성 및 작업 브랜치/PR 반환을 승인한다. 각 단위의 선행·허용 변경·보호 대상·완료 기준을 준수한다. 새로운 PR의 main 병합, 릴리스 완료 승인, 05/06 구현 착수는 별도다.
- 공식 서체4종 Chakra Petch, IBM Plex Sans KR, D2Coding, Noto Serif KR 실제 적용 및 G6-PLAN-05 통과는 REBOOT 04 필수. W09 및 W11에서 검증하며 05/06 이관 금지. 공식 TTF7/OFL4 확보는 Codex의 정적 검증 보고에 근거한다.
- 적 UI의 1024×1024 원본 수용 공간 필수. 실제 적 이미지와 전환 조건·지속·우선순위·복귀·KO 표현·전용 저장 필드는 제작/연구 및 별도 승인 대기. 설명용 예시 5종은 사용·등록·업로드·배포 제외. G6-D01/D02 A안(신규 실제 음원·추가 VFX 채택 보류), 승인된 기본 표현 유지. FIELD 및 주인공 Pained/Wound 원본 미확인 상태 유지.
- G7 저장 계약 유지: 자동1·수동10, 기존 저장과 구40 기록 보호, 신109 자동 승계 금지, 4영역 RNG와 독립 표현, 누적 4096 처리단위 및 롤백/확정 부모 보존, 필수 선택 복원·미확정 입력 해제, 확정 재생 커서, 현재 탐사 통신 종료. 기존 32,768 UTF-8 바이트 형식은 유지하되 새 통합 용량/백엔드는 실측 후 판단한다. 실제 결격·경합에 따른 정책 변경은 별도 승인. 임의 데이터 삭제·자동 이전·효과 변경 금지.
- G-OPEN36 추적 및 조건부/기술/후속 구분 유지. G1 152, G2~G7 및 모든 기존 검수군과 회귀 색인803행을 보존한다. 기존 FAIL·REVIEW_REQUIRED·NOT_RUN과 새 실제 결과를 구분한다. 이 승인 자체로 새 검수를 PASS 처리하지 않는다.

## 3. 고정 원문 및 실행 기준

저장소 `jongcheol251-svg/akasha-knowledge-base`, 고정 main `f210de5ec8c2a8bdf9d882ef7a189f35e2643b80`. 상세 고정 경로 및 Git blob은 동봉 `REBOOT_04_CODEX_IMPLEMENTATION_DIRECTIVE_V01.md` §2 참조. G8 초안 blob `11c1aa8ad3343ca439d811dea9de25a3b6278e1e`, 작업 단위 표 `f37d4c009bd5c665eb7d1653485368d4e39bdb98`. 이 원문은 병합된 KB에서 읽으며 복제 원문을 새로 만들지 않는다.

실행 기준은 REBOOT 03.2 MONITOR v1.2 소스 ZIP SHA-256 `d947ed0d5b416e71d350782c94954226024428e245157f2bd9a0a0cdd0df9f32`, 오프라인 HTML SHA-256 `4845f12a520410d69b5363e40436430ee97fd7beadd02a54c1098ea45fef8b27`. Codex 보고의 지원 manifest 항목5개 미포함 및 README 해시 차이는 W01에서 재확인한다. 기준 자료는 보존한다.

## 4. 등록 및 재개

등록 예정 경로: `07_approvals/REBOOT_04_G_G8_FINAL_IMPLEMENTATION_APPROVED_V01.md`. 동봉 지시서 및 체크포인트에 따라 KB 상태/RESUME/색인/오버레이를 별도 작업 브랜치에서 갱신하고 검증한다. 구현 착수는 이미 승인되었으므로 W01 확인을 충족하면 W02~W11의 승인 범위 내에서 진행한다. 새 정책 변경이나 설계 차단만 총감독에게 상정한다. 새 main 병합은 별도 승인.

이번 ChatGPT 처리에서는 PR #13 병합 및 재조회, 승인서와 지시 패키지 작성만 수행한다. G8 신규 승인서의 KB 등록 및 실제 게임 구현·빌드·검수는 아직 수행하지 않았다. 현행 실행 기준 MONITOR v1.2 유지. 다음 재개: 동봉 체크포인트의 고정 출처 순서와 W01.
