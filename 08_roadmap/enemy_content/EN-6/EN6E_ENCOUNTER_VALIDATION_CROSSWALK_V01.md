# EN-6E 조우별 검수 연결표 V01

- 기준 ea6fa409b5ab715b8e3094f8510bddd776b175e1, main c870c825876b8770db957d1e1d66e24f0cc3b409. 원본 [83 연구 ID](EN6A_ENCOUNTER_REGISTRY_V01.md) blob e33d3c56ebe4c9b434a146a86eb80c824a8e7877. 지역/구성/상태는 원본 레지스트리에서 그대로 읽었으며 정식 배치 승인 아님. 83/83 연결, 51/51 기본 정의 연결(변동 짐승 후보 포함), {"L":28,"H":26,"Q":29}. 이 표는 실행 가능한 엔진 입력이 아닌 검수 참조. 모든 실제 NOT_RUN.
- V-DEF-<PLAN>은 [기대 사건 명세](EN6E_VALIDATION_EXPECTED_EVENTS_V01.md)의 정의별 테스트 패밀리(단일 케이스 수 아님), V-COMMON은 공통 순서/인스턴스/저장/정산, V-BAL은 전체 조우의 정책·비용 비교. 실제 P0/BG/EH/EN-T 및 기존 상세 검수는 삭제하지 않음. 지역 대안/역사 연결 및 HOLD는 별도 케이스/실제 출현 수로 오인 금지. L-E02 변동 짐승은 R2/R3 확정 후보별로 입력 확정 후 사용, 추가 적격 풀의 별도 승인 전 자동 확장 금지. 권속은 본체 계약과 V-MINION으로 연결, 독립 기본 정의로 세지 않음. 미확정 적격/수치/실제 데이터 입력은 차단 이유를 기록한다.

| 조우 ID | 지역 | 원본 상태 | 기본 정의 검수 패밀리 | 조우별 집중 검수 |
|---|---|---|---|---|
| L-C01 | L-R01/1 | BASE | V-DEF-L-N02 | 초기 돌진 |
| L-C02 | L-R01/2 | COMPARE | V-DEF-L-N01, V-DEF-L-N02 | 기상과 돌진 |
| L-C03 | L-R03/2 | COMPARE | V-DEF-L-N04, V-DEF-L-N06 | 임계 회복과 방호 |
| L-C04 | L-R03/3 | COMPARE | V-DEF-L-N05, V-DEF-L-N06 | 부식과 방호 |
| L-C05 | L-R02/3 | STRESS | V-DEF-L-N09, V-DEF-L-E02 | 피난·무한 회복 최신 |
| L-C06 | L-R04/3 | HOLD | V-DEF-L-N08, V-DEF-L-N07 | 링크 상대 적격 확인 |
| H-C01 | H-R01/1 | BASE | V-DEF-H-N02 | 완막 조건 |
| H-C02 | H-R01/2 | COMPARE | V-DEF-H-N01, V-DEF-H-N06 | 역장과 정화 |
| H-C03 | H-R03/2 | COMPARE | V-DEF-H-N03, V-DEF-H-N07 | 측정/차폐 |
| H-C04 | H-R02/3 | COMPARE | V-DEF-H-N04, V-DEF-H-N01 | 잡음/역장, 기존 층 충돌 |
| H-C05 | H-R04/3 | COMPARE | V-DEF-H-N05, V-DEF-H-N09 | 방어 잔량/유한 보강판 |
| H-C06 | H-R03/3 | STRESS | V-DEF-H-E02, V-DEF-H-N07 | 치명 후 준비 턴 |
| Q-C01 | Q-R01/1 | BASE | V-DEF-Q-N01 | 첫 공격 카드 |
| Q-C02 | Q-R01/2 | COMPARE | V-DEF-Q-N05, V-DEF-Q-N06 | 추격/강공 저지 |
| Q-C03 | Q-R03/3 | HOLD | V-DEF-Q-N02, V-DEF-Q-N03 | 제한축 중첩 |
| Q-C04 | Q-R02/3 | COMPARE | V-DEF-Q-N07, V-DEF-Q-N09 | 협공/가시 |
| Q-C05 | Q-R04/3 | COMPARE | V-DEF-Q-N04, V-DEF-Q-N08 | 추적/부분 방어 무시 |
| Q-C06 | Q-R03/3 | STRESS_HOLD | V-DEF-Q-E02, V-DEF-Q-N02 | EC5-Q05 동일 구성의 역사 시험 |
| EC4-L-01 | L-R01/2 | COMPARE | V-DEF-L-N09 | 저장량 개별 |
| EC4-L-02 | L-R01/2 | COMPARE | V-DEF-L-N02, V-DEF-L-N03 | 강공/외피 |
| EC4-L-03 | L-R03/3 | COMPARE | V-DEF-L-N06, V-DEF-L-N05, V-DEF-L-N04 | 부식·면역·방호 |
| EC4-L-04 | L-R02/3 | HISTORICAL_LINK | V-DEF-L-E02, V-DEF-L-N09, V-DEF-L-N03 | EC5-L01 구체화 |
| EC4-H-01 | H-R01/2 | COMPARE | V-DEF-H-N06 | 정화 개별 |
| EC4-H-02 | H-R03/2~3 | COMPARE | V-DEF-H-N07, V-DEF-H-N03 | 측정/파쇄 |
| EC4-H-03 | H-R04/3 | COMPARE | V-DEF-H-N08, V-DEF-H-N09, V-DEF-H-N05 | 경보/방호 |
| EC4-H-04 | H-R03/3 | HISTORICAL_LINK | V-DEF-H-E02, V-DEF-H-N07, V-DEF-H-N08 | EC5-H05 구체화 |
| EC4-Q-01 | Q-R01/2 | COMPARE | V-DEF-Q-N05 | 집중 추격 고점 |
| EC4-Q-02 | Q-R01/2 | COMPARE | V-DEF-Q-N06, V-DEF-Q-N09 | 방어 파괴/가시 교대 |
| EC4-Q-03 | Q-R02/3 | COMPARE | V-DEF-Q-N07, V-DEF-Q-N05 | 공격 ledger |
| EC4-Q-04 | Q-R04/3 | HISTORICAL_LINK | V-DEF-Q-E03, V-DEF-Q-N07, V-DEF-Q-N08 | EC5-Q02 구체화 |
| ED4-L-01 | L-R01/2 | COMPARE | V-DEF-L-N01, V-DEF-L-N02 | 기상 분산 |
| ED4-L-02 | L-R02/3 | COMPARE | V-DEF-L-N03 | 외피 교대/재사용 |
| ED4-L-03 | L-R03/3 | COMPARE | V-DEF-L-N05, V-DEF-L-N06 | 부식 중첩 |
| ED4-L-04 | L-R04/3 | HOLD | V-DEF-L-N08, V-DEF-L-N07 | 링크 대상 |
| ED4-H-01 | H-R01/2 | COMPARE | V-DEF-H-N01, V-DEF-H-N02 | 역장/천공기 교대 |
| ED4-H-02 | H-R02/3 | COMPARE | V-DEF-H-N04, V-DEF-H-N08, V-DEF-H-N07 | 잡음/경보 |
| ED4-H-03 | H-R03/3 | COMPARE | V-DEF-H-N07 | 차폐 예약 없음 초기값 |
| ED4-H-04 | H-R04/3 | COMPARE | V-DEF-H-N09, V-DEF-H-N05 | 보강판 개별 |
| ED4-Q-01 | Q-R01/2 | COMPARE | V-DEF-Q-N09 | 가시 교대 |
| ED4-Q-02 | Q-R02/3 | COMPARE | V-DEF-Q-N09 | 가시 교대 대형 |
| ED4-Q-03 | Q-R01/2 | COMPARE | V-DEF-Q-N01, V-DEF-Q-N05 | 첫 공격 조건 |
| ED4-Q-04A | Q-R03/2~3 | COMPARE | V-DEF-Q-N02, V-DEF-Q-N05 | 응수 |
| ED4-Q-04B | Q-R03/3 | COMPARE | V-DEF-Q-N03, V-DEF-Q-N05 | 04A 대체, 중첩 금지 |
| ED4-Q-05 | Q-R04/3 | COMPARE | V-DEF-Q-N04, V-DEF-Q-N08, V-DEF-Q-N07 | 추적/협공 |
| EC5-L01 | L-R02/3 | COMPARE | V-DEF-L-E02, V-DEF-L-N03, V-DEF-L-N07, V-DEF-L-N09 | 피난 고정, 142~186, 186 STRESS |
| EC5-L02 | L-R02/3 | COMPARE | V-DEF-L-E02, V-DEF-L-N03, V-DEF-L-N07, V-DEF-L-N09 | 피난 고정, 172~238, 216~238 STRESS |
| EC5-L03 | L-R04/3 | COMPARE | V-DEF-L-E03, V-DEF-L-N07, V-DEF-L-N03 | 수막 V03 |
| EC5-L04 | L-R04/3 | COMPARE | V-DEF-L-E03, V-DEF-L-N07, V-DEF-L-N03, V-DEF-L-N09 | 수막 순환, 재사용 |
| EC5-L05 | L-R03/3 | COMPARE | V-DEF-L-E01, V-DEF-L-N09 | 내성 틈 |
| EC5-L06 | L-R01/2 또는 R02/3 | GRADE_HOLD | V-DEF-L-N02, V-DEF-L-N03 | 일반 정의만 엘리트급 후보 |
| EC5-H01 | H-R04/3 | COMPARE | V-DEF-H-E03, V-DEF-H-N09, V-DEF-H-N08 | 정비 V03 행동 대체 |
| EC5-H02 | H-R04/3 | STRESS | V-DEF-H-E03, V-DEF-H-N05, V-DEF-H-N09, V-DEF-H-N08 | 방호/경보/정비 중첩 |
| EC5-H03 | H-R04/3 | COMPARE | V-DEF-H-E03, V-DEF-H-N07 | 정비 V03/슬롯 교대 |
| EC5-H04 | H-R03/3 | COMPARE | V-DEF-H-E01, V-DEF-H-N07 | 피해 상한 확대·근력 |
| EC5-H05 | H-R03/3 | COMPARE | V-DEF-H-E02, V-DEF-H-N07, V-DEF-H-N08 | 축압/준비 턴 |
| EC5-H06 | H-R03/3 | GRADE_HOLD | V-DEF-H-N07, V-DEF-H-N03, V-DEF-H-N08 | 일반 정의만 엘리트급 후보 |
| EC5-Q01 | Q-R04/3 또는 R02 | COMPARE | V-DEF-Q-E03, V-DEF-Q-N07 | 공동 표적/협공 |
| EC5-Q02 | Q-R04/3 | STRESS | V-DEF-Q-E03, V-DEF-Q-N07, V-DEF-Q-N08 | 기계 비지휘/공존 근거 |
| EC5-Q03 | Q-R04/3 또는 R02 | COMPARE | V-DEF-Q-E03, V-DEF-Q-N05, V-DEF-Q-N07 | 고유 표적 우선 |
| EC5-Q04 | Q-R02/3 | COMPARE | V-DEF-Q-E01, V-DEF-Q-N07, V-DEF-Q-N09 | 폭주/탈진/가시 |
| EC5-Q05 | Q-R03/3 | STRESS_HOLD | V-DEF-Q-E02, V-DEF-Q-N02 | 교란2단계, 완전 봉쇄 |
| EC5-Q06 | Q-R02/3 | GRADE_HOLD | V-DEF-Q-N07, V-DEF-Q-N05, V-DEF-Q-N09 | 일반 정의만 엘리트급 후보 |
| BC5-L01 | L-R01/2 | COMPARE | V-DEF-L-B01 | 구역 V02 |
| BC5-L02 | L-R01/2 | STRESS | V-DEF-L-B01, V-DEF-L-N02 | 구역 전체 직접 공격 제약 |
| BC5-L03 | L-R03/3 | COMPARE | V-DEF-L-B02 | 번식/성숙, 본체 KO 정지 |
| BC5-L04 | L-R04/3 | TECH_HOLD | V-DEF-L-B05 | 호흡0 KO |
| BC5-L05 | L-R04/3 | STRESS_HOLD | V-DEF-L-B05, V-DEF-L-N07 | 호흡 및 혼합 종료 |
| BC5-L06 | L-R04/3 | STRESS_HOLD | V-DEF-L-B05, V-DEF-L-N03 | 호흡/외피 교대 |
| BC5-H01 | H-R02/3 | TECH_HOLD | V-DEF-H-B05 | 무한 생산/희생 |
| BC5-H02 | H-R04/3 | ALTERNATE | V-DEF-H-B05 | 동일 정의 지역 대안 |
| BC5-Q01 | Q-R03/3 | TECH_HOLD | V-DEF-Q-B05 | 도술사 2/5/8턴 선택 |
| BC5-Q02 | Q-R04/3 | ALTERNATE | V-DEF-Q-B05 | 동일 정의 지역 대안 |
| BC5-Q03 | Q-R01/2 | TECH_HOLD | V-DEF-Q-B01 | 감금 V02, 솔로 금지 |
| BC5-Q04 | Q-R03/3 | ALTERNATE | V-DEF-Q-B01 | 동일 정의 지역 대안 |
| BC5-Q05 | Q-R04/3 | TECH_HOLD | V-DEF-Q-B03 | 처치/비KO 탈출 동일 보상 |
| BC5-Q06 | Q-R02/3 | TECH_HOLD | V-DEF-Q-B04 | 표시 순열/갱신 |
| BC6-L01 | L-R02/3 | TECH_HOLD | V-DEF-L-B03 | 지정 희생/반복 부활 |
| BC6-L02 | L-R02/3 | TECH_HOLD | V-DEF-L-B04 | 링크 두 웨이브 |
| BC6-H01 | H-R01/2 | COMPARE | V-DEF-H-B01 | 압력, BG-B01 별도 비교 |
| BC6-H02 | H-R02/3 | TECH_HOLD | V-DEF-H-B02 | 부위 제거/M02 U |
| BC6-H03 | H-R02/3 | COMPARE | V-DEF-H-B03 | 과부하, HP160/185 역사 |
| BC6-H04 | H-R02/3 | COMPARE | V-DEF-H-B04 | 교란 실제 discard |
| BC6-Q01 | Q-R03/3 | TECH_HOLD | V-DEF-Q-B02 | 규약/소환/P0 |
