# REBOOT 04-G · G4 지원·편성·통신 사전 기술 분석 요청 v0.1

《먼빛의 항로 — FAR LIGHT》 · 2026-11-30 KST
상태: 총감독 G3 통합 채택 및 G4 분석 착수 승인 후 Codex 실행. 읽기 전용 게임 기술 분석과 KB 등록만 요청. 게임 코드/효과/수치/원고/아트 변경 금지. main 병합 별도 승인.

## 1. 선행 G3 승인 등록

기준 main `e18cd20609bac4eebc51025a870e05a5971a44de` (PR #8 병합). 기준이 변경된 경우 기존 승인 범위와 차이를 확인 후 진행하고 반환에 기록한다.

첨부의 G3-D01 직접 승인서 원본, G3 통합 명세 v0.1, 본 요청서, CHECKPOINT 및 SHA256SUMS를 검증한다. 통합 명세에 대한 별도 총감독 최종 승인 메시지를 정확히 인용하고 원본 DRAFT 표기를 덮어쓰지 말고 별도 채택 오버레이로 처리한다. 승인 전이면 기획 마감 표기를 바꾸지 않는다. 등록 예정:
- `07_approvals/REBOOT_04_G_G3_D01_LEGACY_DISCOVERY_APPROVED_V01.md`
- `08_roadmap/REBOOT_04_G_G3_RELIC_INTEGRATION_DRAFT_V01.md`
- `07_approvals/REBOOT_04_G_G3_FINAL_INTEGRATION_APPROVED_V01.md` (실제 최종 승인 수신 후 별도 작성)
- `08_roadmap/REBOOT_04_G_G4_CODEX_PREANALYSIS_REQUEST_V01.md`
- 체크포인트/해시 원본 `09_development/history/reboot04_g3_closeout/` (신규 경로, 충돌 시 보고)

G3-D01 B안에 따라 현행 도감109종만, 구 발견 기록은 기존 캠페인에서만 열람, 기존 저장/원문 보존, 구40 효과/ID/자격 자동 승계 금지. G-OPEN-16 사용자 노출 해결과 저장 기술 미결 구분. G-OPEN-02 명시 무료 직접 미결, G-OPEN-07 기존 승인 해결 유지. G3-PLAN-01~08은 통합 채택 후 검수 계획, NOT_RUN. 109종 및 145행 기존 반환 원본 보존. 이전 KB 유지관리 규칙에 따라 원문/관리 커밋 분리, 보호 blob 누적, 색인·현재 상태·재개·현행 기준·오버레이 갱신. 총감독 최종 승인 전 새로운 정책을 추가하지 않는다.

## 2. G4 기준 원문

AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE G4 → CLAUSE_OVERLAYS → KB_MAINTENANCE 순서. 실제 실행 MONITOR v1.2 원본 ZIP SHA-256 `d947ed0d5b416e71d350782c94954226024428e245157f2bd9a0a0cdd0df9f32`(G3 반환 근거) 및 기존 검수 반환과 비교. 기존 코드 실행 금지, 실제 원본이 없으면 미확인으로 표시. 다음은 기준 main의 고정 원문 위치다.

| 경로 | Git blob |
|---|---|
| `02_characters/approved_operator/OPERATOR_COMMON_APPROVED.md` | `d377b705e6c2c04712f6a8d6a31adfd0b9c55767` |
| `02_characters/approved_operator/OPERATOR_ABILITIES_APPROVED.md` | `e2532450c071235d8ba203b968ae9487b56beb7a` |
| `07_approvals/REBOOT_04_E_E1_OPERATOR_UI_APPROVED_V01.md` | `d3003c4ad3835dffd4bdfef10efdc3f36c1fe81a` |
| `07_approvals/REBOOT_04_E_E2_SUPPORT_FLOW_APPROVED_V01.md` | `2b0635a1a117d59b07e4e733790468ba09e1a735` |
| `07_approvals/REBOOT_04_E_E3_ABILITY_LINK_APPROVED_V01.md` | `2cb1987baab9f88c74fba960c7f1be06c12c7e37` |
| `07_approvals/REBOOT_04_E_E4_COMMUNICATION_APPROVED_V01.md` | `3d86f1d882939030fd33ee78f44155e69be98703` |
| `07_approvals/REBOOT_04_E_E5_PRESENTATION_APPROVED_V01.md` | `912892c7521698eec70fe40f384637977cdc3159` |
| `07_approvals/REBOOT_04_E_E5_PORTRAIT_ASSET_APPROVED_V01.md` | `ddd63d3864daa7b4f42b007985709c36f5194da3` |
| `07_approvals/REBOOT_04_E_E6_INTEGRATION_APPROVED_V02.md` | `fee18bf1258fec3cb5539405c04183664eef7fd6` |
| `02_characters/approved_operator/OPERATOR_DIALOGUE_APPROVED.json` | `21f385d1d2e7f3ce36f711885505dad1ff048de7` |
| `05_scenarios/approved/operator_expressions/OPERATOR_DIALOGUE_WITH_EXPRESSIONS.json` (구 매핑) | `46a2712d6c2a3ca94430c667f0dcf3ac2b4ba740` |
| `05_scenarios/approved/operator_expressions/OPERATOR_DIALOGUE_WITH_EXPRESSIONS_E5_APPROVED_V01.json` (현행 채택) | `ce454ce788d6025354e1a6b0c40a18f692bd6abe` |
| `06_art_ui/PORTRAIT_REGISTRY_CURRENT.json` | `e5b9f34aedb8159e98061b4219acc0d6298ed148` |
| `08_roadmap/CHARACTER_SCRIPT_STANDARD_V1_0.md` | `fcd3e324a64febbd25bd61ed0b2dc9565aec3b25` |

인물별 JSON/TSV `02_characters/approved_operator/characters/` 및 `05_scenarios/approved/operator_expressions/characters/`는 해당 원문 판본에 대조한다. 과거 레지스트리/분할 JSON이 현행 E5 오버레이를 포함한다고 가정하지 않는다. G1-D01~D07/D04-ADD, G2-D01/D02, G3 기술 반환, R6 개별 승인 및 F2/F3/F4/F5/F6을 필요한 조항별로 연결한다. 실제 사용 경계와 표현을 분리한다.

## 3. 분석 A — 편성과 지원 공통 규칙

AGENT 최대4(주인공 첫 슬롯 고정·코스트0), OPERATOR 최대1, 중복 금지, 총 코스트5/8/11, 탐사 전 함선 편성/탐사 중 고정, 작전실 개방 필요. 원문에 따른 인물별 코스트와 영입/등급 조건 대조. OPERATOR는 HP/AP/덱/손패/일반 피격 없음, 전열 자원·선택 패시브 미이식, 피로도/부상 기존 예외 유지. 작전실 기본2회, 강화 I~V 3/4/5/6/7, 미개방0 및 편성 불가; 탐사 지원 잔량과 재사용 대기는 별개. 일반 유효 확정 1회 차감, 파티 턴 t 사용→t+1 불가→t+2 가능, 전투 종료 쿨다운만 초기화, 새 탐사 잔량 초기화. 상시 능력 및 통신은 소진 후에도 유지. 기존 폐기 유물의 잔량0 금지 규칙을 OP11에 승계 금지.

E1/E2/E6 화면별 혼합형, AGENT 2×2 고정 및 KO 슬롯 보존, OPERATION 독립, 슬롯13 SUPPORT, 정보 조회와 실제 지원 입력 분리, 유효 대상 재검사, 즉시 확정·취소/중복 입력·적 턴 차단. 전열 조작 캐릭터 전환과 대상 선택을 분리. NO TARGET/쿨다운/잔량/사용 불가 사유 및 잔량0 예외 표시 대조. 실제 픽셀·입력 구현은 G5, 연출은 G6. 카드 효과가 아니라 독립 지원 사건으로 연결.

## 4. 분석 B — 승인 지원 능력12종

원문 6인 발동1·상시1의 정확한 효과와 예외, 원문 위치/ID(실제 엔진 ID 미확인 시 빈 값), source owner, actor, target, trigger, effect, counter, KO/면역/최종 피격 대상, 반복/저장 경계, 관련 유물·카드·패시브, 필요한 시험을 행별 정리한다. 표 아래 값은 원문 탐색용이며 원문 전문과 후속 오버레이를 적용한다.

| 인물/코스트 | 발동 | 상시 |
|---|---|---|
| 루이/2 | 모든 톱니바퀴는 맞물린다! — 생존 지정 아군 AP2/드로우3 | 해체 분석 — 카드 적격 처치별 드로우1 |
| 루벨리아/2 | 생명의 샘 — 생존 지정 아군 HP12/재생3 | 평온한 휴식 — 치료 구역 30→40% |
| 보든/1 | 집중 조명 — 생존 지정 적 약화2/취약2/무방비2 | 특종의 가치 — 승리 Cr+20%, 각 지급 건 내림 |
| 시리우스/2 | 전술 지휘 — 생존 지정 아군 근력3 | 방어선 분석 — 적격 공격 개별 타격 직전 방어도 검사 +2 |
| 리샤/2 | 서로의 방패 — 생존 아군 전원 방어7/보호1 | 수호자의 조언 — 아군별 전투 첫 적격 공격 직전 방어5 |
| 백하/2 | 현장 정비 — 생존 지정 아군 기량3 및 3개 영역 교란 소멸 | 자원 감별 — 일반 채집 종류별 재료+1 |

E3의 보든 카드 효과 드로우 카운터에서 지원 드로우 제외, 루이 드로우 금지 때 AP는 유효, 루벨리아 최대HP 재생 및 명령 완료 아님, 보든 면역 모두 차단이어도 유효 지원 소비, 리샤 자동 방어 기량 보정 제외, 백하 기량→스냅샷→실제 소멸·신규 생성 제외 등 원문 예외를 빠뜨리지 않는다. F2 방어 무시 속성(실제 무시0 포함) 및 G1 리샤 전담의 원 대상/실제 피격자, 광역/다중·KO·부활·전투 종료, 루이 처치별 출처와 보든 실제 드로우를 대조. 전열 동명 카드(루이 등)와 지원을 이름으로 합치지 않는다. 실제 지원 능력 ID 및 레거시 키는 근거 없으면 미정.

## 5. 분석 C — G3 유물과의 교차 연결

G3_RELIC_MAPPING_V01 / EFFECT_MAPPING_V01의 109/145행에서 실제 지원/편성/통신 관련 유물을 전수 선별한다. OP01~11, AG01~04 등 실제 적격 조건으로 확인; 코드 접두어만으로 적용 여부 확정 금지. OP11 합동 전술 중계기: 매 전투 첫 유효 지원, 잔량0 허용, 사용자는 실제 OPERATOR, 원 능력 ID·원 동료 AGENT 출처 분리, 능력 균등 후 유효 대상 균등(리샤 전원), 상시 능력 차용 금지, 자동 대상은 수동화 금지, 실제 확정만 추첨, 후보 없음 정상 지원 자격 재검사, OP06 t+3, AG03/OP01/OP04 반응과 OP09 기록 초기화. OP07/08 일반 유지. 각 효과의 적용 여부/대기/충전/초기화/중복 발화/저장 복원·후속 통신을 매핑한다.

특히 빌린 능력 발동 통신의 실제 화자·원 인물 및 문구 정합성, 마지막 유료 지원과 잔량0 무료 지원의 support_used/support_exhausted 조건, 정상 지원 불가 이유와 무료 예외 상태 표시를 확인한다. 원문에서 화자/문구를 확정할 수 없는 사례는 신규 기획 후보로 구체 원문과 함께 반환; 임의 대사·효과 추가 금지. 실제 예가 없는 명시 무료 **직접 카드** 할인 소비(G-OPEN-02)는 지원 무료와 별개로 계속 미결. G1/D02와 G2/G3 승인 재심사 금지.

## 6. 분석 D — 통신 원고 및 조건 전수 대조

E4/E5/E6의 294행 = 6인×49(기본246+추가48). 원고 ID·화자·group·trigger·condition·text·expression을 원문/구 매핑/현행 E5 채택판과 대조한다. 기대: 36개 표정 변경/258 유지, 나머지 필드 불변. 독립적으로 조건 필드까지 확인하고 누락/중복·변조·실제 런타임 연결 차이 보고. 294는 승인 오퍼레이터 원고 전체 수이며 에이전트 카드 원고 수와 합치지 않는다. 에이전트 FB-16/17, FIELD/SYSTEM/REMOTE 연결은 실제 승인 파일 위치, 원고 수, 조건, 공개 가능 범위를 별도로 확인한다. 미확인 원고는 미결/후속 콘텐츠로 분리, 임의 창작·변경 금지. 실제 편성 OPERATOR와 현재 발화자 독립, 미편성 FIELD/SYSTEM 가능. 정보 공개/미발견 사건 노출 금지.

E4 우선순위(작을수록 먼저): 1 KO, 2 중상, 3 실패/긴급 귀환, 4 히든 실제 발동, 5 보스 격파, 6 귀환, 7 지원 소진, 8 지원 발동, 9 층 진입, 10 탐사 시작, 11 보스 발견, 12 엘리트 발견, 13 치료 발견, 14 보물, 15 상점, 16 채집, 17 일반 적, 18 전용 카드 발화, 19 일반 상황 발화. 치료 발견은 KO/생존 HP25% 이하 있으면 10과11 사이 승격. 이동/사건 완료 단위 최대1, 미출력 큐/지연 발화 금지, 실제 발견 처리는 모두 유지, 동순위 전용 RNG 및 직전 실제 출력 반복 방지. 최초 발견 단위, 히든 condition, 실제 지원 시도만 cooldown/no_charges 발화 및 반복 제한, 마지막 지원 잔량0 전환 우선, 조회/취소 무발화. 기존 필수 경고/사용 불가 사유 시스템 UI는 유지. G1-D06 현재 탐사 실제 채택 전문과 반복 방지 저장, 로드 중 타이핑은 전문 표시, 미출력 후보 재실행/새 발화 금지; 장기 기록 보관은 기존 미결을 유지. 엔진 난수/통신 난수/장식 난수 분리.

E5 표정 원본 승인: 활성65표정/124프레임(59쌍+6 single), 보존 curious2프레임, 고유126. 294 원고 수와 프레임 수 혼동 금지. Pained single/no blink, 일반 통신 Pained/Wound 제외, 실제 KO/중상/피격은 F4 우선. 구 `PORTRAIT_REGISTRY_CURRENT.json`의 서명/경로와 E5 후속 자산 참조 실제 차이 보고. 원본이 없다면 미확인, 새 이미지 제작 금지. 실제 PNG·음원·폰트 배포·깜박임/타이핑은 G6, UI와 입력은 G5. 애니메이션은 판정과 RNG에 영향 없음.

## 7. 반환 형식 및 합격 게이트

`09_development/returns/reboot04_g4/` 아래 다음 **제안 파일명**으로 반환한다(이름을 바꾸는 경우 인수인계에서 대응 기록).

| 파일 | 필수 내용 |
|---|---|
| `G3_KB_REGISTRATION_VALIDATION_V01.json` | 승인 출처, 첨부 SHA/CRC, 소스/관리 커밋, 보호 blob, 검수 종료 코드, 이전 실패 및 신규 차이 |
| `G4_FORMATION_SUPPORT_MAPPING_V01.csv` | 역할·자격·코스트·잔량·쿨다운·상시/발동·UI/저장 원문, 기존 엔진 대응 |
| `G4_OPERATOR_ABILITY_MAPPING_V01.csv` | 12종 1:1, 효과별 필요시 분리표, 실제 수치·대상·출처·예외·이벤트·유물·카드·검수 |
| `G4_SUPPORT_RELIC_INTERACTIONS_V01.csv` | G3 연계 적격 유물, 원문/효과 키/차용 주체·반응·잔량·RNG·통신 |
| `G4_COMMUNICATION_MAPPING_V01.csv` | 294 ID, 원고 원문/현행 표정/조건/trigger, 실제 엔진 대응·우선순위·범위/누락 |
| `G4_COMMUNICATION_EVENT_MAPPING_V01.csv` | 19 우선순위 및 실제 사건/최초·반복·출력·저장·미발견 정보 조건, FIELD/SYSTEM 별도 |
| `G4_PORTRAIT_AND_PRESENTATION_HANDOFF_V01.csv` | 활성/보존 레지스트리 차이·경로/해시 확인 범위·G5/G6 과제, 원고 변경 금지 |
| `G4_CONFLICTS_AND_OPEN_ITEMS_V01.csv` | 승인 해결/기술/조건부/신규 기획/후속 비교/역사 구분, G-OPEN 기존 ID 유지 |
| `G4_TECHNICAL_REVIEW_V01.md`, `G4_CHATGPT_HANDOFF_V01.md` | 출처 및 고정 판본, 누락·정합성·미결의 실제 예시, 필요한 신규 결정만 제시, 실행 상태 |

모든 매핑의 고유 키·경로·blob·판본/행/JSON Pointer·원문·오버레이·owner/검수 참조·runtime_status를 기록한다. 예전 시험값/목업/폐기 코드와 승인 판정을 구분하고 미확인 ID에 KB 검색 키 임의 적용 금지. 294 원고 전문은 외부 신규 공유 대신 KB 원문 참조와 판본 연결로 처리한다. 이미 승인된 명세를 다시 작성하지 않는다. 정확한 원문 확인 불가 시 진행을 멈추고 보고한다.

기존 E-T01~06, E2 세부 검수 및 공식 D01~D06, F/R/G1/G2/G3 검수와 G-OPEN36 유지. G4 신규 검수 계획은 NOT_RUN으로 신규 번호/기대값/증거/원문을 반환하며 실제 검증과 구분. 기존 고정 PR#5 T04 FAIL 및 구판 고정 검수의 T04/T09/T12 이력 보존; 신규 실패/깨진 링크 차이를 분리. `python3 -B tools/kb_index.py --write`, `python3 -B tools/kb_index.py`, `python3 -B tools/kb_current.py`, `python3 -B tools/kb_validate.py`, `python3 -B tools/kb_validate.py --references` 등 유지관리 절차를 따른다. 고정 과거 검수와 현행 검수 기준을 구분한다. 원문/관리 커밋 분리 및 현행 프로필 보호 blob 누적. 작업 브랜치/PR 반환, main 별도 승인. 실제 코드 실행/게임 구현/빌드/효과 수정/아트 제작 없음.
