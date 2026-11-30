# PR #5 최종 검토 요청 · REBOOT 04-G G1

검토 기준 de28927d09a4cf7f7a47c034518289e3ba74589b 이후 같은 작업 브랜치에서 보완했다. 전체 1,045개 경로는 ACTIVE 103, 필수 의존 153, 역사 780, 완전 대체 3, 중복 처분 0, 미결 6이다. 총감독 승인 대기 상태다.

| 요청 | 조치와 근거 |
|---|---|
| CR-01 | 기준 main의 대화·권한 및 카드 조회 원칙을 대조했다. 중단·즉시 보고, 승인 체크포인트, 임의 수치 금지, KB-CARD와 엔진 ID, 양 판본·비용·대상·조건·처리 시점, 원작·캐논·공개·실제 반환의 구분을 복원했다. [CORE_CONTEXT의 작업 원칙](CORE_CONTEXT.md) |
| CR-02 | 현행 및 의존 문서의 카드·유물·관통·후열·표정/폰트·저장·검수 표기를 조사했다. 시스템 L4·6·10·13, 적 설계 §1·8, 리샤 원문과 승인 지원 능력, 선택 UI, ART-04 등에서 해당 조항의 원문·후속 승인·유지·대체·미결을 연결했다. [조항별 적용표](CLAUSE_OVERLAYS.md) |
| CR-03 | 01_SYSTEM_SPEC의 기본 규칙, CODEX_ACCEPTANCE_TEST_SPEC §D의 D01~D06, R6 준비 문서의 미래 이벤트 확장 의향을 ACTIVE_DEPENDENCY로 복귀시켰다. 40종·구 지원 유물·구 초상화 기대값을 조항별로 제한했다. [작업별 조회](08_roadmap/TASK_CONTEXT_GUIDE.md) |
| CR-04 | 98개 링크의 출처 문서와 옛 대상의 쌍을 기존 대조표에 연결하고, 패키지 경로·버전·문서 ID·SHA-256을 비교했다. SOURCE_MAP 76행은 과거 파생 파일의 Git 판본과 현재 경로·해시를 함께 제공한다. [174행 판본 대조](CURRENT_REFERENCE_MAP.json) |
| CR-05 | 지정 원문의 문자열 보존 검사 12개와 별개로, 대화 이력을 받지 않은 독립 세션이 지정된 진입 순서에서 원문을 선택했다. 정답 파일 경로 미제공, 15/15 원문 도달. 단일 세션·저장소 조회 범위다. [검색 과정·답변·구판 처리](INDEPENDENT_SEARCH_REVIEW.md) |
| CR-06 | 기준 main의 회귀 검수 및 현행 승인 프로필 검사를 분리했다. 새 판본은 명시 경로로 선택한다. 별도 복제본에서 미등록 문서 거부(종료 1), 등록 후 승인 집합 46→47 통과(0), 보호 원문 변조 탐지(1)를 확인했다. 실제 프로필은 46개 승인·58개 고정 출처다. [현행 기준](CURRENT_KB_BASELINE.json) · [갱신 순서](KB_MAINTENANCE.md) |

## 재검수와 남은 참조

KB-CLEAN-T01~03, T05~12는 PASS, **T04는 FAIL**이다. 현재 참조 매핑과 원본 상대 링크의 상태는 별도로 기록한다. 새로 깨진 링크는 0건이다. [검수별 기계 증빙](CLEANUP_VALIDATION_RESULTS.json)

| 참조하는 파일의 상태 | 동일 저장소 바이트 | 외부 판본 식별 | 파일명 후보 | 미확인 | 과거 파생 해시 |
|---|---:|---:|---:|---:|---:|
| 현행·필수 의존 | 9 | 1 | 0 | 0 | 0 |
| 역사 | 19 | 9 | 11 | 49 | 76 |

외부 판본 10건은 원본 위치·기록 해시로 식별했다. 현재 외부 실물 검사는 NOT_RUN이다. 현행 의존 문서에서 인용한 루이 원본에는 가림 처리한 로컬 열람 경로도 있다. 이름만 맞는 후보 11건과 미확인 49건은 해결 대기다. 역사 SOURCE_MAP의 76행이 가리키는 현행 CURRENT_RULES 파일 6개는 과거 커밋 4a15cae에서 기록 해시와 일치하는 바이트를 모두 확인했다. SOURCE_MAP 원본은 유지한다.

UNRESOLVED 6개(표정 스키마 예시, 초상화 제안, 3단계 경계 제안, 프롤로그 bindings, 테마 토큰, 승무원 대화 초안)의 경로·분류·바이트는 de28927과 동일하다. 게임 원문, 이미지, 구현 반환 및 이전 FAIL/NOT_RUN은 그대로다. 총감독이 T04 잔여 사항과 적용 범위를 검토한 뒤 병합 여부를 결정한다.

## 1차 검토 기록 · de28927 시점

아래 파일 수·분류·후보 집계는 보완 전의 기록이다. 현행 판정은 위 재검수 표와 현재 JSON을 따른다.

**검토 요청**　총감독은 현행 조회 경로, 보존 분류, 미결 6개 파일 및 T04의 남은 참조 문제를 검토한다. 04-G 기획 승인과 REBOOT 04 구현 승인은 별도다.

| 구분 | 정리 전 | 정리 후 |
|---|---:|---:|
| 추적 파일 | 1,029 | 1,040 |
| 기존 파일의 내용 변경 | — | 11개 관리·검색 파일 |
| 신규 관리·검증 파일 | — | 11 |
| 이동 / 삭제 | — | 0 / 0 |

01_canon~10_asset_index의 경로를 유지했다. 현행 조회는 [빠른 색인](QUICK_INDEX.md)과 [작업별 원문](08_roadmap/TASK_CONTEXT_GUIDE.md), 과거 승인·원작·평가·반환은 [역사 색인](HISTORICAL_INDEX.md)에서 시작한다. [현재 단계](CURRENT_STATUS.md)와 [재개 지시서](08_roadmap/RESUME.md)는 현재 작업 한 건을 안내한다.

## 기준점과 복원 시험

정리 전 원격 main과 로컬 main이 `5a1f3faba221e1d50092f7cb8fd1e7030ef7fd00`에서 일치했고 작업 트리는 깨끗했다. 전체 이력 번들 `main.bundle`을 만들고 `git bundle verify` 후 별도 디렉터리에 `git clone -b main`으로 복원했다. 복원 HEAD 일치 및 `git fsck --full` 종료 코드 0 확인 후 `maintenance/knowledge-base-consolidation-04g`를 생성했다. 기준 트리의 상대 경로·크기·SHA-256·Git blob은 [전체 분류표](FILE_CLASSIFICATION_MANIFEST.csv)에 있다. 신규 파일의 기준 열은 비어 있다.

복구는 별도 체크아웃에서 `git show 5a1f3faba221e1d50092f7cb8fd1e7030ef7fd00:상대경로`로 원본 바이트를 추출해 분류표와 대조한다. 새 검토 커밋의 부모도 같은 기준점을 가리킨다. 원본 브랜치에서 되감기나 강제 푸시를 수행할 필요가 없다.

## 분류와 승인 연결

| 분류 | 파일 수 |
|---|---:|
| ACTIVE | 98 |
| ACTIVE_DEPENDENCY | 150 |
| HISTORICAL | 783 |
| SUPERSEDED | 3 |
| REDUNDANT | 0 |
| UNRESOLVED | 6 |

- 원작 위키의 같은 넘겨주기 본문은 페이지 ID와 제목이 다르다. 동일 해시 그룹에는 별도 출처·체크포인트도 포함된다. 분류표에 동일 바이트 경로를 전수 열거했고 독립 보존 가치가 없는 삭제 대상은 확정하지 않았다. 구 등록표 3건은 승인서가 당시 파일을 인용하므로 검색만 분리했다. [후보 검토 명세](PROPOSED_DELETION_MANIFEST.csv)
- 109종 유물마다 상세 카탈로그 행·최초 승인·항목별 오버레이·R6 L3 행·검수군·v0.4 행을 연결했다. 공통 비용·사건 순서는 R6-1·2, 개별 변경은 R6-3 이후의 명시 조항을 따른다. v0.4는 자산·L1 조회 기준이고 엔진 판정 완성본은 G3 범위다. [승인 연결표](ACTIVE_SOURCE_REGISTRY.json) · [대체·충돌 보고](SUPERSESSION_AND_CONFLICT_REPORT.md)
- 기존 카드 검색 287건에 교란 12개 원문 행과 별칭을 별도 유형으로 추가했다. MASTER_INDEX에는 과거 문서 ID와 원본 해시를 보존하고 파생 해시가 달라진 항목에는 이전 값도 남겼다. 표시 판본 584개, 아트 299항목, 정적 엔진 매핑 128쌍은 서로 다른 집계다. [카드 검색](04_cards/README.md)
- ASSETS 276행, 두 SOURCE_REGISTRY, 유물 109행과 별도 첨부 식별자를 대조했다. 접근 기록 408행 중 113행은 기준 트리에 같은 해시의 바이트가 있고, 295행은 색인만 확인했다. 동일 자산이 여러 출처에 등장할 수 있다. 별도 다운로드·제공 폴더에서 Relic.zip, 원본 PNG 109종, 독립 평가 첨부 3건, 카드 아트 패키지 및 MONITOR 전체 실행 반환을 확보하지 못했다. 이번 검수는 이미지 재해시·게임 실행을 포함하지 않는다. [외부 접근 대조표](EXTERNAL_ASSET_ACCESS.csv)
- 종전 FILES.txt는 937개 경로를 열거했다. 전체 추적 파일 기준으로 재생성했다. SOURCE_REGISTRY의 ZIP명·ASSETS의 location·PDF_PAGES의 PDF명은 외부 원본/패키지 식별자다. CONTENT_REGISTRY의 P01 등 ID와 당시 전달 상태는 해당 체크포인트 문맥에서 보존한다.

## KB 검수

`python3 -B tools/kb_validate.py`는 T04의 FAIL 때문에 1을 반환한다. [항목별 실행 증빙 및 12개 조회 기록](CLEANUP_VALIDATION_RESULTS.json)

| ID | 결과 | 확인 내용 |
|---|---|---|
| KB-CLEAN-T01 | **PASS** | 기준 tree의 경로·크기·Git blob·SHA-256 전수 대조. 변경 허용 진입 문서·색인 11개. |
| KB-CLEAN-T02 | **PASS** | 바이트 동일 35개 그룹을 전수 집계하고 등록표 세 번의 필드 차분을 확인. |
| KB-CLEAN-T03 | **PASS** | G0 46개 고정 blob 일치. v0.4 L1 109행과 R6-3 원문 + 후속 19행을 비교해 차이 0. 개별 원문/L3 행 존재 확인. |
| KB-CLEAN-T04 | **FAIL** | 보존 문서의 끊어진 Markdown 상대 링크 98건과 캐릭터 SOURCE_MAP의 이전 파생 해시 76행. 새로 생긴 끊어진 링크 0. |
| KB-CLEAN-T05 | **PASS** | 기존 1,416개 ID의 원본 경로·검색 키·locator·연결 필드 대조. 새 탐색 키와 중복 0. |
| KB-CLEAN-T06 | **PASS** | 카드 76/40/169, 생성 2, 교란 12, 표시 584, 패시브 24, 능력 12, 대사 294, 적 35. 유물 109개의 ID·명칭·파일명·해시 및 수량 분포 확인. |
| KB-CLEAN-T07 | **PASS** | 현행 두 상태의 경로 집합과 현행 레지스트리 일치. v0.1~0.3은 빠른 색인 밖에 보존. |
| KB-CLEAN-T08 | **PASS** | 구 등록표 3건의 기준 Git 객체에서 원본 해시 재계산. 보존 조치 3, 삭제 제안 0. |
| KB-CLEAN-T09 | **PASS** | 12개 질문에 현행 원문을 조회해 지정 문구·조항 위치 확인. 재개 조건과 G1 확인. |
| KB-CLEAN-T10 | **PASS** | 5개 색인을 메모리에서 재생성하고 파일 바이트 비교. 차이 0. |
| KB-CLEAN-T11 | **PASS** | 03.2 GIF 불일치 및 후속 별도 사본 대조, 메뉴 확대 NOT_RUN, ART-04 원본 FAIL과 보정 승인, G-OPEN 17건 보존. |
| KB-CLEAN-T12 | **PASS** | 승인·세계관·캐릭터·수치·게임 소스·이미지 변경 0. 추가 파일의 경로·종류 검사. |

## T04에 남은 참조 문제

98건 모두 기준 커밋 원문에 있던 링크다. 39건은 저장소 경로 후보, 10건은 외부 색인 후보, 49건은 직접 열 대상이 확인되지 않았다. 같은 파일명 후보는 동일 판본의 증거로 사용하지 않는다. 캐릭터 전열 색인의 기존 체크포인트 경로 37건은 후속 대조표로 연결했다. 캐릭터 SOURCE_MAP 6개에 기록된 CURRENT_RULES 파생 해시 76행은 현재 파일과 다르다. 검수 JSON은 해당 행과 기록값·현재값을 나란히 제공한다. 원래 승인·반환·추출 기록은 보존하고 현재 바이트의 해시는 전체 분류표 및 MASTER_INDEX에서 조회한다. [전열 경로 대조](09_development/KB_REVIEW_FOLLOWUP.md) · [옛 상대 경로 표](09_development/KB_V11_BUILD_REPORT.md)

## 새 세션의 조회 결과

| 질문 | 답변 | 실제 조회 원문·조항 | 오류 |
|---|---|---|---|
| 현재 작업 단계는? | 04-R 마감, 04-G 통합 구현 명세 G1 재개. | [현재 및 다음 단계](07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) · [§6](08_roadmap/REBOOT_04_G_ENTRY_AND_TRACEABILITY_DRAFT_V01.md) | 없음 |
| 승인 유물 수와 분류는? | 109종. 일반52/희귀35/특별22. 범용 개인36/공유20/직업20/캐릭터22/OPERATOR11. 개인 귀속89/파티 공유20. | [R6-E01](07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) | 없음 |
| M01의 전투당 발동 횟수는? | 최대 2회. 실제 할인과 사용 확정 시 소비. | [M01 직접 변경](07_approvals/REBOOT_04_R_R6_ACQUISITION_ECONOMY_APPROVED_V01.md) · [B01](08_roadmap/REBOOT_04_R_R6_INTEGRATION_DRAFT_V01.md) | 없음 |
| M03 명칭과 교란 유지 여부는? | 결계의 결정. 첫 턴 종료에 교란도 선택 가능. 휘발 우선 등 기존 강제 이동 규칙 유지. | [R6-D05 M03](07_approvals/REBOOT_04_R_R6_VISUAL_NAMES_AND_GROUP_MERGE_APPROVED_V01.md) · [M03](07_approvals/REBOOT_04_R_R6_DESCRIPTION_APPROVED_V01.md) | 없음 |
| P21 회복의 개전 HP 상한은? | 폐지. 생존 소유자가 승리 시 유효 최대 HP까지 최대 6 회복. | [P21](07_approvals/REBOOT_04_R_R6_DESCRIPTION_APPROVED_V01.md) | 없음 |
| W04의 최종 명칭은? | 순환하는 기맥. | [R6-D05 W04](07_approvals/REBOOT_04_R_R6_VISUAL_NAMES_AND_GROUP_MERGE_APPROVED_V01.md) | 없음 |
| AGENT 전용 유물 4종의 분류는? | AG01~04 모두 범용 개인. 개별 획득·편성 자격 유지. | [R6-D06](07_approvals/REBOOT_04_R_R6_VISUAL_NAMES_AND_GROUP_MERGE_APPROVED_V01.md) | 없음 |
| 승인 폰트 체계는? | Chakra Petch, D2Coding, IBM Plex Sans KR, Noto Serif KR. | [AUD-02 / FB-14](07_approvals/REBOOT_04_CONSISTENCY_AUDIT_APPROVED_V01.md) | 없음 |
| 카드 사용 조작은? | 클릭 대상 지정과 유효 단일 아군·적·자신 스프라이트 드롭 병행. 복합 선행 선택 유지. 광역·무대상 별도 드롭은 미결. | [G-DR02](07_approvals/REBOOT_04_G_CARD_DRAG_DROP_APPROVED_V01.md) | 없음 |
| 관통은 독립 피해 유형인가? | 아니다. 일반 공격 피해의 방어 무시 속성이다. | [총감독 추가 지시](07_approvals/REBOOT_04_F_F2_DAMAGE_DEFENSE_HEAL_APPROVED_V01.md) | 없음 |
| 현재 실제 구현 반환은? | REBOOT 03.2 MONITOR v1.2. | [현재 및 다음 단계](07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) · [실제 반환 보고서](09_development/returns/reboot03_2/AKASHA_REBOOT_03_2_IMPLEMENTATION_REPORT_MONITOR_V12.md) | 없음 |
| REBOOT 04 신규 구현·검수는 완료되었는가? | 구현 승인 별도, 신규 실제 구현·플레이테스트 NOT_RUN. | [현재 및 다음 단계](07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) | 없음 |

## 인계

총감독 검토 후 ChatGPT는 [G1 재개 지시서](08_roadmap/RESUME.md)에서 공통 전투 명세를 재개한다. G-OPEN-01~17, 실제 런타임 검수, 외부 원본 재대조, 파일 단위 UNRESOLVED는 열려 있다. [향후 관리 및 재생성 방법](KB_MAINTENANCE.md)

## 총감독 최종 승인 후속 · 2026-11-30 KST

공식 D06에서 사용하는 EV 계산(§1~3), 누적 소모전 지표(§5), 반복 실험·기록 방법(§6)을 현행 검수 경로에 직접 연결했다. EVS 원문의 수치와 당시 시험·구 구현 이력은 그대로 보존한다. [작업별 조회](08_roadmap/TASK_CONTEXT_GUIDE.md) · [조항별 적용표](CLAUSE_OVERLAYS.md)

첨부 `Relic.zip` 전송 요청은 실행 환경의 32 MiB 한도를 초과했다. 작업 디렉터리·공유 다운로드·라이브러리와 저장소 이력에서도 접근 가능한 ZIP 또는 개별 PNG를 찾지 못했다. 원본 이미지 승인서, 명칭·분류 승인서, 최종 통합 승인서 및 실물 감사 기록을 열람했다. 승인 등록표의 Git blob `843821a8c912e1f02ddcfd5c24eae8db9bdca087`를 확인했다. 아래는 이번 입력과 저장소 등록 검수의 결과이며, 당시 실물 감사 기록은 승인 원문에 남아 있다.

| 검수 | 상태 | 이번 검수 증빙 |
|---|---|---|
| RELIC-REPO-T01 | BLOCKED | 첨부 전송 한도. 입력 ZIP의 SHA-256 및 CRC 미확인 |
| RELIC-REPO-T02 | BLOCKED | 승인 CSV의 코드·ID·파일명은 확인. 입력 이미지와 비교 불가 |
| RELIC-REPO-T03 | BLOCKED | 입력 PNG 109종 SHA-256 비교 불가 |
| RELIC-REPO-T04 | BLOCKED | 해상도·RGBA·알파 실물 검사 불가 |
| RELIC-REPO-T05 | BLOCKED | 입력 내 누락·중복·추가 여부 검사 불가 |
| RELIC-REPO-T06 | BLOCKED | 예정 경로는 CSV에 있음. 실제 등록 0건 |
| RELIC-REPO-T07 | BLOCKED | 신규 등록 PNG의 Git 객체 없음 |
| RELIC-REPO-T08 | BLOCKED | 실제 등록 자산 0건. 현행 승인 자산 등록표 보류 |
| RELIC-REPO-T09 | PASS | e788294 이후 D06 조회 및 관리 파일만 변경. 승인 원문·기존 이미지·게임 소스 변경 0건 |
| RELIC-REPO-T10 | BLOCKED | 원격 신규 PNG 0건. 등록 후 무결성 검사 대기 |

KB-CLEAN은 11 PASS / 1 FAIL(T04)이며 새로 깨진 상대 링크는 0건이다. 독립 검색 15/15, 기존 UNRESOLVED 6개, 역사 참조와 실물 미검증 기록을 보존한다. 자산 등록의 선행 조건 미충족으로 PR #5 병합 보류. 실제 이미지 연결과 런타임 검수는 NOT_RUN이다. [검수 증빙](CLEANUP_VALIDATION_RESULTS.json) · [최종 재개 지시서](08_roadmap/RESUME.md)
