# REBOOT 04-G · G8 Codex 최종 구현 명세 준비 요청 v0.1
《먼빛의 항로 — FAR LIGHT》 · 2026-12-02 KST

## 1. 작업 권한 및 기준
총감독의 G7 채택 및 G8 준비 착수 지시에 따른 **KB 등록 및 읽기 전용 기술 통합 준비** 요청. 새 게임 구현, 코드 변경, 빌드, 실제 사용자 저장 접근, 미승인 자산 제작·채택, 임의 정책 변경, 신규 main 병합은 하지 않는다. G8 최종 명세 및 실제 구현은 별도 승인. 기준 main `c6faa11885d5a44e7c6bca48cf3a5b4e2e6e0713`, PR #12 분석 head `d2e00c2b7dd5ca7ce25bba56f7ba7a14b13c2713`. 기준 실행 REBOOT 03.2 MONITOR v1.2 ZIP SHA-256 `d947ed0d5b416e71d350782c94954226024428e245157f2bd9a0a0cdd0df9f32`. 먼저 작업 환경과 실제 소스 ZIP/기존 단일 HTML/manifest 무결성을 확인. 원본 미확보는 보고하고 임의 복원 금지. 작업 브랜치로 격리.

등록: 동봉 직접 승인 `REBOOT_04_G_G7_FINAL_INTEGRATION_APPROVED_V01.md`는 07_approvals/, `REBOOT_04_G_G7_SAVE_REGRESSION_INTEGRATION_V01.md` 및 본 요청은 08_roadmap/, 체크포인트·체크섬은 09_development/history/reboot04_g7_closeout/. 기존 바이트 및 DRAFT/역사 상태 보존, 신규 승인으로 적용 상태만 갱신. G7 기술 분석과 검수12 채택, G8 준비, G-OPEN36/조건부/기술·후속 및 실행 NOT_RUN을 CURRENT_STATUS/RESUME/현행 출처/작업별 안내/오버레이/색인에 반영. 승인 기록 등록 후 source commit과 관리 commit 분리. 총감독 요청 범위 이상으로 승인 상태를 올리지 말 것.

## 2. G8 목표 및 추적 계약
G0 원문: `08_roadmap/REBOOT_04_G_ENTRY_AND_TRACEABILITY_DRAFT_V01.md` (`01a5f9f7758ad498fba81648ecfb4918cb97ec00`) §2 G8: 각 요구 ID→원문→결정→규격→테스트→구현 단계→증빙. 설계 차단 미결0 또는 총감독 명시 이관, 별도 구현 승인. 기존 04→05→06 로드맵 번호 변경 금지. G0 초기 46개 출처 색인/17 초기 미결과 G1~G7 갱신 이후 전체 현행 승인 집합(직전 65개; 신규 등록 후 실제 수량 산정)을 구별. 단순 파일 목록 및 제목으로 전수 조항 검토 완료 주장 금지.

각 요구 ID에 source_path/blob/section 또는 정확한 row/JSON pointer, overlay/decision, scope, approved text/condition, spec_ref, actual code module/function/line or NOT_FOUND, target contract, stage/dependency, test IDs, status(approval/technical/runtime 독립), evidence_ref, open/block reason, owner를 기록. 같은 제목의 구판/최신 및 구 규칙세트 비교값 구분. 누락·중복/별칭·포함관계·역사·미채택 후보 분리. 원본 내용과 ChatGPT/Codex 기술 제안 구분. 승인되지 않은 기술 ID/함수명·효과/수치·문구·대상·조건 생성 금지. 필요한 실물/원문/정책은 명확한 근거와 함께 OPEN/BLOCKED로 유지.

## 3. 전수 통합 작업 범위
| 영역 | 고정 요구 및 입력 | G8 출력 요구 |
|---|---|---|
| G0 | 46개 최초 출처, 17 초기/36 G-OPEN 추적, 현행 승인/오버레이 | 최신 원문 전수 출처 감사 및 미결별 상태/책임/차단 조건 |
| G1 | 공통 비용·피해·상태·반응·KO·적·큐·결정론, 35개 결정 및 D04-ADD, 152 검수 | 실제 엔진 함수 위치 vs 목표 사건 계약. G1 승인 원문/후속 조항 우선. 안전 4096·멱등·필수 선택, 적 고유 예외/시험 수치 분리 |
| G2 | 카드299정의/584판본, 패시브24, 스타터45정의/82장, 기존128 ID쌍/17 충돌/171 미지정 | 모든 판본의 실제 효과/비용/대상/선택/출처·카드 ID/존/인스턴스/아트 연결. 미지정 엔진 ID 기술 후보, G2-D01 A/D02 A 유지 |
| G3 | 유물109/145, 개인89/공유20, 최신 R6 v0.4, 구40 별도 | L1/L2/L3·조건·카운터·획득/소유/희귀도/밴/지참/도감·거래/지원·아트 전수. G3-D01 B 및 D07 최소0장/S06 필수 유지 |
| G4 | 지원12, 편성17, REMOTE294, 우선19 | OPERATION/OPERATOR 독립, OP11 차용 무료/화자 표시·전용 통신 생략 B, 통신 현재 탐사 한정 A, 실제 전투/탐사 리셋 및 로그 |
| G5 | 카드/유물/지원 선택 매핑, 위젯10, UI8영역/15슬롯 | 2×2 AGENT, 클릭/단일 드롭+중립 드롭 B, 어검방진 수량→대상, 320 CSS px/PC/터치/키보드, 사전/확정·KO·적 재생 잠금 |
| G6 | 유효 카드299/유물109/동료126/동료UI7 로컬 검증, 서체4, E5/F4/F5/TFX | 재현 가능한 원본→해시→배포 경로, 참조 브랜치/로컬/저장소/배포 구분. A/A 음원·VFX 후속. 적 1024×1024 수용 공간 필수; 전환 세부·전용 저장 필드 연구 대기. 예시 PNG 전부 제외 |
| G7 | 상태1294, legacy50, RNG16, 경계10, 회귀803, 미결46 반환, 검수12 채택 | 스키마 후보/식별자/재개/롤백/구 파일 보호/통신 종료/실측 절차와 승인 경계. 32,768 현행 정식 UTF-8, 새 용량/백엔드 미확정, 11슬롯 유지 |

G1~G7의 기존 기술 반환 전수 읽기. 표는 요약이며 효과 수치를 재작성할 근거가 아니다. `CLAUSE_OVERLAYS.md` 및 최신 명시 변경 조항을 적용. 구 승인 04-A~F/04-R/G-S/G-DR 및 원문/공식 검수군을 실제 범위대로 연결한다. 시스템/적/카드/패시브/원고와 최신 승인 문서의 원래 위치 및 정확한 blob 고정. G1~G7 return CSV에서 technical references가 실제 동일 조항인지 대조하고 오기는 원본 유지/별도 정정 기록. 게임 소스는 읽기 전용 정적 분석. 테스트 스텁/미구현 코드 작성 금지.

## 4. 구현 순서와 의존성 기술 제안
기존 04→05→06 순서를 바꾸지 않는다. 아래는 G8에서 검토할 04 내부 구현 단위 후보이며 신규 단계 승인이나 전체 개발 완료 일정이 아님.
1. 기준 복구·원문/구 실행 보호·규칙세트/데이터/ID 계약·검수 fixture 계획. G0 추적과 G1 사건/비용/피해/상태/반응/KO/적 행동·RNG/거래 안전을 먼저 연결.
2. 승인 카드299/584·패시브24·4능력·고유 기믹·적 개별 규칙과 유물109/145·획득/경제/선택을 실제 명령/사건 인터페이스에 매핑. 이후 지원12/편성/통신 및 OP11 교차 반응을 연결. 기존 세부 효과 및 기회/카운터의 순서 보존.
3. G5 입력/전투 UI 및 G6 표현·포트레잇·배포 경로·서체, 상태 조회/로그·적 재생·모바일 실측. 표현은 엔진 사건 소비자, 입력은 동일한 권위 명령. 이미지/음향이 없을 때 승인 기본 표현 유지. 예시 포트레잇 이미지 전달·등록·업로드 금지.
4. G7 저장/재개/결정론·회귀·격리 fixture의 실측을 각 구현 단위의 게이트에 연결. 저장 계약은 1번부터 함께 설계하고 마지막에만 붙이지 않는다. 구 캠페인 접근/무손실 용량 결격 실제 재현 시 정책 승인 요청. 실제 구현 후 코드/테스트/빌드/오프라인·PC/모바일 캡처·결과 확인. 승인 범위 밖 05 정산/캠페인/06 확장 기능을 임의 선구현하지 않는다. 04의 전투 결과 및 정산 인터페이스와 05 실제 경제/정산 연결을 기존 acceptance 원문과 구분.

각 작업 단위별 필수 선행/완료 조건/수정 허용 파일·보호 파일/인터페이스·의존/실제 검수 ID/반환 증빙/차단 미결을 작성. 실제 작업 순서와 코드 위치는 G8 기술 반환에서 제안; 특정 기술 선택을 총감독 승인인 것처럼 기록하지 말 것.

## 5. 통합 차단 기준 및 조건부 미결
- G7-POLICY-01 구 실행 접근 장애, G7-POLICY-02 무손실 저장 용량 결격: 실제 파일/프로필/환경/재현 근거가 있을 때만 정책 요청. 새 한도·새 백엔드·신규 자동 변환 확정 금지. 기술 검토와 정책 결정 분리. 구40/신109 자동 승계 금지. G-OPEN-31~36 기획 승인 vs 구현 검수 NOT_RUN.
- G-OPEN-02 명시 무료 직접 실제 사례, G4-COND-01 지원 안내 실제 경합, G5-COND-01 턴 종료 경고, G5-COND-02 어검방진 드래그 순서 실제 충돌은 조건부. 기존 확정 조항을 다시 A/B 질문하지 말 것.
- 적 포트레잇 원본 1024×1024 공간 요구는 구현 필수. 피격/기믹/복귀/KO/시간/우선순위/저장 세부 연구 대기; 아군 규칙 자동 이식 금지. 예시 BASE/HIT/KO/RES_ATTACK/RES_INDIRECT는 승인 자산·상태 ID 아님. 미확인 주인공 Pained/Wound, FIELD 원고는 원본 존재 시만 요청. 새로운 음원/VFX A/A는 후속 승인 대상, 기존 승인 표현으로 정상 작동. 공식 서체4종 파일 및 동봉 라이선스 고정은 기술 과제. 원본 카드/포트레잇/UI 등록·배포 및 원본 보호 필요. 원본84+7 재첨부 요구 불필요.
- G-OPEN36 전수 및 Q18/C06, 역사 비교 적 수치, 기존 GIF 사본 불일치/브라우저 메뉴 확대 NOT_RUN/ART-04/KB 고정 실패 유지. 모든 항목을 RESOLVED_BY_APPROVAL/TECH_REVIEW/DEFERRED_APPROVED/HISTORICAL/UNRESOLVED 등 실제 상태로 분류. G8 차단 미결은 근거·영향·재현·대안·승인 요청과 함께 별도 표. 명시 이관되지 않은 실제 설계 차단을 숨기거나 임의 확정하지 않는다.

## 6. 검수 및 증빙 계획
G7 회귀 색인803행을 기준으로 G1 152 및 G2 10/G3 8/G4 6/G5 8+4/G6 8+3/G7 12, SEL/DRAG/D/E/F/R/TFX/ART/프로젝트 acceptance 및 과거 MONITOR 회귀를 보존한다. 그룹 포함/별칭/중복은 추적 연결, 원본 ID 삭제 금지. 과거 원문 검수의 구 수량/규칙은 후속 승인 적용 여부와 원래 기대값 모두 기록. 신규 예상값은 승인 출처 링크. 과거 376 테스트 및 260 fixture 등은 신규 테스트 결과 아님. G8에서 구현 전 통과 주장 금지. 실제 실행 단계의 증거 규격: source commit/환경/명령/seed/input/expected/actual/status(PASS/FAIL/BLOCKED/NOT_RUN)/log/영상·캡처/파일 hash 및 반복 가능성. 기준 엔진 회귀·모듈/단일 HTML·웹/오프라인·모바일320/200% 확대·실제 적격 명령·잘못된 입력·quota/동시 탭·숨은 정보 노출·데이터 원문·라이선스 포함. 릴리스 완료 선언은 검수 및 총감독 별도 승인 후.

## 7. 고정 출처
main `c6faa11885d5a44e7c6bca48cf3a5b4e2e6e0713`의 정확한 경로·blob. 아래는 진입용이며 전체 원문 목록 대체 아님. G7 신규 동봉 파일은 원문 등록 커밋에서 blob/SHA 고정. G1~G6 채택 명세의 원문 전체와 직접 승인, 04-B/C/D/E/F/R, G0 출처 및 관련 반환, 기존 시스템/캐릭터/카드/원고/에셋 전수 재조회. 이름 기반 가짜 참조 금지.
| 경로 | Git blob |
|---|---|
| `07_approvals/REBOOT_04_G_G1_FINAL_INTEGRATION_APPROVED_V01.md` | `a5d56eba116a469942bcba1670d4d74b7697fa37` |
| `08_roadmap/REBOOT_04_G_G1_COMBAT_ENGINE_INTEGRATION_DRAFT_V01.md` | `71a5fd31b3293c05ee5ca54a0f28e2967818fe5c` |
| `07_approvals/REBOOT_04_G_G2_FINAL_INTEGRATION_APPROVED_V01.md` | `e88ad7bfc8cfdbb20e6ce9a9f307895f185854db` |
| `08_roadmap/REBOOT_04_G_G2_CARD_PASSIVE_INTEGRATION_DRAFT_V01.md` | `5e78427283e2f788a5bf189e1774de2b4a3616f4` |
| `07_approvals/REBOOT_04_G_G3_FINAL_INTEGRATION_APPROVED_V01.md` | `bed2083517c8339c052635faa40a6d942dcfe4c8` |
| `08_roadmap/REBOOT_04_G_G3_RELIC_INTEGRATION_DRAFT_V01.md` | `0a5d86b5a5f24b34d8c3fd4c6f40f8f6e92884ab` |
| `07_approvals/REBOOT_04_G_G4_FINAL_INTEGRATION_APPROVED_V01.md` | `2e6bcbe17fb0e66a2629e98259b153d4ef9fc0e5` |
| `08_roadmap/REBOOT_04_G_G4_SUPPORT_FORMATION_COMMUNICATION_INTEGRATION_DRAFT_V01.md` | `f1a258fbe6ee038b319088cd61d12c4ecaa5fa43` |
| `07_approvals/REBOOT_04_G_G5_FINAL_INTEGRATION_APPROVED_V01.md` | `4319f08bacce3fab3ffc11afae34b500eece0720` |
| `08_roadmap/REBOOT_04_G_G5_UI_INPUT_INTEGRATION_DRAFT_V01.md` | `96417ab744a9d13008d7abc1c50ff164f5e3335a` |
| `07_approvals/REBOOT_04_G_G6_FINAL_INTEGRATION_APPROVED_V01.md` | `86b3f16829d1b6230a5326cf4a226f884b2cbb9d` |
| `08_roadmap/REBOOT_04_G_G6_ASSET_AUDIO_PRESENTATION_INTEGRATION_DRAFT_V01.md` | `655b73f419798756c72ede0519b15136e633a7a0` |
| `08_roadmap/REBOOT_04_G_APPROVAL_SOURCE_INDEX_V01.csv` | `4ec004ce283d56ec8a232f46698eb23bad924dc6` |
| `08_roadmap/REBOOT_04_G_ENTRY_AND_TRACEABILITY_DRAFT_V01.md` | `01a5f9f7758ad498fba81648ecfb4918cb97ec00` |
| `CORE_CONTEXT.md` | `5683546c3d3343e64c6f7b5905ae7808c5599040` |
| `AGENTS.md` | `cfb7748a466c5aa8a7729a797ef67f8114d2eb9f` |
| `KB_MAINTENANCE.md` | `bcf796391a906654c75b58e2751dc8c297d2bad8` |
| `ACTIVE_SOURCE_REGISTRY.json` | `a4d10448550c88c7108b6d898d085312540004ab` |
| `CLAUSE_OVERLAYS.md` | `4b8f0a7c8fe1c1c857ff7af16df093590857917f` |
| `09_development/checkpoint/CODEX_ACCEPTANCE_TEST_SPEC.md` | `f7d2fc05e76f2d1b3f3d956002333cb0ff42e01e` |
| `09_development/returns/reboot04_g7/G6_KB_REGISTRATION_VALIDATION_V01.json` | `f2969c57425d43c14cb035e8d8ae349c881232d1` |
| `09_development/returns/reboot04_g7/G7_TECHNICAL_REVIEW_V01.md` | `f43cba0e69ce39b6230f3c18694b08c6e816cd73` |
| `09_development/returns/reboot04_g7/G7_CHATGPT_HANDOFF_V01.md` | `b079e5470e6f85758ac858df12c94852bfae25b6` |
| `09_development/returns/reboot04_g7/G7_STORAGE_CAPACITY_AND_COMPATIBILITY_REVIEW_V01.md` | `56e9374977578eb97cd6b4782707f86cb748ed68` |
| `09_development/returns/reboot04_g7/G7_SAVE_SCHEMA_CONTRACT_V01.md` | `880f528238fe3c8218e31b4706abc9184f2edb36` |
| `09_development/returns/reboot04_g7/G7_VALIDATION_PLAN_V01.md` | `ad8cbccea44c1f9c031e40305e631140b824f194` |
| `09_development/returns/reboot04_g7/G7_CONFLICTS_AND_OPEN_ITEMS_V01.csv` | `b6170046668a5943ee8e070f1dc0e1c50045592a` |

## 8. 반환 산출물 (제안 파일명, UTF-8)
`09_development/returns/reboot04_g8/` 아래 작성, 기존 승인/반환 바이트 보존. 정확한 출처별 행 수·유일 ID/중복/누락/미결을 검증하고 실제 코드 위치 또는 NOT_FOUND 명시.
| 파일 | 내용 |
|---|---|
| G7_KB_REGISTRATION_VALIDATION_V01.json | 직접 승인/정리본/요청/체크섬 등록, source/관리 commit, 보호 원문/참조/색인 검증 |
| G8_SOURCE_COVERAGE_MATRIX_V01.csv | G0~G7 및 관련 현행 승인·원문별 실제 조항 확인·후속 오버레이·현행/역사/이관 상태 |
| G8_REQUIREMENT_TRACE_MATRIX_V01.csv | 요구 ID→원문→결정→규격→실제 코드 위치/목표→검수→단계→증빙/미결 |
| G8_IMPLEMENTATION_WORKSTREAM_MAP_V01.csv | 구현 단위·의존·허용 변경/보호·선행·완료 게이트·검수·반환 |
| G8_DATA_ID_AND_INTERFACE_CONTRACT_V01.md | 도메인별 정의/인스턴스/명령/사건/선택/저장/표현 인터페이스, 승인 vs 기술 후보 |
| G8_ASSET_AND_RELEASE_READINESS_V01.csv | 파일/해시/권리/경로/확보/배포·적 공간·예시 제외/후속 현황 |
| G8_REGRESSION_TRACE_MATRIX_V01.csv | 전체 기존 검수 및 G7 색인 연결, 기대값·구 이력·실행 계획/증거 |
| G8_BLOCKERS_AND_DEFERRED_ITEMS_V01.csv | G-OPEN36/기타 미결 전수, 설계 차단/기술/조건부/후속/역사, 책임·해결 조건 |
| G8_CODEX_IMPLEMENTATION_SPEC_DRAFT_V01.md | 최종 구현 지시서 초안. 권한/범위/원문/작업단위/데이터/실행/검수/실패 처리/반환/승인 게이트 |
| G8_CHATGPT_HANDOFF_V01.md | 총감독 검토 대상만 요약, 근거·결정 필요 여부·구현 승인 전 조건 |

검증: 동봉 SHA-256/ZIP CRC·원문 byte 일치, 고정 blob 실제 대조. KB_MAINTENANCE에 따라 source/관리 commit 분리, `python3 -B tools/kb_index.py --write`, `python3 -B tools/kb_index.py`, `python3 -B tools/kb_current.py`, `python3 -B tools/kb_validate.py`, `python3 -B tools/kb_validate.py --references` 실행 및 종료 코드·실제 출력 기록. 이전 고정 실패의 원인 및 신규 차이 구분. 변경 목록/원격 head·tree 및 PR 반환. main 병합 별도 승인. 실제 구현 명세 초안은 총감독 검토·승인 전 실행 지시가 아니다.
