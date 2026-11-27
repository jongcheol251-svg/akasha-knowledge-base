# AKASHA PROJECT — 먼빛의 항로 / FAR LIGHT
MASTER CHECKPOINT v1.3 · 2026-11-27 KST · Phase D 준비용
**머나먼 별을 향하여**

## 최우선 규칙 00 — 대화 연속성
총감독이 명시한 최우선 작업 관리 규칙: 창작 중이라도 이전 대화가 축약되는 징후, 세부 참조 불능, 맥락 유실 또는 대화 최대 용량 접근이 의심되면 즉시 총감독에게 경고하고 인수인계 준비를 우선한다. 정확한 잔여량 및 요약 시점은 시스템상 항상 감지할 수 없으므로 보장하지 말 것. 중요 원고/시스템 승인, 구현 검수, 단계 전환마다 예방적 체크포인트 갱신을 제안한다. 새 채팅에서 자동 기억을 가정하지 않는다. 체크포인트는 승인 원문, 역할, 비밀 설정, 미결, 소스, 검수 및 다음 단계까지 포함한다.

## 상태 및 재개 순서
1. 이 문서, `00_management/CURRENT_STATUS_V13.md`, `00_management/APPROVAL_OVERLAY_V13.json`, `00_management/VALIDATION_V13.md`를 먼저 읽는다. 이전 v1.2의 최우선 승인 상태는 여전히 유효하되 v1.3의 명시적 변경만 우선한다.
2. `00_management/HANDOFF_V13.md`: 창작 담당자 인수인계 및 다음 단계 게이트. `00_management/APPROVAL_LOG_V13.md`: 이번 대화 승인 이력. `00_management/OPEN_ITEMS.md`와 v1.2 오버레이의 미결 사항 유지.
3. `06_codex/returns/reboot03_1/`가 현재 확보된 최신 구현 원본. SOURCE MONITOR V11 ZIP(208개 파일), HTML, 보고서, 검수 로그, 캡처. 원본 master v1.2의 0~2단계도 보존. `06_codex/returns/reboot03/`, `reboot03_title/`는 역사 기록이다.
4. `03_content/approved/monitor_v1.1/`는 v1.1 신규 원고/출력 데이터. `05_assets/branding/FAR_LIGHT_MONITOR_V11_SPEC.md`와 `03_content/approved/monitor_v1.2/PLANET_SCRIPTS_APPROVED.md`, `CODEX_REBOOT_03_2_MONITOR_V12_DIRECTIVE.md`는 최신 승인 변경. v1.2는 구현 반환 미확보. 이 파일의 존재만으로 구현 완료가 아니다.
5. `01_canon/AKASHA_MASTER_CANON.md`, `01_canon/original/` 위키 XML/PDF, `02_system/AKASHA_MASTER_SYSTEM.md`, `02_system/original/01_SYSTEM_SPEC.md`. 비공개 canon 및 플레이어 공개 경계 준수.
6. `04_characters/COMBAT_DESIGN.md`, `04_characters/FRONTLINE_INDEX.json`, `04_characters/approved_frontline/` 6인 개별 승인 MD/JSON 및 시리우스 추가 승인. `04_characters/approved_operator/` 공통/능력/말투 원문. `03_content/approved/operator_expressions/OPERATOR_DIALOGUE_WITH_EXPRESSIONS.json`, `05_assets/PORTRAIT_REGISTRY_V12.json`와 ZIP 6개. 이전 v1.1 후열 미설계 표기는 v1.2 오버레이로 대체.
7. `CODEX_IMPLEMENTATION_DIRECTIVE_v1.2_FAR_LIGHT.md`의 Phase D 및 `CODEX_ACCEPTANCE_TEST_SPEC.md` D01–D06이 후속 단계의 원본 계약이다. v1.3의 `00_management/PHASE_D_ENTRY.md`를 함께 읽는다. 4단계 창작/기획 준비는 진행 가능하나 실제 구현은 V12 반환 확인 또는 총감독의 명시적 기준 변경 및 4단계 구현 승인 후 착수.

## 권한 및 경계
총감독 최신 결정 > 원작 사실 XML/PDF > 분야별 최신 승인 설계/추가 승인 > 구 문서/초안. 충돌은 임의 합성하지 말고 총감독에게 보고. ChatGPT만 창작 원고·기획·미술 방향을 작성하며 총감독 최종 승인. Codex 기술 구현/테스트/빌드에 한정. 원고 축약/창작, 미승인 수치 조정, 레거시 삭제, 자동 배포 금지. 개발 데이터, 비공개 canon, 스포일러를 플레이어 배포 파일에 포함하지 않는다.

## 검증
원본 v1.2의 281개 ZIP 항목을 모두 바이트 보존(구 START_HERE와 MANIFEST만 00_management/history/v1.2로 이동). 새 MANIFEST_SHA256.tsv 자체 제외 전 항목. 본 문서는 전체 채팅 원문 자동 추출본이 아니다. 2026-11-27 현재 추가 승인과 핵심 구현 계약을 문서화하였다. v1.2 원본은 별도 보존할 것. 신규 파일은 실행 코드 수정이 아닌 인수인계 자료다.
