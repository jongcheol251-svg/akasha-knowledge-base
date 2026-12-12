# FAR LIGHT — EN-5 총감독 기믹 연구 마감 V01

- 총감독 직접 지시: “좋다. 이로써 기믹 작업을 마무리한다.”
- 2026-12-01 KST / EN 마감 직전 스냅샷 cfb92004448f71f08b0d8d9b86e987144fcbf025 / 공식 main c870c825876b8770db957d1e1d66e24f0cc3b409.
- DIRECTOR_APPROVED_RESEARCH_CLOSURE: EN-5A~H 창작·기믹 심화 및 문서 연구 종결. 직전 [5H V02 §4](EN5H_ELITE_DIRECTOR_APPROVAL_FEEDBACK_V02.md)의 유일 신규 기믹 검토 대기인 정비 지휘기 가동 중단 정비 V03을 DIRECTOR_APPROVED_MECHANIC으로 처리한다. 이전 미지적5 기믹 승인 및 묵각/아이언 이터/생각을 묶는 자 직접 수정 지시 유지. V03의 지정 장비 행동 대신 회복, 원래 슬롯 보존, 무한 및 성장, 단독 자기 정비를 채택; 수치/세부 예외의 기술·밸런스 검증은 별도. 회로 순서 EH03 및 기존 미사용 예산 공격 전환은 역사 비교. 승인 범위는 기믹 연구 마감이지 모든 시험 수치·정식 명칭/외형/정체/배치/경제·엔진 기술·코드·자산·출시 승인 아님. 기존 보스 보완 BG-B01~05는 비교 후보, 일괄 채택 아님. EN-6 다음 단계 예정; 이 발화만으로 실제 구현/테스트 착수 또는 통과 주장 금지.
- [DOCUMENT_MANIFEST_V01.json](DOCUMENT_MANIFEST_V01.json) 마감 직전 EN-5 디렉터리 22개 파일의 commit/blob 스냅샷. 역사 문서의 미승인/IDEA/NOT_RUN 문구는 보존, 아래 우선 계약 및 이 마감 승인에서 최신 상태 판독. Git blob 확인이며 전체 KB SHA-256 검증 아님. 공식 main/승인 원문/코드/자산 변경 없음.

## 1. 최종 연구 정의 수
| 분류 | 기존 | 신규 | 연구 합계 |
|---|---:|---:|---:|
| 일반 |13|14|27|
| 엘리트 |5|4|9|
| 보스 |7|8|15|
| 기본 적 정의 |25|26|51|
| 권속·부위 |10|5|15|
- 권속15는 연구 정의 수, 최종 수량 자유. 동시 전투 인스턴스/조우 수와 별개. A 기준 지역별 일반9/엘리트3/보스5, B/C 배분 비교 및 실제 배치 미확정. 일반 적 EN-4 마감 보존, EN-5는 엘리트·보스·권속 연구. 정식 게임 ID/이름/자산/개별 정의 등록 및 구현과 구별.

## 2. 엘리트 최신 계약
| PLAN | 핵심 | 우선 문서/상태 |
|---|---|---|
| L-E01 허물갈이 | 반대 피해 유형 실제 HP손실로 현재 내성 해제, B안 교대 | 5H V01 EH01 + 5H V02 승인 |
| L-E02 묵각 숲지기 | 무제한 회복, 지역 짐승 변동 프리셋, 피난 턴 전체 유지 | 5A V02 + 5H V02 §2 |
| L-E03 수막 등지기 | 독립 방호막/공세막과 파열 분기 | 수막 V03 직접 채택 |
| H-E01 아이언 이터 | 턴 실제 HP 피해 한계10% 시작, 도달 다음 턴 확대·근력 | EL01 V02 + 5H V02 §3 |
| H-E02 숨을 참는 것 | 생존 시간 축압, 치명 후 준비 턴 및 최후 방출 | 3B/3E + 5H V01 유지/5H V02 승인 |
| H-E03 정비 지휘기 | 지정 장비 다음 행동 대신 정비·원래 슬롯 유지, 단독 자기 정비·성장 | 5H V02 §4 + 본 마감 기믹 채택 |
| Q-E01 성난 바위뿔 | 광란 시간 증가·포화 후 추가 타격·탈진 | 5H V01 EH04 + 5H V02 승인 |
| Q-E02 생각을 묶는 자 | 교란 주기 가속·반복 집중 붕괴 | 5H V02 §5 우선, B2 역사 비교 |
| Q-E03 긴갈기 사냥대장 | 선봉/후속 협공·마지막 적격 공격자 공동 표적 | 5C + 5H V01 EH06 + 5H V02 승인 |
- [5H V01](EN5H_ELITE_EXCLUSIVE_RULES_REVIEW_V01.md), [5H V02](EN5H_ELITE_DIRECTOR_APPROVAL_FEEDBACK_V02.md), [5A V02](EN5A_LUANA_ELITE_DIRECTOR_FEEDBACK_V02.md), [수막 V03](L_E03_DUAL_MANTLE_DIRECTOR_APPROVAL_V03.md), [5C](EN5C_QINGHE_ELITE_ENCOUNTERS_V01.md), [EL01 V02](../EN-3/EL01_DAMAGE_LIMIT_DIRECTOR_OVERRIDE_V02.md), [3B](../EN-3/EN3B_ELITE_MECHANIC_REDESIGN_V01.md), [3E](../EN-3/EN3E_P1_FINAL_RECOMMENDATIONS_V01.md). 기믹 방향 확정, 시험 수치/상태·시간·대상/예외의 기술 검토 NOT_RUN. EH-T01~11 및 기존 EL01/04/05 P0·L5A/H5B/Q5C 검사 유지.

## 3. 보스 최신 연구 기준
| PLAN | 핵심 | 우선 문서 |
|---|---|---|
| L-B01 거암뿔 | 구역 및 공격 적격 | 5D V02 |
| L-B02 뿌리 어미 | 교란 번식/성숙 및 권속 | 5D V02 |
| L-B03 굶주린 숲의 왕 | 지정 흡수/반복 부활 | 3E/3D, BG-B04 비교 |
| L-B04 세 뿌리의 심장 | 생명 링크/권속 두 웨이브 | 3E/3D, BG-B05 비교 |
| L-B05 큰물주머니 | 호흡0 KO | 호흡 V03 |
| H-B01 땅울림 | 카드 완료 압력 | 3E/3C, BG-B01 비교 |
| H-B02 평지 제작자 | 부위 영구 기능 제거 | 3E/3D, BG-B02 비교/M02 U |
| H-B03 끝 없는 발전 | 실제 타격 전력/과부하 | 3E/3C, BG-B03 비교 |
| H-B04 메아리 | 버린 더미 교란 | 3E/3C |
| H-B05 끊임없는 생산 | 무한 생산/포화 자폭/버프 없음 | 생산장치 직접 방향 + 5E |
| Q-B01 속박의 집행자 | 아군 감금/권속 파괴 구출, 생존1인 금지 | 감금 V02 |
| Q-B02 철의 감독관 | 개인 독점 규약 | 3E/3D |
| Q-B03 산길의 추격자 | 거리·견제·비KO 성공, 기본 보상 동일 | 추격 V02 + 동일 보상 V03 |
| Q-B04 안개 속의 그림자 | 실제 분신/표적 식별 | 5F2 V01 §4 |
| Q-B05 흉조를 읊는 도술사 | 고정 무보상 선택·파티 누적, 2/5/8턴 및 개전 방호 | 5F1 V01 + 조기 흉조 V02 |
- [5G 종합](EN5G_BOSS_RULES_INTEGRATION_REVIEW_V01.md), [5D V02](EN5D_LUANA_BOSS_RULES_REDESIGN_V02.md), [호흡 V03](L_B05_BREATH_DEPLETION_KO_DIRECTOR_DIRECTION_V03.md), [생산장치 직접 방향](H_B05_RUNAWAY_PRODUCTION_DIRECTOR_GUIDANCE_V01.md), [5E](EN5E_HAVENRIDGE_PRODUCTION_BOSS_V01.md), [5F1](EN5F1_QINGHE_DIVINER_CURSE_CHOICES_V01.md), [조기 흉조 V02](Q_B05_DIVINER_EARLY_CURSE_DIRECTOR_DIRECTION_V02.md), [5F2](EN5F2_QINGHE_BOSS_EXCLUSIVE_RULES_V01.md), [감금·추격 V02](Q_B01_Q_B03_CAPTIVITY_PURSUIT_REDESIGN_V02.md), [동일 보상 V03](Q_B03_EQUAL_REWARD_DIRECTOR_APPROVAL_V03.md), [3C](../EN-3/EN3C_BOSS_MECHANIC_REDESIGN_V01.md), [3D](../EN-3/EN3D_MINION_PART_MECHANIC_REDESIGN_V01.md). 명시 총감독 직접 지시와 현재 연구 우선 후보를 구분, 보스15 모두 개별 최종 수치 승인 주장 금지. 신규 권속5: 수액주머니/포자봉오리/생산 잔재/안개 분신/속박의 감옥. 교란2: 기생 씨앗/엉킨 뿌리, 정식 카드 ID 미등록.

## 4. EN-6 인계 (미착수)
- EN-4 EC4/ED4 및 EN-5 EC5/BC5 연구 ID를 원본과 최신 기믹 계약으로 대조, 중복 구체화·비교/HOLD/STRESS 구별. 조우 중심 설계: 동일 정의 복수 독립 인스턴스, 역할이 다른 3~4체 전투, 솔로/2인 유효 조우, 모든 독립 적 KO/정산, 배치/층/난도/변동 풀 별도 승인. 기존 1D/EN4 조우의 최신 기믹 영향 점검. 개별 적 HP 단순 합으로 난도 단정 금지.
- [5G BG-T01~11](EN5G_BOSS_RULES_INTEGRATION_REVIEW_V01.md), [5H EH-T01~11](EN5H_ELITE_EXCLUSIVE_RULES_REVIEW_V01.md), [5H V02 갱신](EN5H_ELITE_DIRECTOR_APPROVAL_FEEDBACK_V02.md), 모든 기존 상세 ID 및 EN-T/G-OPEN 유지. 우선 P0: 호흡 특수 KO, 비KO 감금/구출/행동 제한, 비KO 탈출 성공 및 동일 보상, 필수 선택 저장/재개, 권속 실제 KO/정지/희생/부활·링크/전멸/정산. M02 U 및 기존 카드/유물/지원 교차 미결 보존. 정비 행동 교체, 피난 표적 적격, 근력 전환, 반복 봉쇄 해소 및 완전 손패 봉쇄 HOLD, 안개 정보/seed, 교란 생성·변환·실제 소멸 및 단계 훅. 기술 검토 요청 문서 작성/실제 전달/반환 구별, 아직 Codex 전송 없음.
- 고정 seed/성장/편성 및 4능력 솔로·1~4 AGENT, 지원0/유물0 및 적격 구성, 정상 플레이·지연10/15/20턴·파밍·소프트락. HP/AP/턴/KO/탐사 비용/성공률·공략 다양성, 동일 보상 추격 두 경로 및 혼합 비교. 실제 데이터가 없으면 NOT_RUN 유지. 기존 기술/기믹과 독립 수치 조정, 총감독 별도 승인. 새 전역 시스템/경제/파티 인원 스케일 임의 도입 금지. 
- EN-7 외형/EN-8 NovelAI/EN-9 이미지·자산/EN-10 승인·통합은 후속, 이번 미착수. 기획 마감과 기술·밸런스·정식 출시 마감 구별. main/공식 원문/코드/자산 불변.
