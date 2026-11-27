# AKASHA PROJECT — 먼빛의 항로

FAR LIGHT / Official Knowledge Base. 총감독 검토용 비공개 프로젝트 자료실.

| 찾을 것 | 시작점 |
|---|---|
| 새 창작 채팅 | [경량 안내](CORE_CONTEXT.md) · [재개 지시서](08_roadmap/RESUME.md) |
| 현재 승인·구현 경계 | [진행 상태](CURRENT_STATUS.md) |
| 위키·인물·승인 자료 검색 | [전체 문서 색인](MASTER_INDEX.md) · [기계 판독 색인](MASTER_INDEX.json) |
| 카드명·소유자·ID | [카드 색인](04_cards/README.md) |
| 원본 ZIP·이미지·개발 빌드 | [외부 자산 목록](10_asset_index/ASSETS.json) |
| 원본 보존·조회 검증·미결 | [v1.0 초기 구축](09_development/BUILD_REPORT.md) · [v1.1 접근성 검수](09_development/KB_V11_BUILD_REPORT.md) · [검토 후속 조치](09_development/KB_REVIEW_FOLLOWUP.md) |
| 생성된 전체 파일 | [저장소 파일 목록](10_asset_index/FILES.txt) |

GitHub에서 색인 분류를 연 뒤 브라우저 찾기로 제목·키워드를 검색한다. 로컬에서는 예를 들어 다음과 같이 찾는다.

~~~powershell
$index = Get-Content -Raw -Encoding utf8 MASTER_INDEX.json | ConvertFrom-Json
$index | Where-Object { $_.title -eq '번개의 창' -or $_.keywords -contains '칭허' } | Select-Object title,path,locator,approval
~~~

자산 목록의 location은 Downloads를 기준으로 표시한다. !/ 뒤는 원본 압축 파일 내부의 경로다. 외부 보관물에는 Git 복제본이 없으므로 색인의 derived_sha256이 null이다. 편집 안내는 자체 원본 해시가 없고 연결한 근거 문서 ID를 갖는다. 인용할 때 원고와 원본 경로는 보존한다.

[빠른 찾기](QUICK_INDEX.md) · [작업별 선택 열람](08_roadmap/TASK_CONTEXT_GUIDE.md)
