# 승인 이후 KB 관리

1. 총감독의 승인 문서에서 결정 번호, 적용 범위, 원본 경로·blob과 검수군을 확인한다. 본문의 제안·미결·과거 상태는 독립적으로 추적한다.
2. FILE_CLASSIFICATION_MANIFEST.csv에 경로별 분류·근거를 갱신한다. 기준 SHA의 크기·해시·객체 열은 고정한다. 이후 추가 파일의 기준 열은 비운다.
3. 새 승인이 일부 조항만 바꾸면 원본은 ACTIVE_DEPENDENCY로 보존하고 후속 승인·변경 필드·유지 범위·검수군을 연결한다. 유물은 tools/kb_index.py의 항목별 승인 연결과 현재 등록표 지정을 함께 갱신한다. 다른 영역은 충돌 보고서 또는 기존 CLAUSE_HISTORY에 연결한다. 승인되지 않은 선택은 UNRESOLVED로 기록한다.
4. 완전히 대체된 판본은 SUPERSEDED, 원작·실제 반환·평가 기준선·실패 이력은 HISTORICAL로 보존한다. 해시가 같은 사본도 출처·문서 ID·경로 또는 복구 역할이 다르면 그대로 보존한다.
5. CURRENT_STATUS에는 현재 기획 / 실제 실행 / 미결 / 다음 작업 한 벌만 둔다. RESUME에는 다음 작업의 진입 조건과 원문을 둔다. 이전 본문은 기준 커밋에서 조회한다.
6. 새 세션은 AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX 순으로 시작한다. 현행 레지스트리에서 승인서와 상세 조항을 함께 열고, 역사 검색은 HISTORICAL_INDEX에서 시작한다.
7. 자료 이동·삭제 전 basename·상대경로·문서 ID·blob·SHA-256을 승인서, MD, JSON, CSV, TSV, FILES와 외부 자산 색인에서 조사한다. 독자 정보·참조·대체 경로·복원 시험 결과를 후보 명세에 기록한다. 삭제와 main 병합은 총감독 검토를 거친다.
8. 저장소 루트에서 `python3 -B tools/kb_index.py --write`로 두 MD 색인, MASTER_INDEX.json, ACTIVE_SOURCE_REGISTRY.json, FILES.txt를 재생성한다. 문서 ID와 원문 검색 키를 유지한다. 신규 KB-NAV 키는 탐색 전용이다.
9. 승인 갱신 시와 정기 자료 점검 시 `python3 -B tools/kb_index.py`, `python3 -B tools/kb_validate.py`를 실행한다. 기본 모드는 읽기 전용이다. JSON의 `errors`와 종료 코드로 결과를 확인한다. 현행 승인·보호 원본과 색인, 현행 재개 단계, Git 추적 파일의 분류, 새 상대경로 오류, 출처 판본 및 자산 해시를 검사한다.
10. 별도 엔진 실행·실물 검증에는 실제 반환, 입력 파일과 해시가 필요하다. KB 검수는 구현 승인·런타임 검수와 별도로 보고한다.

## 고정 회귀와 현행 승인 기준

**역사 기준**　정리 PR의 검토 커밋 `e788294d0c2b3e7fd08e9eae4b630d5f2a548d3b`를 별도 작업 트리에서 열고 그 판본의 `python3 -B tools/kb_validate.py`를 실행한다. 이 고정 검수는 원본 tree `5a1f3faba221e1d50092f7cb8fd1e7030ef7fd00`와 당시 G1 진입 자료를 비교한다. 기대 결과는 11 PASS와 T04 FAIL이다. [당시 검증 기록](CLEANUP_VALIDATION_RESULTS.json) · [독립 검색 검수](INDEPENDENT_SEARCH_REVIEW.md)

**현행 기준**　`CURRENT_KB_BASELINE.json`은 원문 커밋, 승인 경로 집합, 각 문서의 Git blob, 선택된 원문 판본, 수량과 미결 ID를 고정한다. 일상 검사는 `python3 -B tools/kb_current.py`로 실행한다. 현행 출처는 명시 경로로 선택하므로 구판과 신판이 동시에 존재할 수 있다.

**EN 작업 문서**　`08_roadmap/enemy_content/` 아래 파일을 Git에 추가할 때 그 폴더의 `EN_FILE_CLASSIFICATION.csv`에도 상대경로를 등록한다. 현행 검사는 EN 분류표와 본편 분류표를 각각 Git 추적 목록과 대조한다. EN 문서 ID의 중복과 기존 단계별 스냅샷의 고정 Git blob을 함께 검사한다. EN의 기록·초안은 별도 승인 절차를 거쳐 본편 출처에 반영한다.

**승인 갱신 순서**

1. 새 문서는 고유한 새 경로에 등록하고 현행/의존/역사 상태와 사유를 분류표에 쓴다. 승인 문서·조항·영향 범위·검수 근거를 연결한 뒤 소스 커밋을 만든다. 기존 승인 원문과 이전 고정 blob을 보존한다.
2. 별도 관리 커밋에서 source_commit을 그 원문 커밋으로 지정하고 previous_approved_profile_commit에 직전 검토 승인된 프로필 커밋을 기록한다. 보호 목록은 누적한다. 새 blob은 `git rev-parse <원문커밋>:<상대경로>`로 확인한다. 단순 관리 문서 추가에는 승인 수량 변경이 필요하지 않다.
3. 바뀐 영역만 승인 경로 집합, 선택 판본, 기대 수량·미결 ID, CLAUSE_OVERLAYS와 항목별 연결 규칙에 반영한다. 비교 대상으로 빠진 구 승인도 protected_blobs에 유지한다. 필요하면 새 도메인의 집계 검사와 명시 근거를 추가한다.
4. 새 파일을 stage하고 색인 재생성 후 현행 검사를 실행한다. 미등록 파일, 보호된 원문 변조, 선택 판본과 승인 집합 불일치, 기대값·색인 차이는 검토 대상으로 반환한다. 총감독은 프로필 차분과 새 승인서의 근거를 대조한다. 같은 작업 트리에서 바꾼 데이터와 기대값의 일치만으로 승인을 부여하지 않는다.

상대경로 대조표는 `python3 -B tools/kb_validate.py --references`로 표준 출력에 재생성한다. 검토 커밋에 기록된 기존 경로는 원문을 보존하며, 새로운 누락은 검증 오류로 처리한다. [현행 전투 문서의 참조 경로](08_roadmap/TASK_CONTEXT_GUIDE.md#전투-문서의-이전-참조-경로)를 통해 복구된 원문과 열람본을 확인한다. SOURCE_MAP의 이전 해시는 해당 Git 판본에서 대조하고 현재 파생 문서 해시를 함께 기록한다. 외부 색인에서 식별한 판본의 실물 상태는 별도 검수 기록을 따른다.
