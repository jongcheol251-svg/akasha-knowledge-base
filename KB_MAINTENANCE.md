# 승인 이후 KB 관리

1. 총감독의 승인 문서에서 결정 번호, 적용 범위, 원본 경로·blob과 검수군을 확인한다. 본문의 제안·미결·과거 상태는 독립적으로 추적한다.
2. FILE_CLASSIFICATION_MANIFEST.csv에 경로별 분류·근거를 갱신한다. 기준 SHA의 크기·해시·객체 열은 고정한다. 이후 추가 파일의 기준 열은 비운다.
3. 새 승인이 일부 조항만 바꾸면 원본은 ACTIVE_DEPENDENCY로 보존하고 후속 승인·변경 필드·유지 범위·검수군을 연결한다. 유물은 tools/kb_index.py의 항목별 승인 연결과 현재 등록표 지정을 함께 갱신한다. 다른 영역은 충돌 보고서 또는 기존 CLAUSE_HISTORY에 연결한다. 승인되지 않은 선택은 UNRESOLVED로 기록한다.
4. 완전히 대체된 판본은 SUPERSEDED, 원작·실제 반환·평가 기준선·실패 이력은 HISTORICAL로 보존한다. 해시가 같은 사본도 출처·문서 ID·경로 또는 복구 역할이 다르면 그대로 보존한다.
5. CURRENT_STATUS에는 현재 기획 / 실제 실행 / 미결 / 다음 작업 한 벌만 둔다. RESUME에는 다음 작업의 진입 조건과 원문을 둔다. 이전 본문은 기준 커밋에서 조회한다.
6. 새 세션은 AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX 순으로 시작한다. 현행 레지스트리에서 승인서와 상세 조항을 함께 열고, 역사 검색은 HISTORICAL_INDEX에서 시작한다.
7. 자료 이동·삭제 전 basename·상대경로·문서 ID·blob·SHA-256을 승인서, MD, JSON, CSV, TSV, FILES와 외부 자산 색인에서 조사한다. 독자 정보·참조·대체 경로·복원 시험 결과를 후보 명세에 기록한다. 삭제와 main 병합은 총감독 검토를 거친다.
8. 저장소 루트에서 `python3 -B tools/kb_index.py --write`로 두 MD 색인, MASTER_INDEX.json, ACTIVE_SOURCE_REGISTRY.json, FILES.txt를 재생성한다. 문서 ID와 원문 검색 키를 유지한다. 신규 KB-NAV 키는 탐색 전용이다.
9. 승인 갱신 시와 정기 자료 점검 시 `python3 -B tools/kb_index.py`, `python3 -B tools/kb_validate.py`를 실행한다. 기본 모드는 읽기 전용이다. 검증 결과는 표준 출력의 JSON과 종료 코드로 확인한다. 결과 변경의 사유를 기록하고 기존 실패 기록을 보존한다.
10. 별도 엔진 실행·실물 검증에는 실제 반환, 입력 파일과 해시가 필요하다. KB 검수는 구현 승인·런타임 검수와 별도로 보고한다.
