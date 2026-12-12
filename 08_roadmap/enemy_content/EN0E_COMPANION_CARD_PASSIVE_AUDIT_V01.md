# FAR LIGHT — EN-0E 동료 6인 카드·생성·선택 패시브 상세 교차 감사 V01

- 2026-12-01 KST / main c870c825876b8770db957d1e1d66e24f0cc3b409 / 시작 EN HEAD f01743260916f6ea2ec93203126727081ecaa36e.
- 1차 정적 감사 및 미승인 적 개선 IDEA. 동료169정의/338판본, 생성2, 선택 패시브24. 기존 승인·코드·자산 불변, 실제 검수 NOT_RUN. 총감독 상세 기록 방식 및 권속 수량 유연화 유지.
- G2 카드 CSV 338행+생성2행, 동료/승인명 169개 그룹의 기본·강화 각1 확인, 패시브 CSV24행 대조. 원문 설계 및 G1/F2/F3/F6/D04/G2 승인 조항 확인. 매핑의 원문값/판정 주의/오버레이를 구분. 전체 JSON 및 엔진 ID/효과 실행 독립 대조를 주장하지 않음. KB-CARD는 조회키. 동명 장검 공격/정신 집중 등 소유자 분리.
- 출처: ../../02_characters/FRONTLINE_INDEX.json (8a5d3f8350c3a72cfc1d60bcc18c3ca37c145967); louis/LOUIS_V05_APPROVED_REDACTED.md (1208522dda562dd4993889e81a6801bce460f24b), rubelia/RUBELIA_V04_APPROVED.md (f087321cfb16078957deacc6622a6f8c1146c0f1), borden/BORDEN_V03_APPROVED.md (154ce9565fb6dd24cd5dfe72749de5efeeb55c1c), sirius/SIRIUS_V05_APPROVED.md (8f50869784cb5fbcebdf2a2b1174c0fa71aa6451), risha/RISHA_V08_APPROVED.md (ac6e02e256409fd69dfcc2fd3b470a398791d680), baekha/BAEKHA_V03_APPROVED.md (5cb8247b8cb73474851e4cf8c20cfb17fe31ff69), 모두 ../../02_characters/ 아래.
- ../../09_development/returns/reboot04_g2/G2_CARD_VARIANT_MAPPING_V01.csv (e1449bc817d4d31c8e75c6b4b35dd331221761b3), G2_PASSIVE_MAPPING_V01.csv (a28deb25ae05021d6169c7be53cfcb63c66fd254); ../REBOOT_04_G_G1_COMBAT_ENGINE_INTEGRATION_DRAFT_V01.md (71a5fd31b3293c05ee5ca54a0f28e2967818fe5c); ../REBOOT_04_G_G2_CARD_PASSIVE_INTEGRATION_DRAFT_V01.md (5e78427283e2f788a5bf189e1774de2b4a3616f4).
- ../../07_approvals/REBOOT_04_F_F2_DAMAGE_DEFENSE_HEAL_APPROVED_V01.md (9edf662849f6e4777d2de8c6073387e8d5c5d2f7), F3_STATUS_REACTION (3972ccba56f96f4e0c194710c0ba6ef5eb004916), F6_INTEGRATION (a678aa4dad460ba990bb169d3aa91f66a8b5b9e6), REBOOT_04_G_G1_D04_RISHA_DAMAGE_INTERCEPTION_APPROVED_V01.md (a4d827a7f33d1323e206293dfb2e54dbd8edb210), G1 D05 (8fd28eaa4724323ba24d1c1c08b0b09b51dd034d), G2 D01/D02 (948fabceac66fed2a087c032302886fcc6726f19), G2 최종 (e88ad7bfc8cfdbb20e6ce9a9f307895f185854db).
- 루벨리아/시리우스 04-D UI 승인 (a6363e327ede07d9288e86f799df4b169747c385, fbd550108986db22a28facf5cf91ecb7e61e98cd). 루벨리아 정화의 샘 현재 손패 전부 변환은 04-D 및 자기 원문 기준; 시리우스 v0.5의 '생성 직후 손패에 있는' 표현은 별도 타이밍 제한으로 확대하지 않음. 실제 기술 대조 필요. 별도 F3_INTEGRATION 파일 경로 404였으나 F6 링크의 정확한 F3_STATUS_REACTION 원문 확인.
- G2-D02 스타터 정의 무작위 일반 획득/상점/레벨업 제외, 예외만 유지. 선택 패시브 1개 활성(기본1+해금3, 탐사 전 변경); 24개 동시 발동으로 평가 금지. 시험 HP/전열 비용은 index 기준, 현재 런타임 확정 아님.

## 1. 동료별 전투 가치·문제·개선 원형
### 루이 (23/46, HP50/전열2, 스타터8)
볼트 지원/전투 충전(일반 턴 종료 해제), 충전 카드로 모드 선택, 별도 비용 없음, 두 모드 특별 설치. 독립 HP/덱/전열 없음, 공격 소유 루이. 번개의 창 기본 대기6/지원9 단일/전투6+3 별도/양쪽9+3. 카드 귀속 볼트 타격과 종료 독립 타격 분리(F3/G1), 이전 기본 자동 후속 공격 폐기. 스타터 번개의 창3 이능 방패3 마력 유도1 볼트 부탁해1. 기본 천재 마공학자 G2-D01 확정(개전 실제 충전 선택). 장점 단일/다중 타격과 지원 전환, 결투가/역장/축전기/권속. 문제 항상 전투 모드 유리 또는 가시로 지나친 불이익, 모드 선택 가치 부족, 반복 무료/자동 사건 혼동. IDEA 방호/노출 자세 전환으로 타격 구성과 방어 선택; 특정 볼트/충전 강제 금지. 검수 실제 타격·카드 완료·독립 자동, 모드 전환/재선택/동시, 충전 해제 전 종료 타격, KO/저장·시드. 
### 루벨리아 (27/54+물1, HP55/전열3, 스타터8)
오닉스·페블스 명령 각각1 슬롯, 자기 포함, 새 명령 취소/재배치, 완료 복귀, 일반 다음 파티 시작 전 만료, 깊은 유대는 턴 경과만 예외. 오닉스 실제 공격/간접 HP 피해 후 생존(HP 비용/완막/KO 제외); 페블스 실제 공격 직전(방어 무시도 적격). F3 대지의 반격 행동당 간접4/6, 예약 확정 시 보호 대상 KO 후에도 생존 공격자에게 필수 처리. 정령과의 교감 양 정령 각각 완료 라운드당 최대1회 다음 턴 드로우2. 정화의 샘 현재 손패 모든 교란→동일 위치 순환하는 물(소유자 유지), 변환은 사용/소멸/드로우 아님. 스타터 장검3 원형 방패2 대지의 수호1 치유의 물1 속박 주술1. 장점 예고 기반 예방/회복/상태 지원, 복수의 추적자·집행자·파쇄자 대응. 문제 완막으로 오닉스 미발동, 독립 간접/교란 중심에서 페블스 가치 감소, 표적 불명확·전담과 반응 혼동. IDEA 집중 표적+광역의 예고된 복합 조우, 정령 분산/집중 및 다른 방어·공격 대체 경로. 해체 주술은 실제 해제 가능 유익 상태 종류1/2 전량 제거, 고유 상태 무조건 해제 아님. 침묵의 장막 일시 음수 근력 허용/정화 복구, 광란 다중·강공 약화; 거상 특수 방출의 근력·약화 미적용 시험값 구별.
### 보든 (21/42, HP50/전열2, 스타터8)
운 시작2 최대4, 기본 패시브 개전+2. d6 불발/성공/대박 각1/3, 운2 소비 두 d6 최대 각각1/9,3/9,5/9; 기본 효과 항상, 성공/대박 배타, 최종 불발 운1, 조회/취소 RNG·자원 미소비. B03 최초 미소비 판정 예외는 유물 감사에서 정확히 대조. 실제 드로우 카운터(실시간 급상승4/베테랑6) 자신·다른 AGENT 카드 효과 및 알고리즘 포함, 기본/지원/선택 패시브/상한 실패/생성/변환/되감기 제외. 실전 감각 해당 대박 공격 뒤 근력1. 스타터 기관권총3 중형 방패3 정확한 사격1 특종 확보1. 장점 다중 타격·위험 행동 전 운 소비, 상태 부여 동료와 총알은 거짓말하지 않는다 연계. 문제 과잉 반응/패턴/교란의 순환 편향, 4인 카드 드로우 AP 및 다중 타격 과부하 루프. IDEA 위험 행동 저지 창에서 운 투자 선택, 불발 기본 효과 및 방어 대체 경로. 적이 운/대박을 승리 열쇠로 강제하지 않음. 실제 확률·RNG 저장·판정/자원 소비·드로우/생성 및 기회비용 계측.
### 시리우스 (30/60, HP65/전열2, 스타터8)
독립 채무 자원 없음, 오토마타 종족 상시 면역 없음. 교란 생성 위치/실제 드로우/소멸/변환 구분, EN0C 연결. 손실의 전가 적격 실제 자기 영역 생성당 광역 간접3/4(적 생성 포함), 자동 오류 검출 실제 교란 드로우2/3 방어, 손실의 자산화 실제 교란 소멸3당 AP1. 채무불이행/손실 처리 실제 소멸 수 합산 단일 피해/직접 방어. 시리우스 론 화상 대상 양수 공격 타격(완막 포함)마다 방어2/3, 화상 소비 아님; 아군 자연 화상은 화염 잔열에 포함. 협상 결렬 실제 무료 자동 공격과 부모 분리, 전쟁의 유산 원래 비용≥2(할인/무료 자동 포함), 준비 운동은 확정 비용 순서. 스타터 근접 격투술2 중갑 방어2 기체 오버클럭1 긴급 방호1 오류 수정1 손실 처리1. 장점 교란을 공격/방어/AP로 역이용, 화상 지원 및 고비용 무투. 문제 정보 오염/포자체 편향과 무한 순환, 교란 활용 없는 편성의 완전 봉쇄. IDEA 교란 생성 후 위험 행동으로 활용하는 적과 일반 공격형 적을 분산, 시리우스 강점 존중하되 다른 편성의 직접 사용·소멸/버림·선처치·방어 경로 확보. 특정 시리우스 방어 불가 교란 임의 신설 금지. SIR03/지원 및 최신 유물 세부 EN0F.
### 리샤 (35/70, HP70/전열3, 스타터9)
끈기 실제 HP 피해2당1, 나머지 이월/상한 없음, 공격/방어 무시/간접 포함, 방어 흡수·자발 HP 비용·최대HP 변경 제외. 실제 회복만 집계(자신/타인/재생/과생명 실제 증가), 이번 턴/지난 라운드/설치 이후 독립, 초과·최대치 증가 자체·정산 회복 제외. 과생명 종료 복원/초과 제거 피해 아님. 기본 불굴의 끈기 시작4. 스타터 장검3 결속 방패3 회복의 일격1 생명력 활성화1 도발1. D04-ADD: 대신 맞겠습니다1, 끈기1 보호1, 다음 적 턴 종료까지 지정 다른 아군 모든 적 공격 전담(광역/다중/복수/방어 무시), 강화 드로우1, 복수 관계 독립, 본인/아군 몫 독립 타격, KO 후 원래 유효 대상으로, 간접/HP 비용 제외. D05 원대상→유인→정보 포식/추적자 고유 기본량→전담→실제 피격자→방어/HP/반응. 독립 지정 상태/교란 원대상, 실제 피격자 연동 후속은 리샤. 수호자의 각오 유인 조건, 전담 자체 유인 아님. 장점 공격 집중·광역 전담·회복 전환, 실제 피해를 자원으로 역이용. 문제 반복 약한 적으로 무한 회복/끈기/AP/근력 성장, 과도한 집중 KO, 간접 중심 조우에서 전담 무용. IDEA 예고된 집중·광역 교대, 전담과 분산 방어 모두 합법, 생존·회복·공격 기회 균형; 강제 HP 피해로 끈기 획득 요구 금지.
### 백하 (33/66+참1, HP55/전열3, 스타터9)
소드캐리어3, 기본 수납3/전개0/배치0, 기본 패시브 전개1. 전개/회수/방어 배치/복귀 독립, 배치 다음 파티 시작 복귀, 방어 소진에도 배치 유지. KO 백하 모두 수납/기지급 방어 유지, 대상 KO 복귀 전개, 복귀≠전개·회수. F2-B 개별 배치당 기본5/강화6+대상 기량+적격 숙련된 어검방진1, 무방비 각각 내림. 자기 방어 배치/호위 검진 허용, 기운 전달/온화한 기운 다른 아군. 스타터 장검3 검술 방어3 어검 전개1 어검 연격1 어검방진1. 참0 피해6 소멸 생성 전용, 교란 아님. 청명검 자기 카드 참 생성 효과당 추가1, 자기 재귀/BA03 제외. 만검귀일2/1 실제 사용 기록+현재 소멸 더미의 고유 참 스냅샷, 기록 순서·재검사·무료 재사용·KO 중단, 새 기록/생성 금지·임의 상한 없음. 검세 정돈/검로 읽기 카드 자체 드로우 뒤 개인 추가 드로우 차단, 정화/면역 불가, 생성/직접 이동/재사용 허용. 장점 공격 소비/유지/방어 배치/참 축적 선택, 권속과 강공, 광역 방어. 문제 전개·회수 반복 자원/무작위 공격, 만검귀일의 실제 완료 횟수와 역장/가시/축전기, 장기 준비·드로우 차단. IDEA 예고된 고출력/노출 교대 및 방어 후 빈틈, 검을 방어 배치할지 공격에 소비할지 선택. 적이 검 자체를 파괴/독립 피격 슬롯으로 임의 취급 금지.

## 2. 전용 카드별 기본·강화 및 적 상호작용
역사적 원문 효과를 G2 매핑에서 보존, 오버레이 우선. 개별 기술 주의 및 실제 런타임 NOT_RUN. 카드를 수정하는 제안 아님.

### 루이
| 카드 / 조회키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 / 최신 오버레이 | 적 공략·위험 및 개선 연구 |
|---|---|---|---|---|
| 번개의 창 / `KB-CARD-louis-3450840f5f1e` | 1 — 피해 6. 지원: 피해 +3. 전투: 볼트가 피해 3. | 1 — 피해 8. 지원: 피해 +4. 전투: 볼트가 피해 4. | louis/LOUIS_V05_DATA.json#/cards/0/base / /cards/0/upgraded | 지원 단일 강타 vs 전투 별도 볼트 타격; 결투가 첫카드 합산·역장/축전기 타격별·가시 위험 비교. |
| 이능 방패 / `KB-CARD-louis-32826b6618d2` | 1 — 방어도 5. 충전. | 1 — 방어도 7. 충전. | louis/LOUIS_V05_DATA.json#/cards/1/base / /cards/1/upgraded | 직접 자기 방어+충전; 사격수 완막 및 모드 선택, 실제 흡수/낭비. |
| 마력 유도 / `KB-CARD-louis-0f0865a6a6e6` | 1 — 방어도 2. 드로우 1. 충전. | 1 — 방어도 4. 드로우 1. 충전. | louis/LOUIS_V05_DATA.json#/cards/2/base / /cards/2/upgraded | 소량 방어+드로우+충전; 교란·과잉 반응·보든 적격 드로우. |
| 볼트, 부탁해! / `KB-CARD-louis-614fb5128a4e` | 1 — 볼트가 피해 6. 전투: 피해 +5. | 1 — 볼트가 피해 8. 전투: 피해 +6. | louis/LOUIS_V05_DATA.json#/cards/3/base / /cards/3/upgraded | 볼트 단일 공격 전투 강화; 지정 권속 저지, 소유자는 루이. |
| 스크류드라이버 / `KB-CARD-louis-df4a8d89962b` | 2 — 피해 16. 지원: 피해 +5. | 2 — 피해 20. 지원: 피해 +7. | louis/LOUIS_V05_DATA.json#/cards/4/base / /cards/4/upgraded | 지원 단일 강타로 결투가/권속; 2AP 투자 및 가시 대비. |
| 마법 미사일 / `KB-CARD-louis-b6fcdaef4217` | 1 — 피해 6. 지원: 드로우 1. | 1 — 피해 8. 지원: 드로우 1. | louis/LOUIS_V05_DATA.json#/cards/5/base / /cards/5/upgraded | 지원 드로우; 공격·순환 경쟁 및 교란 드로우. |
| 전격 돌진 / `KB-CARD-louis-ada902499db7` | 1 — 볼트가 피해 8. 전투: 피해 +3. | 1 — 볼트가 피해 10. 전투: 피해 +4. | louis/LOUIS_V05_DATA.json#/cards/6/base / /cards/6/upgraded | 전투 모드 단일 볼트 고화력; 반격/방어·원카드 귀속. |
| 전광석화 / `KB-CARD-louis-937af979cac9` | 1 — 볼트가 피해 3×2. 전투: 타격 +1. | 1 — 볼트가 피해 4×2. 전투: 타격 +1. | louis/LOUIS_V05_DATA.json#/cards/7/base / /cards/7/upgraded | 전투 타격 추가; 역장/축전기/광란/가시, 카드 완료는1. |
| 보호의 팔찌 / `KB-CARD-louis-86065b088e86` | 1 — 아군에게 방어도 6. 충전. | 1 — 아군에게 방어도 8. 충전. | louis/LOUIS_V05_DATA.json#/cards/8/base / /cards/8/upgraded | 아군 직접 방어+충전; 추적자 집중/광역, 대상 기량. |
| 고속 충전 / `KB-CARD-louis-650935b71a2d` | 1 — 드로우 2. 충전. | 1 — 드로우 3. 충전. | louis/LOUIS_V05_DATA.json#/cards/9/base / /cards/9/upgraded | 드로우 후 충전; 교란·드로우 상한/보든·모드 타이밍. |
| 마공학적 해체 / `KB-CARD-louis-9eea2b78e378` | 1 — 피해 8. 처치 시 충전. | 1 — 피해 10. 처치 시 충전. | louis/LOUIS_V05_DATA.json#/cards/10/base / /cards/10/upgraded | 처치 충전; 권속 실제 KO vs 흡수/정지 자격 검수, 반복 소환. |
| 비상용 배터리 / `KB-CARD-louis-0cb68ae97352` | 0 — 드로우 1. 충전. 소멸. | 0 — 드로우 2. 충전. 소멸. | louis/LOUIS_V05_DATA.json#/cards/11/base / /cards/11/upgraded | 0AP 드로우·충전·소멸; 비용/완료/실제 소멸 사건 분리. |
| 정령 방호 / `KB-CARD-louis-d1325e4753fc` | 1 — 방어도 6. 지원: 방어도 +4. | 1 — 방어도 8. 지원: 방어도 +5. | louis/LOUIS_V05_DATA.json#/cards/12/base / /cards/12/upgraded | 지원 방어 합산; 기량 중복 금지, 사격수·거상. |
| 보조 연산 / `KB-CARD-louis-fe9770bd20d7` | 1 — 드로우 2. 지원: 순발력 1 획득. 소멸. | 1 — 드로우 3. 지원: 순발력 1 획득. 소멸. | louis/LOUIS_V05_DATA.json#/cards/13/base / /cards/13/upgraded | 지원 AP1+드로우; 순환 고점/침잠/에너지 포식. |
| 번개 송곳니 / `KB-CARD-louis-f716750eef7a` | 1 — 볼트가 피해 5. 전투: 취약 1. | 1 — 볼트가 피해 7. 전투: 취약 2. | louis/LOUIS_V05_DATA.json#/cards/14/base / /cards/14/upgraded | 전투 취약 후속; 면역·실제 생존 및 파티 화력. |
| 교차 전격 / `KB-CARD-louis-8c6c1f5ca712` | 1 — 피해 7. 지원: 피해 +3. 전투: 볼트가 피해 4. | 1 — 피해 9. 지원: 피해 +4. 전투: 볼트가 피해 5. | louis/LOUIS_V05_DATA.json#/cards/15/base / /cards/15/upgraded | 지원 기본량 증가/전투 별도 타격; 모드별 가시·역장/축전기. |
| 연쇄 번개 / `KB-CARD-louis-a7bc30f7350d` | 2 — 볼트가 모든 적에게 피해 7. 전투: 각 피해 +3. | 2 — 볼트가 모든 적에게 피해 9. 전투: 각 피해 +4. | louis/LOUIS_V05_DATA.json#/cards/16/base / /cards/16/upgraded | 볼트 광역; 권속·링크·KO/대상별 타격, 한 카드. |
| 스파크 폭발 / `KB-CARD-louis-d1b41202bc67` | 2 — 모든 적에게 피해 8. 충전. | 2 — 모든 적에게 피해 10. 충전. | louis/LOUIS_V05_DATA.json#/cards/17/base / /cards/17/upgraded | 광역 공격 뒤 충전; 권속 저지·모드 효과 소급 금지. |
| 전력 공급 / `KB-CARD-louis-c43348ba1293` | 1 — 다른 아군에게 순발력 1 부여. 지원: 대상 드로우 1. | 1 — 다른 아군에게 순발력 1 부여. 지원: 대상 드로우 2. | louis/LOUIS_V05_DATA.json#/cards/18/base / /cards/18/upgraded | 다른 아군 AP 및 지원 드로우; 솔로 무효/파티 지원 가치. |
| 잔류 전력 / `KB-CARD-louis-8bab7d369f5b` | 1 — 방어도 6. 이번 턴 충전 유지. | 1 — 방어도 8. 이번 턴 충전 유지. | louis/LOUIS_V05_DATA.json#/cards/19/base / /cards/19/upgraded | 방어+이번 종료 충전 유지; 대기에서 충전 생성 아님. |
| 완전 동기화 / `KB-CARD-louis-a509891a4160` | 2 — 충전. 전투 동안 턴 시작 시 충전. 소멸. | 1 — 충전. 전투 동안 턴 시작 시 충전. 소멸. | louis/LOUIS_V05_DATA.json#/cards/20/base / /cards/20/upgraded | 턴 시작 충전 설치; 장기전·개전/턴 시작 모드 선택 저장. |
| 모든 톱니바퀴는 맞물린다! / `KB-CARD-louis-72a9f1e1389e` | 2 — 전투 동안 충전 시 두 모드 활성화. 충전. 소멸. | 2 — 전투 동안 충전 시 두 모드 활성화. 충전. 소멸. 지참. | louis/LOUIS_V05_DATA.json#/cards/21/base / /cards/21/upgraded | 충전 시 양 모드; 긴 보스의 투자·복합 보정/발동 구분. |
| 볼트, 마음껏 뛰어놀아! / `KB-CARD-louis-0d3e9845616d` | 2 — 전투 동안 턴 종료 시, 전투: 볼트가 무작위 적에게 피해 6. 소멸. | 2 — 전투 동안 턴 종료 시, 전투: 볼트가 무작위 적에게 피해 8. 소멸. | louis/LOUIS_V05_DATA.json#/cards/22/base / /cards/22/upgraded | 턴 종료 무작위 볼트 공격; 독립 타격, 카드 사용/일반 공격 완료 아님; 충전 해제 전·KO·RNG. |

### 루벨리아
| 카드 / 조회키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 / 최신 오버레이 | 적 공략·위험 및 개선 연구 |
|---|---|---|---|---|
| 장검 공격 / `KB-CARD-rubelia-45554631c24b` | 1 — 피해 6. | 1 — 피해 8. | rubelia/RUBELIA_V04_DATA.json#/cards/0/base / /cards/0/upgraded | 기본 직접 공격, 상태 지원 이후 집중 피해; 동명 타 소유자 구별. |
| 원형 방패 / `KB-CARD-rubelia-df6bbad3f4f6` | 1 — 방어도 5. | 1 — 방어도 7. | rubelia/RUBELIA_V04_DATA.json#/cards/1/base / /cards/1/upgraded | 자기 방어, 페블스와 분담; 실제 흡수. |
| 치유의 물 / `KB-CARD-rubelia-82cc644c4036` | 1 — 오닉스 명령: 대상이 HP 피해를 받고 생존하면 재생 3. 소멸. | 1 — 오닉스 명령: 대상이 HP 피해를 받고 생존하면 재생 4. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/2/base / /cards/2/upgraded | 오닉스 실제 HP 피해 생존 후 재생; 완막/KO 제외, 탐사 유지. |
| 고요한 샘물 / `KB-CARD-rubelia-a4bf23dc9b21` | 1 — 오닉스 명령: 대상이 HP 피해를 받고 생존하면 HP 4 회복. 소멸. | 1 — 오닉스 명령: 대상이 HP 피해를 받고 생존하면 HP 5 회복. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/3/base / /cards/3/upgraded | 오닉스 생존 피해 후 즉시 회복; 집중 공격·간접 피해. |
| 생명의 샘 / `KB-CARD-rubelia-be45c371c22e` | 2 — 오닉스 명령: 대상이 HP 피해를 받고 생존하면 HP 3 회복. 재생 3. 소멸. | 2 — 오닉스 명령: 대상이 HP 피해를 받고 생존하면 HP 4 회복. 재생 4. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/4/base / /cards/4/upgraded | 오닉스 회복+재생; 큰 피해 및 장기전, 실제/초과 회복. |
| 정화의 샘 / `KB-CARD-rubelia-bfde4095f4b6` | 1 — 아군에게 방어도 5. 대상의 손에 있는 모든 교란 카드를 '순환하는 물'로 변환. | 1 — 아군에게 방어도 7. 대상의 손에 있는 모든 교란 카드를 '순환하는 물'로 변환. | rubelia/RUBELIA_V04_DATA.json#/cards/5/base / /cards/5/upgraded; 07_approvals/REBOOT_04_F_F3_STATUS_REACTION_APPROVED_V01.md | 현재 손패 교란 전부 물로 변환+방어; 정신 침식/정보 오염, 생성/소멸 아님. |
| 생명을 품은 물결 / `KB-CARD-rubelia-6c0677f85b20` | 2 — 모든 아군에게 재생 2. 소멸. | 2 — 모든 아군에게 재생 3. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/6/base / /cards/6/upgraded | 전체 아군 재생, 광역 압박의 실효 회복, KO/과치유. |
| 대지의 수호 / `KB-CARD-rubelia-0f32e91cf83b` | 1 — 페블스 명령: 대상이 공격받기 직전 방어도 9. | 1 — 페블스 명령: 대상이 공격받기 직전 방어도 12. | rubelia/RUBELIA_V04_DATA.json#/cards/7/base / /cards/7/upgraded | 페블스 공격 직전 예약 방어; 추적자/집행자, 방어 무시에도 발동. |
| 가시 돋친 암석 / `KB-CARD-rubelia-a24edb6b2a5a` | 1 — 페블스 명령: 대상이 공격받기 직전 방어도 4. 가시 3. | 1 — 페블스 명령: 대상이 공격받기 직전 방어도 5. 가시 4. | rubelia/RUBELIA_V04_DATA.json#/cards/8/base / /cards/8/upgraded | 예약 방어+가시; 다중 타격·치명타·KO 반응. |
| 대지의 축복 / `KB-CARD-rubelia-ab2e4ae3f32c` | 1 — 아군에게 기량 1. 소멸. | 1 — 아군에게 기량 2. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/9/base / /cards/9/upgraded | 지정 아군 기량, 광막/백하 직접 방어 보조, 자동 방어 제외. |
| 굳건한 수호 / `KB-CARD-rubelia-60f245a638e6` | 1 — 페블스 명령: 대상이 공격받기 직전 방어도 3. 보호 1. | 1 — 페블스 명령: 대상이 공격받기 직전 방어도 6. 보호 1. | rubelia/RUBELIA_V04_DATA.json#/cards/10/base / /cards/10/upgraded | 예약 방어+보호; 큰 공격·다중 피해, 보호 기간/실제 대상. |
| 대지의 반격 / `KB-CARD-rubelia-113d8031128f` | 1 — 페블스 명령: 대상이 공격받기 직전 방어도 5. 공격 후 공격자에게 피해 4. | 1 — 페블스 명령: 대상이 공격받기 직전 방어도 7. 공격 후 공격자에게 피해 6. | rubelia/RUBELIA_V04_DATA.json#/cards/11/base / /cards/11/upgraded; 07_approvals/REBOOT_04_F_F3_STATUS_REACTION_APPROVED_V01.md | 예약 방어 후 공격 행동당 간접4/6; 가시와 별개, 확정 예약은 보호 대상 KO 후에도 처리. |
| 속박 주술 / `KB-CARD-rubelia-2b66ccef7e80` | 0 — 약화 1. 소멸. | 0 — 약화 2. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/12/base / /cards/12/upgraded | 0AP 약화 소멸; 사격수 완막·면역·사용/소멸 구분. |
| 균열 주술 / `KB-CARD-rubelia-6b6094acea07` | 0 — 무방비 2. 소멸. | 0 — 무방비 3. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/13/base / /cards/13/upgraded | 0AP 무방비 소멸; 철갑/일반 방어 획득, 장갑 자체 제거 아님. |
| 억제 주술 / `KB-CARD-rubelia-d8d224e8caaa` | 1 — 약화 2. 무방비 2. 소멸. | 1 — 약화 3. 무방비 3. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/14/base / /cards/14/upgraded | 약화·무방비 별개 부여, 면역 소진 및 강공/방어 억제. |
| 반전 파동 / `KB-CARD-rubelia-5b9a61275420` | 1 — 모든 적에게 피해 8. 소멸. | 1 — 모든 적에게 피해 11. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/15/base / /cards/15/upgraded | 광역 공격 소멸; 권속 정리·생명 연결/동시 KO. |
| 해체 주술 / `KB-CARD-rubelia-dff550b8a022` | 0 — 해제 1. 소멸. | 0 — 해제 2. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/16/base / /cards/16/upgraded; 07_approvals/REBOOT_04_G_G1_D04_STACK_KO_APPROVED_V01.md#L50 | 적격 이로운 상태 종류 기본1/강화2 전체 제거; 장갑/역장/규약 등 고유 기믹 일괄 해제 금지. |
| 침묵의 장막 / `KB-CARD-rubelia-de95c265bfc9` | 1 — 적 턴 종료까지 모든 적의 근력 6 감소. 소멸. | 1 — 적 턴 종료까지 모든 적의 근력 8 감소. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/17/base / /cards/17/upgraded | 모든 적 일시 근력 감소, 음수/정화 복구, 다중 타격 강점; 간접/거상 특수 방출 예외. |
| 강제 속박 / `KB-CARD-rubelia-af5275698173` | 1 — 기절. 소멸. | 1 — 기절. 약화 1. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/18/base / /cards/18/upgraded | 기절 소멸; 위험 행동 저지, 기절 저항/면역 및 강제 방출 예외. |
| 정신 집중 / `KB-CARD-rubelia-b519cb21dc07` | 0 — 드로우 1. 소멸. | 0 — 드로우 2. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/19/base / /cards/19/upgraded | 0AP 드로우 소멸; 공용 동명과 다른 효과, 순환·교란. |
| 검과 주술 / `KB-CARD-rubelia-9781d3b061e6` | 1 — 피해 8. 이번 턴 카드를 소멸시켰다면 드로우 1. | 1 — 피해 11. 이번 턴 카드를 소멸시켰다면 드로우 1. | rubelia/RUBELIA_V04_DATA.json#/cards/20/base / /cards/20/upgraded | 실제 소멸 후 공격 드로우; 과잉 반응/패턴 반복 및 소멸 조건. |
| 주술의 잔향 / `KB-CARD-rubelia-3e5f416d2c12` | 2 — 피해 8. 이번 전투에서 자신이 소멸시킨 카드 1장당 피해 +3. | 2 — 피해 12. 이번 전투에서 자신이 소멸시킨 카드 1장당 피해 +3. | rubelia/RUBELIA_V04_DATA.json#/cards/21/base / /cards/21/upgraded | 자기 실제 소멸 누적 피해, 장기전/교란 대응; 타인 변환 제외. |
| 잔향의 방벽 / `KB-CARD-rubelia-e2981955e265` | 1 — 방어도 4. 이번 전투에서 자신이 소멸시킨 카드 1장당 방어도 +1. | 1 — 방어도 7. 이번 전투에서 자신이 소멸시킨 카드 1장당 방어도 +1. | rubelia/RUBELIA_V04_DATA.json#/cards/22/base / /cards/22/upgraded | 자기 소멸 누적 방어; 지속 피해 대비·장기 방어 고점. |
| 신비술의 이해 / `KB-CARD-rubelia-9782a977782c` | 2 — 전투 동안 자신의 소멸 카드 사용 시 방어도 3. 소멸. | 1 — 전투 동안 자신의 소멸 카드 사용 시 방어도 3. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/23/base / /cards/23/upgraded | 자기 소멸 카드 실제 사용 방어; 외부 소멸/미사용 휘발과 구분. |
| 깊은 유대 / `KB-CARD-rubelia-51aab481b5ea` | 2 — 전투 동안 정령은 명령을 완료할 때까지 턴이 지나도 배치를 유지합니다. 소멸. | 1 — 전투 동안 정령은 명령을 완료할 때까지 턴이 지나도 배치를 유지합니다. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/24/base / /cards/24/upgraded | 명령 턴 경과 유지, 비공격 적에도 준비 가치; 취소/KO/재배치 예외 유지. |
| 서로를 지켜주는 마음 / `KB-CARD-rubelia-d9bd1bba2889` | 2 — 전투 동안 정령 명령이 완료될 때 방어도 3. 소멸. | 2 — 전투 동안 정령 명령이 완료될 때 방어도 4. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/25/base / /cards/25/upgraded | 실제 정령 명령 완료 방어; 다중 공격 시 반복 발동·취소 미집계. |
| 소중한 동반자들 / `KB-CARD-rubelia-6ce44c92abdc` | 2 — 오닉스 명령: 대상이 HP 피해를 받고 생존하면 HP 5 회복. 페블스 명령: 대상이 공격받기 직전 방어도 12. 소멸. | 2 — 오닉스 명령: 대상이 HP 피해를 받고 생존하면 HP 6 회복. 페블스 명령: 대상이 공격받기 직전 방어도 15. 소멸. | rubelia/RUBELIA_V04_DATA.json#/cards/26/base / /cards/26/upgraded | 같은 아군 두 슬롯 독립 명령; 페블스 완막 시 오닉스 미발동 가능, 분산/집중 비교. |

### 보든
| 카드 / 조회키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 / 최신 오버레이 | 적 공략·위험 및 개선 연구 |
|---|---|---|---|---|
| 기관권총 / `KB-CARD-borden-a5964603f442` | 1 — 피해 3 × 2. | 1 — 피해 4 × 2. | borden/BORDEN_V03_DATA.json#/cards/0/base / /cards/0/upgraded | 기본 2타, 역장·축전기와 가시; 카드 1회. |
| 중형 방패 / `KB-CARD-borden-9e51b745b697` | 1 — 방어도 5. | 1 — 방어도 7. | borden/BORDEN_V03_DATA.json#/cards/1/base / /cards/1/upgraded | 기본 방어, 개전 생존 및 완막 공략. |
| 정확한 사격 / `KB-CARD-borden-6c2d63a3ea3d` | 1 — 피해 6. 성공: 피해 +2. 대박: 피해 +6. | 1 — 피해 8. 성공: 피해 +2. 대박: 피해 +6. | borden/BORDEN_V03_DATA.json#/cards/2/base / /cards/2/upgraded | 운 판정 기본/성공/대박 단일 피해; 결투가·지정권속, 불발 대체 방어. |
| 무차별 연사 / `KB-CARD-borden-e1d8fa04c97f` | 2 — 피해 4 × 3. 성공: 타격 +1. 대박: 타격 +2. | 2 — 피해 5 × 3. 성공: 타격 +1. 대박: 타격 +2. | borden/BORDEN_V03_DATA.json#/cards/3/base / /cards/3/upgraded | 판정별 타격 추가, 축전기·역장·가시·광란, RNG 재현. |
| 총알은 거짓말하지 않는다 / `KB-CARD-borden-af2a189aa010` | 2 — 피해 4 × 3. 대상의 약화, 취약, 무방비 종류당 타격 +1. | 2 — 피해 5 × 3. 대상의 약화, 취약, 무방비 종류당 타격 +1. | borden/BORDEN_V03_DATA.json#/cards/4/base / /cards/4/upgraded | 약화/취약/무방비 종류당 타격 추가; 중력/루벨리아 협동, 면역형 편향. |
| 베테랑의 감각 / `KB-CARD-borden-c13d11d4d1df` | 1 — 피해 7. 방어도 4. | 1 — 피해 9. 방어도 5. | borden/BORDEN_V03_DATA.json#/cards/5/base / /cards/5/upgraded | 공격+방어, 규약 공격/방호 혼합·강공 대비. |
| 근거 없는 비난 / `KB-CARD-borden-1a1ece2c107e` | 1 — 약화 1. 성공: 취약 1. 대박: 취약 1. 무방비 1. | 1 — 약화 2. 성공: 취약 1. 대박: 취약 1. 무방비 1. | borden/BORDEN_V03_DATA.json#/cards/6/base / /cards/6/upgraded | 기본 약화 및 판정별 상태 추가; 면역 독립 사건·공격 준비. |
| 악의적인 편집 / `KB-CARD-borden-a2d134ed834a` | 1 — 취약 1. 성공: 드로우 1. 대박: 드로우 2. | 1 — 취약 2. 성공: 드로우 1. 대박: 드로우 2. | borden/BORDEN_V03_DATA.json#/cards/7/base / /cards/7/upgraded | 취약+판정 드로우, 집중 공격·교란 및 적격 실제 드로우. |
| 논점 흐리기 / `KB-CARD-borden-0d22b73c6063` | 1 — 방어도 5. 성공: 지정 적에게 약화 1. 대박: 지정 적에게 약화 2. | 1 — 방어도 7. 성공: 지정 적에게 약화 1. 대박: 지정 적에게 약화 2. | borden/BORDEN_V03_DATA.json#/cards/8/base / /cards/8/upgraded | 방어+성공/대박 약화; 사격수 완막, 지정 적 생존. |
| 피해자 코스프레 / `KB-CARD-borden-bcb20017cb83` | 1 — 방어도 5. 성공: 방어도 +3. 대박: 보호 1. | 1 — 방어도 7. 성공: 방어도 +3. 대박: 보호 1. | borden/BORDEN_V03_DATA.json#/cards/9/base / /cards/9/upgraded | 기본 방어/성공 추가방어/대박 보호; 판정 효과 배타 및 피해 대응. |
| 특종 확보 / `KB-CARD-borden-c56626579010` | 1 — 드로우 1. 성공: 드로우 +1. 대박: 드로우 +2. | 1 — 드로우 2. 성공: 드로우 +1. 대박: 드로우 +2. | borden/BORDEN_V03_DATA.json#/cards/10/base / /cards/10/upgraded | 판정 드로우; 기술 봉인/인지 봉쇄와 실제 드로우 상한. |
| 엠바고 무시 / `KB-CARD-borden-1cc8eb9a21bf` | 0 — 드로우 1. 성공: 드로우 +1. 대박: 드로우 +2. 소멸. | 0 — 드로우 2. 성공: 드로우 +1. 대박: 드로우 +2. 소멸. | borden/BORDEN_V03_DATA.json#/cards/11/base / /cards/11/upgraded | 0AP 판정 드로우·소멸; 과잉 반응/순환 루프. |
| 유료 후원 / `KB-CARD-borden-cd312491b60d` | 0 — 순발력 1 획득. 성공: 드로우 1. 대박: 드로우 2. 소멸. | 0 — 순발력 1 획득. 성공: 드로우 1. 대박: 드로우 2. 지참. 소멸. | borden/BORDEN_V03_DATA.json#/cards/12/base / /cards/12/upgraded | 0AP AP1+판정 드로우 소멸; 자원·드로우·운 고점. |
| 조회수 폭발 / `KB-CARD-borden-4d0be71892a3` | 2 — 드로우 2. 순발력 1 획득. 성공: 드로우 +1. 대박: 드로우 +1. 순발력 1 추가 획득. | 2 — 드로우 3. 순발력 1 획득. 성공: 드로우 +1. 대박: 드로우 +1. 순발력 1 추가 획득. | borden/BORDEN_V03_DATA.json#/cards/13/base / /cards/13/upgraded | 드로우+AP 판정 차이; 실제 지급·상한 및 연쇄. |
| 사과 방송 / `KB-CARD-borden-3b2d9234b9e8` | 1 — 방어도 6. 운 1 획득. | 1 — 방어도 8. 운 1 획득. | borden/BORDEN_V03_DATA.json#/cards/14/base / /cards/14/upgraded | 방어+운 회복; 위험 전 준비, 운 최대4. |
| 수상한 제보 / `KB-CARD-borden-910a5afd6918` | 1 — 드로우 2. 운 2 획득. | 1 — 드로우 3. 운 2 획득. | borden/BORDEN_V03_DATA.json#/cards/15/base / /cards/15/upgraded | 드로우+운2; 덱 순환 및 위험 행동 대비. |
| 알고리즘의 선택 / `KB-CARD-borden-450e9077f2fe` | 2 — 전투 동안 대박 판정 시 드로우 1. 소멸. | 1 — 전투 동안 대박 판정 시 드로우 1. 소멸. | borden/BORDEN_V03_DATA.json#/cards/16/base / /cards/16/upgraded | 대박 설치별 드로우; 실시간 급상승/베테랑 적격, 자기 설치 소급 금지. |
| 악플도 관심이다 / `KB-CARD-borden-2479f1c9b2d1` | 2 — 전투 동안 불발 판정 시 방어도 4. 소멸. | 2 — 전투 동안 불발 판정 시 방어도 6. 소멸. | borden/BORDEN_V03_DATA.json#/cards/17/base / /cards/17/upgraded | 불발 방어; 실패의 정상 보상, 고속 판정·방어 고점. |
| 이 모든 것은 음모입니다! / `KB-CARD-borden-61a94eb1074d` | 2 — 전투 동안 운을 소비한 판정에서 대박이 나오면 운 1 획득. 소멸. | 1 — 전투 동안 운을 소비한 판정에서 대박이 나오면 운 1 획득. 소멸. | borden/BORDEN_V03_DATA.json#/cards/18/base / /cards/18/upgraded | 운 소비한 대박 운 회수; 최대4/미소비 B03 예외/실제 비용 및 반복 검수. |
| 실시간 급상승 / `KB-CARD-borden-0c111ca0d360` | 2 — 전투 동안 카드 효과로 4장 드로우할 때마다 순발력 1 획득. 소멸. | 1 — 전투 동안 카드 효과로 4장 드로우할 때마다 순발력 1 획득. 소멸. | borden/BORDEN_V03_DATA.json#/cards/19/base / /cards/19/upgraded | 적격 실제 드로우4장당 AP1; 파티 카드 포함/기본·지원 제외, 루프. |
| 자신감 과잉 / `KB-CARD-borden-9d07aae2cd73` | 2 — 근력 1. 성공: 근력 +1. 대박: 근력 +2. 소멸. | 2 — 근력 1. 드로우 1. 성공: 근력 +1. 대박: 근력 +2. 소멸. | borden/BORDEN_V03_DATA.json#/cards/20/base / /cards/20/upgraded | 기본 근력+판정 추가 근력, 소멸; 다중타격 투자와 장기전. |

### 시리우스
| 카드 / 조회키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 / 최신 오버레이 | 적 공략·위험 및 개선 연구 |
|---|---|---|---|---|
| 근접 격투술 / `KB-CARD-sirius-9624dbe7fce1` | 1 — 피해 6. | 1 — 피해 8. | sirius/SIRIUS_V05_DATA.json#/cards/0/base / /cards/0/upgraded | 기본 직접 공격, 교란/화상 무관 대체 경로. |
| 중갑 방어 / `KB-CARD-sirius-8d97fd0d3b46` | 1 — 방어도 5. | 1 — 방어도 7. | sirius/SIRIUS_V05_DATA.json#/cards/1/base / /cards/1/upgraded | 기본 방어, 실제 흡수·무방비. |
| 기체 오버클럭 / `KB-CARD-sirius-692246337507` | 1 — 피해 12. 버린 더미에 잡음 1장 생성. | 1 — 피해 16. 버린 더미에 잡음 1장 생성. | sirius/SIRIUS_V05_DATA.json#/cards/2/base / /cards/2/upgraded | 강한 공격+버린 잡음; 결투가·권속, 교란 생성 반응. |
| 긴급 방호 체계 / `KB-CARD-sirius-5b705f1e3e5d` | 1 — 방어도 11. 뽑을 더미 상단에 파편 1장 생성. | 1 — 방어도 15. 뽑을 더미 상단에 파편 1장 생성. | sirius/SIRIUS_V05_DATA.json#/cards/3/base / /cards/3/upgraded | 높은 방어+뽑을 상단 파편; 완막 공략과 미래 AP 비용. |
| 무리한 투자 / `KB-CARD-sirius-3ef8f570997e` | 0 — 순발력 1 획득. 버린 더미에 파편 2장 생성. | 0 — 순발력 2 획득. 버린 더미에 파편 2장 생성. | sirius/SIRIUS_V05_DATA.json#/cards/4/base / /cards/4/upgraded | 0AP 자원+버린 파편2; 손실 전가/자산화 및 에너지 포식. |
| 외상 거래 / `KB-CARD-sirius-3c5fa467f6fd` | 0 — 드로우 3. 뽑을 더미 상단에 잡음 2장 생성. | 0 — 드로우 4. 뽑을 더미 상단에 잡음 2장 생성. | sirius/SIRIUS_V05_DATA.json#/cards/5/base / /cards/5/upgraded | 드로우 후 상단 잡음2; 실제 드로우와 생성 순서, 순환 루프. |
| 고위험 고수익 / `KB-CARD-sirius-3c06f1d87b6b` | 2 — 피해 22. 손패에 불안정한 전하 2장 생성. | 2 — 피해 28. 손패에 불안정한 전하 2장 생성. | sirius/SIRIUS_V05_DATA.json#/cards/6/base / /cards/6/upgraded | 집중 공격+손패 전하2; 종료 간접 피해 및 생존 선택. |
| 한도 초과 / `KB-CARD-sirius-e18d0864f478` | 1 — 근력 2. 버린 더미에 불안정한 전하 2장 생성. 소멸. | 1 — 근력 3. 버린 더미에 불안정한 전하 2장 생성. 소멸. | sirius/SIRIUS_V05_DATA.json#/cards/7/base / /cards/7/upgraded | 근력+버린 전하2 소멸; 다중 타격 성장, 교란 부담. |
| 오류 수정 / `KB-CARD-sirius-32063306401a` | 1 — 손패의 교란을 모두 소멸. 드로우 1. 소멸시킨 교란 1장당 드로우 +1. | 1 — 손패의 교란을 모두 소멸. 드로우 2. 소멸시킨 교란 1장당 드로우 +1. | sirius/SIRIUS_V05_DATA.json#/cards/8/base / /cards/8/upgraded | 손패 실제 교란 소멸+드로우; 정신 침식/정보 오염의 대응, 상한. |
| 손실 처리 / `KB-CARD-sirius-0072e1cd0086` | 1 — 손패의 교란을 모두 소멸. 소멸시킨 교란 1장당 방어도 3. | 1 — 손패의 교란을 모두 소멸. 소멸시킨 교란 1장당 방어도 4. | sirius/SIRIUS_V05_DATA.json#/cards/9/base / /cards/9/upgraded; 07_approvals/REBOOT_04_F_F3_STATUS_REACTION_APPROVED_V01.md | 손패 실제 교란 수 합산 단일 방어; 기량 중복 금지, 광역/집중 대응. |
| 부실채권 정리 / `KB-CARD-sirius-46dd8bc848fc` | 1 — 버린 더미의 교란을 모두 소멸. 소멸시킨 교란 1장당 드로우 1. | 0 — 버린 더미의 교란을 모두 소멸. 소멸시킨 교란 1장당 드로우 1. | sirius/SIRIUS_V05_DATA.json#/cards/10/base / /cards/10/upgraded | 버린 교란 소멸+드로우; 정보 포식 C 감소, 강화0. |
| 채무불이행 / `KB-CARD-sirius-fe5939b966e3` | 2 — 피해 8. 자신의 손패, 뽑을 더미, 버린 더미에 있는 모든 교란을 소멸. 소멸시킨 교란 1장당 피해 +5. | 2 — 피해 8. 자신의 손패, 뽑을 더미, 버린 더미에 있는 모든 교란을 소멸. 소멸시킨 교란 1장당 피해 +7. | sirius/SIRIUS_V05_DATA.json#/cards/11/base / /cards/11/upgraded; 07_approvals/REBOOT_04_F_F3_STATUS_REACTION_APPROVED_V01.md | 세 영역 교란 실제 소멸 수 합산 단일 공격; 권속/결투가, 재귀 및 KO. |
| 손실의 전가 / `KB-CARD-sirius-7d26b2e2ba4a` | 2 — 전투 동안 자신의 카드 영역에 교란이 생성될 때마다 모든 적에게 간접 피해 3. 소멸. | 2 — 전투 동안 자신의 카드 영역에 교란이 생성될 때마다 모든 적에게 간접 피해 4. 소멸. | sirius/SIRIUS_V05_DATA.json#/cards/12/base / /cards/12/upgraded | 실제 생성당 광역 간접3/4, 적 생성 포함; 정보 오염/포자체 역이용. |
| 자동 오류 검출 / `KB-CARD-sirius-3225376b984a` | 1 — 전투 동안 교란을 드로우할 때마다 방어도 2. 소멸. | 1 — 전투 동안 교란을 드로우할 때마다 방어도 3. 소멸. | sirius/SIRIUS_V05_DATA.json#/cards/13/base / /cards/13/upgraded | 실제 교란 드로우 방어, 손패 직접 생성 제외; 자동 방어/상한. |
| 손실의 자산화 / `KB-CARD-sirius-df42979562fd` | 2 — 전투 동안 자신의 교란이 3장 소멸할 때마다 순발력 1 획득. 소멸. | 1 — 전투 동안 자신의 교란이 3장 소멸할 때마다 순발력 1 획득. 소멸. | sirius/SIRIUS_V05_DATA.json#/cards/14/base / /cards/14/upgraded | 실제 교란 소멸3당 AP1; 반복 생성·소멸과 지원 루프. |
| 채권 설정 / `KB-CARD-sirius-aff1d3876d9a` | 1 — 피해 5. 화상 2. | 1 — 피해 7. 화상 2. | sirius/SIRIUS_V05_DATA.json#/cards/15/base / /cards/15/upgraded | 직접 피해+화상, 장갑/역장에 대한 다음 간접 피해, 면역. |
| 독촉장 / `KB-CARD-sirius-3677e404e10a` | 1 — 화상 3. | 1 — 화상 4. | sirius/SIRIUS_V05_DATA.json#/cards/16/base / /cards/16/upgraded | 화상 부여; 자연 틱/화염 잔열 협동, 면역. |
| 강압적 협상 / `KB-CARD-sirius-66ffcee0d040` | 1 — 피해 6. 화상 2. 버린 더미에 잡음 1장 생성. | 1 — 피해 9. 화상 2. 버린 더미에 잡음 1장 생성. | sirius/SIRIUS_V05_DATA.json#/cards/17/base / /cards/17/upgraded | 공격+화상+버린 잡음; 두 계열 연결, 종료/KO 순서. |
| 미쳤습니까, 휴먼? / `KB-CARD-sirius-89f313fb71de` | 1 — 피해 7. 대상에게 화상이 있으면 약화 1. | 1 — 피해 10. 대상에게 화상이 있으면 약화 1. | sirius/SIRIUS_V05_DATA.json#/cards/18/base / /cards/18/upgraded | 화상 대상 약화, 강공 대응; 상태 조건 및 면역. |
| 담보 압류 / `KB-CARD-sirius-ac16f4d3b974` | 1 — 방어도 5. 지정 적에게 화상이 있으면 방어도 +4. | 1 — 방어도 7. 지정 적에게 화상이 있으면 방어도 +5. | sirius/SIRIUS_V05_DATA.json#/cards/19/base / /cards/19/upgraded | 화상 적 참조 방어 합산; 공격 예고·직접 방어 기량1회. |
| 정당한 물리적 추심 / `KB-CARD-sirius-8b6627af0f5c` | 2 — 피해 16. 대상에게 화상이 있으면 피해 +8. | 2 — 피해 21. 대상에게 화상이 있으면 피해 +10. | sirius/SIRIUS_V05_DATA.json#/cards/20/base / /cards/20/upgraded | 화상 조건 고화력 단일 공격, 권속 저지·가시 절감. |
| 강제 집행 / `KB-CARD-sirius-32b028a9e6e4` | 2 — 피해 12. 대상의 화상 수치만큼 피해 증가. | 2 — 피해 16. 대상의 화상 수치만큼 피해 증가. | sirius/SIRIUS_V05_DATA.json#/cards/21/base / /cards/21/upgraded | 화상 수치 기반 공격, 소비 없음; 화염 협력·정화형 적. |
| 채무자 명단 / `KB-CARD-sirius-e7b67156c37b` | 1 — 화상이 있는 적 하나당 드로우 1. 방어도 4. | 1 — 화상이 있는 적 하나당 드로우 1. 방어도 7. | sirius/SIRIUS_V05_DATA.json#/cards/22/base / /cards/22/upgraded | 화상 적 수 드로우+방어; 권속 수 고점, 실제 드로우 상한. |
| 미수금 회수 / `KB-CARD-sirius-792c827a2336` | 1 — 피해 6. 대상의 화상이 5 이상이면 순발력 1 획득. | 1 — 피해 9. 대상의 화상이 5 이상이면 순발력 1 획득. | sirius/SIRIUS_V05_DATA.json#/cards/23/base / /cards/23/upgraded | 화상5 이상 공격 AP1; 반복 자원/면역·정화 영향. |
| 시리우스 론 / `KB-CARD-sirius-9f6d12a18fed` | 2 — 전투 동안 화상이 있는 적에게 공격 피해를 입힐 때마다 방어도 2. 소멸. | 2 — 전투 동안 화상이 있는 적에게 공격 피해를 입힐 때마다 방어도 3. 소멸. | sirius/SIRIUS_V05_DATA.json#/cards/24/base / /cards/24/upgraded | 화상 적 양수 공격 타격마다 자동 방어, 완막 포함; 다중 타격/가시·방어 효율. |
| 채무 재조정 / `KB-CARD-sirius-30f5ccf405fa` | 1 — 손패의 교란을 모두 소멸. 지정 적에게 소멸시킨 교란 1장당 화상 2. | 1 — 손패의 교란을 모두 소멸. 지정 적에게 소멸시킨 교란 1장당 화상 3. | sirius/SIRIUS_V05_DATA.json#/cards/25/base / /cards/25/upgraded | 손패 실제 교란 소멸당 화상; 교란→상태, 면역 독립 부여 및 자연 잔열. |
| 협상 결렬 / `KB-CARD-sirius-3e50b84054a2` | 2 — 피해 6 × 2. 뽑을 더미의 무작위 공격 카드 1장을 비용 없이 사용. | 2 — 피해 8 × 2. 뽑을 더미의 무작위 공격 카드 1장을 비용 없이 사용. | sirius/SIRIUS_V05_DATA.json#/cards/26/base / /cards/26/upgraded; 07_approvals/REBOOT_04_G_G1_D02_CARD_COST_APPROVED_V01.md | 2타 후 실제 무료 자동 공격, 원대상/재지정·카드 완료·원래 비용·연쇄. |
| 전력 강타 / `KB-CARD-sirius-980d00e96f50` | 3 — 피해 26. 무방비 1. | 3 — 피해 34. 무방비 1. | sirius/SIRIUS_V05_DATA.json#/cards/27/base / /cards/27/upgraded | 고비용 강타/무방비; 위험 행동 저지, 침잠/AP 비용. |
| 준비 운동 / `KB-CARD-sirius-e1e479ae2f88` | 1 — 방어도 5. 이번 턴 다음 2코스트 이상 공격 카드의 비용 1 감소. | 1 — 방어도 8. 이번 턴 다음 2코스트 이상 공격 카드의 비용 1 감소. | sirius/SIRIUS_V05_DATA.json#/cards/28/base / /cards/28/upgraded; 07_approvals/REBOOT_04_G_G1_D02_CARD_COST_APPROVED_V01.md | 방어+다음 적격 공격 할인, 실제 비용 순서; 원래 비용과 구분. |
| 기계의 육체 / `KB-CARD-sirius-68fbde52013b` | 2 — 면역 3. 소멸. | 1 — 면역 3. 소멸. | sirius/SIRIUS_V05_DATA.json#/cards/29/base / /cards/29/upgraded | 공통 면역3 소멸; 교란 생성 막지 않음, 침잠/상태 대응. |

### 리샤
| 카드 / 조회키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 / 최신 오버레이 | 적 공략·위험 및 개선 연구 |
|---|---|---|---|---|
| 장검 공격 / `KB-CARD-risha-45554631c24b` | 1 — 피해 6. | 1 — 피해 8. | risha/RISHA_V08_DATA.json#/cards/0/base / /cards/0/upgraded | 기본 공격, 생존 자원 없는 시점 대체 공략. |
| 결속 방패 / `KB-CARD-risha-5e342261e096` | 1 — 방어도 5. | 1 — 방어도 7. | risha/RISHA_V08_DATA.json#/cards/1/base / /cards/1/upgraded | 기본 방어, 끈기 미획득(실제 HP 피해 아님), 완막과 피해 감수 선택. |
| 회복의 일격 / `KB-CARD-risha-6e4e2586925e` | 1 — 피해 6. 대상에게 HP 피해를 입혔다면 HP 2 회복. | 1 — 피해 8. 대상에게 HP 피해를 입혔다면 HP 3 회복. | risha/RISHA_V08_DATA.json#/cards/2/base / /cards/2/upgraded | 실제 적 HP 피해 조건 회복; 역장/장갑·완막·과치유. |
| 흔들리지 않는 자세 / `KB-CARD-risha-58fc2dfea529` | 1 — 피해 6. 재생 1. | 1 — 피해 8. 재생 1. | risha/RISHA_V08_DATA.json#/cards/3/base / /cards/3/upgraded | 공격+재생, 장기전 실제 회복 및 누적. |
| 전열 압박 / `KB-CARD-risha-6e3b52310c9a` | 1 — 피해 5. 약화 1. HP 1 회복. | 1 — 피해 7. 약화 1. HP 2 회복. | risha/RISHA_V08_DATA.json#/cards/4/base / /cards/4/upgraded | 공격·약화·회복, 강공 및 생존; 상태와 피해 별개. |
| 도발 / `KB-CARD-risha-73bf6c1628dc` | 1 — 보호 1. 유인. | 1 — 보호 1. 유인. 재생 1. | risha/RISHA_V08_DATA.json#/cards/5/base / /cards/5/upgraded | 보호+유인, 단일 집중 표적; 광역/간접 제외. |
| 굳건한 의지 / `KB-CARD-risha-8de3e325adaa` | 1 — 보호 1. 재생 1. | 1 — 보호 1. 재생 2. | risha/RISHA_V08_DATA.json#/cards/6/base / /cards/6/upgraded | 보호+재생, 반복 강공/장기 탐사. |
| 동료의 방패 / `KB-CARD-risha-56c420c39d79` | 1 — 다른 아군에게 보호 1. 자신에게 재생 1. | 1 — 다른 아군에게 보호 1. 자신에게 재생 2. | risha/RISHA_V08_DATA.json#/cards/7/base / /cards/7/upgraded | 다른 아군 보호+자기 재생; 파티 규모·실효 회복. |
| 생명력 활성화 / `KB-CARD-risha-fe6f9f84caaa` | 0 — 끈기 최대 6 소비. 소비량만큼 HP 회복. | 0 — 끈기 최대 8 소비. 소비량만큼 HP 회복. | risha/RISHA_V08_DATA.json#/cards/8/base / /cards/8/upgraded | 0AP 실제 회복 가능량만 끈기 소비; 낭비 방지·종료 피해. |
| 무리한 돌격 / `KB-CARD-risha-a86804b10f23` | 1 — 끈기 최대 3 소비. 피해 7. 소비량 1당 피해 +2. 유인. | 1 — 끈기 최대 3 소비. 피해 10. 소비량 1당 피해 +2. 유인. | risha/RISHA_V08_DATA.json#/cards/9/base / /cards/9/upgraded | 끈기 최대3 소비 추가 공격+유인; 딜/탱 전환. |
| 신경 가속 / `KB-CARD-risha-b4792ac83fed` | 0 — 끈기 3 소비. 순발력 1 획득. | 0 — 끈기 2 소비. 순발력 1 획득. | risha/RISHA_V08_DATA.json#/cards/10/base / /cards/10/upgraded | 끈기3→AP1, 침잠·교란 대응; 피해→AP 루프. |
| 기회 포착 / `KB-CARD-risha-b913e979c571` | 1 — 피해 7. 이번 턴 HP를 5 이상 회복했다면 드로우 1. | 1 — 피해 10. 이번 턴 HP를 5 이상 회복했다면 드로우 1. | risha/RISHA_V08_DATA.json#/cards/11/base / /cards/11/upgraded | 이번 턴 실제 회복5 조건 드로우; 과치유·정산 제외. |
| 무지개 방패 투척 / `KB-CARD-risha-a475aaed542e` | 2 — 피해 12. 약화 2. | 2 — 피해 16. 약화 2. | risha/RISHA_V08_DATA.json#/cards/12/base / /cards/12/upgraded | 고비용 공격+약화, 강공 감소 및 방패 회수 연계. |
| 방패 회수 / `KB-CARD-risha-303369aad753` | 1 — 모든 적에게 피해 4. 이번 턴 무지개 방패 투척을 사용했다면 피해 +3. | 1 — 모든 적에게 피해 6. 이번 턴 무지개 방패 투척을 사용했다면 피해 +4. | risha/RISHA_V08_DATA.json#/cards/13/base / /cards/13/upgraded | 광역 및 투척 사용 조건; 권속·링크·카드 이력. |
| 방패 강타 / `KB-CARD-risha-0452a2b381e9` | 1 — 피해 7. 대상에게 약화가 있으면 취약 1. | 1 — 피해 10. 대상에게 약화가 있으면 취약 1. | risha/RISHA_V08_DATA.json#/cards/14/base / /cards/14/upgraded | 약화 대상 취약, 중력/루벨리아 시너지 및 면역. |
| 대신 맞겠습니다 / `KB-CARD-risha-cd2b09bd2b74` | 1 — 끈기 1 소비. 보호 1. 지정한 다른 아군이 다음에 받는 단일 대상 공격을 대신 받음. | 1 — 끈기 1 소비. 보호 1. 지정한 다른 아군이 다음에 받는 단일 대상 공격을 대신 받음. 드로우 1. | risha/RISHA_V08_DATA.json#/cards/15/base / /cards/15/upgraded; 07_approvals/REBOOT_04_G_G1_D04_RISHA_DAMAGE_INTERCEPTION_APPROVED_V01.md#L66; 최신: 최신 D04-ADD: 끈기1 보호1, 다음 적 턴 종료까지 지정 다른 아군 모든 적 공격 피해 전담; 강화 드로우1. | 최신 D04 전담 모든 적 공격 피해, 광역/다중/복수, KO 복귀; 간접·HP 비용 제외. |
| 몸을 던져서라도 / `KB-CARD-risha-9ff7e446cdda` | 1 — 끈기 3 소비. 모든 다른 아군에게 보호 1. | 1 — 끈기 3 소비. 모든 다른 아군에게 보호 1. 드로우 1. | risha/RISHA_V08_DATA.json#/cards/16/base / /cards/16/upgraded | 끈기3 다른 모든 아군 보호, 광역 대비; 솔로 대상 제한. |
| 사력을 다해 / `KB-CARD-risha-3951b9a81f23` | 1 — 끈기 3 소비. 모든 적에게 약화 1. 보호 1. | 1 — 끈기 2 소비. 모든 적에게 약화 1. 보호 1. | risha/RISHA_V08_DATA.json#/cards/17/base / /cards/17/upgraded | 끈기3 모든 적 약화+보호; 복합 조우 및 면역. |
| 강한 육체 / `KB-CARD-risha-da1cda6c7af7` | 1 — 끈기 4 소비. 근력 2. 소멸. | 1 — 끈기 4 소비. 근력 3. 소멸. | risha/RISHA_V08_DATA.json#/cards/18/base / /cards/18/upgraded | 끈기4 지속 근력, 장기 투자; 실효 소비. |
| 고통을 딛고 / `KB-CARD-risha-3deeb98ac53e` | 1 — 피해 8. 드로우 1. 끈기 최대 3 소비. 소비량만큼 HP 회복. | 1 — 피해 11. 드로우 1. 끈기 최대 3 소비. 소비량만큼 HP 회복. | risha/RISHA_V08_DATA.json#/cards/19/base / /cards/19/upgraded | 공격·드로우·실제 회복 가능량 끈기 소비, 반응/KO 순서. |
| 응급 회복 / `KB-CARD-risha-7c751df07fb2` | 1 — 끈기 최대 5 소비. 소비량의 2배만큼 HP 회복. 소멸. | 1 — 끈기 최대 7 소비. 소비량의 2배만큼 HP 회복. 소멸. | risha/RISHA_V08_DATA.json#/cards/20/base / /cards/20/upgraded | 끈기 최대5 소비×2 회복, 필요한 최소량(홀수 올림); 소멸·과치유. |
| 자가 치유 촉진 / `KB-CARD-risha-214384b66d7a` | 1 — 끈기 최대 6 소비. 소비량 2당 재생 1. 소멸. | 1 — 끈기 최대 8 소비. 소비량 2당 재생 1. 소멸. | risha/RISHA_V08_DATA.json#/cards/21/base / /cards/21/upgraded | 짝수 끈기 소비로 재생, 장기전 실제 회복, 소멸. |
| 이를 악물고 / `KB-CARD-risha-c9b4fe454d7e` | 1 — 보호 1. 재생 1. HP가 최대치의 50% 이하라면 재생 +1. | 1 — 보호 1. 재생 1. HP가 최대치의 50% 이하라면 재생 +2. | risha/RISHA_V08_DATA.json#/cards/22/base / /cards/22/upgraded | 저HP 조건 재생 추가, 유효 최대HP 기준; 위험/회복 선택. |
| 재생 촉진 / `KB-CARD-risha-4a012b993071` | 2 — 재생 4. 소멸. | 2 — 재생 5. 소멸. | risha/RISHA_V08_DATA.json#/cards/23/base / /cards/23/upgraded | 재생4 소멸, 장기 실제 회복·자원 누적. |
| 아직 쓰러지지 않아요 / `KB-CARD-risha-ebb4caca4dd9` | 1 — 피해 6. 이번 턴 회복한 HP만큼 피해 증가. | 1 — 피해 9. 이번 턴 회복한 HP만큼 피해 증가. | risha/RISHA_V08_DATA.json#/cards/24/base / /cards/24/upgraded | 이번 턴 실제 회복 기반 추가 피해; 과생명 실회복/정산 구분. |
| 흔들림 없는 전진 / `KB-CARD-risha-0209e0cdbfd6` | 2 — 피해 14. 재생 1. 지난 라운드에 HP를 6 이상 회복했다면 비용 1 감소. | 2 — 피해 18. 재생 1. 지난 라운드에 HP를 6 이상 회복했다면 비용 1 감소. | risha/RISHA_V08_DATA.json#/cards/25/base / /cards/25/upgraded | 지난 라운드 실제 회복6 조건 할인, 재생·비용. |
| 이제 괜찮아요 / `KB-CARD-risha-eb8e0fb12ab6` | 1 — 다른 아군에게 보호 1. 지난 라운드에 HP를 6 이상 회복했다면 대신 모든 다른 아군에게 보호 1. | 1 — 다른 아군에게 보호 1. 지난 라운드에 HP를 6 이상 회복했다면 대신 모든 다른 아군에게 보호 1. 자신에게 재생 1. | risha/RISHA_V08_DATA.json#/cards/26/base / /cards/26/upgraded | 지난 회복6 조건 다른 전체 보호, 파티·광역 대응. |
| 물러서지 않겠어요 / `KB-CARD-risha-7f54e38a19c7` | 1 — 피해 8. 지난 라운드에 HP를 8 이상 회복했다면 모든 적에게 약화 1. | 1 — 피해 11. 지난 라운드에 HP를 8 이상 회복했다면 모든 적에게 약화 1. | risha/RISHA_V08_DATA.json#/cards/27/base / /cards/27/upgraded | 지난 회복8 조건 전체 약화, 복합 조우·면역. |
| 한계를 넘어서 / `KB-CARD-risha-1d6500bd8540` | 2 — 피해 7 × 2. 이번 턴 HP를 8 이상 회복했다면 타격 횟수 +1. | 2 — 피해 9 × 2. 이번 턴 HP를 8 이상 회복했다면 타격 횟수 +1. | risha/RISHA_V08_DATA.json#/cards/28/base / /cards/28/upgraded | 이번 회복8 조건 추가 타격, 축전기/가시 및 HP 회복 이력. |
| 과생명 / `KB-CARD-risha-2677f9126127` | 2 — 전투 동안 최대 HP 10 증가. HP 10 회복. 소멸. | 2 — 전투 동안 최대 HP 15 증가. HP 15 회복. 소멸. | risha/RISHA_V08_DATA.json#/cards/29/base / /cards/29/upgraded | 전투 최대HP+실제 회복, 종료 최대치 복원/초과 제거 피해 아님. |
| 지켜야 할 것들 / `KB-CARD-risha-1e3431de7eb6` | 2 — 전투 동안 끈기를 5 소비할 때마다 모든 다른 아군에게 보호 1. 소멸. | 1 — 전투 동안 끈기를 5 소비할 때마다 모든 다른 아군에게 보호 1. 소멸. | risha/RISHA_V08_DATA.json#/cards/30/base / /cards/30/upgraded | 실제 끈기5 소비마다 다른 아군 보호, 독립 카운터·광역. |
| 신경 임플란트 / `KB-CARD-risha-339a2b59be95` | 2 — 전투 동안 끈기를 5 소비할 때마다 순발력 1 획득. 소멸. | 1 — 전투 동안 끈기를 5 소비할 때마다 순발력 1 획득. 소멸. | risha/RISHA_V08_DATA.json#/cards/31/base / /cards/31/upgraded | 실제 끈기5 소비마다 AP1, 피해/회복/자원 순환 고점. |
| 다시 일어서는 힘 / `KB-CARD-risha-ec63e0f709ab` | 2 — 전투 동안 HP를 10 회복할 때마다 근력 1. 소멸. | 2 — 전투 동안 HP를 8 회복할 때마다 근력 1. 소멸. | risha/RISHA_V08_DATA.json#/cards/32/base / /cards/32/upgraded | 실제 HP 회복10/8마다 근력, 반복 회복 성장·탐사 악용. |
| 다시 일어서겠습니다 / `KB-CARD-risha-93039bb0c31f` | 2 — 잃은 HP의 50%를 회복. 보호 1. 유지. 소멸. | 2 — 잃은 HP의 65%를 회복. 보호 1. 유지. 소멸. | risha/RISHA_V08_DATA.json#/cards/33/base / /cards/33/upgraded | 잃은 HP 비례 회복+보호, 유지·소멸; 낮은 HP 위험/최대치. |
| 불굴의 연격 / `KB-CARD-risha-41c2575b646a` | 0 — 지난 라운드에 회복한 HP 5당 피해 1 × 3. | 0 — 지난 라운드에 회복한 HP 4당 피해 1 × 3. | risha/RISHA_V08_DATA.json#/cards/34/base / /cards/34/upgraded | 지난 회복량 기준 3타, 0이면 타격 없음; 다중 가시·과부하·회복 이력. |

### 백하
| 카드 / 조회키 | 기본 비용·효과 | 강화 비용·효과 | 원문 위치 / 최신 오버레이 | 적 공략·위험 및 개선 연구 |
|---|---|---|---|---|
| 장검 공격 / `KB-CARD-baekha-45554631c24b` | 1 — 피해 6. | 1 — 피해 8. | baekha/BAEKHA_V03_DATA.json#/cards/0/base / /cards/0/upgraded | 기본 공격, 동명 소유자 분리·비자원 경로. |
| 검술 방어 / `KB-CARD-baekha-10ce9622c8bb` | 1 — 방어도 5. | 1 — 방어도 7. | baekha/BAEKHA_V03_DATA.json#/cards/1/base / /cards/1/upgraded | 기본 방어, 집중 공격/완막. |
| 어검 전개 / `KB-CARD-baekha-42286b477ea5` | 0 — 소드캐리어 1개 전개. | 0 — 소드캐리어 1개 전개. 드로우 1. | baekha/BAEKHA_V03_DATA.json#/cards/2/base / /cards/2/upgraded | 0AP 검 전개, 진악산장 검법 실제 전개 반응 및 수납 부족. |
| 부유 준비 / `KB-CARD-baekha-763c2e9c9408` | 1 — 방어도 5. 소드캐리어 1개 전개. | 1 — 방어도 7. 소드캐리어 1개 전개. | baekha/BAEKHA_V03_DATA.json#/cards/3/base / /cards/3/upgraded | 방어+전개, 강공 준비·자동 검 타격 분리. |
| 기동 검격 / `KB-CARD-baekha-6c10afe34be5` | 1 — 피해 6. 소드캐리어 1개 전개. | 1 — 피해 8. 소드캐리어 1개 전개. | baekha/BAEKHA_V03_DATA.json#/cards/4/base / /cards/4/upgraded | 공격+전개, 실제 카드/독립 전개 타격 구분. |
| 어검 연격 / `KB-CARD-baekha-6a9d3e480241` | 1 — 소드캐리어 1개 회수. 피해 10. | 1 — 소드캐리어 1개 회수. 피해 13. | baekha/BAEKHA_V03_DATA.json#/cards/5/base / /cards/5/upgraded | 검1 회수 강타, 권속 선처치 및 자원 순환. |
| 비검 / `KB-CARD-baekha-13ee7ab903ca` | 1 — 소드캐리어 1개 회수. 피해 7. 취약 1. | 1 — 소드캐리어 1개 회수. 피해 10. 취약 1. | baekha/BAEKHA_V03_DATA.json#/cards/6/base / /cards/6/upgraded | 검 회수 공격+취약, 파티 집중·면역. |
| 진악산장류 검격 / `KB-CARD-baekha-b74dd9d391b2` | 1 — 피해 6. 전개 중인 소드캐리어 1개당 피해 +2. | 1 — 피해 8. 전개 중인 소드캐리어 1개당 피해 +2. | baekha/BAEKHA_V03_DATA.json#/cards/7/base / /cards/7/upgraded | 전개 수 참조 단일 공격, 유지 vs 소비 판단. |
| 검세 정돈 / `KB-CARD-baekha-73f2169ee053` | 0 — 소드캐리어 1개 회수. 드로우 2. 이번 턴 추가 드로우 불가. | 0 — 소드캐리어 1개 회수. 드로우 3. 이번 턴 추가 드로우 불가. | baekha/BAEKHA_V03_DATA.json#/cards/8/base / /cards/8/upgraded | 회수·드로우 후 개인 드로우 차단; 정화 불가, 예약 회수 드로우 차단. |
| 어검방진 / `KB-CARD-baekha-688f1732eda9` | 1 — 지정 아군에게 소드캐리어를 1~3개 방어 배치. 배치 수량 1개당 대상에게 방어도 5. | 1 — 지정 아군에게 소드캐리어를 1~3개 방어 배치. 배치 수량 1개당 대상에게 방어도 6. | baekha/BAEKHA_V03_DATA.json#/cards/9/base / /cards/9/upgraded | 1~3검 방어 배치, 개별 방어 기량/무방비, 자기 허용; 카드1회. |
| 어검경공 / `KB-CARD-baekha-58eb182bbfcb` | 1 — 방어도 5. 소드캐리어를 2개 이상 전개 중이면 보호 1. | 1 — 방어도 7. 소드캐리어를 2개 이상 전개 중이면 보호 1. | baekha/BAEKHA_V03_DATA.json#/cards/10/base / /cards/10/upgraded | 방어+전개2 이상 보호, 전개 유지 가치. |
| 검진 압박 / `KB-CARD-baekha-d050c9216669` | 1 — 피해 6. 소드캐리어를 2개 이상 전개 중이면 약화 1. | 1 — 피해 9. 소드캐리어를 2개 이상 전개 중이면 약화 1. | baekha/BAEKHA_V03_DATA.json#/cards/11/base / /cards/11/upgraded | 공격+전개2 이상 약화, 강공 저지·면역. |
| 기운 전달 / `KB-CARD-baekha-dd884b859567` | 1 — 다른 아군에게 드로우 2. | 1 — 다른 아군에게 드로우 3. | baekha/BAEKHA_V03_DATA.json#/cards/12/base / /cards/12/upgraded | 다른 아군 드로우, 솔로 무효; 보든 적격 카드 드로우. |
| 발도 / `KB-CARD-baekha-bc1fe396b31e` | 1 — 피해 6. 뽑을 더미의 무작위 위치에 참 1장 생성. | 1 — 피해 8. 뽑을 더미의 무작위 위치에 참 2장 생성. | baekha/BAEKHA_V03_DATA.json#/cards/13/base / /cards/13/upgraded | 공격+뽑을 더미 무작위 참 생성; 시드·생성≠드로우. |
| 검의 속삭임 / `KB-CARD-baekha-71e7b7e5679e` | 1 — 방어도 6. 버린 더미에 참 2장 생성. | 1 — 방어도 8. 버린 더미에 참 2장 생성. | baekha/BAEKHA_V03_DATA.json#/cards/14/base / /cards/14/upgraded | 방어+버린 참2 생성, 재편/공격 준비. |
| 쾌검(快劍) / `KB-CARD-baekha-3dce070d6898` | 1 — 손패에 참 3장 생성. 소멸. | 1 — 손패에 참 4장 생성. 소멸. | baekha/BAEKHA_V03_DATA.json#/cards/15/base / /cards/15/upgraded | 손패 참3 생성 소멸, 상한·사용 횟수·과잉 반응. |
| 쌍검 전개 / `KB-CARD-baekha-4834626f0670` | 1 — 소드캐리어를 최대 2개 전개. 드로우 1. | 0 — 소드캐리어를 최대 2개 전개. 드로우 1. | baekha/BAEKHA_V03_DATA.json#/cards/16/base / /cards/16/upgraded | 최대2 전개+드로우; 부족 수량 및 실제 전개 타격. |
| 삼검합격 / `KB-CARD-baekha-d3abef00d031` | 2 — 전개 중인 소드캐리어를 모두 회수. 회수 수량만큼 피해 8의 타격. | 2 — 전개 중인 소드캐리어를 모두 회수. 회수 수량만큼 피해 10의 타격. | baekha/BAEKHA_V03_DATA.json#/cards/17/base / /cards/17/upgraded | 전개 전량 회수, 수량만큼 타격; 역장/축전기/가시, 자원 소진. |
| 귀검 / `KB-CARD-baekha-180be06d6fb0` | 1 — 소드캐리어 1개 회수. 모든 적에게 피해 8. | 1 — 소드캐리어 1개 회수. 모든 적에게 피해 11. | baekha/BAEKHA_V03_DATA.json#/cards/18/base / /cards/18/upgraded | 검1 회수 광역 공격, 권속·링크 및 회수 카운터. |
| 연환검 / `KB-CARD-baekha-3503da33d9ea` | 1 — 소드캐리어 1개 회수. 피해 5 × 2. 소드캐리어 1개 전개. | 1 — 소드캐리어 1개 회수. 피해 7 × 2. 소드캐리어 1개 전개. | baekha/BAEKHA_V03_DATA.json#/cards/19/base / /cards/19/upgraded | 회수·2타·재전개, 각각 실제 사건·KO/반응 순서. |
| 삼재검진 / `KB-CARD-baekha-0e68b962dc73` | 2 — 피해 10. 전개 중인 소드캐리어 1개당 피해 +4. | 2 — 피해 14. 전개 중인 소드캐리어 1개당 피해 +4. | baekha/BAEKHA_V03_DATA.json#/cards/20/base / /cards/20/upgraded | 전개 수 기반 단일 강타, 유지 보상·권속 저지. |
| 호위 검진 / `KB-CARD-baekha-c61f697869d8` | 1 — 소드캐리어 1개를 지정 아군에게 방어 배치. 대상에게 방어도 6. 보호 1. | 1 — 소드캐리어 1개를 지정 아군에게 방어 배치. 대상에게 방어도 9. 보호 1. | baekha/BAEKHA_V03_DATA.json#/cards/21/base / /cards/21/upgraded | 검1 방어 배치+보호, 자기 허용, 원대상/실제 피격자. |
| 검의 장막 / `KB-CARD-baekha-a2981ab103db` | 1 — 모든 아군에게 방어도 2. 전개 중인 소드캐리어 1개당 방어도 +1. | 1 — 모든 아군에게 방어도 3. 전개 중인 소드캐리어 1개당 방어도 +1. | baekha/BAEKHA_V03_DATA.json#/cards/22/base / /cards/22/upgraded | 전개 수 기반 전열 전체 방어, 광역 대비·실제 흡수. |
| 온화한 기운 / `KB-CARD-baekha-145cb9366f42` | 1 — 다른 아군에게 순발력 1 획득. 소멸. | 1 — 다른 아군에게 순발력 1 획득. 대상에게 드로우 1. 소멸. | baekha/BAEKHA_V03_DATA.json#/cards/23/base / /cards/23/upgraded | 다른 아군 AP1 소멸, 솔로 무효·위험 행동 지원. |
| 교차 발도 / `KB-CARD-baekha-f34c6e1a7e1a` | 1 — 소드캐리어 1개 회수. 피해 9. 뽑을 더미의 무작위 위치에 참 2장 생성. | 1 — 소드캐리어 1개 회수. 피해 12. 뽑을 더미의 무작위 위치에 참 2장 생성. | baekha/BAEKHA_V03_DATA.json#/cards/24/base / /cards/24/upgraded | 회수 공격+뽑을 무작위 참2, 자원 및 seed/생성. |
| 검로 읽기 / `KB-CARD-baekha-5e44f7b18df3` | 1 — 드로우 3. 이 효과로 드로우한 참 1장당 방어도 3. 이번 턴 추가 드로우 불가. | 1 — 드로우 3. 이 효과로 드로우한 참 1장당 방어도 5. 이번 턴 추가 드로우 불가. | baekha/BAEKHA_V03_DATA.json#/cards/25/base / /cards/25/upgraded | 드로우 참 수 기반 방어 후 차단, 실제 드로우만/생성 제외. |
| 섬광(閃光) / `KB-CARD-baekha-d0c1dfc2d4e9` | 1 — 피해 7. 손패에 참 2장 생성. 소멸. | 1 — 피해 10. 손패에 참 2장 생성. 소멸. | baekha/BAEKHA_V03_DATA.json#/cards/26/base / /cards/26/upgraded | 공격+손패 참 생성 소멸, 청명검 추가·상한 및 KO. |
| 진악산장의 검법 / `KB-CARD-baekha-a6dedfc9da61` | 2 — 전투 동안 소드캐리어를 전개할 때마다 무작위 적에게 피해 4. 소멸. | 2 — 전투 동안 소드캐리어를 전개할 때마다 무작위 적에게 피해 6. 소멸. | baekha/BAEKHA_V03_DATA.json#/cards/27/base / /cards/27/upgraded | 실제 전개마다 무작위 독립 공격, 카드 사용 아님; 가시·축전기·RNG. |
| 회류(回流) / `KB-CARD-baekha-0121a729354e` | 2 — 전투 동안 소드캐리어를 3개 회수할 때마다 순발력 1 획득. 소멸. | 1 — 전투 동안 소드캐리어를 3개 회수할 때마다 순발력 1 획득. 소멸. | baekha/BAEKHA_V03_DATA.json#/cards/28/base / /cards/28/upgraded | 실제 회수3당 AP1, 복귀/KO 강제 수납과 구별; 루프. |
| 굳건한 검진 / `KB-CARD-baekha-d544f027ac67` | 2 — 전투 동안 파티 턴 종료 시 전개 중인 소드캐리어 1개당 방어도 2. 소멸. | 2 — 전투 동안 파티 턴 종료 시 전개 중인 소드캐리어 1개당 방어도 3. 소멸. | baekha/BAEKHA_V03_DATA.json#/cards/29/base / /cards/29/upgraded | 턴 종료 전개 수 기반 방어, 배치 제외·자동 기량 예외. |
| 진악산장류 · 어검진 / `KB-CARD-baekha-579ad8fbd0a4` | 2 — 수납 중인 소드캐리어를 모두 전개. 근력 1. 기량 1. 소멸. | 1 — 수납 중인 소드캐리어를 모두 전개. 근력 1. 기량 1. 소멸. | baekha/BAEKHA_V03_DATA.json#/cards/30/base / /cards/30/upgraded | 수납 전부 전개+근력/기량 소멸, 실제 전개 후 반응 순서. |
| 청명검(淸明劍) / `KB-CARD-baekha-0afcefeb7ea7` | 2 — 전투 동안 자신의 카드 효과로 참을 생성할 때마다 참 1장 추가 생성. 소멸. | 1 — 전투 동안 자신의 카드 효과로 참을 생성할 때마다 참 1장 추가 생성. 소멸. | baekha/BAEKHA_V03_DATA.json#/cards/31/base / /cards/31/upgraded | 자기 카드 참 생성 효과당 추가1, 자기 재귀 금지, BA03 제외. |
| 만검귀일(萬劍歸一) / `KB-CARD-baekha-b8894ffbfc99` | 2 — 이번 전투에서 사용한 모든 참을 지정한 적에게 다시 사용. 소멸. | 1 — 이번 전투에서 사용한 모든 참을 지정한 적에게 다시 사용. 소멸. | baekha/BAEKHA_V03_DATA.json#/cards/32/base / /cards/32/upgraded; 07_approvals/REBOOT_04_F_F6_INTEGRATION_APPROVED_V01.md#L6; 최신: 이번 전투에서 사용하여 소멸된 '참'의 개수만큼, 해당 '참'을 지정한 적에게 다시 사용. 소멸. | 실제 사용+현재 소멸 참 고유 스냅샷 무료 순차 재사용, 대상 KO 중단, 규약/카드 반응 검수. |

## 3. 생성 전용 2정의
| 소유 계열 / 카드 | 비용·효과 | 원문 | 전술·검수 |
|---|---|---|---|
| 백하 / 참(斬) | 0 — 피해 6. 소멸. | 02_characters/baekha/BAEKHA_V03_DATA.json#/generated_cards/0 | 참 실제 생성/드로우/사용/소멸, 고유 인스턴스 기록과 만검귀일; 과잉 반응/역장/가시/축전기 및 적격 무료 자동 조건. |
| 루벨리아 / 순환하는 물 | 0 — 드로우 1. 순발력 1 획득. 소멸. | 02_characters/rubelia/RUBELIA_V04_DATA.json#/generated_cards/0 | 순환하는 물은 변환 대상 소유자 유지, 교란 아님, 실제 사용·소멸 및 AP/드로우 반응; 시리우스 교란 소멸 보상 제외. |

## 4. 선택 패시브24 (동시에 1개 활성)
| 동료 / 패시브 | 승인 효과 | 기본 여부/최신 판정 | 적 공략·위험 연구 |
|---|---|---|---|
| 백하(白河) / 숙련된 어검술 | 전투 시작 시 소드캐리어 1개 전개. | APPROVED; 개전 실제 소드캐리어 전개. 한도·기존 전개 반응과 연결. §4·5. | 개전 전개, 초기 강타/방어 배치 준비; 개전 실제 전개 반응. |
| 백하(白河) / 유려한 검무 | 소드캐리어를 3개 회수할 때마다 드로우 1. | ; 실제 회수 3개마다 드로우. KO 강제 수납·일반 회수의 개별 원문 유지. §5·6. | 실제 회수와 배치 복귀/KO 수납 구별, 반복 드로우 고점. |
| 백하(白河) / 숙련된 어검방진 | 소드캐리어를 방어 배치할 때 배치 수량 1개당 대상에게 방어도 +1. | ; F2 B: 별도 방어 배치 1개당 +1, 자기 대상 D04-5 가능. §2·5. | 배치당 방어, 광역/집중 대비; 기량/무방비 각각. |
| 백하(白河) / 청명검의 주인 | 참의 타격당 피해 +2. | ; 백하 참의 타격당 +2. 실제 무료 자동 재사용과 생성 사건 구분. §2·5.3. | 참 타격 강화, 역장/축전기/가시·만검귀일 실제 재사용. |
| 보든 이튼스 / 운도 실력입니다 | 전투 시작 시 운 2 추가 획득. (기본 패시브) | APPROVED; 전투 시작 운 보너스. 보유 운과 미확정 예약 구분. §4·8. | 개전 운4, 위험 행동에 소비 선택, RNG 조회 무소비. |
| 보든 이튼스 / 베테랑 베어러 | 카드 효과로 6장 드로우할 때마다 순발력 1 획득. | ; F3: 자신·다른 AGENT의 카드 효과(알고리즘의 선택 포함)로 실제 드로우. 기본·지원·상시·선택 패시브·상한 실패·생성·변환·되감기 제외. G1 §5.; 07_approvals/REBOOT_04_F_F3_STATUS_REACTION_APPROVED_V01.md | 다인 카드 드로우 AP 고점, 교란·상한/드로우 출처. |
| 보든 이튼스 / 실전 감각 | 공격 카드에서 대박 판정 시 근력 1. | ; F3 B: 공격 카드 대박으로 해당 공격 해결 뒤 근력1. 그 공격에는 미적용. G1 §3·5.; 07_approvals/REBOOT_04_F_F3_STATUS_REACTION_APPROVED_V01.md | 대박 공격 뒤 근력, 이후 다중 타격/장기 성장. |
| 보든 이튼스 / 실패는 콘텐츠다 | 불발 판정 시 드로우 1. | ; 실제 불발 판정 사건. 취소 미확정과 구분. G1 §5·8. | 불발 드로우, 실패 활용·순환/손패 상한. |
| 루이 윌리엄 드 바이스 / 천재 마공학자 | 전투 시작 시 충전. | CANDIDATE_UNRESOLVED; 전투 시작의 실제 충전 및 모드 선택. 04-D 루이 §충전, G1 §4·8.; 07_approvals/REBOOT_04_D_LOUIS_COMBAT_UI_APPROVED_V01.md#L6 | G2-D01 기본 확정, 개전 모드 선택 및 저장. |
| 루이 윌리엄 드 바이스 / 효율적인 마력 운용 | 충전 상태에서 방어도 획득량 +1. | ; 충전 상태에서의 방어도 획득 경계. G1 §2·4, 루이 원문의 방어 예외 유지. | 적격 충전 본인 방어 +1(자동 포함, F2), 완막 대비. |
| 루이 윌리엄 드 바이스 / 장난꾸러기 볼트 | 전투 모드에서 볼트의 공격 타격당 피해 +1. | ; 볼트 타격당 보정. 카드 귀속 볼트와 별도 자동 볼트의 사건 구분. F3, G1 §5.3. | 타격당 +1, 카드 귀속/독립 볼트 및 가시·역장. |
| 루이 윌리엄 드 바이스 / 완벽한 호흡 | 대기 상태에서 충전 시 드로우 1. | ; 대기→실제 충전과 이미 충전 상태 재선택 구분. 04-D 루이, G1 §4·8. | 대기→충전 실제 전환만, 재선택 미발동·순환. |
| 리샤 티리어드 / 불굴의 끈기 | 전투 시작 시 끈기 4 획득. | APPROVED; 전투 시작 끈기. KO 중 자원/예약 경계 §6. | 개전 끈기4, 실제 HP 피해 없이 초기 사용 경로. |
| 리샤 티리어드 / 헌신 | 끈기를 한 번에 3 이상 소비할 때마다 보호 1. | ; 단일 사건에서 실제 끈기 ≥3 소비. 최대·예약량과 분리. §5·6. | 실제 한 번 소비≥3, 보호와 공격/회복 자원 경쟁. |
| 리샤 티리어드 / 수호자의 각오 | 유인 상태에서 공격으로 HP 피해를 받으면 공격한 적에게 약화 1. | ; 유인 중 공격의 실제 HP 피해. 전담 자체를 유인으로 확대하지 않음. §2·6.4. | 유인 중 실제 공격 HP 피해 생존, 행동 완료 약화1; 전담 자체 유인 아님. |
| 리샤 티리어드 / 강인한 생명력 | 턴 시작 시 지난 라운드에 HP를 10 이상 회복했다면 드로우 1. | ; 지난 라운드 실제 회복 누적. 과치유 및 최대 HP 변경과 분리. §2·4·6. | 지난 라운드 실제 회복10, 초과·정산 제외, 드로우 상한. |
| 루벨리아 / 정령과의 교감 | 한 라운드에 두 정령이 모두 명령을 완료하면 다음 턴 드로우 2. | APPROVED; F3 A: 한 라운드 양쪽 정령 각각 완료 시 다음 턴 드로우2 최대1회. 명령 자체 횟수 제한 없음.; 07_approvals/REBOOT_04_F_F3_STATUS_REACTION_APPROVED_V01.md | 양 정령 각각 완료/라운드1회, 공격 예고·완막/취소 구분. |
| 루벨리아 / 숙련된 물 정령술사 | 적 턴 종료 시, 오닉스가 배치된 아군의 HP가 최대치 미만이면 해당 명령의 HP 회복 및 재생 효과를 발동하고 복귀합니다. | ; F3: 적 턴 종료의 결손 HP 요청. 적 공격 유무와 분리. 미완료 명령/KO 경계 §6. | 미완료 오닉스 적 턴 종료 결손 생존자, 비공격 적에도 활용. |
| 루벨리아 / 숙련된 대지 정령술사 | 페블스가 배치된 아군이 카드로 방어도를 얻을 때마다 가시 1. | ; 카드로 획득한 방어와 자동 방어를 구분. 페블스 소유/배치 및 사건 기준 유지. §2·5. | 페블스 배치 대상 직접 카드 방어마다 가시1, 자동 제외, 백하 배치별 반응. |
| 루벨리아 / 마음의 자유 | 자신의 소멸 카드 사용 시 방어도 1. | ; 자신의 소멸 카드 실제 사용 조건. 미사용 휘발 및 단순 외부 소멸로 확대하지 않음. §5. | 자기 소멸 카드 실제 사용, 단순 외부 소멸/휘발 미사용 제외. |
| 시리우스 / 위험 감수 | 전투 시작 시 근력 1. 버린 더미에 잡음 1장 생성. | APPROVED; 개전 근력 및 버린 더미에 실제 잡음 생성. 개전·생성·드로우 분리. §4·5. | 개전 근력+버린 잡음 실제 생성, 드로우 아님. |
| 시리우스 / 손실 없는 거래 | 자신의 교란이 소멸할 때마다 방어도 2. | ; 적격 실제 교란 소멸, 변환·전투 종료 제거 제외. 자동 방어 기량 미적용. F3, §5. | 실제 자기 교란 소멸 방어2, 변환/종료 제거 제외. |
| 시리우스 / 악성 채무자 관리 | 화상이 있는 적의 공격 직전 방어도 3. | ; 화상 적 공격 직전 자동 방어. 공격 행동과 개별 타격 기준을 구분. §2·5. | 화상 적 공격 행동 직전 방어3, 타격마다 아님, 자동 방어. |
| 시리우스 / 전쟁의 유산 | 2코스트 이상 공격 카드 사용 시 드로우 1. | ; D02-4: 원래 판본 비용 ≥2 공격. 할인 및 명시 무료 자동도 적격. §3.; 07_approvals/REBOOT_04_G_G1_D02_CARD_COST_APPROVED_V01.md#L20 | 원래 판본 비용≥2 공격, 할인/무료 자동 포함; 순환·KO. |

## 5. 우선 개선·검수 연구군
| ID | 문제/상호작용 | 적 개선 예시 및 검수 |
|---|---|---|
| E-R01 | 루이 모드, 근력/보든/백하 다중 타격, 역장·축전기·가시 | 방호/노출 자세에 따라 단일·다중 공략 변화; 카드 완료 vs 양수 타격 vs 실제 HP 타격, 자동 타격/무료 자동 사용 분리. 과부하 무한 반복 및 가시 치명 반응. |
| E-R02 | 루벨리아 두 정령, 리샤 전담, 광막 유인 | 예고된 집중+광역 교대, 실제 피격자 기준 페블스/오닉스, 독립 지정 효과 원대상. 완막/KO/예약 반격, 탱커/지원 없는 대체 공략. |
| E-R03 | 보든/루이/중력/백하의 드로우·AP 지원 | 다인 자원 전달 및 카드 드로우의 실제 이득, 과잉 반응/교란 압박의 편향, 상한·출처·실제 완료·0AP·RNG 검수. |
| E-R04 | 시리우스 교란 활용, 루벨리아 정화의 샘, 백하 지원 | 생성/변환/실제 소멸/드로우 분리, 교란 공격/방어/AP의 정상 보상 및 무한 루프, 특정 캐릭터 없는 공략·봉쇄 위험. |
| E-R05 | 리샤 실제 HP/끈기/회복·광막 잔광 | 공격 위협을 방어·전담·회복에 활용, 약한 적 반복 파밍 방지 연구; 공격/간접/HP 비용·과생명 종료 및 회복 이중 집계 금지. |
| E-R06 | 백하 검 배치, 루벨리아 가시, 보든 드로우 | 개별 직접 방어 사건과 카드1회, 실제 회수 vs 복귀, 기량/무방비 내림, 참 실제 사용·소멸·재사용, 드로우 차단. |
| E-R07 | 중력/루벨리아/시리우스/화염 상태 협동 | 면역·정화형의 대체 피해/방어 경로, 상태 종류/실제 부여/화상 소비 없음, 침묵의 장막 정화 복구. |
| E-R08 | 반복 권속 부활/소환, 처치·화상 확산·충전 | KO/흡수/정지/링크/새 생명 주기 구별, 처치 연계 적격별 대조, 무한 회복/자원/광역. 권속 수량 유연, 실제 동시 출현·본체 관계 별도. |
| E-R09 | 행성/조우 역할 편중 | 루아나 생태형 주기, 헤이븐리지 기능/출력 전환, 칭허 자세·집중 공격 후보. 설정 확정 아님, 실제 적 공략 경로·개별 기믹 차별화. |
| E-R10 | 솔로·다인 및 편성 비용 | 동일 인원/비용/성장/덱/유물/seed 내 9군, 초기/중기/성숙 덱, 특정 동료/패시브/카드 강제 금지. 솔로에서 다른 아군 전용 효과 미사용 정상. |
- 현재 카드·패시브 강점 자체 너프 제안 없음. 실제 방어 흡수/HP 피해/회복/AP/드로우/상태 기여·과잉 및 낭비/턴·탐사 누적 손실·무한 루프 및 정체를 구별. E01~48, D01~06, F-T01~06, G1 152, G2-T01~10, CASE01~09, F5 검수 연계. 기존 유물40 자동 승계 금지. 기술 실행 NOT_RUN.
- EN-0E 169정의/338판본 + 생성2 + 패시브24 1차 개별 감사 기록. EN-0D와 합계 285정의/570판본, 생성2/교란12 별개. 전체 적×카드×패시브×유물 직적곱 실행이나 실제 엔진 대조 완료 아님. 다음 EN-0F 유물109정의/145효과행·오퍼레이터 지원12, EN-0G 검수군·조우 위험 종합, EN-0H 총감독 검토. 기존 main 불변.
