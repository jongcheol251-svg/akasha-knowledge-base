# FAR LIGHT — EN-0D 주인공 4능력 및 공용 카드 116정의 상세 교차 감사 V01

- 2026-12-01 KST / main c870c825876b8770db957d1e1d66e24f0cc3b409 / 시작 EN HEAD a4022d74ae41f19b7584d77042dad56728a5a0a5.
- 1차 정적 감사 및 미승인 적 개선 IDEA. 4능력 각19정의/38판본 + 공용40정의/80판본 = 116정의/232판본. 카드별 기본·강화 원문 매핑을 아래 보존. 실제 카드/적/코드/승인 변경 없음, NOT_RUN.
- G2 매핑 CSV 전체에서 scope 주인공/공용 232행 필터, owner+approved_name 116그룹, 각 base/upgraded 1행 확인. 원문 설계표 및 세부 규칙 읽음. 매핑의 기존 엔진 ID/런타임 일치 또는 전체 문구의 독립 기계 검증까지 주장하지 않음. lookup_key는 실제 엔진 ID라고 가정하지 않음.
- 최초 지시서 및 선행 EN0B/EN0C 감사, 최신 권속 수량 유연화 §10 유지. 일반27/엘리트9/보스15 계획, 권속 수량 유연.
- 원문: ../../04_cards/design/AKASHA_STRENGTH_DESIGN_v0.3.md (101c8e195d2a9e2b60c90329fb645908570e5afd), AKASHA_GRAVITY_DESIGN_v0.1.md (9ab14af1ab52a478054bc5ca453519ee4550cd79), AKASHA_PRISM_DESIGN_v0.3.md (fe60969096579c55de54511296ae44cd222334f8), AKASHA_EMBER_DESIGN_v0.1.md (11a949eee00b522238483b70ba14b7eb059cdd61), AKASHA_COMMON_CARD_DESIGN_v0.1.md (0289663fecb757943681b70bb2287370ed2e0107).
- ../../09_development/returns/reboot04_g2/G2_CARD_VARIANT_MAPPING_V01.csv (e1449bc817d4d31c8e75c6b4b35dd331221761b3); ../REBOOT_04_G_G1_COMBAT_ENGINE_INTEGRATION_DRAFT_V01.md (71a5fd31b3293c05ee5ca54a0f28e2967818fe5c); ../REBOOT_04_G_G2_CARD_PASSIVE_INTEGRATION_DRAFT_V01.md (5e78427283e2f788a5bf189e1774de2b4a3616f4), ../../07_approvals/REBOOT_04_G_G2_FINAL_INTEGRATION_APPROVED_V01.md (e88ad7bfc8cfdbb20e6ce9a9f307895f185854db).
- 현행 표시 근력/중력/광막/화염, 내부 strength/gravity/prism/ember. 표의 역사적 효과 문구(관통 등)는 그대로 보존하되 최신 G1/G2 방어 무시 속성 우선. G2-D02 스타터 정의는 레벨업·상점·일반 무작위 보상 생성/지급 제외, 명시 예외 우선. 공용은 모든 적격 에이전트 개인 덱, 레벨업 전용 카드 후보에 혼입 금지. 기본 스타팅 8장/4정의, 3공격+3방어+2고유, 3AP/5드로우. 특정 후기 카드 획득 강제 금지.

## 1. 능력별 감사 및 개선 예시
### 근력
- 추진력 개전0/기본최대5, 공격 카드 완료당1, 타격·대상 수와 무관. 단순 상시 공격 버프 아님. 소비 전 스냅샷 맥스 아웃, 리미트 브레이커/풀 스로틀 소비 뒤 공격 완료 획득, 머슬 포트리스 비공격 소비. 브레이크스루 실제 소비만, 보상 소급 금지. 스타팅 임팩트 너클3/아이언 가드3/리미트 브레이커1/파워 펌프1.
- 장점: 결투가 강타, 역장·축전기 다중타격, 포식 지정권속 선처치. 문제: 공격 소비 편중, 방어 소비를 선택하게 하는 적 부족, 가시/반격에 다중타격 부담, 저압/과부하 반복 무행동에서 장기 성장 악용 가능.
- IDEA: 중장비 위험 행동 예고→공격으로 저지하거나 방어로 받아낸 후 빈틈. 머슬 포트리스/리미트 브레이커 중 선택, 다른 능력도 실제 피해·방어·약화·기절 등의 별도 경로. 수치/적 정체/배치 미정.

### 중력
- 성공 약화/취약/무방비 결속, 기본 기준3 소비 후 붕괴 시도, 면역 실패 미획득, 붕괴 면역 가능 및 소비 반환 없음 시험, 파티 턴 종료 붕괴 만료, +30% 공격 피해(취약+25%와 합산). 싱귤러 코어 기준2 고정. 인력 카드 실행×대상 실제 적중(완막 포함), 해당 소유자 성공 상태 출처가 남아야, 간섭 기준 낮은 활성값3/4. G1 D03-4/5 출처·중첩 최신. 스타팅 그래비티 샷3/가드3/바인드1/크러시 임팩트1.
- 장점: 약화로 사격수 완막, 붕괴로 결투가/권속·모듈 저지, 무방비로 실제 방어 생성 억제, 광역 지원 및 자원 전달. 문제: 재구성체 면역4(+저항2), 심해 본체 영구 면역, 적응 내성/교란으로 상태 준비 불리. 페이즈 시프트 솔로 불가, 제로 그래비티/인력 다인 고점. 기절만으로 거상 방출을 취소할 수 없음.
- IDEA: 예고 강공을 약화시켜 완막 기회를 만들고, 방어 자세의 일반 방어 획득을 무방비로 억제하거나 집중 공격으로 돌파. 상태 면역 적에도 실제 공격/방어 경로. 특정 디버프 보유 자체를 승리 필수 열쇠로 강제하지 않음.

### 광막
- 실제 일반 방어 흡수의 1/3 잔광(분수 보존), 일반 방어→잔광→HP, 해당 타격 후 지급, 잔광 흡수/전환/자연 소실은 추가 획득 아님. 상한 없음, 턴 유지, 전투 종료 정리. 방어 무시 속성 해당 부분 및 간접/HP소모 우회. 총 방어=일반+잔광. 스타팅 프리즘 슬래시3/라이트 실드3/미라주 베일1/프리즘 버스트1.
- 장점: 사격수 완막, 광란 폭주/거상 방출, 추적자 유인, 심해 집행자/파쇄자 대응. 문제: 가시/교란 직접 간접, 절대 집행관 간접 집행 등 방어층 우회; 홀로그램 디코이 실제 대상 변경 필요(솔로/원래 자신/광역 제외). 앱솔루트 프리즘+이터널 프리즘+프리즘 임팩트 반복 방어·무소비 공격 고점 및 전투 지연.
- IDEA: 방어 성공 후 적이 자세를 잃는 보스(사격수의 행동 전체 완막과 차별), 예고된 단일 집중 및 광역 전환, 보호/약화/선제 처치도 대체 공략. 강제 HP 손실·무조건 방어 무시로 탱커를 억압하지 않음. 실제 방어 흡수/잔광 획득/흡수·총 방어 공격 기여를 이중 계상하지 않음.

### 화염
- 적 자연 화상 실제 HP 감소5당 잔열1(나머지 유지, 과잉 제외); 직접 화상 부여 카드 실행 시 전량 소비, 애쉬 필드 각 대상 같은 추가량. 강제 발동/폭발/재부여/확산은 자연 잔열 아님. G1 D03-2/3 비율 합산·내림, 실제 증가 경계, 인페르노 증가분/재부여 면역, 이터널 플레임 추가 자연 발동 합산·감소 총1. 스타팅 블레이즈 샷3/히트 베일3/이그니션1/플레어 버스트1.
- 장점: 역장·장갑·가시·방호 모듈의 공격 반응을 간접 우회, 권속 광역 화상/소비/확산, 지정권속 적 턴 DoT 처치 저지. 문제: 면역·정화형, 적응형 간접 내성, 심해 본체 영구 면역, 짧은 조우에서 자연 틱 기회 부족. 가시나 축전기의 핵심 타격 경험을 우회하는 것이 정상 전략인지 비교. 장기 권속 반복 부활에서 화상 확산/잔열/피닉스 회복 루프 검수.
- IDEA: 한정 재생 또는 경계·휴식 주기를 가진 생태형 적, 지속 피해가 생장/준비를 압박하고 직접 집중 공격도 가능. 화상 강제 필수나 모든 적 화염 면역 금지. 적의 정화/저항은 공개 예고와 대체 경로.

### 공용
- 특정 능력의 약점 보완, 직접/다중/출혈/방어 무시, 대상 방어, 정화/회복, 드로우/소멸/자원 등. 기존 적의 카드 수/중복/미사용AP 압박은 순환형 공용 빌드에 과중할 수 있음. 교란은 공용6종과 시리우스/백하 등 별도 연계(EN0C).
- IDEA: 직접 공격 완료 시점과 실제 피해·방어 흡수/상태의 결과를 구별하는 적, 방어 성공 및 선제 저지, 유한한 성장 준비 시간, 상태 정화/공격 타이밍 선택. 신규 공용 카드 추가·효과 변경은 별도 승인.
- EVS는 원문 초기 평가; 실제 피해·흡수·회복·드로우·AP·상태 추가 기여, 과잉/낭비·소비 비용 및 탐사 누적 손실을 계측. 적 무한 대기로 회복/자원 성장 파밍하는 상황과 정당한 숙련 보상 구별.

## 2. 개별 카드 매핑/전술 감사
각 행: G2 원문 매핑의 정의·비용·효과 및 원문 위치 + 적 공략/위험/후속 연구. 실제 엔진 상태 검증은 NOT_RUN. G1/G2 최신 오버레이 우선. 원문 효과 표기 및 flags 보존. 카드 개별 수정 제안 아님.

### 주인공 근력
| 카드 / 조회 키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 | 적 기믹 활용/문제/개선 연구 |
|---|---|---|---|---|
| 임팩트 너클 / `strength_strike` | 1 — 피해 6 | 1 — 피해 8 | AKASHA_STRENGTH_DESIGN_v0.3.md#L64 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L64 (강화 열) | 기본 공격/추진력 축적; 결투가 첫타 약함, 역장 소모; 초기 강타 준비·단일 경로 확보. |
| 아이언 가드 / `strength_guard` | 1 — 방어도 5 | 1 — 방어도 7 | AKASHA_STRENGTH_DESIGN_v0.3.md#L65 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L65 (강화 열) | 고정 사격수 완막, 축압 방출 대비; 초기 3AP로 완막 가능한 공격 예고 비교. |
| 리미트 브레이커 / `strength_drive` | 2 — 추진력을 모두 소비. 피해 10 + 소비당 2 | 2 — 추진력을 모두 소비. 피해 12 + 소비당 3 | AKASHA_STRENGTH_DESIGN_v0.3.md#L66 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L66 (강화 열) | 결투가 첫 강타·흡수 지정권속 저지; 역장/가시 타격별 조건, 추진력 소비 후 재획득. |
| 파워 펌프 / `strength_pump` | 0 — 추진력 2 획득 | 0 — 추진력 3 획득 | AKASHA_STRENGTH_DESIGN_v0.3.md#L67 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L67 (강화 열) | 휴면 준비·수문장 비공격 압력 감소; 저압 무행동 반복, 무료 카드 완료 반응 검수. |
| 래피드 크래시 / `strength_flurry` | 1 — 피해 4를 2회 | 1 — 피해 5를 2회 | AKASHA_STRENGTH_DESIGN_v0.3.md#L68 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L68 (강화 열) | 역장/축전기 양수 2타, 광란 HP타격; 가시 다회 손실; 초기덱 아님. |
| 카운터 임팩트 / `strength_counter` | 1 — 피해 4, 자신 방어도 4 | 1 — 피해 5, 자신 방어도 5 | AKASHA_STRENGTH_DESIGN_v0.3.md#L69 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L69 (강화 열) | 공방 동시 효과로 강공 대응, 규약 공격/방호 혼합; 압력은 공격 분류. |
| 블리츠 러시 / `strength_rush` | 1 — 피해 5, 자신 드로우 1 | 1 — 피해 7, 자신 드로우 1 | AKASHA_STRENGTH_DESIGN_v0.3.md#L70 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L70 (강화 열) | 공격+드로우, 과잉 반응 완료 횟수·교란 드로우; 순환 위험/보상. |
| 그라운드 제로 / `strength_fault` | 2 — 각 적에게 피해 8 | 2 — 각 적에게 피해 10 | AKASHA_STRENGTH_DESIGN_v0.3.md#L71 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L71 (강화 열) | 권속·복합 조우 광역; 추진력 한 장당1, 링크·KO·규약 대상 범위 검수. |
| 아머 브레이커 / `strength_crack` | 1 — 피해 4, 대상 취약 1 | 1 — 피해 4, 대상 취약 2 | AKASHA_STRENGTH_DESIGN_v0.3.md#L72 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L72 (강화 열) | 취약으로 파티 공격 집중; 철갑 장갑과 상태 취약 구별, 피해 후 상태·KO. |
| 포스 차징 / `strength_brace` | 1 — 방어도 5, 추진력 2 획득 | 1 — 방어도 6, 추진력 3 획득 | AKASHA_STRENGTH_DESIGN_v0.3.md#L73 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L73 (강화 열) | 휴면 준비/강공 방어 및 자원; 가속·수문장 비공격, 방어 생성/자원 초과 분리. |
| 기가 브레이크 / `strength_finish` | 2 — 관통 피해 14 | 2 — 관통 피해 18 | AKASHA_STRENGTH_DESIGN_v0.3.md#L74 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L74 (강화 열) | 완전 방어 무시로 일반 방어·잔광 우회, 장갑 피해감소/역장/영구 면역 무시는 아님. |
| 풀 스로틀 / `strength_full_throttle` | 1 — 추진력을 모두 소비. 소비당 피해 3 | 1 — 추진력을 모두 소비. 소비당 피해 4 | AKASHA_STRENGTH_DESIGN_v0.3.md#L75 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L75 (강화 열) | 추진력 소비 단일 강타, 지정권속·결투가; 최소 자원 조건, 맥스 아웃 선스냅샷. |
| 머슬 포트리스 / `strength_muscle_fortress` | 1 — 추진력을 최대 3 소비. 소비당 방어도 3 | 1 — 추진력을 최대 3 소비. 소비당 방어도 4 | AKASHA_STRENGTH_DESIGN_v0.3.md#L76 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L76 (강화 열) | 추진력을 방어로 소비, 사격수·거상·폭주 대응; 공격 소비와 경쟁하는 예고 필요. |
| 오버드라이브 / `strength_limit` | 2 — 전투 동안 최대 추진력 +2, 공격 피해 소비당 +1. 소멸 | 2 — 전투 동안 최대 추진력 +3, 공격 피해 소비당 +1, 추진력 2 획득. 소멸 | AKASHA_STRENGTH_DESIGN_v0.3.md#L77 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L77 (강화 열) | 장기 투자·추진력 최대/소비 보정; 무한 대기형 적에서 성장 악용 검수. |
| 컴뱃 부스터 / `strength_combat_booster` | 0 — 이번 턴 근력 2, 소멸 없음 | 0 — 이번 턴 근력 3, 소멸 없음 | AKASHA_STRENGTH_DESIGN_v0.3.md#L140 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L140 (강화 열) | 일시 근력과 다중타격, 축전기/역장 vs 가시; 무료 카드 반응. |
| 하이퍼 머슬 / `strength_hyper_muscle` | 1 — 전투 지속 근력 1, 소멸 | 1 — 전투 지속 근력 2, 소멸 | AKASHA_STRENGTH_DESIGN_v0.3.md#L141 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L141 (강화 열) | 지속 근력, 복합/장기 보스; 적 고유 성장과 비교, 다중타격 고점. |
| 액셀러레이터 / `strength_accelerator` | 2 — 전투 동안 공격 카드당 추진력 획득량 +1, 소멸 | 1 — 효과 동일, 소멸 | AKASHA_STRENGTH_DESIGN_v0.3.md#L142 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L142 (강화 열) | 공격 완료 추진력 가속; 복제/독립 공격/타격수와 구분, 장기전 투자 가치. |
| 맥스 아웃 / `strength_max_out` | 1 — 전투 동안 추진력이 최대치인 상태의 공격 피해 +25%, 소멸 | 1 — 공격 피해 +40%, 소멸 | AKASHA_STRENGTH_DESIGN_v0.3.md#L143 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L143 (강화 열) | 공격 사용 시작 최대 추진력 스냅샷; 소비 강타에도 적용; 취약 창에 집중. |
| 브레이크스루 / `strength_breakthrough` | 2 — 전투 동안 누적 추진력 소비 5마다 전투 지속 근력 1, 소멸 | 2 — 소비 3마다 전투 지속 근력 1, 소멸 | AKASHA_STRENGTH_DESIGN_v0.3.md#L144 (기본 열) / AKASHA_STRENGTH_DESIGN_v0.3.md#L144 (강화 열) | 실제 소비 누적 근력, 머슬 포트리스 포함; 장기 무행동/반복 성장 위험. |

### 주인공 중력
| 카드 / 조회 키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 | 적 기믹 활용/문제/개선 연구 |
|---|---|---|---|---|
| 그래비티 샷 / `gravity_shot` | 1 — 피해 6 [소멸 없음] | 1 — 피해 8 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L60 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L60 (강화 열) | 기본 공격, 붕괴/취약 집중 공격; 초기 상태 부여 후 남은 AP 중요. |
| 그래비티 가드 / `gravity_guard` | 1 — 방어도 5 [소멸 없음] | 1 — 방어도 7 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L61 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L61 (강화 열) | 기본 방어; 약화와 조합해 완막, 솔로 자원 경쟁. |
| 그래비티 바인드 / `gravity_bind` | 1 — 약화 1, 취약 1 [소멸 없음] | 1 — 약화 2, 취약 2 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L62 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L62 (강화 열) | 약화→취약 독립 부여, 결속/면역 소모; 재구성체 면역4/6 부담. |
| 크러시 임팩트 / `gravity_crush_impact` | 1 — 무방비 1 후 피해 5 [소멸 없음] | 1 — 무방비 2 후 피해 7 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L63 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L63 (강화 열) | 무방비 선부여 후 공격, 결속 붕괴가 같은 카드 공격에 반영 가능; 실제 성공 조건. |
| 제로 포인트 / `gravity_zero_point` | 0 — 약화 1 [소멸] | 0 — 약화 2 [소멸] | AKASHA_GRAVITY_DESIGN_v0.1.md#L64 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L64 (강화 열) | 0비용 약화, 면역 소진/강공 대비; 수문장·과잉 반응과 완료 사건. |
| 그래비티 실드 / `gravity_shield` | 1 — 자신 방어도 5 후 적 약화 1 [소멸 없음] | 1 — 자신 방어도 7 후 적 약화 1 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L65 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L65 (강화 열) | 자기 방어 후 적 약화, 사격수 완막·광역 대비; 적 공격량 변화 가시화. |
| 오비탈 슬링 / `gravity_orbital_sling` | 1 — 피해 5 후 드로우 1 [소멸 없음] | 1 — 피해 7 후 드로우 1 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L66 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L66 (강화 열) | 공격+드로우, 상태 준비 후 공격 순환; 교란/완료 반응. |
| 헤비 프레셔 / `gravity_heavy_pressure` | 1 — 피해 4, 붕괴 시 기본 피해 2배 [소멸 없음] | 1 — 피해 5, 붕괴 시 기본 피해 2배 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L67 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L67 (강화 열) | 붕괴 시 기본 2배 및 붕괴 보정; 실제 취약 창, 면역형과 편향 검수. |
| 오비탈 웨이브 / `gravity_orbital_wave` | 2 — 각 피해 7 [소멸 없음] | 2 — 각 피해 9 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L68 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L68 (강화 열) | 광역 공격, 상태 대상별 간섭/링크·권속; 파티 집중 vs 분산. |
| 중압 / `gravity_pressure` | 1 — 피해 4 + 해로운 상태 종류당 기본 피해 2 [소멸 없음] | 1 — 피해 5 + 해로운 상태 종류당 기본 피해 3 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L69 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L69 (강화 열) | 실제 서로 다른 해로운 상태 종류 수; 침잠 등 실제 극성만, 교란/고유 자원 제외. |
| 인력 / `gravity_attraction` | 1 — 전투 중 중력 간섭 4마다 간접 피해 8 [소멸] | 1 — 전투 중 중력 간섭 3마다 간접 피해 8 [소멸] | AKASHA_GRAVITY_DESIGN_v0.1.md#L70 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L70 (강화 열) | 상태 출처 남은 적에 카드 실행×대상 적중, 4/3 기준 간접8; 다인·권속 및 KO. |
| 중력 왜곡 / `gravity_distortion` | 1 — 전투 중 다른 종류의 지정 디버프 부여 시 지속시간 +1 [소멸] | 1 — 동일 +2 [소멸] | AKASHA_GRAVITY_DESIGN_v0.1.md#L71 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L71 (강화 열) | 다른 종류 약화/취약/무방비 지속 증폭; 장기전 및 정화형 적과 차별. |
| 그래비티 앵커 / `gravity_anchor` | 1 — 붕괴 부여 [소멸] | 1 — 붕괴 부여 (드로우 없음) [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L72 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L72 (강화 열) | 직접 붕괴, 강화 소멸 제거(드로우 없음); 면역/재부여 무변화/공격 준비. |
| 싱귤러 필드 / `gravity_singular_field` | 2 — 각각 약화 1, 무방비 1 [소멸 없음] | 2 — 각각 약화 2, 무방비 2 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L73 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L73 (강화 열) | 광역 약화/무방비, 다수 적 상대 지원; 독립 부여/면역·결속 대상별. |
| 이벤트 호라이즌 / `gravity_event_horizon` | 3 — 기절 [소멸 없음] | 3 — 기절 후 취약 2 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L74 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L74 (강화 열) | 3AP 기절, 위험 행동 저지; 거상 방출 취소 불가/권속 예약 예외, 저항. |
| 오비탈 월 / `gravity_orbital_wall` | 1 — 대상 방어도 5, 보호 1 [소멸 없음] | 1 — 대상 방어도 7, 보호 1 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L75 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L75 (강화 열) | 자신 포함 아군 방어+보호, 광역/집중 예고; 보호는 공격 피해만. |
| 페이즈 시프트 / `gravity_phase_shift` | 1 — 대상 행동 자원 1, 드로우 1 [소멸 없음] | 1 — 대상 행동 자원 1, 드로우 2 [소멸 없음] | AKASHA_GRAVITY_DESIGN_v0.1.md#L76 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L76 (강화 열) | 다른 생존 아군 AP1+드로우, 솔로 사용불가 정상; 특정 카드 필수 공략 금지. |
| 싱귤러 코어 / `gravity_singular_core` | 2 — 전투 중 필요 결속 3→2 [소멸] | 1 — 동일(비용만 감소) [소멸] | AKASHA_GRAVITY_DESIGN_v0.1.md#L77 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L77 (강화 열) | 결속 기준3→2 고정, 투자 후 붕괴 빈도; 면역 반복·설치 즉시 경계. |
| 제로 그래비티 / `gravity_zero_gravity` | 2 — 전투 중 매 파티 턴 첫 신규 붕괴 성공 시 생존 전열 각각 드로우 1 [소멸] | 2 — 동일 드로우 2 [소멸] | AKASHA_GRAVITY_DESIGN_v0.1.md#L78 (기본 열) / AKASHA_GRAVITY_DESIGN_v0.1.md#L78 (강화 열) | 턴 최초 신규 붕괴 성공 전열 드로우, 인원별 효율/상한, 무한 순환 검수. |

### 주인공 광막
| 카드 / 조회 키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 | 적 기믹 활용/문제/개선 연구 |
|---|---|---|---|---|
| 프리즘 슬래시 / `prism_slash` | 1 — 피해 6 | 1 — 피해 8 | AKASHA_PRISM_DESIGN_v0.3.md#L66 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L66 (강화 열) | 기본 공격; 방어 축적 이후 공격 경로, 초기 솔로 턴 자원. |
| 라이트 실드 / `prism_light_shield` | 1 — 방어도 5 | 1 — 방어도 7 | AKASHA_PRISM_DESIGN_v0.3.md#L67 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L67 (강화 열) | 일반 방어 실제 흡수→잔광, 사격수·광란·거상; 방어 무시/간접 편향. |
| 미라주 베일 / `prism_mirage_veil` | 1 — 방어도 6, 유인 | 1 — 방어도 8, 유인 | AKASHA_PRISM_DESIGN_v0.3.md#L68 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L68 (강화 열) | 방어+유인, 추적자·집행자 단일 공격; 솔로 유인 자체 가치 제한. |
| 프리즘 버스트 / `prism_relay` | 1 — 피해 4 + 총 방어도의 50%(추가 피해 최대 6) | 1 — 피해 5 + 총 방어도의 50%(추가 피해 최대 8) | AKASHA_PRISM_DESIGN_v0.3.md#L69 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L69 (강화 열) | 총 방어 절반 기반 상한 추가 피해, 소비 없음; 완막 후 공격 기회. |
| 리플렉트 엣지 / `prism_edge` | 1 — 피해 4, 자신 방어도 4 | 1 — 피해 5, 자신 방어도 5 | AKASHA_PRISM_DESIGN_v0.3.md#L70 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L70 (강화 열) | 공방 동시, 규약 공격/방호 혼합, 수문장 공격 분류. |
| 크리스탈 월 / `bulwark` | 1 — 방어도 7, 잔광 보유 시 추가 3 | 1 — 방어도 9, 잔광 보유 시 추가 4 | AKASHA_PRISM_DESIGN_v0.3.md#L71 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L71 (강화 열) | 잔광 보유 조건 방어, 반복 정상 공격의 활용; 간접 전용 적에서 축적 경로 부족. |
| 레이디언트 커버 / `prism_reserve` | 1 — 방어도 7 부여 | 1 — 방어도 9 부여 | AKASHA_PRISM_DESIGN_v0.3.md#L72 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L72 (강화 열) | 자기/아군 방어, 집중 표적·다중·광역 대비; 대상 기량/무방비. |
| 글리머 / `prism_layer` | 0 — 일반 방어도 30%를 잔광으로 전환 | 0 — 일반 방어도 50%를 잔광으로 전환 | AKASHA_PRISM_DESIGN_v0.3.md#L73 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L73 (강화 열) | 일반 방어→잔광 전환, 총량 불변, 흡수/생성 아님; 비공격 준비 및 이월. |
| 플래시 배리어 / `prism_flash_barrier` | 0 — 이번 턴 기량 2 획득 | 0 — 이번 턴 기량 3 획득 | AKASHA_PRISM_DESIGN_v0.3.md#L74 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L74 (강화 열) | 0비용 일시 기량, 거상 방출 등 방어 몰아쓰기; 종료/자동 방어 제외. |
| 프리즘 임팩트 / `shieldcast` | 1 — 총 방어도만큼 피해 | 0 — 총 방어도만큼 피해 | AKASHA_PRISM_DESIGN_v0.3.md#L75 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L75 (강화 열) | 총 방어 기반 무소비 단일 공격, 강화0; 축적 무한/장기 대기 악용. |
| 판타즘 / `prism_phantasm` | 1 — 방어도 7, 유인 | 1 — 방어도 7, 유인, 보호 1 | AKASHA_PRISM_DESIGN_v0.3.md#L76 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L76 (강화 열) | 방어+유인, 강화 보호; 원대상/전담/광역 구분. |
| 스펙트럼 돔 / `prism_bulwark` | 2 — 각자 방어도 5 부여 | 2 — 각자 방어도 7 부여 | AKASHA_PRISM_DESIGN_v0.3.md#L77 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L77 (강화 열) | 전체 전열 방어, 파쇄자/광역 방출, 1~4인 실제 흡수와 낭비. |
| 루미너스 리커버리 / `prism_guard` | 1 — 자신 잔광 5 소비, 대상 HP 4 회복, 소멸 | 1 — 자신 잔광 5 소비, 대상 HP 6 회복, 소멸 | AKASHA_PRISM_DESIGN_v0.3.md#L78 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L78 (강화 열) | 잔광5 소비 회복4/6 소멸; 장기 탐사 회복 가치, 초과/부활 제외. |
| 레이저 리플렉션 / `prism_facet` | 1 — 잔광 최대 10 소비, 소비당 피해 2 | 1 — 잔광 최대 10 소비, 소비당 피해 3 | AKASHA_PRISM_DESIGN_v0.3.md#L79 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L79 (강화 열) | 잔광 최대10 소비 공격, 생존과 순간 공격 경쟁; 위험 후 빈틈 활용. |
| 프리즘 코어 / `prism_core` | 1 — 기량 1 획득(전투 지속), 소멸 | 1 — 기량 2 획득(전투 지속), 소멸 | AKASHA_PRISM_DESIGN_v0.3.md#L80 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L80 (강화 열) | 지속 기량, 반복 방어 가치; 수동 대기·무한 방어 검수. |
| 이터널 프리즘 / `prism_reflect` | 2 — 전투 동안 잔광 획득 비율 +1/6, 소멸 | 2 — 전투 동안 획득 비율 +1/3, 잔광 5 획득, 소멸 | AKASHA_PRISM_DESIGN_v0.3.md#L81 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L81 (강화 열) | 흡수율 증가, 분수 보존; 반복 공격 적에서 축적, 간접 우회 적에서 약세. |
| 미러 아머 / `prism_mirror_armor` | 1 — 공격 피해 완막마다 공격한 적에게 간접 피해 2 | 1 — 간접 피해 3 | AKASHA_PRISM_DESIGN_v0.3.md#L167 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L167 (강화 열) | 양수 타격 실제 완막마다 간접 반격, 광란/집행자/다중타격; KO 잔여 중단. |
| 홀로그램 디코이 / `prism_hologram_decoy` | 1 — 자신의 유인으로 적 단일 공격 대상이 변경될 때마다 방어도 3 | 1 — 방어도 5 | AKASHA_PRISM_DESIGN_v0.3.md#L168 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L168 (강화 열) | 실제 유인으로 단일 대상 변경 시 행동당 방어; 솔로/원래 자신/광역 제외. |
| 앱솔루트 프리즘 / `prism_absolute_prism` | 2 — 자기 턴 시작 시 현재 잔광의 20%만큼 일반 방어도 획득 | 2 — 30% | AKASHA_PRISM_DESIGN_v0.3.md#L169 (기본 열) / AKASHA_PRISM_DESIGN_v0.3.md#L169 (강화 열) | 턴 시작 잔광20/30% 일반 방어 무소비; 자기 증폭·전투 지연 위험. |

### 주인공 화염
| 카드 / 조회 키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 | 적 기믹 활용/문제/개선 연구 |
|---|---|---|---|---|
| 블레이즈 샷 / `ember_blaze_shot` | 1 — 공격 피해 6 | 1 — 공격 피해 8 | AKASHA_EMBER_DESIGN_v0.1.md#L54 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L54 (강화 열) | 기본 직접 공격, 면역/간접 내성에 대체 경로; 결투가 첫타 기준. |
| 히트 베일 / `ember_heat_veil` | 1 — 방어도 5 | 1 — 방어도 7 | AKASHA_EMBER_DESIGN_v0.1.md#L55 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L55 (강화 열) | 기본 방어; 화상 기다리는 동안 생존, 방어와 부여 AP 경쟁. |
| 이그니션 / `ember_ignition` | 1 — 화상 3 | 1 — 화상 4 | AKASHA_EMBER_DESIGN_v0.1.md#L56 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L56 (강화 열) | 화상3/4+잔열, 방어층 우회; 재구성 면역/정화, 자연 틱 실현. |
| 플레어 버스트 / `ember_flare_burst` | 1 — 화상 전량 소비, 소비당 간접 피해 2 | 1 — 화상 전량 소비, 소비당 간접 피해 3 | AKASHA_EMBER_DESIGN_v0.1.md#L57 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L57 (강화 열) | 화상 전량 소비 간접 폭발, 역장/장갑 우회; 자연 틱·잔열 포기. |
| 스파크 / `ember_spark` | 0 — 화상 1 | 0 — 화상 2 | AKASHA_EMBER_DESIGN_v0.1.md#L58 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L58 (강화 열) | 0비용 화상, 면역 제거 및 잔열 소비 타이밍; 무료 완료 반응. |
| 블레이징 엣지 / `ember_blazing_edge` | 1 — 공격 피해 4, 화상 2 | 1 — 공격 피해 5, 화상 3 | AKASHA_EMBER_DESIGN_v0.1.md#L59 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L59 (강화 열) | 직접 공격 후 화상, 피해로 KO 시 부여 미실행/잔열 미소비. |
| 플레임 실드 / `ember_flame_shield` | 1 — 자신 방어도 5, 대상 화상 2 | 1 — 자신 방어도 7, 대상 화상 2 | AKASHA_EMBER_DESIGN_v0.1.md#L60 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L60 (강화 열) | 방어와 화상, 강공 대비하며 지속 피해; 규약 방호 조건. |
| 히트 사이클 / `ember_heat_cycle` | 1 — 화상 2, 자신 드로우 1 | 1 — 화상 3, 자신 드로우 1 | AKASHA_EMBER_DESIGN_v0.1.md#L61 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L61 (강화 열) | 화상+드로우, 지속 피해/순환; 교란 및 손패 상한. |
| 리이그니션 / `ember_reignition` | 0 — 이번 턴 다음 화상 소비량의 25%를 재부여 | 0 — 이번 턴 다음 화상 소비량의 50%를 재부여 | AKASHA_EMBER_DESIGN_v0.1.md#L62 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L62 (강화 열) | 다음 실제 소비 재부여, 비율 합산 후 내림/면역; 반복 소비 루프 검수. |
| 애쉬 필드 / `ember_ash_field` | 2 — 각 적에게 화상 3 | 2 — 각 적에게 화상 4 | AKASHA_EMBER_DESIGN_v0.1.md#L63 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L63 (강화 열) | 광역 화상, 잔열 카드당1회 소비 각 대상 보너스; 권속·복합 조우 고점. |
| 인페르노 / `ember_inferno` | 2 — 현재 화상 +50%, 소멸 | 2 — 현재 화상 +100%, 소멸 | AKASHA_EMBER_DESIGN_v0.1.md#L64 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L64 (강화 열) | 현재 화상 증폭, 양수 증가분 면역; 장기 생존 적 투자 가치. |
| 애프터번 / `ember_afterburn` | 1 — 화상 피해 즉시 1회 발동, 화상 감소 없음, 소멸 | 1 — 즉시 2회 발동, 화상 감소 없음, 소멸 | AKASHA_EMBER_DESIGN_v0.1.md#L65 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L65 (강화 열) | 화상 강제 즉시 1/2회, 자연 잔열/오버히트 미적용; 지정권속 저지. |
| 백드래프트 / `ember_backdraft` | 1 — 화상 최대 5 소비, 소비당 간접 피해 3 | 1 — 화상 최대 5 소비, 소비당 간접 피해 4 | AKASHA_EMBER_DESIGN_v0.1.md#L66 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L66 (강화 열) | 최대5 화상 소비 간접, 일부 남겨 자연 틱; 간접 내성/과잉 피해. |
| 체인 이럽션 / `ember_chain_eruption` | 2 — 선택 적 화상 전량 소비, 모든 적에게 각각 소비당 간접 피해 1 | 2 — 선택 적 화상 전량 소비, 모든 적에게 각각 소비당 간접 피해 2 | AKASHA_EMBER_DESIGN_v0.1.md#L67 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L67 (강화 열) | 선택 한 적 화상 전량 소비 전체 간접; 광역 권속·링크·KO 경계. |
| 피닉스 플레임 / `ember_phoenix_flame` | 1 — 화상 5 소비, 자신 HP 5 회복, 소멸 | 1 — 화상 5 소비, 자신 HP 8 회복, 소멸 | AKASHA_EMBER_DESIGN_v0.1.md#L68 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L68 (강화 열) | 화상5 소비 회복5/8 소멸; 탐사 유지와 화력 경쟁, 반복 권속 악용 검수. |
| 와일드파이어 / `ember_wildfire` | 1 — 전투 동안 화상 보유 적 처치 시 보유 화상 25%를 나머지 모든 적에게 부여, 소멸 | 1 — 같은 효과 50%, 소멸 | AKASHA_EMBER_DESIGN_v0.1.md#L69 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L69 (강화 열) | 처치 당시 잔여 화상 확산; 실제 KO/흡수/정지 자격 별도, 면역·최종 KO. |
| 플래시포인트 / `ember_flashpoint` | 1 — 전투 동안 자신이 부여한 화상이 10의 배수를 새롭게 통과할 때마다 간접 피해 3, 소멸 | 1 — 간접 피해 5, 소멸 | AKASHA_EMBER_DESIGN_v0.1.md#L70 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L70 (강화 열) | 자신 실제 성공 화상 증가 10경계당 간접3/5; 면역/다중 경계, 적 정화. |
| 오버히트 / `ember_overheat` | 1 — 전투 동안 화상 10 이상인 적의 자연 화상 피해 +25%, 소멸 | 1 — 자연 화상 피해 +50%, 소멸 | AKASHA_EMBER_DESIGN_v0.1.md#L71 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L71 (강화 열) | 화상10 이상 자연 피해 증폭; 재구성/짧은 조우에서 준비 손실. |
| 이터널 플레임 / `ember_eternal_flame` | 2 — 전투 동안 적 턴 종료 자연 화상 피해 1회 추가, 소멸 | 2 — 자연 화상 피해 2회 추가, 소멸 | AKASHA_EMBER_DESIGN_v0.1.md#L72 (기본 열) / AKASHA_EMBER_DESIGN_v0.1.md#L72 (강화 열) | 추가 자연 틱1/2, 감소 총1, 실제 HP 잔열; 긴 조우/과잉 피해/KO. |

### 공용
| 카드 / 조회 키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 | 적 기믹 활용/문제/개선 연구 |
|---|---|---|---|---|
| 연속 타격 / `common_combo_strike` | 1 — 피해 3×2 | 1 — 피해 4×2 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L25 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L25 (강화 열) | 역장·축전기·광란 대응; 가시 및 공격 타격과 카드 완료 구분. |
| 강타 / `common_heavy_strike` | 2 — 피해 15 | 2 — 피해 19 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L26 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L26 (강화 열) | 결투가 첫타/지정권속 저지, 높은 AP 요구; 초기 획득 강제 금지. |
| 정밀 사격 / `common_precision_shot` | 1 — 피해 6, 완전 관통 | 1 — 피해 6, 완전 관통, 유지 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L27 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L27 (강화 열) | 완전 방어 무시(공격), 일반 방어/잔광 우회; 장갑 감소·역장·영구 면역 별개. |
| 열상 / `common_laceration` | 1 — 피해 4 후 출혈 2 | 1 — 피해 5 후 출혈 3 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L28 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L28 (강화 열) | 공격 후 출혈, 공격 행동 완료 틱; 무행동/기절/간접 반응의 차이. |
| 견제 사격 / `common_suppressive_shot` | 1 — 피해 4 후 약화 1 | 1 — 피해 6 후 약화 1 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L29 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L29 (강화 열) | 피해+약화로 강공 대비; 면역/KO, 상태 부여와 피해 구별. |
| 급소 공격 / `common_vital_strike` | 1 — 피해 4 후 취약 1 | 1 — 피해 5 후 취약 2 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L30 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L30 (강화 열) | 피해+취약, 후속 집중 화력; 실제 추가 피해 계측. |
| 방어 태세 / `common_defensive_stance` | 2 — 방어도 14 | 2 — 방어도 18 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L31 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L31 (강화 열) | 2AP 큰 방어, 광란 폭주/거상/집행자; 실제 흡수와 소실 비교. |
| 긴급 엄폐 / `common_emergency_cover` | 0 — 방어도 3, 소멸 | 0 — 방어도 3, 소멸, 지참 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L32 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L32 (강화 열) | 0AP 소멸 방어, 개전 가속/급한 완막; 강화 지참 및 비용 반응. |
| 엄호 / `common_cover_ally` | 1 — 대상 방어도 7 | 1 — 대상 방어도 9 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L33 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L33 (강화 열) | 아군 방어, 표적 집중 대응; 대상 기량/무방비와 실제 흡수. |
| 집중 / `common_focus` | 0 — 드로우 1 | 0 — 드로우 2 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L34 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L34 (강화 열) | 0AP 드로우, 과잉 반응/수문장/교란 상한; 무한 순환 위험. |
| 전술 분석 / `common_tactical_analysis` | 1 — 드로우 3 | 1 — 드로우 3, 유지 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L35 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L35 (강화 열) | 1AP 드로우3, 강화 유지, 덱 희석 대응; 손패 공간/실제 드로우. |
| 심호흡 / `common_deep_breath` | 0 — 자원 1, 소멸 | 0 — 자원 1, 소멸, 지참 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L36 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L36 (강화 열) | 0AP AP1 소멸, 침잠/교란 압박 완화; 자원 초과/완료. |
| 전투 각성 / `common_combat_awakening` | 0 — 이번 턴 근력 1 | 0 — 이번 턴 근력 2 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L37 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L37 (강화 열) | 일시 근력, 다중 타격과 순간 저지; 카드 완료 횟수. |
| 방어 집중 / `common_guard_focus` | 0 — 이번 턴 기량 1 | 0 — 이번 턴 기량 2 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L38 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L38 (강화 열) | 일시 기량, 집중/광역 방어; 직접 방어에만 적격. |
| 응급처치 / `common_first_aid` | 1 — HP 4 회복, 소멸 | 1 — HP 6 회복, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L39 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L39 (강화 열) | 자기 회복4/6 소멸, 탐사 누적 손실; 초과 회복/KO·정산 구분. |
| 잔여 전력 / `common_remaining_force` | 2 — 현재 뽑을 더미 카드 수×2 피해 | 2 — 현재 뽑을 더미 카드 수×2 피해, 지참 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L40 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L40 (강화 열) | 뽑을 더미 수×2, 교란 포함; 대형 덱 고점, 빈 더미 재편 없음. |
| 임기응변 / `common_improvise` | 1 — 남은 손패 수×2 방어도 | 1 — 남은 손패 수×3 방어도 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L41 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L41 (강화 열) | 남은 손패×2/3 단일 방어, 교란 포함; 손패 유지와 상한. |
| 난도질 / `common_flurry` | 1 — 피해 2×4 | 1 — 피해 3×4 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L47 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L47 (강화 열) | 4타 역장·축전기 강점/가시 약점; 횟수·공격 행동·카드 완료 구별. |
| 상처 벌리기 / `common_open_wound` | 1 — 피해 5+대상 현재 출혈 | 1 — 피해 8+대상 현재 출혈 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L48 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L48 (강화 열) | 출혈 참조 추가 피해, 소비/강제 틱 아님; 공격형 적 상대 활용. |
| 무장 해제 / `common_disarm` | 1 — 약화 2 후 무방비 2 | 1 — 약화 3 후 무방비 3 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L49 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L49 (강화 열) | 약화→무방비 독립 사건, 강공 및 장갑 방어 대응; 면역 소모. |
| 전투 훈련 / `common_combat_training` | 2 — 전투 동안 근력 2, 소멸 | 2 — 전투 동안 근력 3, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L50 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L50 (강화 열) | 지속 근력2/3, 장기전 공격 투자; 선제 처치/반복 무행동 대비. |
| 방어 훈련 / `common_guard_training` | 2 — 전투 동안 기량 2, 소멸 | 2 — 전투 동안 기량 3, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L51 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L51 (강화 열) | 지속 기량2/3, 장기 방어 투자; 무한 방어·회복 탐사 악용. |
| 전술 재편 / `common_tactical_reform` | 0 — 남은 손패 전부 버리고 실제 버린 수만큼 드로우 | 0 — 동일, 지참 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L52 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L52 (강화 열) | 사용불가/유지/휘발 포함 일반 버림 후 드로우; 교란 재섞기·자기 재드로우 금지. |
| 정신 집중 / `common_mental_focus` | 1 — 다음 턴 자원 +2 | 1 — 다음 턴 자원 +3 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L53 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L53 (강화 열) | 다음 턴 AP+2/3, 위험 예고 준비; 침잠/후불제/기절 예약. |
| 해독제 / `common_antidote` | 1 — 모든 해로운 상태 정화, 소멸 | 1 — 정화 후 면역 1, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L54 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L54 (강화 열) | 해로운 상태 정화, 강화 면역1; 침잠 최대치 복원/현재 AP 자동 지급0, 교란 제거 아님. |
| 의료 키트 / `common_medkit` | 1 — HP 6 회복, 소멸 | 1 — HP 6 회복, 소멸, 유지 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L55 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L55 (강화 열) | 아군 회복6 소멸, 강화 유지; 집중 피해 대비·탐사 HP, 부활 아님. |
| 회복 촉진제 / `common_regen_booster` | 1 — 재생 3, 소멸 | 1 — 재생 4, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L56 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L56 (강화 열) | 재생3/4, 장기 생존; 실제 회복과 초과·KO·조기 종료 분리. |
| 방어 장비 / `common_defensive_gear` | 1 — 전투 동안 턴 시작 방어도 3, 소멸 | 1 — 턴 시작 방어도 5, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L57 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L57 (강화 열) | 턴 시작 방어3/5, 장기전, 자동 방어 기량 예외; 실제 흡수. |
| 전술 교본 / `common_tactics_manual` | 1 — 전투 동안 턴당 처음 0코스트 카드 1장 완료 후 드로우 1, 소멸 | 1 — 턴당 처음 2장 각각 완료 후 드로우 1, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L58 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L58 (강화 열) | 실제 0코스트 적격 직접 완료 드로우, 무료 자동 제외; 과잉 반응·무한 순환. |
| 되감기 / `common_rewind` | 1 — 버린 더미 카드 1장 선택해 손패 이동, 소멸 | 0 — 동일, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L59 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L59 (강화 열) | 버림 인스턴스 손패 이동(드로우 아님), 강화0; 교란 선택/상한/소멸·자원. |
| 최후의 수단 / `common_last_resort` | 1 — 피해 5+소멸 더미 카드 수×2 | 1 — 피해 5+소멸 더미 카드 수×3 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L60 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L60 (강화 열) | 실제 소멸 더미 수×2/3+5, 교란 포함; 반복 생성·소멸 고점. |
| 과잉 행동 / `common_overaction` | 0 — 이번 턴 앞서 사용한 자신의 카드 수×2 피해 | 0 — 해당 카드 수×3 피해 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L61 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L61 (강화 열) | 앞선 실제 자기 카드 완료 횟수 기반 0AP 공격; 과잉 반응과 발동 단위 대조. |
| 후불제 / `common_deferred_payment` | 0 — 자원 2, 다음 턴 자원 -2, 소멸 | 0 — 자원 2, 다음 턴 자원 -1, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L62 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L62 (강화 열) | 현재 AP2, 다음 턴 -2/-1, 소멸; 위험 행동 선제 저지 vs 미래 방어, 침잠 결합. |
| 비장의 수 / `common_trump_card` | 1 — 피해 16, 휘발 | 1 — 피해 16, 휘발 없음 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L63 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L63 (강화 열) | 1AP16, 기본 휘발/강화 없음; 결투가·지정권속·첫턴 공격 선택. |
| 재순환 / `common_recycle` | 1 — 전투 동안 버린 더미 재편마다 방어도 4, 소멸 | 1 — 재편마다 방어도 6, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L64 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L64 (강화 열) | 실제 버린 더미 재편 시 방어4/6, 소형 순환·교란, 무한 재편 금지. |
| 적응 / `common_adaptation` | 2 — 전투 동안 자신의 카드 소멸마다 방어도 3, 소멸 | 1 — 동일, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L65 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L65 (강화 열) | 실제 카드 소멸마다 방어3, 교란/휘발 포함; 자기 설치 제외·장기 유지. |
| 한계 초월 / `common_transcendence` | 3 — 전투 동안 다음 턴부터 기본 행동 자원 +1, 소멸 | 3 — 동일, 소멸, 지참 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L71 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L71 (강화 열) | 다음 턴부터 기본 AP+1, 설치 비용3; 긴 보스, 무한 대기 성장. |
| 전투 본능 / `common_combat_instinct` | 2 — 전투 동안 다음 턴부터 기본 드로우 +1, 소멸 | 2 — 기본 드로우 +2, 소멸 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L72 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L72 (강화 열) | 다음 턴부터 드로우+1/+2, 상한10 불변; 완전 봉쇄 해법 아님. |
| 불굴의 의지 / `common_indomitable_will` | 2 — 전투 동안 첫 치명 피해에서 HP 1로 생존, 소멸 | 2 — 동일, 소멸, 지참 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L73 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L73 (강화 열) | 첫 치명 피해 HP1 생존, 설치별 충전; 가시/방출/간접·KO 결과, 회복 아님. |
| 준비된 전술 / `common_prepared_tactics` | 1 — 전투 동안 다음 턴부터 매 턴 첫 카드 비용 -1, 소멸 | 1 — 동일, 소멸, 지참 | AKASHA_COMMON_CARD_DESIGN_v0.1.md#L74 (기본 열) / AKASHA_COMMON_CARD_DESIGN_v0.1.md#L74 (강화 열) | 다음 턴 첫 성공 카드 할인, 자연0도 소비; 실제 비용/전술 교본/무료 자동 구분. |

## 3. 적 기믹 개선 우선순위 및 검수
| 연구 ID | 문제 | 개선 예시 | 비교 지표 |
|---|---|---|---|
| D-R01 | 결투가 초기 첫타10, 역장3, 재구성 면역4/6 | 초반 능력별 복수 대응 창; 타격/피해/방어·상태 조건 분리 | 초기 8장/10~12장, 솔로4능력, 실제 기믹 경험/HP/AP |
| D-R02 | 카드 횟수·반복·AP 잔여 제한 중첩 | 제한보다 위험·보상 및 공개 예고, 동일 압박 연속 최소화 | 정상/무료/자동 카드 완료, 실제 자원·드로우, 무효 카드 |
| D-R03 | 방어형 능력의 활용 부족 또는 무한 축적 | 위험 공격 완막 후 취약 창, 단일 집중/광역 전환, 정상 공격 주기 | 실제 흡수·잔광·공격 기여, 유인 변경, 장기 지연 |
| D-R04 | 직접/간접 일방 편향 | 동일 적에 직접 공격·간접·기능 파괴/저지·방어 등 복수 경로 | 피해 유형별 실효/과잉, 상태 차단, 행동 저지 및 턴 |
| D-R05 | 다중 타격의 축전기 과부하 반복, 가시 과잉 반격 | 개별 위험/보상 명확화 및 예고, 안정화/빈틈 연구 | 양수 타격/실제 HP 타격/카드 완료 분리, KO·정산 |
| D-R06 | 권속 반복 부활 시 처치·화상 확산·회복/자원 루프 | 본체 집중/권속 저지 선택 유지, 생명주기 및 보상 적격 개별 대조 | 실제 KO/흡수/정지, 링크 DPS 중복 금지, 반복 수급 |
| D-R07 | 다인 자원 지원 고점과 솔로 무효 대상 | 특정 아군/카드 요구하지 않는 공략, 광역과 단일 가치 차별 | 동일 파티 인원 내 9개 편성군, 실제 지원 효과/낭비 |
| D-R08 | 교란·침잠·면역·정화 복합으로 대응 기회 소실 | 상태와 교란 구분, 후반 공개 위협·다양한 제거/감수 경로 | 손패/실제 드로우/AP/정화·소멸, 정상·완전 봉쇄 |
| D-R09 | 설치 성장/소멸/0코스트 순환, 장기 탐사 회복 | 적의 자연 위험 주기 및 선택 보상, 공통 카드 임의 너프 금지 | 유한성/종료/seed/전투·탐사 실효 회복, 정체/오류 |
- 공통 검수 E02~06/E07~40/E41~48, D01~06, G1 152/G2-T01~10 및 F5; CASE01~09. 초기·중기·완성 성장 및 동일 seed, 파티1~4 동일 적 스탯. 역할 비교는 동일 인원/편성 비용/성장/덱/유물 조건. 기믹 대응 정책과 무시 정책 비교, 실제 결과만 엔진 검수. 선제 처치 및 무피해 승리 자체를 실패로 간주하지 않음.
- 4능력+공용 116정의/232판본 1차 개별 감사 완료, 카드 효과/비용/획득/자산 변경 없음. 전체 35×116 전수 직적곱 실행·완전 상호작용 검수 아님. 유물109/동료6/지원12 및 실제 조우 검수 잔여. 다음 EN-0E 동료6인(169정의/338판본), 생성 전용2 및 선택 패시브24 상세 감사. EN-0 전체 미완료.
