# 공식 Knowledge Base 정리 검토 보고 · 04-G G1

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
