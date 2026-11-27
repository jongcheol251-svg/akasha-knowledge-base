# KB v1.1 구축·검수 보고서

## 기준과 검토 상태

- 기준 main · 9da13e6b9b2535db0aaca7a4e68d67d5455d3259. 비공개 저장소와 PR #1 병합을 확인했다. 병합 트리와 초기 지식베이스 863개 파일의 차이는 0개였다.
- 작업 브랜치 · knowledge-base-v1.1-refinement
- 자료 구축 커밋 · 716bb913d2481fd500b36c966170cfca50fc34fb
- 신규 PR · https://github.com/jongcheol251-svg/akasha-knowledge-base/pull/2

## 원본 접근과 개인정보

여섯 시트와 두 Markdown 원본을 실물에서 열었다. 접근 불가 원본은 없었다. 마스터 및 증분은 Downloads 기준 인수인계/핵심/1.3 체크포인트에 있다. 매니페스트와 v1.5 오버레이를 유지했다. 전체 경로는 자산 색인에서 확인할 수 있다. 두 가지 PDF 텍스트 추출 방식으로 37쪽 각각의 한글 음절별 출현 횟수가 일치함을 확인하고, 마스킹 외의 문자는 추출문과 대조했다. 표의 셀 관계·삽화와 이미지 속 글자는 PDF 시각 확인이 필요하다. 독자적으로 OCR 보정하거나 TRPG 수치를 변환하지 않았다.

| 동료 | 원본 PDF | 접근 |
|---|---|---|
| 루이 | 6쪽 | [서사](../02_characters/louis/LORE_FULL.md) · [현행 규칙](../02_characters/louis/CURRENT_RULES.md) · [출처](../02_characters/louis/SOURCE_MAP.json) |
| 루벨리아 | 7쪽 | [서사](../02_characters/rubelia/LORE_FULL.md) · [현행 규칙](../02_characters/rubelia/CURRENT_RULES.md) · [출처](../02_characters/rubelia/SOURCE_MAP.json) |
| 보든 | 5쪽 | [서사](../02_characters/borden/LORE_FULL.md) · [현행 규칙](../02_characters/borden/CURRENT_RULES.md) · [출처](../02_characters/borden/SOURCE_MAP.json) |
| 시리우스 | 5쪽 | [서사](../02_characters/sirius/LORE_FULL.md) · [현행 규칙](../02_characters/sirius/CURRENT_RULES.md) · [출처](../02_characters/sirius/SOURCE_MAP.json) |
| 리샤 | 6쪽 | [서사](../02_characters/risha/LORE_FULL.md) · [현행 규칙](../02_characters/risha/CURRENT_RULES.md) · [출처](../02_characters/risha/SOURCE_MAP.json) |
| 백하 | 8쪽 | [서사](../02_characters/baekha/LORE_FULL.md) · [현행 규칙](../02_characters/baekha/CURRENT_RULES.md) · [출처](../02_characters/baekha/SOURCE_MAP.json) |

[인물 성경 열람본](../02_characters/CHARACTER_BIBLE_REDACTED.md) · [루이 전열 승인 열람본](../02_characters/louis/LOUIS_V05_APPROVED_REDACTED.md) · [이전·후속 승인 조항과 대체 범위](../07_approvals/CLAUSE_HISTORY.json)

## KB11 검수

| 항목 | 결과 | 근거 및 검사 범위 |
|---|---|---|
| KB11-01 기존 원고·카드 | 확인 | v1.0의 863개 파일과 PR #1 트리를 대조했다. 변경 허용 목록 밖의 파일은 기준 커밋과 바이트가 같다. |
| KB11-02 원작 시트 접근 | 확인 | 6인 PDF 37쪽을 원본 ZIP에서 읽고 페이지별 개인정보 제거 텍스트를 생성했다. 총감독이 6인 모두의 비공개 저장소 수록 권리를 확인했다. |
| KB11-03 인물 성경 | 확인 | 원본의 인물·관계·등록관 절 순서를 보존하고 참가자 표시를 마스킹했다. |
| KB11-04 루이 승인 문서 | 확인 | v0.5 승인 원본과 마스킹 결과를 대조했다. 별도 파일에서 카드 23종·패시브 4종을 포함한 전문을 읽을 수 있다. |
| KB11-05 개인정보 검사 | 확인 | 참가자·저자 표기, 시트 URL, 계정·연락처·인증정보·개인 경로 패턴을 검사했다. PDF 원본·메타데이터·이미지와 작업 로그는 커밋하지 않았다. 자동 검사는 미지의 모든 식별자에 대한 보증을 제공하지 않는다. |
| KB11-06 출처·해시 | 확인 | 6개 SOURCE_MAP의 원본 경로·ID와 원본·파생 SHA-256을 재계산했다. |
| KB11-07 현행 안내 | 확인 | 6명 모두 원작·게임·전열·후열·UI·대체·미결·근거를 분리했다. |
| KB11-08 시리우스 | 확인 | 추가 승인에서 3개 후보의 확정 배제와 전력 강타 유지, 기체 과열 및 강제 작동을 확인했다. |
| KB11-09 백하 | 확인 | 일반 탐사 풀 및 퀘스트 전용 제한 폐기 문장과 9장 스타팅 덱을 대조했다. |
| KB11-10 리샤 | 확인 | PDF의 자가 치유 시술, 승인 이력의 과생명·초재생 폐기, 끈기 및 특별 카드의 최대 HP 적용 범위를 대조했다. |
| KB11-11 보든 | 확인 | v0.3 운 소비 예약과 유효 대상 확정, §06-3 행운 표시를 대조했다. |
| KB11-12 카드 | 확인 | 285종 및 생성 전용 2종의 ID·위치와 원본 파일 해시가 v1.0과 일치한다. |
| KB11-13 통신·표정 | 확인 | 승인 통신 원고, 후열 능력, 표정 할당 및 초상화 레지스트리가 기준 트리와 일치한다. |
| KB11-14 선택 열람 | 확인 | 빠른 찾기와 작업별 7개 경로의 저장소 상대 링크를 검사했다. |
| KB11-15 ID·경로·링크 | 기존 원문 링크 제한 | 기존 ID와 모든 색인 파일 경로, 신규·개정 안내의 상대 파일 링크를 검사했다. 보존 원문의 기존 참조는 아래 범위를 따른다. |
| KB11-16 중복 기록 | 확인 | 97개 SHA-256 그룹의 204개 위치를 자산 색인 또는 원본 출처와 대조했다. 기존 그룹을 유지했다. |
| KB11-17 진행 위치 | 확인 | CURRENT_STATUS 및 v1.5 인수인계에서 REBOOT 03.2 구현, 04-B 기획 승인, 04-C 재개를 대조했다. |
| KB11-18 게임 산출물 | 확인 | 게임 소스·실행본·체크포인트에 쓰지 않았다. 원본 마스터·증분과 MONITOR 반환물의 로컬 SHA-256을 기존 보관 기록과 비교했다. |

## 대표 조회

| 조회 | 경로 및 원문 | 확인 결과 |
|---|---|---|
| 루이 연구 목적 | [진입](../02_characters/louis/LORE_FULL.md) → [PDF 5쪽](../02_characters/louis/TRPG_SHEET_REDACTED.md) | 선각자 유물을 통해 연구를 진전시키려는 배경. |
| 루이 충전 | [진입](../02_characters/louis/CURRENT_RULES.md) → [§06-1](../07_approvals/REBOOT_04_B_TACTICAL_UI_APPROVED_V03.md) | 충전 비활성·전투·지원·동시 활성. |
| 루벨리아 해결 사건·목표 | [진입](../02_characters/rubelia/LORE_FULL.md) → [## 루벨리아](../02_characters/CHARACTER_BIBLE_REDACTED.md) | 아난타 갈등과 가족 화합은 해결. 아카이브 탐색과 올바른 사용이 현재 목표. |
| 보든 판정·소비 | [진입](../02_characters/borden/CURRENT_RULES.md) → [고유 기믹 / UI 및 VFX](../02_characters/borden/BORDEN_V03_APPROVED.md) | 불발·성공·대박. 운 소비를 예약하고 유효 대상 확정 시 소비·판정. 4-B의 UI 명칭은 행운. |
| 시리우스 화상 연계 | [진입](../02_characters/sirius/CURRENT_RULES.md) → [총감독 추가 확정](../02_characters/sirius/AKASHA_SIRIUS_V05_APPROVAL_ADDENDUM.md) | 기체 과열 기능. 별도 이능·신규 장비를 채택하지 않음. |
| 리샤 자가 치유·끈기 | [진입](../02_characters/risha/LORE_FULL.md) → [PDF 5쪽](../02_characters/risha/TRPG_SHEET_REDACTED.md) | 원작 자가 치유 시술과 과생명 기록. 현재 기본 자원은 끈기. |
| 백하와 작약 | [진입](../02_characters/baekha/LORE_FULL.md) → [PDF 5쪽](../02_characters/baekha/TRPG_SHEET_REDACTED.md) | 작약에게 거두어졌고, 습격 중 청명검의 광기에 잠식되어 작약과 동문을 살해한 과거. |
| 백하 청명검 획득 | [진입](../02_characters/baekha/CURRENT_RULES.md) → [승인 규칙 / 스타팅 덱](../02_characters/baekha/BAEKHA_V03_APPROVED.md) | 일반 탐사 카드 풀에 포함. 9장 스타팅 덱에는 미포함. 저주 극복은 미결. |
| 루이 번개의 창 | [진입](../02_characters/louis/README.md) → [/cards/0](../02_characters/louis/LOUIS_V05_DATA.json) | 비용 각 1. 기본 피해 6 / 지원 +3 / 볼트 3, 강화 피해 8 / 지원 +4 / 볼트 4. |
| 재개 위치 | [진입](../QUICK_INDEX.md) → [재개 위치](../CURRENT_STATUS.md) | REBOOT 04-C — FAR LIGHT TACTICAL CARD DESIGN. 실제 구현 반환은 03.2. |

상태 표기에서 SOURCE는 원작, CURRENT는 해당 범위의 현행 승인, IMPLEMENTED는 실제 구현 확인을 뜻한다. SUPERSEDED는 후속 결정으로 바뀐 범위, REJECTED는 명시 폐기, PROPOSED는 제안, UNRESOLVED는 미결, HISTORICAL은 과거 기록이다.
리샤의 게임 기믹은 [전열 고유 자원 절](../02_characters/risha/RISHA_V08_APPROVED.md)과 대조했다. 보든의 판정 선택 및 UI 명칭은 [4-B §06-3](../07_approvals/REBOOT_04_B_TACTICAL_UI_APPROVED_V03.md)도 함께 확인했다.

## 미결 및 검증 한계

보든의 전역 용어 통일, 자동 연쇄 처리·밸런스, 개인 영입 및 서사 결말은 미결이다. 원작 시트 전문은 총감독이 확인한 비공개 저장소 수록 범위에서 사용한다. 게임 실행 시험은 이번 검수 범위 밖이다. 마크다운의 저장소 상대 파일 링크를 검사했으며 외부 사이트, 원본 문서의 코드 예제·문장 속 옛 경로, 렌더러별 앵커 동작은 검증 범위 밖이다.

### 보존 원문의 이전 상대 경로

아래 표는 기준 커밋에서 열리지 않는 링크의 현재 위치다. 보관 전용 자료는 자산 목록에서 같은 파일명과 원본 경로를 대조한다. 근거가 없는 예전 스크린샷은 미확인으로 남긴다.

| 원문 | 이전 대상 | 현재 조회 |
|---|---|---|
| [COMBAT_DESIGN.md](../02_characters/COMBAT_DESIGN.md) | approved_frontline/baekha/BAEKHA_V03_APPROVED.md | [조회](../02_characters/baekha/BAEKHA_V03_APPROVED.md) · KB-9123d2ea1f2e442f |
| [COMBAT_DESIGN.md](../02_characters/COMBAT_DESIGN.md) | approved_frontline/borden/BORDEN_V03_APPROVED.md | [조회](../02_characters/borden/BORDEN_V03_APPROVED.md) · KB-7c64c7a4ef131ab0 |
| [COMBAT_DESIGN.md](../02_characters/COMBAT_DESIGN.md) | approved_frontline/louis/LOUIS_V05_APPROVED.md | [조회](../02_characters/louis/LOUIS_V05_APPROVED_REDACTED.md) · KB11-0c4eba0cdfe65cb9 |
| [COMBAT_DESIGN.md](../02_characters/COMBAT_DESIGN.md) | approved_frontline/risha/RISHA_V08_APPROVED.md | [조회](../02_characters/risha/RISHA_V08_APPROVED.md) · KB-dc400020fe10b9d8 |
| [COMBAT_DESIGN.md](../02_characters/COMBAT_DESIGN.md) | approved_frontline/rubelia/RUBELIA_V04_APPROVED.md | [조회](../02_characters/rubelia/RUBELIA_V04_APPROVED.md) · KB-019c39323cc0618b |
| [COMBAT_DESIGN.md](../02_characters/COMBAT_DESIGN.md) | approved_frontline/sirius/AKASHA_SIRIUS_V05_APPROVAL_ADDENDUM.md | [조회](../02_characters/sirius/AKASHA_SIRIUS_V05_APPROVAL_ADDENDUM.md) · KB-a27d9fa8dba39ac9 |
| [COMBAT_DESIGN.md](../02_characters/COMBAT_DESIGN.md) | approved_frontline/sirius/SIRIUS_V05_APPROVED.md | [조회](../02_characters/sirius/SIRIUS_V05_APPROVED.md) · KB-82b1b8317b638ee1 |
| [AKASHA_BALANCE_EVS.md](../03_systems/original/stage02_docs/AKASHA_BALANCE_EVS.md) | AKASHA_EMBER_DESIGN_v0.1.md | [조회](../04_cards/design/AKASHA_EMBER_DESIGN_v0.1.md) · KB-764f0b10108b82c1 |
| [AKASHA_BALANCE_EVS.md](../03_systems/original/stage02_docs/AKASHA_BALANCE_EVS.md) | AKASHA_GRAVITY_DESIGN_v0.1.md | [조회](../04_cards/design/AKASHA_GRAVITY_DESIGN_v0.1.md) · KB-6040c661477d2413 |
| [AKASHA_BALANCE_EVS.md](../03_systems/original/stage02_docs/AKASHA_BALANCE_EVS.md) | AKASHA_PRISM_DESIGN_v0.2.md | [조회](../04_cards/design/AKASHA_PRISM_DESIGN_v0.2.md) · KB-72529205ddc9992c |
| [AKASHA_BALANCE_EVS.md](../03_systems/original/stage02_docs/AKASHA_BALANCE_EVS.md) | AKASHA_PRISM_DESIGN_v0.3.md | [조회](../04_cards/design/AKASHA_PRISM_DESIGN_v0.3.md) · KB-2255d19c54a607b2 |
| [AKASHA_BALANCE_EVS.md](../03_systems/original/stage02_docs/AKASHA_BALANCE_EVS.md) | AKASHA_STRENGTH_DESIGN_v0.2.md | [조회](../04_cards/design/AKASHA_STRENGTH_DESIGN_v0.2.md) · KB-93be9283b28d43c8 |
| [AKASHA_BALANCE_EVS.md](../03_systems/original/stage02_docs/AKASHA_BALANCE_EVS.md) | AKASHA_STRENGTH_DESIGN_v0.3.md | [조회](../04_cards/design/AKASHA_STRENGTH_DESIGN_v0.3.md) · KB-1b8c46dfae7517bc |
| [AKASHA_BATTLE_NEXT_SPEC.md](../03_systems/original/stage02_docs/AKASHA_BATTLE_NEXT_SPEC.md) | AKASHA_PRISM_DESIGN_v0.2.md | [조회](../04_cards/design/AKASHA_PRISM_DESIGN_v0.2.md) · KB-72529205ddc9992c |
| [AKASHA_BATTLE_NEXT_SPEC.md](../03_systems/original/stage02_docs/AKASHA_BATTLE_NEXT_SPEC.md) | AKASHA_STRENGTH_DESIGN_v0.2.md | [조회](../04_cards/design/AKASHA_STRENGTH_DESIGN_v0.2.md) · KB-93be9283b28d43c8 |
| [AKASHA_CARD_INPUT_02B.md](../03_systems/original/stage02_docs/AKASHA_CARD_INPUT_02B.md) | AKASHA_EMBER_DESIGN_v0.1.md | [조회](../04_cards/design/AKASHA_EMBER_DESIGN_v0.1.md) · KB-764f0b10108b82c1 |
| [AKASHA_CARD_INPUT_02B.md](../03_systems/original/stage02_docs/AKASHA_CARD_INPUT_02B.md) | AKASHA_GRAVITY_DESIGN_v0.1.md | [조회](../04_cards/design/AKASHA_GRAVITY_DESIGN_v0.1.md) · KB-6040c661477d2413 |
| [AKASHA_CARD_INPUT_02B.md](../03_systems/original/stage02_docs/AKASHA_CARD_INPUT_02B.md) | AKASHA_PRISM_DESIGN_v0.2.md | [조회](../04_cards/design/AKASHA_PRISM_DESIGN_v0.2.md) · KB-72529205ddc9992c |
| [AKASHA_CARD_INPUT_02B.md](../03_systems/original/stage02_docs/AKASHA_CARD_INPUT_02B.md) | AKASHA_STRENGTH_DESIGN_v0.2.md | [조회](../04_cards/design/AKASHA_STRENGTH_DESIGN_v0.2.md) · KB-93be9283b28d43c8 |
| [AKASHA_CHARACTER_DESIGN.md](../03_systems/original/stage02_docs/AKASHA_CHARACTER_DESIGN.md) | AKASHA_EMBER_DESIGN_v0.1.md | [조회](../04_cards/design/AKASHA_EMBER_DESIGN_v0.1.md) · KB-764f0b10108b82c1 |
| [AKASHA_CHARACTER_DESIGN.md](../03_systems/original/stage02_docs/AKASHA_CHARACTER_DESIGN.md) | AKASHA_GRAVITY_DESIGN_v0.1.md | [조회](../04_cards/design/AKASHA_GRAVITY_DESIGN_v0.1.md) · KB-6040c661477d2413 |
| [AKASHA_CHARACTER_DESIGN.md](../03_systems/original/stage02_docs/AKASHA_CHARACTER_DESIGN.md) | AKASHA_PRISM_DESIGN_v0.2.md | [조회](../04_cards/design/AKASHA_PRISM_DESIGN_v0.2.md) · KB-72529205ddc9992c |
| [AKASHA_CHARACTER_DESIGN.md](../03_systems/original/stage02_docs/AKASHA_CHARACTER_DESIGN.md) | AKASHA_PRISM_DESIGN_v0.3.md | [조회](../04_cards/design/AKASHA_PRISM_DESIGN_v0.3.md) · KB-2255d19c54a607b2 |
| [AKASHA_CHARACTER_DESIGN.md](../03_systems/original/stage02_docs/AKASHA_CHARACTER_DESIGN.md) | AKASHA_STRENGTH_DESIGN_v0.2.md | [조회](../04_cards/design/AKASHA_STRENGTH_DESIGN_v0.2.md) · KB-93be9283b28d43c8 |
| [AKASHA_CHARACTER_DESIGN.md](../03_systems/original/stage02_docs/AKASHA_CHARACTER_DESIGN.md) | AKASHA_STRENGTH_DESIGN_v0.3.md | [조회](../04_cards/design/AKASHA_STRENGTH_DESIGN_v0.3.md) · KB-1b8c46dfae7517bc |
| [AKASHA_COMBAT_RULEBOOK.md](../03_systems/original/stage02_docs/AKASHA_COMBAT_RULEBOOK.md) | AKASHA_PRISM_DESIGN_v0.2.md | [조회](../04_cards/design/AKASHA_PRISM_DESIGN_v0.2.md) · KB-72529205ddc9992c |
| [AKASHA_DESIGN_PRINCIPLES.md](../03_systems/original/stage02_docs/AKASHA_DESIGN_PRINCIPLES.md) | AKASHA_EMBER_DESIGN_v0.1.md | [조회](../04_cards/design/AKASHA_EMBER_DESIGN_v0.1.md) · KB-764f0b10108b82c1 |
| [AKASHA_DESIGN_PRINCIPLES.md](../03_systems/original/stage02_docs/AKASHA_DESIGN_PRINCIPLES.md) | AKASHA_GRAVITY_DESIGN_v0.1.md | [조회](../04_cards/design/AKASHA_GRAVITY_DESIGN_v0.1.md) · KB-6040c661477d2413 |
| [AKASHA_DESIGN_PRINCIPLES.md](../03_systems/original/stage02_docs/AKASHA_DESIGN_PRINCIPLES.md) | AKASHA_PRISM_DESIGN_v0.2.md | [조회](../04_cards/design/AKASHA_PRISM_DESIGN_v0.2.md) · KB-72529205ddc9992c |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/AKASHA_v0.7.5.html | [조회](../10_asset_index/ASSETS.json) · KB-1ba3ec2bbab6836c |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/AKASHA_v0.7.5_source.zip | [조회](../10_asset_index/ASSETS.json) · KB-d3e2687cb9b8427c |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/interaction-default.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/interaction-disabled.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/interaction-focus.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/interaction-hover.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/interaction-modal-focus.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/interaction-pressed.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/interaction-touch-reduced-motion.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/offline-villain-quests.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/web-hero-corridor-minimap.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/web-hero-interaction-selected.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/web-hero-power-detail.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/web-hero-power-systems.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/web-hero-registration-exploration.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/web-hero-tutorial-card-selection.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/web-hero-tutorial-end-turn.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/web-hero-tutorial-start.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md](history/26.11.24/1/AKASHA_CODEX_01A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.5/web-villain-yura-dialogue.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md](history/26.11.24/2/AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md) | AKASHA_UPKEEP_CONTENT_REVIEW.md | [조회](history/26.11.24/1/AKASHA_UPKEEP_CONTENT_REVIEW.md) · KB-4f038c10763c1c3b |
| [AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md](history/26.11.24/2/AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.6/AKASHA_v0.7.6.html | [조회](../10_asset_index/ASSETS.json) · KB-4d7e7a5b9f6199fe |
| [AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md](history/26.11.24/2/AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.6/AKASHA_v0.7.6_source.zip | [조회](../10_asset_index/ASSETS.json) · KB-34d579831055590e |
| [AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md](history/26.11.24/2/AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.6/akasha_prologue_v1_3_APPROVED.json | [조회](history/26.11.24/2/akasha_prologue_v1_3_APPROVED.json) · KB-e320d4013e5605b4 |
| [AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md](history/26.11.24/2/AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.6/offline-legacy-collector-win.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md](history/26.11.24/2/AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.6/offline-villain-quests.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md](history/26.11.24/2/AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.6/web-hero-orientation-v1.3.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md](history/26.11.24/2/AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.6/web-hero-registration-exploration.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md](history/26.11.24/2/AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.6/web-hero-tutorial-start.png | 대응 원본 미확인 |
| [AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md](history/26.11.24/2/AKASHA_CODEX_01B_IMPLEMENTATION_REPORT.md) | AKASHA_v0.7.6/web-month-boundary.png | 대응 원본 미확인 |
| [AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md](history/26.11.24/3/AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.0/AKASHA_BATTLE_NEXT_SPEC.md | 대응 원본 미확인 |
| [AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md](history/26.11.24/3/AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.0/AKASHA_CARD_INPUT_02B.md | 대응 원본 미확인 |
| [AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md](history/26.11.24/3/AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.0/AKASHA_v0.8.0.html | [조회](../10_asset_index/ASSETS.json) · KB-f20b8fa3ca25b43a |
| [AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md](history/26.11.24/3/AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.0/AKASHA_v0.8.0_source.zip | [조회](../10_asset_index/ASSETS.json) · KB-b4c685ef65e3e960 |
| [AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md](history/26.11.24/3/AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.0/offline-front-defeat.png | 대응 원본 미확인 |
| [AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md](history/26.11.24/3/AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.0/web-hero-tutorial-start.png | 대응 원본 미확인 |
| [AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md](history/26.11.24/3/AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.0/web-leader-down.png | 대응 원본 미확인 |
| [AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md](history/26.11.24/3/AKASHA_CODEX_02A_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.0/web-mixed-session.png | 대응 원본 미확인 |
| [AKASHA_CARD_INPUT_02B.md](history/26.11.24/4/AKASHA_CARD_INPUT_02B.md) | AKASHA_BALANCE_EVS.md | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/AKASHA_BALANCE_EVS.md | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/AKASHA_BATTLE_NEXT_SPEC.md | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/AKASHA_CARD_INPUT_02B.md | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/AKASHA_CHARACTER_DESIGN.md | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/AKASHA_COMBAT_RULEBOOK.md | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/AKASHA_DESIGN_PRINCIPLES.md | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/AKASHA_v0.8.1.html | [조회](../10_asset_index/ASSETS.json) · KB-51ba7acde679fa51 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/AKASHA_v0.8.1_source.zip | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/offline-mixed-session.png | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/web-hero-tutorial-start.png | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_COMMON_RULES_REPORT.md](history/26.11.24/4/AKASHA_CODEX_02B_COMMON_RULES_REPORT.md) | AKASHA_v0.8.1/web-mixed-session.png | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md](history/26.11.25/2/AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.9.html | [조회](../10_asset_index/ASSETS.json) · KB-195232dae740ab57 |
| [AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md](history/26.11.25/2/AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.9_ENEMY_CATALOG.json | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md](history/26.11.25/2/AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.9_INTEGRITY.json | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md](history/26.11.25/2/AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md) | AKASHA_v0.8.9_source.zip | [조회](../10_asset_index/ASSETS.json) · KB-98c53fe1979c5792 |
| [AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md](history/26.11.25/2/AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md) | automatic.log | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md](history/26.11.25/2/AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md) | browser-enemies.log | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md](history/26.11.25/2/AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md) | browser-legacy.log | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md](history/26.11.25/2/AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md) | browser-old-save.log | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md](history/26.11.25/2/AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md) | offline-lockdown.png | 대응 원본 미확인 |
| [AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md](history/26.11.25/2/AKASHA_CODEX_02B_ENEMY_IMPLEMENTATION_REPORT.md) | web-conductor.png | 대응 원본 미확인 |
| [BALANCE_REPORT.md](history/26.11.25/2/BALANCE_REPORT.md) | balance/balance_manifest.json | 대응 원본 미확인 |
| [BALANCE_REPORT.md](history/26.11.25/2/BALANCE_REPORT.md) | balance/balance_presets.json | 대응 원본 미확인 |
| [BALANCE_REPORT.md](history/26.11.25/2/BALANCE_REPORT.md) | balance/balance_summary.csv | 대응 원본 미확인 |
| [BALANCE_REPORT.md](history/26.11.25/2/BALANCE_REPORT.md) | balance/battle_runs.jsonl | 대응 원본 미확인 |
| [BALANCE_REPORT.md](history/26.11.25/2/BALANCE_REPORT.md) | balance/colossus_policy_followup.json | 대응 원본 미확인 |
| [BALANCE_REPORT.md](history/26.11.25/2/BALANCE_REPORT.md) | balance/paired/paired_deltas.json | 대응 원본 미확인 |
| [BALANCE_REPORT.md](history/26.11.25/2/BALANCE_REPORT.md) | balance/replays/deep_conductor-counter-12001-lab.json | 대응 원본 미확인 |
| [BALANCE_REPORT.md](history/26.11.25/2/BALANCE_REPORT.md) | balance/replays/deep_conductor-counter-12001.json | 대응 원본 미확인 |
| [BALANCE_REPORT.md](history/26.11.25/2/BALANCE_REPORT.md) | balance/replays/pressure_colossus-match-12018.json | 대응 원본 미확인 |
| [BALANCE_REPORT.md](history/26.11.25/2/BALANCE_REPORT.md) | balance/test_decks.json | 대응 원본 미확인 |

## 변경 파일

추가 30개, 수정 18개, 삭제 0개.

### 추가

- 02_characters/CHARACTER_BIBLE_REDACTED.md
- 02_characters/baekha/CURRENT_RULES.md
- 02_characters/baekha/LORE_FULL.md
- 02_characters/baekha/SOURCE_MAP.json
- 02_characters/baekha/TRPG_SHEET_REDACTED.md
- 02_characters/borden/CURRENT_RULES.md
- 02_characters/borden/LORE_FULL.md
- 02_characters/borden/SOURCE_MAP.json
- 02_characters/borden/TRPG_SHEET_REDACTED.md
- 02_characters/louis/CURRENT_RULES.md
- 02_characters/louis/LORE_FULL.md
- 02_characters/louis/LOUIS_V05_APPROVED_REDACTED.md
- 02_characters/louis/SOURCE_MAP.json
- 02_characters/louis/TRPG_SHEET_REDACTED.md
- 02_characters/risha/CURRENT_RULES.md
- 02_characters/risha/LORE_FULL.md
- 02_characters/risha/SOURCE_MAP.json
- 02_characters/risha/TRPG_SHEET_REDACTED.md
- 02_characters/rubelia/CURRENT_RULES.md
- 02_characters/rubelia/LORE_FULL.md
- 02_characters/rubelia/SOURCE_MAP.json
- 02_characters/rubelia/TRPG_SHEET_REDACTED.md
- 02_characters/sirius/CURRENT_RULES.md
- 02_characters/sirius/LORE_FULL.md
- 02_characters/sirius/SOURCE_MAP.json
- 02_characters/sirius/TRPG_SHEET_REDACTED.md
- 07_approvals/CLAUSE_HISTORY.json
- 08_roadmap/TASK_CONTEXT_GUIDE.md
- 09_development/KB_V11_BUILD_REPORT.md
- QUICK_INDEX.md

### 수정

- 02_characters/baekha/README.md
- 02_characters/borden/README.md
- 02_characters/louis/README.md
- 02_characters/risha/README.md
- 02_characters/rubelia/README.md
- 02_characters/sirius/README.md
- 08_roadmap/RESUME.md
- 10_asset_index/ASSETS.json
- 10_asset_index/FILES.txt
- 10_asset_index/catalog/00_안내.md
- 10_asset_index/catalog/02_characters.md
- 10_asset_index/catalog/07_approvals.md
- 10_asset_index/catalog/08_roadmap.md
- 10_asset_index/catalog/09_development.md
- CORE_CONTEXT.md
- MASTER_INDEX.json
- MASTER_INDEX.md
- README.md
