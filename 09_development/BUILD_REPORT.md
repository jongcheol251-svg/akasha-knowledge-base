# 지식베이스 구축·검수 보고서

## 구축 범위와 판정

비공개 GitHub 저장소에 대한 읽기·쓰기 권한을 확인하고 main의 초기 커밋에서 knowledge-base-initialization을 분기했다. 이 자료실은 총감독 검토용이다. 게임 실행 및 밸런스 시험은 이번에 수행하지 않았다. MONITOR 보고서의 테스트 수치는 반환 당시 기록이다.

지정된 두 v1.5 파일은 제시된 핵심 폴더 바로 아래가 아니라 같은 폴더의 1.3 체크포인트 하위에서 찾았다. 재구성에 필요한 MONITOR 스크린샷과 나머지 반환물은 인수인계/26.11.26/3에서 찾았다. v1.5 단일 ZIP은 제공되지 않았다. v1.5의 문서 2개로 전달된 승인 범위를 보존했다. 인수인계 폴더의 선행 패키지와 중복 사본도 내용 해시와 함께 보관 위치를 기록했다.

## 원본 무결성

- v1.2 매니페스트 280개 원소의 경로·크기·SHA-256 일치
- v1.3 매니페스트 322개 원소의 경로·크기·SHA-256 일치
- v1.4 매니페스트 340개 원소의 경로·크기·SHA-256 일치
- MONITOR 반환물 7개가 반환 무결성 JSON의 기대값과 일치. 무결성 JSON 자체도 v1.4와 바이트 일치.
- 6인 표정 레지스트리의 42개 PNG를 개별 ZIP 멤버와 SHA-256 대조.

기존 v1.4 RETURN_VERIFICATION 기록에서 MONITOR 미리보기 GIF의 당시 사본은 기대값과 달랐다. 이번에 별도 반환 폴더에서 확인한 원본은 기대값 c37e48e0e22b3fcc9fc4913a3302842dbc2ac58655f70eed601c84e940e6e46b와 일치한다. 두 기록의 검사 대상이 다르므로 과거 검증 문서는 그대로 보존했다. 외부 원본·ZIP은 로컬에서 읽기만 했다. 보관 목록은 Downloads를 기준으로 읽으며 !/ 뒤는 ZIP 내부 경로다.

## 대표 조회 결과

| 항목 | 원본에서 확인한 내용 | 근거 |
|---|---|---|
| 루이 · 번개의 창 | 기본 비용 1, 피해 6·지원 +3·전투 볼트 피해 3. 강화 비용 1, 피해 8·지원 +4·전투 볼트 피해 4. | [KB-CARD-louis-3450840f5f1e](../02_characters/louis/LOUIS_V05_DATA.json) /cards/0 |
| 충전 모드 | 충전량 없음. 비활성·전투·지원·동시 활성. | [§06-1](../07_approvals/REBOOT_04_B_TACTICAL_UI_APPROVED_V03.md) |
| 백하 | 소드캐리어 3개. 청명검은 이번 전투에서 사용한 참의 누적 개수. | [§06-6](../07_approvals/REBOOT_04_B_TACTICAL_UI_APPROVED_V03.md) |
| 칭허 | 귀 황국 · 닝싱(寧興) 항성계 | [세 시작 행성](../01_canon/AKASHA_MASTER_CANON.md) |
| 턴 종료 확인창 | “아직 순발력이 남아있는 동료가 있습니다.” / 턴 종료 · 취소 / “환경설정에서 해당 알림이 더 이상 등장하지 않게 할 수 있습니다.” | [§05-3](../07_approvals/REBOOT_04_B_TACTICAL_UI_APPROVED_V03.md) |
| 재개 위치 | 실행 기준 03.2 MONITOR v1.2. 기획 4-B 승인 → 4-C 카드 디자인 → 4-D 동료 → 4-E 오퍼레이터 → 4-F 미결 규칙 → 4-G 통합 명세. | [§5–8](../08_roadmap/HANDOFF_V15_REBOOT_04_C.md) |

## 변환과 자료 접근

위키 548개 항목(본문 342, 넘겨주기 206)의 revision text를 UTF-8로 기록했다. 원래 제목·page ID·revision ID·redirect 대상은 색인에, 위키 링크와 마크업은 본문에 있다. 문서 이름의 숫자는 원래 page ID다. 편집자 계정 메타데이터가 있는 XML 원본은 원본 마스터 ZIP 안에서 열 수 있다.

세계관 PDF 11종의 페이지별 텍스트를 만들었다. 69쪽에 원본 파일명·페이지 표지를 붙였다. 이미지와 도표, 열 배치, 글꼴, 읽기 순서는 텍스트로 재현되지 않을 수 있다. PDF_PAGES.json에는 PDF별 페이지 수, 페이지별 이미지 객체 수, 빈 텍스트 페이지를 기록했다. 이미지 객체 수는 표의 개수나 시각 검수 결과가 아니다. TRPG 시트 원본은 체크포인트에서 조회하며 참가자 정보가 있는 시트 전문은 업로드 대상에서 제외했다.

동료 169종과 생성 전용 2종은 소유자와 원본 JSON Pointer로, 주인공 76종과 공용 40종은 설계표 행과 원문 식별자로 연결했다. 동료 JSON의 효과는 원본 바이트 그대로다. 개발 전용 빌드, 게임 소스 ZIP, 이미지와 GIF는 자산 색인으로 찾는다. 승인 원문의 옛 상대 경로는 checkpoint_path를 키로 조회한다. 원본에 적힌 외부·역사적 링크의 도착 여부 전체를 검증한 것은 아니다.

## 총감독 판단이 필요한 항목

- 4-A 원문에 축전기 160/185와 심해의 지휘자 파쇄자 6/8·8/11 대 5/7·7/10의 선행 판본 충돌이 있다. 이번 색인에서 어느 수치도 채택하지 않았다.
- Q10 동료·공용·유물 적격, Q11 영구 스타팅 강화, Q12 KO·부활 경계, 추가 통신의 우선순위, 정식 영입·배치 조건은 해당 미결 기록을 참조한다. 구 OPEN_ITEMS의 후열 미작성 표기는 후속 승인 자료로 대체되었다.
- 26.11.24의 에버라이트 프롤로그와 리부트 프롤로그는 별개의 자료다. 구 프롤로그를 현행 프롤로그로 승격하지 않았다. 원고 자체와 공개·구현 승인은 각각 확인한다.
- PDF 시각 정보와 원작자·참가자 정보가 있는 원본은 로컬 보관 위치에서 조회한다. 플레이어 공개 여부가 확인되지 않은 항목은 승인 대기로 표시했다.
- 자동 검사에서 자격증명 형식, 연락처, 개인 경로 및 참가자 식별자를 확인했다. 사람 이름이나 모든 형태의 개인정보를 자동으로 판별할 수는 없다. 다음 항목의 전문 또는 파생물은 로컬 보관으로 제한했다.

- 00_management/approved_directives/AKASHA_FAR_LIGHT_CODEX_HANDOFF_2026-11-27.md
- 02_characters/CHARACTER_BIBLE.md
- 02_characters/baekha/original_TRPG_sheet.pages.txt
- 02_characters/borden/original_TRPG_sheet.pages.txt
- 02_characters/louis/LOUIS_V05_APPROVED.md
- 02_characters/louis/original_TRPG_sheet.pages.txt
- 02_characters/risha/original_TRPG_sheet.pages.txt
- 02_characters/rubelia/original_TRPG_sheet.pages.txt
- 02_characters/sirius/original_TRPG_sheet.pages.txt
- 06_codex/original/AKASHA_REBOOT_00_AUDIT_REPORT.md
- 06_codex/original/AKASHA_REBOOT_00_INTEGRITY.json
- 06_codex/returns/reboot03/AKASHA_REBOOT_03_IMPLEMENTATION_REPORT.md
- 06_codex/returns/reboot03_title/AKASHA_REBOOT_03_IMPLEMENTATION_REPORT_TITLE_V10.md

- [미결 원문](../07_approvals/PHASE_D_4A_INITIAL_REVIEW.md) · KB-f1fc68c5da72c17d
- [후속 승인 판단 기준](../07_approvals/REBOOT_04_B_TACTICAL_UI_APPROVED_V03.md) · KB-0e6721e15cc1b4d5

## 색인 검증

문서 ID와 카드 검색 ID의 고유성, 원본 출처에 지정한 ZIP 멤버 또는 파일의 SHA-256, 모든 색인 경로와 보완·대체 문서 ID를 확인했다. 기본 285종과 생성 전용 2종의 검색 위치에서 원래 카드명을 다시 읽었다. 위키 본문은 XML revision text와 바이트 단위로 대조했다. 생성 안내와 색인의 로컬 링크를 검사하고, Git 반영 대상 텍스트의 UTF-8 해독과 민감정보 패턴 검사를 수행했다.

동일 SHA-256을 가진 서로 다른 보관 위치는 [중복 자료 목록](../10_asset_index/DUPLICATES.json)에 모았다. 26.11.24의 AKASHA_CODEX_00_AUDIT_REQUEST.md는 확장자와 달리 ZIP 시그니처가 있는 보관물이라 텍스트 원고로 변환하지 않았다.
