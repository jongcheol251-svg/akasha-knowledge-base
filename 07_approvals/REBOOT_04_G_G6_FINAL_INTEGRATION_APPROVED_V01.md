# REBOOT 04-G · G6 최종 통합 승인 v0.1

《먼빛의 항로 — FAR LIGHT》 · 2026-12-02 KST

## 총감독 직접 승인 원문

```text
이건 적 포트레이트의 예시 이미지다. 실제로 활용 및 업로드하라고 제시한 것이 아닌 예시로써 제공한 이미지이다. 
G6의 최종 승인을 허가한다. G7 작업에 지시하라.
```

## 채택 범위 및 추가 명시

- `REBOOT_04_G_G6_ASSET_AUDIO_PRESENTATION_INTEGRATION_DRAFT_V01.md` v0.1을 채택하고 G6 기획을 마감한다. 원문의 승인 대기 표기는 역사 기록으로 보존한다.
- G6-D01 A 및 G6-D02 A 유지. 실제 음원 및 추가 VFX 채택은 후속 별도 승인; 기존 E5/F4/F5/TFX-01~12와 텍스트·파형·광원·수치·로그 및 표현 인터페이스를 유지한다.
- 적 UI의 1024×1024 원본 수용 공간은 필수 요구사항이다. 원본 비율 보존 및 실제 화면 치수는 기술 검수 대상. 피격·기믹별 이미지 전환 구조는 확장 가능하게 하되 구체 트리거, 지속 시간, 우선순위, 복귀 및 KO 표현 규칙은 연구·승인 대기. 아군 Pained/Wound를 적에게 자동 적용하지 않는다.
- 이번 메시지의 첨부 `BASE.png`, `HIT.png`, `KO.png`, `RES_ATTACK.png`, `RES_INDIRECT.png`는 설명용 예시이며 **정식 채택·게임 사용·KB 등록·업로드·Codex 전달·배포·정식 자산 집계 모두 제외**한다. 파일명을 현행 상태 ID 또는 기믹 조건으로 확정하지 않는다. 예시 파일은 본 ZIP에 포함하지 않는다. 원본의 신규 승인·제공 후에만 실제 적용한다. 적 이미지 제작·연구 중 상태를 유지한다.
- 주요 분류별 정적 검수 카드299/584, 유물109/145, 동료 포트레잇126(활성124, 호환2), 동료 UI7. Codex의 로컬 확보 확인으로 과거 미확보84프레임은 해소, 원본 재첨부 불필요. 배포/등록/실제 렌더링은 별도. 승인 서체4종의 공식 배포본·라이선스 미고정, 주인공 Pained/Wound 및 FIELD 원고 미확인 유지.
- G6-PLAN-01~08 및 G6-ENEMY-T01~03 채택, 모두 NOT_RUN. ART-04 원본13 실패/보정13 적합, E5 과거 REVIEW_REQUIRED8, KB T04/T09/T12 실패 및 기존 검수군 보존. G-OPEN 36행 추적 유지.
- G6 승인 기록 KB 등록 및 관리 검증, `REBOOT_04_G_G7_CODEX_PREANALYSIS_REQUEST_V01.md`에 따른 G7 읽기 전용 사전 기술 분석 착수 승인. G7-T01~12는 분석 요청서의 제안 검수군이며 G7 최종 채택 전. 실제 구현·빌드·신규 실행 검수·main 병합은 별도 승인.

## 원문 고정

기준 main `d0f549fc76ae2ac3e81c6b6d180485202750ade4` (PR #11 병합 확인), 분석 head `d8823d81dab0d825e6f997a8e87b14ddd8f37a78`. 기존 실행 REBOOT 03.2 MONITOR v1.2.

| 원문 | SHA-256 |
|---|---|
| `REBOOT_04_G_G6_D01_D02_ENEMY_PORTRAIT_APPROVED_V01.md` | `6f4c991f7929ba27a2989bfa5fed17d9217f2f5fa37117969de8bb317c9da0c2` |
| `REBOOT_04_G_G6_ASSET_AUDIO_PRESENTATION_INTEGRATION_DRAFT_V01.md` | `d261b4e90534a1f0246a76c1a4c5bb7f6b4432ddc8b1a943bc0599f129b66981` |
| `REBOOT_04_G_G7_CODEX_PREANALYSIS_REQUEST_V01.md` | `e6096367836b4ba9af9acfb131c117ba95b0083316cced9391d24de391f4eb23` |
| `G6_CLOSEOUT_CHECKPOINT_V01.md` | `58406bb2a2fb45a876d2f4d4ffe14cdb49d1075688683808e3f9b65ed0231ced` |
| `G6_CLOSEOUT_SHA256SUMS_V01.txt` | `ddc03fc241954901df2bcfb1de1d22ffa8338282e4c09bd9f96251bfd9236e11` |
| `AKASHA_G6_CLOSEOUT_G7_PREANALYSIS_V01.zip` | `6a9ff7cd98394f58ecb4f0fa4a84ebc7280180e4d0570ee101dbb4aa5c036e30` |

## 등록 및 재개

직접 승인서와 본 승인서는 `07_approvals/`, 채택 명세와 G7 요청서는 `08_roadmap/`, 기존·최종 체크포인트와 체크섬은 `09_development/history/reboot04_g6_closeout/`에 원본 바이트 그대로 등록한다. CURRENT_STATUS, RESUME, 현행 출처, 색인, 조항별 오버레이 및 작업별 안내를 갱신하고 PR을 반환한다. 예시 PNG는 등록 대상이 아니다. 기존 원문과 실패 이력을 보호한다.

G7 재개 순서: AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE → CLAUSE_OVERLAYS → KB_MAINTENANCE. G6 직접 승인 §1~3 및 채택 명세 §2~7, G7 요청서 §1~7, G1 통합 §8/D06/D07, STAGE02/03 및 MONITOR 저장 원문, G3-D01/G4-D02/G5-D01/G6 표현 계약을 대조한다. G1 152건 및 G2~G6 공식 검수군 전수 추적. 안전 경계·RNG·롤백·멱등·구 캠페인·통신 종료·용량·설정·표현 복원을 검토한다. 이전 대화 요약 상태는 G6 마감 준비 시 통지하고 원문을 재조회했다. 신규 G6 KB 등록과 G7 분석은 아직 미수행. G7 → G8 → 별도 구현 승인.
