# 승인 유물 PNG 109종 저장소 등록 보고서 v0.1

2026-11-30 KST · 《먼빛의 항로 — FAR LIGHT》

지정 로컬 폴더에서 승인 PNG 109장을 확보해 `assets/relics/`의 승인 경로에 일반 Git 바이너리로 등록했다. 누락·추가·중복·부가 파일은 0건이다. 총 41,203,135 bytes이며 가장 큰 PNG는 688,382 bytes다. 원본과 Git blob 모두 109종의 승인 SHA-256과 일치한다. 모든 PNG는 1024×1024 RGBA이며 실제 투명 알파를 포함한다.

- 기준 main `4611b44fbc988f8ce40f4f97a568dae206249616`
- 원본 및 등록표 커밋 `c9dc951b71b105d3db11376007a51509d178c51c`
- 승인 등록표 v0.4 blob `843821a8c912e1f02ddcfd5c24eae8db9bdca087`
- [승인 v0.4 정의 및 판정](../../08_roadmap/REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv) · [실물 PNG 경로·SHA-256·Git blob](../../10_asset_index/RELIC_ASSET_MANIFEST_V01.csv)
- [현행 KB 기준](../../CURRENT_KB_BASELINE.json) · [현행 유물별 출처와 PNG 경로](../../ACTIVE_SOURCE_REGISTRY.json) · [외부 자산 접근 이력 및 등록 후속 기록](../../EXTERNAL_ASSET_ACCESS.csv)

## 검수

[검수 결과 JSON](../../10_asset_index/RELIC_ASSET_REPOSITORY_VALIDATION_V01.json)

| 검수 ID | 결과 | 확인 내용 |
| --- | --- | --- |
| RELIC-REPO-T01 | PASS | 로컬 폴더 및 파일 목록 확인. PNG 109장, 부가 파일 0개 |
| RELIC-REPO-T02 | PASS | 승인 v0.4와 파일명·코드·정의 ID 109개 일대일 대응 |
| RELIC-REPO-T03 | PASS | 로컬 PNG 109개 SHA-256 전수 일치 |
| RELIC-REPO-T04 | PASS | 109개 PNG 정상 디코딩. 1024×1024 RGBA, 알파 최솟값 0·최댓값 255 |
| RELIC-REPO-T05 | PASS | 누락·추가·중복·대소문자 충돌·링크 0건 |
| RELIC-REPO-T06 | PASS | 승인 경로 109개와 작업 트리·Git tree 일치 |
| RELIC-REPO-T07 | PASS | 일반 Git blob 109개 바이트·SHA-256 일치 |
| RELIC-REPO-T08 | PASS | 현행 색인 재생성 및 드리프트 0건. 승인 매핑과 PNG 109종을 연결 |
| RELIC-REPO-T09 | PASS | 기준 main 대비 승인 원문·원고·게임 소스·기존 자산 변경 0건. 삭제·이름 변경 0건 |
| RELIC-REPO-T10 | PASS | 별도 Git 저장소에서 원격 작업 브랜치를 fetch. 승인 경로 109개 및 실제 Git blob SHA-256 109개 일치 |

현행 KB 검증은 PASS다. 생성 색인 드리프트 0건, 승인 경로 46건, 보호 blob 168건, 미결 ID 17건을 확인했다. 기준 main 대비 변경은 새 파일 113개와 관리 파일 12개에 한정된다. 기존 승인 문서·원고·게임 소스·자산 및 역사적 ASSETS.json의 변경은 0건이다.

과거 Relic.zip의 SHA-256은 출처 식별 정보로 보존했다. 이번 입력의 ZIP 해시 및 CRC 재검사는 NOT_RUN이다. PR #5의 고정 회귀 검증 코드 및 T04 FAIL 이력은 보존했다.

## 검토와 이관

별도 Git 저장소에서 GitHub 작업 브랜치 커밋 `8c4187608a9921d7af1b21b72ba923c2091fdd0e`을 가져와 PNG 109장의 Git blob 바이트를 전수 검증했다. 병합 상태는 미병합이다. [PR #6](https://github.com/jongcheol251-svg/akasha-knowledge-base/pull/6) · [작업 브랜치 커밋 목록](https://github.com/jongcheol251-svg/akasha-knowledge-base/pull/6/commits)

R6-ART06/07의 원본 등록 및 저장소 경로 검증을 수행했다. 실제 유물 연결·희귀도 프레임·표시·효과·런타임 검수는 NOT_RUN이다. 실행 기준은 REBOOT 03.2 MONITOR v1.2이며, 04-G는 G1 공통 전투 엔진 통합 명세에서 재개한다. 총감독과 ChatGPT의 PR 검토 및 별도 구현 승인이 남아 있다.
