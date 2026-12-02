# REBOOT 04-G · G7 저장 및 회귀 검수 Codex 사전 기술 분석 요청 v0.1
《먼빛의 항로 — FAR LIGHT》 · 2026-12-02 KST · G6 최종 승인 및 G7 착수 승인 후 실행

## 1. 착수 조건·관리

기준 main `d0f549fc76ae2ac3e81c6b6d180485202750ade4` (PR #11). 실제 실행 기준 REBOOT 03.2 MONITOR v1.2, 소스 ZIP SHA-256 `d947ed0d5b416e71d350782c94954226024428e245157f2bd9a0a0cdd0df9f32`. 현재는 기술 분석 요청서이며 게임 구현 승인 아님. 총감독 직접 최종 승인서를 받은 후 원본 패키지/체크섬/고정 출처/현재 main을 검증하고 새 작업 브랜치에서 G6 승인 기록을 등록한다. 변경 기준이 달라지면 차이를 보고하고 임의로 원문 승계 금지. AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE → CLAUSE_OVERLAYS → KB_MAINTENANCE 순서 확인. 신규 승인·채택 명세 및 요청서 등록과 관리/색인 변경은 별도 커밋. 역사적 원문 및 기존 코드·효과·수치·대사·이미지 바이트를 변경하지 않는다. 실제 게임 소스는 읽기 전용, 기존 실행/저장 파일은 복제본으로 확인. 사용자의 실제 localStorage·수동/자동 슬롯 덮어쓰기 또는 삭제 금지. 신규 런타임 검수는 NOT_RUN; 구 실행 자료의 정적 대조 또는 별도 승인된 기존 검수 재현만 명확히 구분한다. 현재 요청은 기존 게임 실행·빌드·새 테스트 실행을 요구하지 않는다. 저장·회귀 검수 계약 및 재현 계획을 반환한다.

등록 대상:
- `07_approvals/REBOOT_04_G_G6_D01_D02_ENEMY_PORTRAIT_APPROVED_V01.md` 및 총감독 승인 후 제공되는 `REBOOT_04_G_G6_FINAL_INTEGRATION_APPROVED_V01.md`.
- `08_roadmap/REBOOT_04_G_G6_ASSET_AUDIO_PRESENTATION_INTEGRATION_DRAFT_V01.md`, 본 G7 요청서.
- `09_development/history/reboot04_g6_closeout/` 체크포인트·체크섬 및 최종 승인 증빙. 원본 날짜·DRAFT 표기는 보존하고 별도 승인 오버레이로 채택 상태 갱신. G6-D01/D02 A, 적 1024×1024 표시 공간, 원본84+7 확보, 음원/VFX 후속·서체4종 공식 파일 미고정 상태를 CURRENT_STATUS, RESUME, 현행 출처·조항별 오버레이 및 작업별 안내에 반영. G6 직접 지시와 G5 화면/입력의 연결을 명시. 적 이미지·동적 표현은 제작·연구 중, 세부 미확정. 기존 G6 반환 CSV는 바이트 유지. 바이너리 업로드·서체 다운로드·음원/VFX 선택은 본 G7 작업의 요구 범위 아님.

## 2. G7 저장 기준 — 과거 스키마와 신규 계약 구분

STAGE02_SAVE_SPEC: envelope campaignId `akasha-adventure`, schemaVersion 2, payload. 과거 key `akasha-adventure-v1`, 자동/수동10; 키의 v1은 봉투 스키마와 독립. 이전 Stage1 개발 JSON은 별도 명시적 전환·종족 선택 절차였으며 레거시·실험실 저장은 자동 변환하지 않는다. STAGE03_SAVE_SPEC: 같은 캠페인/스키마에 profile `far-light`, 자동 `akasha-adventure-v1-formal`, 수동 `-slot-1`~`-slot-10`, dev `akasha-adventure-v1-stage03-test` 분리. 정식 payload scene/page/draft/ship/history/seen/position, 승인 명령 결정적 이력 재생, 150Cr 및 시설 초기화 단 한 번. 기존 다른 프로필 가져오기 거부. MONITOR v1.2가 유지한 스키마2, 자동1·수동10, JSON import/export, 기존 32,768 UTF-8 바이트 입력 상한 및 JS 문자열 코드단위 검사(차이 기록), 현재 저장 원문 변경 탐지 및 실패 시 상태 보호를 실제 소스에서 확인. 기존 명세가 전체 신규 전투 상태를 이미 저장한다고 단정하지 말 것. localStorage 단일 키 쓰기와 동시 탭 원자적 CAS 부재 구분. 새 키/프로필/스키마/버전·규칙 세트·정의 버전 분리 및 마이그레이션 제안은 기술 검토 대상이며 자동 전환 승인 아님.

G1 통합 §8 정책: 수동10/자동 전용1, JSON 내보내기·가져오기, 삭제·덮어쓰기 확인, 신규 게임에서 기존 저장 보존, 잘못된 파일 오류와 기존 상태 보존. 저장 최대 크기 32,768 제한의 적정성은 실제 자료로 추정·측정 계획 수립; 숫자 자체를 신규 저장 용량으로 확정하거나 임의 상향 금지. 과거 Stage03 300조합 최대4,025 UTF-8바이트, 지도 단독 최대1,611바이트는 역사 표본이며 통합 전투 최대치가 아니다. 25×25 등 기존 지도 상한 출처 대조, 층·카드·로그·보상·11슬롯 합계, 한글/한자 UTF-8/JS code units, 할당량·직렬화 시간·동시 탭·웹/오프라인 file:·실패 롤백을 분석. localStorage/IndexedDB 등 선택지는 기술 제안으로만, 기존 저장 엔진 변경·데이터 손실·호환 정책은 별도 승인 필요 시 상정. 무제한 길이/용량, 기존 저장 자동 마이그레이션을 기본값으로 승인하지 않는다.

## 3. D06-1~6 및 G1~G6 교차 저장 계약

| 승인 | 필수 분석·보존 대상 |
|---|---|
| D06-1 RNG | 탐사/전투/보상/통신 독립 영역, 표현 전용 RNG 별도. 생성기/시드 파생/상태·버전 기술 제안. 동일 규칙/상태/명령/시드 결과 재현, 미리보기·취소·조회·로드·스킵 무소비. 확정 후보·선택 결과·OP11/보든/보상 재추첨 금지. 숨은 후보 노출 금지. |
| D06-2 미확정 | 카드 선택·드래그(중립 포함)·보든 운 예약 해제, 실제 자원 유지. 지원 대상 미확정 및 UI 고스트 등도 G5 승인 경계 대조. 취소와 스킵·확정 자식 사건 구별. |
| D06-3 필수 대기 | 엔진 명시 정지 안전 경계, 실제 지불/효과/후보/확정 RNG/요청·단계·revision/남은 재개 정보 보존. 임의 반응 중 저장 금지. 자동 저장 요청은 안전 경계 처리. |
| D06-4 재생 | 엔진 확정 상태와 표현 커서 분리, 마지막 완료 사건의 다음부터 재생. 정확한 프레임 저장 불필요. 미공개 결과 선공개 금지. 이미 해결한 명령 재실행 금지. 1×/2×/간략/건너뛰기 동일 결과. |
| D06-5 롤백 | 명령 실패·4096 처리단위 초과 시 미확정 상태 및 RNG 복원, 이미 별도 확정한 부모 거래 보존. 선택 응답마다 한도 초기화하여 우회 금지. 명령/보상 멱등·중복 제출·stale revision 검증. 의도적 구 슬롯 로드 후 재플레이와 중복 오류 구분. |
| D06-6 통신 | 실제 채택 전문/반복 방지/직전 원고·발견·시도 상태, 복원 시 전문 즉시·새 발화/RNG 없음. G4-D02 A 현재 탐사 및 귀환 통신 포함 정산 완료 확정까지, 별도 장기 보관소 없음, 기존 파일 소급 삭제 금지. OP11 차용 발화 생략, 사실 로그 유지, 전술 로그 분리. |

### 3.1 전체 상태 필드 인벤토리

기존 실제 구현의 모듈·함수·저장 경로/형식/제약 및 승인 목표를 열 단위로 구분한다. 이름이 같은 필드가 실제 동일한 의미인지 확인. 신규 스키마 이름은 제안. 캠페인·정식 서사 이력·등록·출발지/현재 위치/시계·신분/시설·재화·의뢰·지도/층/셀/발견·편성/부상/피로·지참/밴/도감·탐사 결과·정산·전투 결과를 계층별로 매핑. G1의 HP/KO/과생명/상태/방어/잔광/순발력/드로우/설치·반응 큐/적 행동 순환·기절·예약/가로채기/만료·통계·원인 ID를 구분한다. 전투 전후 및 탐사 종료 시 초기화 범위는 각 원문 우선. 구 개발 fixture 수치·ID·보상·서사 이력은 정식 내용 아님.

- 카드299정의/584판본과 모든 카드 존(탐사 덱/드로우/손패/버림/소멸 등), 개별 인스턴스·원래 판본/임시 비용/선택 예약·지속 설치·조건·소유자·출처. 같은 이름을 정의/인스턴스로 합치지 않는다. 생성2/교란12와 정상/강화285쌍, starter 정의45·초기82 및 G2 필터 원문 재검사. 기존 ID128쌍, 충돌17, 미지정171·패시브24 임의 확정 금지. 선택 패시브 및 기본 능력, 주인공 근력/중력/광막/화염 공식 표시명과 기존 저장 ID 구분.
- 고유 기믹 10개 위젯의 실제 필드: 루이 모드/지속·턴 만료/천재 마공학자, 루벨리아 정령 배치·예약, 보든 운/카운터, 시리우스 교란·누적, 리샤 끈기/실제 회복·가로채기, 백하 소드캐리어3 상태·참 고유 인스턴스 기록/자동 재사용 스냅샷. 주인공 4이능의 구체 필드는 원문에서 확보. 위젯 표시나 목업에서 엔진 상한/신규 상태를 만들지 말 것. F4 KO 보존/중지/취소 예외와 부활 시 복원 범위 검증.
- 유물109/145효과, 획득 ID·소유/공유·자격·도감·밴·지참·희귀도·충전/횟수/턴/전투/탐사/층/획득 순서·가격·후보·거래·반응 출처. M01/M04/P27/P05/P23/S16/S05/S06/S18/P28 등 실제 개별 저장 경계. D07-1 최소0장 정상, S05 마지막 카드 실제 제거만 소비. S06 보유 후 각 층 첫 적격 새 보물, 필수 Cr20/HP5(적격 결손 생존자, 없으면 Cr20), 스킵·이월·재지급 없음; 부모/자기 획득·하위 큐 제외. S18 부모 지급 후 자식 고정 후보 및 별도 거래, 저장·재응답 시 중복 지급 금지. R1/R6/최신 G3 오버레이 우선.
- 지원12종/편성17 및 전투/탐사 독립 잔량과 cooldown(일반 t+2, OP06 t+3), 탐사/전투 리셋, 실제 지원 확정 ID, OP11 무료 기회/적격 후보 스냅샷·추첨(원소유자/실제 사용자/대상) 및 0→0과 1→0 구별, 무후보 정상 경로, OP09 후속 반응/OP01/OP04 등 개별 규칙. 후열 일반 AP/HP 등 임의 추가 금지. 마지막 유료 지원 소진과 이미0인 무료 발동 구분. 실제 통신 294행과 E4 우선순위19, 대사 미출력 큐 없음, FIELD G-OPEN-17 미확인.
- G5 선택 계약 CARD/TARGET/OPTION/INLINE_TARGET, pending request/공개 토큰·내부 후보 매핑/단계/부모·자식 큐/명령 ID/결과·적격 재검사. 어검방진 수량→아군, 루이 충전 확정 후 모드 선택, 되감기/해체 주술 확정 전, R1 유물 후보·소유자·확정과 S06/S18 필수/후속 경계. G5-D01 B 공용 드롭은 미확정 입력이며 저장 후 복원할 실제 거래 아님. 숨은 RNG 결과·덱 순서·미공개 정보 전달 금지.
- G6 표현은 확정 사건 소비자. 타이핑·깜박임·Pained·음향 예약·파형·VFX·고스트·드롭·커서와 실제 HP/상태 분리. 설정 저장(타이핑/음량/끄기/파형/깜박임/재생 속도/기존 턴 종료 경고)과 세이브/설정 스코프 구분 제안. G6-D01/D02 A로 음원/VFX 실제 파일 미채택, 없어도 결과·정보 동일. 적 1024×1024 자리 필수, 이미지 전환은 연구 중: 향후 개체별 상태 참조·표현 커서·누락 fallback을 지원할 확장 접점만 검토. 적 트리거·우선순위·타이머·KO 표시·복귀 규칙이나 저장 필드를 확정하지 않는다. 아군 F4를 적에게 자동 적용 금지.

### 3.2 기존 캠페인·구 유물40 보존 (G3-D01 B / G-OPEN-16)

구 저장·발견·밴·지참·기존 캠페인 접근 방식과 현재 신규 캠페인109종 도감·후보·획득·밴·지참을 분리. 구40 자동 ID/이름/효과/수치/자격/발견 이관 금지; 신규 UI에 별도 역사 도감 없음. 기존 기록을 삭제하지 않는다. 실제 레거시 파일/프로필/키/스키마/정의 버전/구 실행 환경을 인벤토리화; 구 저장을 현행 엔진에서 지원할 수 없는 경우 오류·기존 파일 보존/구 실행 접근 안내 등 선택지를 근거와 함께 제시. 자동 변환이나 신규 구 실행 환경 구현은 승인 범위 밖. 필요한 사용자 정책이 실제로 확인되면 정확한 예시/원문/손실 위험/대안과 함께 총감독 결정으로 분리. 이전 승인 G3 B를 재질문하지 않는다.

## 4. 회귀 검수 계획과 판정 기준

원본 `09_development/history/reboot04_g1/test_index.csv` 152건과 `open_index.csv` 36행, 기존 G2-T01~10, G3-PLAN-01~08, G4-PLAN-01~06, G5-T01~08 및 G5-T02-B01~03/G5-T07-B01, G6-PLAN-01~08/G6-ENEMY-T01~03(채택 후), SEL-T01~10, DRAG-T01~07, F5-T01~10, E-T01~06, ART-01~10, TFX-01~12, 모든 D/F/R 및 기존 공식 검수군을 소스별 전수 수집한다. ID 중복/그룹 포함관계/별칭/기존 기대값·해당 조항·선후 의존성·실행 환경을 기록. 새 그룹 계획으로 기존 개별 ID를 삭제하거나 통과 처리 금지. 수량은 실제 원문으로 산정, 겹치는 검수 단순 합산 금지. 기존 MONITOR v1.2 RG/SV/PL/UI/FONT 및 기존 376건, 기존 저장260개/프롤로그300조합/미리보기600/지도3000 기록은 역사 증거이지 신규 승인 기능 PASS 아님. 이전 실제 브라우저 메뉴 확대 NOT_RUN 유지. 고정 KB T04/T09/T12 및 ART-04 FAIL13 보존. G6 원본126/7 확보와 기존 8쌍 REVIEW_REQUIRED의 실제 재생 NOT_RUN 구별.

신규 G7 검수군 제안(정적 계획, 신규 런타임 NOT_RUN; Codex는 근거별 상세 케이스/예상 상태/로그·해시/시드/경계를 반환):

| ID | 입력·경계 | 기대 검수 |
|---|---|---|
| G7-T01 | 기존 TITLE/MONITOR/Stage1·2·3 개발/정식/레거시 및 손상·타 프로필 JSON | 원래 키/이력/필드/파일 보존, 잘못된 프로필·버전 거부, 150Cr·시설 재지급 없음, 구 자동 변환 금지 |
| G7-T02 | 신규 안전 저장/슬롯1~10·자동1/내보내기·가져오기/덮어쓰기·삭제 확인 | 기존 파일·슬롯 보호, 실패 시 변경 없음, 정상 roundtrip, 오류 사유 |
| G7-T03 | 탐사·전투·보상·통신 독립 RNG/표현 비활성/미리보기·취소·로드·스킵 | 동일 확정 명령 결과 및 RNG 상태, 다른 영역 진행 불변, 확정 후보 재추첨 없음 |
| G7-T04 | 미확정 카드·운 예약·지원·드롭/선택 취소 및 필수 대기 저장 | 미확정만 해제, 실제 자원 보존, 필수 재개 후보/효과·RNG·ID 보존, 임의 반응 저장 거절 |
| G7-T05 | S06/S18/R1 거래, 카드/유물 후속 선택, stale/중복/4096 초과 | 부모 확정 보존, 미확정 롤백, 안전 한도 우회·중복 비용/지급 없음 |
| G7-T06 | 카드 존/개별 인스턴스/빈 덱/고유 기믹/KO·부활·적 순환/상태 만료 | G1~G5 승인 상태별 roundtrip, 실제 지속/리셋 규칙 및 출처 유지 |
| G7-T07 | 구40 발견/밴/지참·신109 도감, 기존 캠페인 파일 및 후보 풀 | B안 보존, 구 데이터 자동 승계·삭제 없음, 신규 집계/자격 독립 |
| G7-T08 | OP11 무료0·정상 지원·쿨다운·소진, 통신 교체/귀환 및 정산 | 0→0/1→0 구분, 실제 채택 전문·반복 방지·전술 로그 보존, 종료 확정 후 기록 종료, 이전 저장 불변 |
| G7-T09 | 적 재생 중 저장/로드/스킵·설정·타이머, 이미지/음원 미제공 | 확정 상태/커서 분리, 다음 사건부터, 명령·난수 재실행 금지, 공개 범위·기능 유지; 적 세부 이미지 정책은 후속 |
| G7-T10 | 32,768 경계, 한글·한자, 큰 지도/다층/인스턴스/로그/선택·11슬롯, 웹/오프라인 | 바이트/문자/할당량·지연 실측 계획과 최소 무손실 설계, 오류 시 기존 저장 보호, 용량 변경은 근거 후 승인 |
| G7-T11 | 정산 재시도/부상·피로·재화·시설/탐사 성공·철수·실패 및 동시 탭 충돌 | 승인 정산 단 한 번, 명령/정산 ID, 충돌·실패 보호 및 실제 브라우저 한계 명시 |
| G7-T12 | 전체 이전 승인 검수 ID 및 고정 실패·정적/실행 분류 | 원문별 추적 누락0, 신규 기대값 임의 변경0, 역사 실패 유지, 실행 계획/환경/근거 |

G7 사전 분석은 실제 새 게임 런타임 검수 수행이 아니다. 위 그룹은 원문 검수의 보충이며 기존 검수 대체 아님. 기술적으로 해결할 수 있는 스키마/직렬화/테스트 fixture/필드명·재현 도구는 제안으로 분리. 불가피한 사용자 정책 변경(구 캠페인 접근 방식, 실측 용량에 따른 정책, 호환 불가능한 이전 경계 등)만 총감독에게 상정. G-OPEN-31~36 정책 승인과 구현 미검수 분리. G-OPEN-02 무료 직접 실사례 없음, G5-COND-01/02, G4-COND-01은 실제 경합 때만. 적 전환 규칙/음원/VFX/미확인 FIELD 및 주인공 원본은 G6/G8 후속으로 남김. 적 제작 중 원본·규칙을 G7 신규 결정으로 강제하지 않는다.

## 5. 고정 출처 및 재조회

기준 main에서 아래 파일을 열고 정확한 조항·줄·blob을 기록한다. 동일 제목의 구 판본 및 후속 오버레이 구별. G6 직접 승인/통합 채택 파일은 신규 등록 후 체크섬 고정. 저장 시스템의 실제 코드 위치는 MONITOR ZIP을 읽어 증거와 함께 반환하며 추정 함수명 사용 금지.

| 경로 | Git blob |
|---|---|
| CORE_CONTEXT.md | 5683546c3d3343e64c6f7b5905ae7808c5599040 |
| 03_systems/original/stage02_docs/adventure/STAGE01_SAVE_SPEC.md | 6b62697f7ce9bb3144f5340e056bfa2b1e4561af |
| 03_systems/original/stage02_docs/adventure/STAGE02_SAVE_SPEC.md | c8551e93e13238748984530eb12aed860e5c4669 |
| 09_development/returns/reboot03/STAGE03_SAVE_SPEC.md | f379b3d713b6975ace4536122378f61c14f75caa |
| 09_development/returns/reboot03_2/AKASHA_REBOOT_03_2_IMPLEMENTATION_REPORT_MONITOR_V12.md | 67732931c2b5227799a1b400479a6520fdf65b2b |
| 09_development/returns/reboot03_2/FAR_LIGHT_MONITOR_V12_INTEGRITY.json | 383eaa4d0d8e01750fb71c0336f9e55ce6f4a642 |
| 09_development/returns/reboot03_2/FAR_LIGHT_MONITOR_V12_REGRESSION.txt | 1d17604fb5cd4315235f51379d8e80e935503fa4 |
| 07_approvals/REBOOT_04_G_G1_D06_RNG_SAVE_APPROVED_V01.md | 0047e759aa2a1bd380a9c5f7a2004b812e491317 |
| 07_approvals/REBOOT_04_G_G1_D07_OPEN_ITEMS_APPROVED_V01.md | 9a1defdc7895d0d40548812cbfded97990c486e5 |
| 07_approvals/REBOOT_04_G_G1_FINAL_INTEGRATION_APPROVED_V01.md | a5d56eba116a469942bcba1670d4d74b7697fa37 |
| 08_roadmap/REBOOT_04_G_G1_COMBAT_ENGINE_INTEGRATION_DRAFT_V01.md | 71a5fd31b3293c05ee5ca54a0f28e2967818fe5c |
| 09_development/history/reboot04_g1/test_index.csv | 495f89fca5a0f882286e413a28a93a5ef992611a |
| 09_development/history/reboot04_g1/open_index.csv | 6fab58fad355df0d41c8e1cc5d3fd814a5cb543e |
| 07_approvals/REBOOT_04_G_G2_FINAL_INTEGRATION_APPROVED_V01.md | e88ad7bfc8cfdbb20e6ce9a9f307895f185854db |
| 07_approvals/REBOOT_04_G_G3_FINAL_INTEGRATION_APPROVED_V01.md | bed2083517c8339c052635faa40a6d942dcfe4c8 |
| 07_approvals/REBOOT_04_G_G3_D01_LEGACY_DISCOVERY_APPROVED_V01.md | d918347c6f0c3f02159b766f175466d57feb8508 |
| 07_approvals/REBOOT_04_G_G4_FINAL_INTEGRATION_APPROVED_V01.md | 2e6bcbe17fb0e66a2629e98259b153d4ef9fc0e5 |
| 07_approvals/REBOOT_04_G_G4_D01_D02_APPROVED_V01.md | 82df746c8cd66c5fa6e9bc91f8057a447a6ef1e9 |
| 07_approvals/REBOOT_04_G_G5_FINAL_INTEGRATION_APPROVED_V01.md | 4319f08bacce3fab3ffc11afae34b500eece0720 |
| 07_approvals/REBOOT_04_G_COMMON_SELECTION_UI_APPROVED_V01.md | 1093f10720a3c1665d0b1635b964be692421da96 |
| 07_approvals/REBOOT_04_G_CARD_DRAG_DROP_APPROVED_V01.md | 1f240df764480a3cfc8db5fc84693d2a26d78b2c |
| 09_development/returns/reboot04_g5/G5_SELECTION_INPUT_CONTRACT_V01.md | 086184d66ac23500826284b99227da5566d1b21a |
| 09_development/returns/reboot04_g5/G5_VALIDATION_PLAN_V01.md | 09007d62bb5e91d2a6538fcce43cfcd4daba0d0a |
| 09_development/returns/reboot04_g6/G6_PRESENTATION_EVENT_CONTRACT_V01.md | 4c311cfa08331e9c80307064c4b343eb496b6b10 |
| 09_development/returns/reboot04_g6/G6_VALIDATION_PLAN_V01.md | d309aea0d07defba80db987348c5ad9bd5a4287c |
| 09_development/returns/reboot04_g6/G6_CONFLICTS_AND_OPEN_ITEMS_V01.csv | f6bfcbb8792cefe2390b2b57a89cb14438da7f94 |

추가 필수 조회: G1~G6 채택 명세·각 반환 전체, F1~F6/E1~E6/R1~R6/04-B~D·Q18/C06·기존 시스템 명세와 G0 출처 색인, G1-SAVE/RNG 및 각 공식 검수 원문. Q18/C06 등 식별자가 실제 어느 원문에 있는지 확인하고 누락이면 미결 기록. 자료가 없는 필드/규칙은 미확인으로 남긴다. 기존 승인 원문 내 과거 조항의 후속 대체는 CLAUSE_OVERLAYS 우선 대조.

## 6. 반환 자료 (파일명 제안, UTF-8, CSV 스키마 명시)

`09_development/returns/reboot04_g7/`에 다음을 생성. 모든 신규 실행은 NOT_RUN, 분석 결과는 별도 열. 원문 경로/줄/commit/blob, 실제 코드/저장 위치, 상태/조건/예상 결과, 결정/미결/검수 참조를 포함. 자료에 개인 경로나 실제 플레이 저장 전문 등 불필요한 개인 정보는 넣지 않는다.

| 파일 | 요구 내용 |
|---|---|
| G6_KB_REGISTRATION_VALIDATION_V01.json | 승인 원문·체크섬·고정 인용·관리 검증·역사 실패·원격 커밋/트리 |
| G7_LEGACY_SAVE_COMPATIBILITY_MAPPING_V01.csv | 이전 캠페인/프로필/키/스키마·fixture·구40 기록과 신규109 분리, 사용자 정책 필요 여부 |
| G7_STATE_FIELD_MAPPING_V01.csv | 캠페인~정산/탐사/전투/카드/유물/지원/기믹/선택/통신·설정의 필드/정의·리셋·보존/실제 vs 목표/근거 |
| G7_RNG_AND_TRANSACTION_MAPPING_V01.csv | 영역/시드·상태/확정·미확정/부모·자식/멱등/롤백·4096/재추첨 금지 사례 |
| G7_SAVE_BOUNDARY_AND_REPLAY_MAPPING_V01.csv | 안전 경계/필수 대기/금지/정산/표현 커서/통신 종료/적 확장 연결 |
| G7_STORAGE_CAPACITY_AND_COMPATIBILITY_REVIEW_V01.md | 32,768 과거 제한·기존 환경/할당량·측정 근거·최대 상태 산정 조건·정책 대안, 실제 미실측 명시 |
| G7_SAVE_SCHEMA_CONTRACT_V01.md | 기술 제안 스키마/버전/원자성/검증·복원·오류/이전 접근·미결·추후 테스트 계획 |
| G7_REGRESSION_TEST_INDEX_V01.csv | 기존 공식 검수 전체+신규 제안, 원문 기대값·환경·fixture/seed·선후·중복 관계·실행 상태, G1 152 원문 유지 |
| G7_VALIDATION_PLAN_V01.md | G7-T01~12 상세, 정적/단위/통합/브라우저/오프라인·실제 구현 후 검수 계획 및 증거 기준 |
| G7_CONFLICTS_AND_OPEN_ITEMS_V01.csv | 실제 신규 총감독 결정/기술/조건부/미확인/역사/후속 구분, 36행 추적 및 G6 적 제작 중 |
| G7_TECHNICAL_REVIEW_V01.md | 검토 범위/출처/실제 코드 차이/저장 상태·누락/미결/검수 수량·한계 |
| G7_CHATGPT_HANDOFF_V01.md | 실제 결정 필요 사항만 선택지/근거/영향, 다음 G8 재개 위치 및 미결 |

## 7. 완료 조건

첨부 원본·체크섬·고정 blob 대조; 기존 파일 보호. `python3 -B tools/kb_index.py --write`, `python3 -B tools/kb_index.py`, `python3 -B tools/kb_current.py`, `python3 -B tools/kb_validate.py`, `python3 -B tools/kb_validate.py --references`의 실제 명령/종료코드/로그와 기준 대비 차이를 기록(저장소 공식 절차 우선). 기존 고정 실패 PR5 T04 및 직전 main T04/T09/T12를 은폐하거나 기대값을 완화하지 않는다. 신규 깨진 링크0 및 기존 원문/게임 코드/효과/수치/대사/자산 변경0. 원격 작업 브랜치·커밋·트리 확인, PR 반환. main 병합 별도 승인. G7 사전 분석 완료는 G7 기획 최종 채택이나 새 저장 구현·새 테스트 PASS가 아니다. G8에서 G0~G7 통합 구현 명세, 총감독 별도 구현 승인 후 실제 Codex REBOOT04 작업.
