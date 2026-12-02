# AKASHA PROJECT — REBOOT 04 실제 구현 지시서 v0.1

《먼빛의 항로 — FAR LIGHT》 · 머나먼 별을 향하여 · 2026-12-02 KST

## 1. 착수 승인 및 실행 범위

동봉 `REBOOT_04_G_G8_FINAL_IMPLEMENTATION_APPROVED_V01.md`에 총감독 직접 승인 3건과 PR #13 병합 확인을 기록했다. G0~G8 기획은 마감되었고 W01~W11 실제 구현, 빌드 및 검증은 승인되었다. 이 문서는 기존 G8 초안의 승인 상태 및 작업 개시를 연결하는 실행 오버레이이며 별도의 신규 게임 효과나 설계를 추가하지 않는다. 기존 상세 명세, 원문, 승인 조항과 추적표를 그대로 적용한다.

REBOOT 04는 승인된 전투 시스템 및 결과/정산 인터페이스까지다. REBOOT 05 실제 캠페인·경제 정산 및 REBOOT 06 후속 확장은 기존 순서와 별도 승인 범위를 지킨다. 실제 구현 지시이지 사전 분석의 반복 요청이 아니다. 승인된 작업 단위는 선행 조건을 충족하면 진행한다. 불필요한 재승인 요청은 하지 않는다. 새로운 설계·정책 변경이 필요하거나 안전한 구현이 차단될 경우만 근거·영향·재현·선택지를 제시해 총감독 결정을 요청한다. 차단된 영역과 독립 영역을 구분한다.

## 2. 고정 출처

기준 저장소 `jongcheol251-svg/akasha-knowledge-base`; 승인 병합 main `f210de5ec8c2a8bdf9d882ef7a189f35e2643b80`. 아래 문서의 원문을 해당 commit에서 다시 열고 Git blob을 검증한다. 패키지는 승인/지시/체크포인트만 포함하며 기존 KB 원문·매핑표의 사본 또는 바이너리를 재포장하지 않는다. 저장소와 로컬 확보 원본을 직접 사용한다.

| 경로 | Git blob |
|---|---|
| CORE_CONTEXT.md | 5683546c3d3343e64c6f7b5905ae7808c5599040 |
| CURRENT_STATUS.md | c65689571986ef2d626b87347a232cfbe12311de |
| 08_roadmap/RESUME.md | 721a1046bf951061909d5160b2e990e247e556ad |
| 07_approvals/REBOOT_04_G_G8_DIRECTOR_FONT_SCOPE_APPROVED_V01.md | 5001b3c0a14f49449c6d97ac84472632c4a3a56d |
| 09_development/returns/reboot04_g8/G8_CODEX_IMPLEMENTATION_SPEC_DRAFT_V01.md | 11c1aa8ad3343ca439d811dea9de25a3b6278e1e |
| 09_development/returns/reboot04_g8/G8_IMPLEMENTATION_WORKSTREAM_MAP_V01.csv | f37d4c009bd5c665eb7d1653485368d4e39bdb98 |
| 09_development/returns/reboot04_g8/G8_REQUIREMENT_TRACE_MATRIX_V01.csv | 0286a681a7a3c284208e6bc6860c74ebffe49080 |
| 09_development/returns/reboot04_g8/G8_REGRESSION_TRACE_MATRIX_V01.csv | 4b1fad730fdd4f26c244ceb90fd10378a230dcff |
| 09_development/returns/reboot04_g8/G8_BLOCKERS_AND_DEFERRED_ITEMS_V01.csv | 66381dbdc5286c27490d7b439af71e79a83f642d |
| 09_development/returns/reboot04_g8/G8_ASSET_AND_RELEASE_READINESS_V01.csv | d160794e5bb3217c90658e7afd124dc7d20374b6 |
| 09_development/returns/reboot04_g8/G8_SOURCE_COVERAGE_MATRIX_V01.csv | 3e1b9ab7fdc7a12f48d1710d7afb30570fae547e |
| 09_development/returns/reboot04_g8/G8_DATA_ID_AND_INTERFACE_CONTRACT_V01.md | 74aec32634afda89ae33944e5bdf4d5e92da8754 |
| 09_development/returns/reboot04_g8/G7_KB_REGISTRATION_VALIDATION_V01.json | 9ebd91c677aaa2e3bc978b9eb8c8d72b6816fb6d |

AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE → CLAUSE_OVERLAYS → KB_MAINTENANCE 순으로 읽고 원문별 최신 명시 변경을 적용한다. 승인·기술 제안·역사·비교 후보를 구별한다. 요구사항 2,762행, 회귀 추적 803행은 추적 행 수이며 신규 실행 통과 수가 아니다. G0~G7의 상세 명세 및 각 반환 전체는 위 원문에 연결되어 있다.

실행 기준 MONITOR v1.2 소스 ZIP SHA-256 `d947ed0d5b416e71d350782c94954226024428e245157f2bd9a0a0cdd0df9f32`; 오프라인 HTML SHA-256 `4845f12a520410d69b5363e40436430ee97fd7beadd02a54c1098ea45fef8b27`. W01에서 ZIP 222 구성원, 승인 프롤로그 및 보조 manifest 5개 미포함/README 해시 차이와 빌드 재현 여부를 재확인한다. 과거 원본과 사용자 파일은 수정하지 않는다. 원본 부재가 실제 구현에 영향을 주면 해당 경로/기대 해시/영향을 명시한다.

## 3. 실행 순서 및 검수

작업 단위의 정확한 선행 조건, 변경 허용 범위, 보호 대상, 완료 조건, 검수 ID는 고정 W01~W11 CSV를 따른다. 아래는 실행 연결 요약이며 원본을 대체하지 않는다.

| 단위 | 실행 범위 | 핵심 완료 확인 |
|---|---|---|
| W01 | 기준 복구·규칙·ID·격리 작업 환경 | 기준 해시, 재현 가능한 소스, 규칙세트 및 구 저장 분리 |
| W02 | 공통 비용·피해·상태·반응·KO·정산 사건 | G1 승인 경계 및 적 고유 예외, 순서, 피해 전담 |
| W03 | 독립 RNG·선택·거래·저장 기반 | W02와 동기 설계, 4영역+표현 독립, 4096 누적, 멱등, 필수 선택 복원 |
| W04 | 카드299/584, 패시브24, 스타터45/82, 주인공·동료 기믹 및 적 | 실제 효과/판본/대상/인스턴스 및 자격 검수, ID 충돌/미지정 분리 |
| W05 | 신 유물109/145, 획득/지참/밴/보상·개별 선택 | 구40 분리, S05 최소0, S06/S18 부모·자식 거래 및 각 효과 원문 |
| W06 | 편성17, 지원12, 통신294/19 우선순위 | OP11 및 소진 구별, 실제 출처·전술 로그, 귀환 통신 종료 |
| W07 | 공용 선택/입력, 2×2 AGENT/OPERATOR, 15슬롯/10위젯 | 클릭·단일·공용 드롭, 어검방진 수량→아군, 잠금·취소·재검사, PC/터치/키보드 |
| W08 | 승인 자산·기본 표현·적 공간 | 카드299/유물109/포트레잇126/UI7 원본 검증, 적 정사각 수용, 판정·표현 독립 |
| W09 | 공식 서체4종 적용 | G6-PLAN-05 필수 PASS, 실제 글리프/굵기/오프라인/라이선스 |
| W10 | 저장·복원·적 재생·통신 종료 실측 | G7-T01~12, 260 구 fixture, 11슬롯·용량·오류·동시 탭, 정산 중복 방지 |
| W11 | 통합 빌드·회귀 및 릴리스 후보 | 전체 필수 범위 검수, 웹/오프라인·모바일·200% 확대, 실제 증빙과 별도 릴리스 승인 |

W02/W03의 인터페이스는 초기부터 동기 설계한다. 단계별 검수를 실행하고 해당 실패와 의존 영역을 표시한다. W09는 후속 선택적 장식이 아니라 완료 필수이며 W11에서 누락되면 완료 판정 불가. 기존 효과·수치·원고·자산 원본의 임의 변경 금지. 구 ID/표시명만 보고 자동 병합하지 않는다. 기술 식별자·스키마의 구체적 설계는 승인된 의미와 보호 경계 안에서 진행한다.

## 4. 특별 필수 및 미결

- 서체: 확보된 Chakra Petch v1.000 400/700, IBM Plex Sans KR v1.001 400/600, D2Coding 1.4.0 400/700, Noto Serif KR v2.003-H1 가변(장 제목600/독백500) 원본 TTF7 및 OFL4의 실제 파일·출처·SHA를 G8 검증 JSON/자산표와 대조한다. 승인 역할/굵기를 그대로 실장. 자체 웹 배포와 단일 HTML 오프라인 내장, 외부망 의존0, 글리프·한자·한글·기호·가독성 실제 확인, 라이선스 전문 및 저작권 고지. 파생본을 쓸 경우 원본 별도 보존·생성법·해시·OFL 준수 확인. 기존 MONITOR Pretendard 역사 산출물 보존. 필수 검수 G6-PLAN-05 미통과 시 REBOOT 04 완료 불가. 서체 파일은 이전 Codex 확보 위치에서 읽고 이번 ZIP에 포함하지 않는다.
- 적: 1024×1024 원본 비율을 수용할 실제 전투 UI 영역 및 확정 사건 기반 확장 접점 필수. 화면 픽셀 크기는 실측. 제작 중인 실제 포트레잇/전환 발동·지속·KO·복귀·우선순위·전용 저장 필드는 미확정. 설명용 예시 PNG 5종은 채택·사용·등록·업로드·배포 금지. 아군 규칙 자동 승계 금지. 승인된 기본 표현/정보와 대상 조작 유지.
- G6 A/A: 실제 음원·추가 VFX는 후속 선정, 기존 승인 표현 유지. FIELD 및 주인공 Pained/Wound는 승인 원본 존재 시만 확인 요청. 미승인 대사/이미지를 만들어 대체하지 않는다.
- G7: 기존 32,768 UTF-8 바이트 정식 한도와 개발 UTF-16 검사 분리. 실제 무손실 저장·접근 실측 결격 시에만 정책 상정. 자동1/수동10, JSON, 기존 파일 보존, 구40/신109 분리, 확정 상태·RNG·필수 선택·재생·귀환 정산 경계 유지. 미확정 입력만 해제. 손실 압축/임의 절단·자동 변환 금지. G-OPEN-02, G4-COND-01, G5-COND-01/02, G7-POLICY-01/02는 실제 재현 근거가 생길 때만 상정.

## 5. KB 등록·보호 및 반환

동봉 승인서를 `07_approvals/REBOOT_04_G_G8_FINAL_IMPLEMENTATION_APPROVED_V01.md`, 본 지시서를 `09_development/checkpoint/REBOOT_04_CODEX_IMPLEMENTATION_DIRECTIVE_V01.md`, 체크포인트와 체크섬을 `09_development/history/reboot04_g8_closeout/`에 신규 등록하는 경로를 제안한다. 기존 초안과 반환은 바이트 보존. CURRENT_STATUS/RESUME/현행 승인 기준/분류/색인/조항별 오버레이에 기획 마감, 구현 승인 및 실제 상태를 구분한다. 기존 source/관리 커밋 구분·보호 목록 누적. `python3 -B tools/kb_index.py --write`, `python3 -B tools/kb_index.py`, `python3 -B tools/kb_current.py`, `python3 -B tools/kb_validate.py`, `python3 -B tools/kb_validate.py --references`의 출력/종료코드 및 원격 검증 기록. 고정 T04/T09/T12, ART-04 원본13 FAIL·보정13 정적 적합, E5 REVIEW_REQUIRED8, GIF 사본 불일치 및 과거 브라우저 메뉴 확대 NOT_RUN 보존. 과거 376건·260 fixture 등은 신규 통과가 아니다.

게임 구현은 별도 작업본/브랜치에서 실행하고 기존 소스·HTML·저장 파일·승인 원문을 보호한다. KB 변경과 게임 구현 산출물의 범위를 명확히 구분한다. 실제 구현 PR 및 신규 KB 등록 PR의 main 병합은 별도 승인. 개발 실행본과 정식 배포 상태를 구분한다.

반환 요구: 1) 새 실행 가능한 오프라인 HTML, 웹 실행/빌드 방법 및 전체 소스 ZIP, 2) 기준/신규 파일 SHA-256 및 변경·추가·보존 목록, 3) W01~W11 상태와 요구사항/검수 ID별 실제 명령·환경·seed·기대/실제·PASS/FAIL/BLOCKED/NOT_RUN 및 증거, 4) 실제 브라우저/모바일/오프라인/서체·저장 용량·복원 검수와 캡처/로그, 5) 미결·차단·후속 범위 및 재개 체크포인트, 6) 총감독 검토용 브랜치·PR 및 KB 등록 검증. 반환 파일명/세부 구성은 기술 작업 계획으로 제안하며 실제 산출물에 맞춰 상대경로와 해시를 고정한다. 필수 실패·미실행을 숨기지 않는다. 실제 릴리스 승인이나 05 진입은 반환 검토 후 별도로 결정한다.
