# REBOOT 04-G · G6 직접 결정 승인 v0.1

《먼빛의 항로 — FAR LIGHT》 · 기록일 2026-12-02 KST

## 1. 총감독 직접 결정 원문

> G6 총감독 결정
> G6-D01: A
> G6-D02: A
> PR #11 main 병합: 승인
> 추가 지시: 승인한다. 현재 적 포트레잇 이미지를 제작중에 있으며, 피격시 혹은 특정 전투 기믹 사용시를 조건으로 별도의 포트레잇이 출력되는 등 시스템을 연구중에 있다. 이를 감안하여 적 UI에는 1024*1024 크기의 포트레잇이 들어갈 자리가 있어야 한다.

## 2. 승인 범위 및 적용

- G6-D01 (Codex G6-DEC-01) A: 실제 신규 음원 채택 보류. REMOTE/FIELD/SYSTEM/STORY의 승인된 채널, 타이핑·텍스트·파형·표정 및 설정 계약 유지. 승인 음원이 없더라도 정보와 기능 동일. 후속 후보별 청취 및 권리 검토·채택 승인 필요.
- G6-D02 (Codex G6-DEC-02) A: 승인 수치·프레임·로그·광원 및 적 순차 행동 표현 우선. TFX-01~12 및 F5 유지. 별도 VFX 파일 채택은 후속 승인, 원점/실제 대상/타격·반응/결과를 연결할 표현 인터페이스 유지. 음향·VFX가 엔진 판정이나 RNG를 결정하지 않는다.
- 추가 직접 지시: 적 UI에 1024×1024 포트레잇 원본을 수용하는 표시 공간을 필수 확보한다. 원본 규격은 화면의 CSS 픽셀 크기를 의미하지 않는다. 적별 이미지 전환 확장 가능성을 확보하며 현재 제작·연구 중인 원본이나 발동 정책을 완성 또는 승인되었다고 기록하지 않는다.

## 3. 적 포트레잇 기술 검토 지침 (세부 설계 제안, 별도 기획 승인 아님)

- 적 개별 패널에 정사각형 원본의 비율을 유지하는 표시 영역을 마련하고, PC/320 CSS px에서 기존 적 이름·HP·방어·상태·행동 예고·대상 선택 및 중립 드롭 영역과의 충돌을 검토한다. 실제 크기·배치·최소 가독성은 실측 대상이다.
- 적 인스턴스와 승인된 이미지 참조를 연결하고, 향후 기본/피격/고유 기믹 등에 대응할 이미지 상태를 확장 가능하게 한다. 적별 트리거, 우선순위, 지속 시간, 복귀, KO, 다중 타격, 고유 기믹 및 동시 사건의 세부 규칙은 총감독 연구·승인 대기. 아군 F4의 Pained/Wound 규칙을 적에게 자동 전용하지 않는다.
- 실제 확정 사건을 표현 계층이 읽는 기존 F5/G6 계약 유지. 이미지 변경 및 애니메이션이 피해·행동·난수·카드 사용 여부를 바꾸지 않는다. 전투 결과 재생 속도/스킵과 실제 상태 동기화는 기존 승인대로 검수한다.
- 이미지 미제공 시 빈 자리/기존 승인 표현과 적 정보·선택 기능으로 정상 동작하도록 검토한다. 신규 적 이미지나 미승인 기믹을 임의 창작하지 않는다. 원본 해시·매핑·파일명·실제 연결 검수는 자산 제공 및 승인 후 진행한다.
- G6-REQ-02의 적 자산 상태는 '총감독 제작 중, 승인 파일 및 전환 규칙 미확정'으로 추적할 것을 요청한다. 기존 미확인 기록은 역사 보존. 주인공 Pained/Wound 미확인 및 FIELD 원고 G-OPEN-17은 별개 유지.

## 4. 병합 확인 및 고정 출처

PR #11 MERGED/CLOSED 확인. main `d0f549fc76ae2ac3e81c6b6d180485202750ade4`.
부모 1 `cc3d1f33852f5ef465e5a4808df97cb2eab4e596`, 부모 2 `d8823d81dab0d825e6f997a8e87b14ddd8f37a78` (검토한 head).

아래 경로의 blob은 병합된 기준 트리의 Codex 반환 참조다.

| 경로 | Git blob |
|---|---|
| `09_development/returns/reboot04_g6/G6_CHATGPT_HANDOFF_V01.md` | `4b558dda7ebf3bf55e480f5c3cffff646b29a411` |
| `09_development/returns/reboot04_g6/G6_TECHNICAL_REVIEW_V01.md` | `fcb410f188a68f151a2e2575e59069ad63ac3c0f` |
| `09_development/returns/reboot04_g6/G6_CONFLICTS_AND_OPEN_ITEMS_V01.csv` | `f6bfcbb8792cefe2390b2b57a89cb14438da7f94` |
| `09_development/returns/reboot04_g6/G6_PRESENTATION_EVENT_CONTRACT_V01.md` | `4c311cfa08331e9c80307064c4b343eb496b6b10` |
| `09_development/returns/reboot04_g6/G6_VALIDATION_PLAN_V01.md` | `d309aea0d07defba80db987348c5ad9bd5a4287c` |
| `09_development/returns/reboot04_g6/G6_ASSET_STATIC_VALIDATION_V01.json` | `7f2bad5d7462d70b86cca683942ba79d0b24df9b` |
| `09_development/returns/reboot04_g6/G6_MISSING_ORIGINALS_V01.csv` | `96bf5e5fe10aff6dff6c0b7e778bc7406f0a4f13` |
| `CURRENT_STATUS.md` | `cae6cc3c572810c5475bd909ce11866c20b42638` |
| `08_roadmap/RESUME.md` | `c2430af487ad7edddd32d5868583d863fc30f9cf` |

## 5. 체크포인트 및 재개

G0~G5 기획 마감. G6 두 정책 결정 확정, 적 UI 추가 지시 확정. G6 최종 통합 명세 채택은 별도 승인 대기. 카드299/584, 유물109/145, E5 126프레임(124 활성/2 보존, 이전 미확보84 전부 로컬 확인), 동료 UI7은 Codex 정적 검증 결과를 유지한다. 원본 ART-04 FAIL 13건, 보정13 적합, KB T04/T09/T12 역사 유지. 카드/포트레잇/UI 배포 및 등록, 승인 서체4종의 공식 파일·동봉 라이선스 고정, 실제 재생·렌더링, 적 제작 중 자산, FIELD 원고는 후속. G6-PLAN-01~08은 통합 채택 대기, 모두 NOT_RUN. G1~G5 및 기존 공식 검수 유지. 최신 실행 REBOOT 03.2 MONITOR v1.2.

재개: AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE → CLAUSE_OVERLAYS → KB_MAINTENANCE. 본 직접 승인과 G6_HANDOFF/기술 검토/표현 계약/미결표/검수 계획을 대조해 G6 최종 통합 명세 및 G7 저장·회귀 검수 사전 분석 요청서를 작성한다. 적 포트레잇 공간과 확장 구조를 G5/G6/G8 오버레이 및 검수에 연결하되 세부 규칙 미확정으로 기록한다. G1-D06, G3-D01, G4-D02, G5 선택/입력 및 G6 표현 설정을 G7에 이관한다. 신규 KB 등록은 이후 승인 패키지에 포함. 이 기록 작성 시 PR #11 병합 이외의 GitHub 변경 및 게임 구현은 수행하지 않았다.
