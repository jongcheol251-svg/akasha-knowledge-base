# FAR LIGHT — EN 적 콘텐츠 기획 작업 홈

- 공식 작업 브랜치: `planning/enemy-content-en` / 본편과 분리된 기획 문서 관리.
- 최신 진행 상태는 [진행 체크포인트](EN_PROGRESS_CHECKPOINT_V01.md)의 마지막 절, 최신 main/EN HEAD 및 직접 승인 확인. 이 README는 상태 중복 원본이 아니라 탐색 진입점.

| 영역 | 진입점 | 역할 |
|---|---|---|
| 작업 기준 | [최초 지시 복구](EN_INITIAL_DIRECTOR_INSTRUCTIONS_RECOVERED.txt) · [인수인계](EN_CHATGPT_HANDOFF_V01.md) | 원문 및 역사 기록(최신 오버레이 우선) |
| EN-0 | [감사 단계별 색인](EN-0/README.md) · [스냅샷 목록 JSON](EN-0/DOCUMENT_MANIFEST_V01.json) | A~H 원본 15개를 단계별 조회 |
| EN-1 | [행성별 기획 홈](EN-1/README.md) · [스냅샷 목록 JSON](EN-1/DOCUMENT_MANIFEST_V01.json) | A~D 연구 자료 5개 + 역사 워크시트 1개 |
| EN-2 | [기존 적 재설계 홈](EN-2/README.md) | 일반·엘리트·보스·권속 및 종합 검토 |
| EN-3 | [기존 기믹 개선 홈](EN-3/README.md) | 일반·엘리트·보스·권속 및 통합 검토 |
| 이후 EN-4~10 | [단계 및 재개](EN_PROGRESS_CHECKPOINT_V01.md) | 개별 정체·기믹, 신규 적, 조우, 외형, 최종 승인 |

## 관리 원칙
- 신규 EN 파일을 추가할 때 [EN 분류표](EN_FILE_CLASSIFICATION.csv)에 폴더 기준 상대경로를 등록한다. NAVIGATION은 진입·재개 문서, SNAPSHOT은 당시 경로와 blob 목록, RESEARCH는 검토 자료, DIRECTOR_RECORD는 직접 지시와 제안 기록, HISTORICAL은 이전 원문과 판본이다. 분류는 개별 기획의 승인 상태를 부여하지 않는다.
- 기존 EN-0 및 초기 워크시트의 상대경로와 blob은 보존. 신규 단계 산출물만 단계 폴더에 배치. 문서 ID/파일명 중복 및 본문 복제 금지.
- 관리 스냅샷에는 당시 commit/blob·경로·상태를 고정; 움직이는 진행 체크포인트와 구별. 이전 승인/기록을 덮지 않고 최신 적용 조항을 체크포인트에 추가한다.
- 현행 표시명 에이전트(AGENT)/오퍼레이터(OPERATOR). 권속 자유 수량, 일반27/엘리트9/보스15 계획. 개별 기믹/수치/배치 승인 대기, 실제 검수 NOT_RUN.
- 총감독 승인, ChatGPT 기획, Codex 기술/KB 관리. 본편 main, 루트 승인 레지스트리·색인·코드·자산은 변경하지 않는다. [KB 유지관리](../../KB_MAINTENANCE.md) §7~10에 따른 전체 참조/SHA-256/색인 검증은 기술 단계로 이관.
