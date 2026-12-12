# EN-9/10 — 적 정의·명칭·기믹·포트레잇 대조표 V01
2026-12-12 KST. 파생 대조표, 공식 등록/ID 확정 아님. 각 수치·상태·대상·처리 순서는 상세 원문 우선. 66 연구 정의 = 기존35(기본25+권속10)+신규31(기본26+권속5). 51 기본(27/9/15), 권속15. A 배분 가설. 신규 ID는 PLAN만, 실제 엔진 키 Codex 확인. 역사 명칭과 총감독 직접 지정 표시명 분리. 총감독 2026-12-12 정정 및 EN-2E 명칭 오버레이 V02 직접 지시 원문에 따라 proposed_display_ko/en이 최신이며 previous_en2e_ko/en은 구명이다. 동수하초·허물갈이는 직접 지정 명칭이다. 영문 H-B02 Flatland Maker만 직접 지정, 기타 V02 영어 후보. 제작 당시 구명은 자산 별칭으로만 보존. 모든 수치/기술 검수 NOT_RUN. 기존 권속 B안은 비교, 무조건 채택 금지.

## 1. 66 정의 매핑
| PLAN | 연구/구명·아트 별칭 | 기존 감사 ID / engine key / 원명 | 표시명 우선 또는 후보 (한/영) | 상태 | 최신 기대 사건 (시험값) / 근거 | 아트 폴더 및 상태 |
|---|---|---|---|---|---|---|
| L-N01 | 웅크린 굴짐승 (구명/아트 별칭) | N04 / dormant_sentinel / 휴면 감시체 | 웅크린 산짐승 / Curled Mountain Beast | DIRECTOR_SPECIFIED/IDEA | 수면 후 추가 실제 HP8 경계로 첫 강공14→8, 기절 및 기상 슬롯 [3A/3E P1] | L-N01: BASE, BLINK, HIT, KO, SLEEP |
| L-N02 | 삽뿔 짐승 | NEW / 엔진 ID 미등록 | 삽뿔 짐승 | 신규 후보 | B4→A12→A7; 돌진 실제 HP손실0 조건에 후속 공격 대체 B3 [4A~D] | L-N02: BASE, BLINK, HIT, KO, CHARGE, STAGGER |
| L-N03 | 접시등 짐승 | NEW / 엔진 ID 미등록 | 접시등 짐승 | 신규 후보 | B10→A7→A9; A7 정상 완료 자기 취약1, 초기 슬롯 소급 없음 [4A~D] | L-N03: BASE, BLINK, HIT, KO, FOLD, OPEN |
| L-N04 | 상처를 아물리는 균사 생물 (구명/아트 별칭) | N08 / reconstructor / 재구성체 | 피어나는 균사 / Blooming Mycelium | DIRECTOR_SPECIFIED/IDEA | 면역4 및 HP30% 미만 최초 회복15/정화, 중복·KO 경계 [3A/3E P1] | L-N04: BASE, HIT, KO, REPAIR |
| L-N05 | 부식 포자를 뿜는 생물 (구명/아트 별칭) | N09 / spore / 오염 포자체 | 철먹이 버섯 / Iron-Eating Mushroom | DIRECTOR_SPECIFIED/IDEA | 생존 적 종료 부식1을 각 생존 AGENT discard에 생성, 실제 중첩/정지 [3A/3E P1] | L-N05: BASE, HIT, KO, SPORE |
| L-N06 | 차광막 운반기 | NEW / 엔진 ID 미등록 | 차광막 운반기 | 신규 후보 | 최저 HP비율 다른 동료 B10, 무효 시 자기 B6, 재선정 없음 [4A~D] | L-N06: BASE, HIT, KO, DEPLOY (기존 DEPLOY 보존, 재생성 제외/사용 미결) |
| L-N07 | 긴귀 굴사냥꾼 | NEW / 엔진 ID 미등록 | 긴귀 굴사냥꾼 | 신규 후보 | A15 지정 실제 HP양수 생존 대상 약화1, 전담·기절 [4A~D] | L-N07: BASE, BLINK, HIT, KO, LUNGE, LISTEN |
| L-N08 | 생명을 잇는 균사체 (구명/아트 별칭) | N13 / resonant_pair / 공명 쌍체 | 동수하초 / Dongsuhacho | DIRECTOR_SPECIFIED/IDEA; 연결 상대/정체 HOLD, 단독 금지 | 고정 적격 연결 상대·실제 HP50% 링크, 단독 금지 및 이중 KO/정산 금지; 상대 미결 [3A/3E P1] | L-N08: BASE, HIT, KO |
| L-N09 | 열매주머니 짐승 | NEW / 엔진 ID 미등록 | 열매주머니 짐승 | 신규 후보 | 저장2, HP>50% A12 아니면 B9, 실제 소모/소진 A6, 독립 인스턴스 [4A~D] | L-N09: BASE, BLINK, HIT, KO, STORE1, STORE0 + STORE0BLINK/STORE0HIT/STORE1BLINK/STORE1HIT |
| L-E01 | 껍질을 바꾸는 균사 생물 (구명/아트 별칭) | EL03 / adaptive_subject / 적응형 실험체 | 허물갈이 / Skinshifter | DIRECTOR_SPECIFIED/IDEA | EH-T01 — 시작 공격 내성35%에서 반대 간접 실제HP1 이상→현재 내성 제거, 다음 예약은 시작 유형 기준, 실제 합계 동률/0/기절 [5H V01 EH01 + V02 승인] | L-E01: BASE, HIT, KO, RES_ATTACK, RES_INDIRECT |
| L-E02 | 묵각 숲지기 | NEW / 엔진 ID 미등록 | 묵각 숲지기 | 신규 후보 | EH-T02 — 최저 HP비율 동료 피난, 본체 유효타/기절에도 턴 끝까지 유지, 광역/간접 정상, 본체 KO 해제, 무제한 H12 [5A V02 + 5H V02 §2] | L-E02: BASE, BLINK, HIT, KO, SHELTER, REST |
| L-E03 | 수막 등지기 | NEW / 엔진 ID 미등록 | 수막 등지기 | 신규 후보 | EH-T03 — 자기 방호막 및 동료 공세막 각각 실제 HP손실 양수/KO 파열, 완막 유지; 공세막 파열 A6/자기 파열 후 B8 없음 [수막 V03] | L-E03: BASE, BLINK, HIT, KO, CAST |
| L-B01 | 거암뿔 | NEW / 엔진 ID 미등록 | 거암뿔 | 신규 후보 | BG-T06 — 정면 시작, 개인 1AP 이동 단계1회, 엄폐 직접 공격 카드(0AP 포함) 거절, 구역 빈 대상 무피해, T>=4 반대 구역 여파 [5D V02] | L-B01: BASE, BLINK, HIT, KO, CHARGE, SWEEP, CROSS |
| L-B02 | 뿌리 어미 | NEW / 엔진 ID 미등록 | 뿌리 어미 | 신규 후보 | BG-T07 — 씨앗1AP/뿌리2AP 소멸, 종료 손패 씨앗 성숙, 첫 비연교란 직접 완료 번식·활성 상한3/2 및 포자 draw top, 본체 KO 정지 [5D V02] | L-B02: BASE, HIT, KO, ATTACK, SOW |
| L-B03 | 굶주린 숲의 왕 | B04 / devouring_lord / 포식의 군주 | 굶주린 숲의 왕 / The Hungry King of the Woods | IDEA_UNCHANGED/IDEA | BG-T01 — 지정 권속 실제 플레이어 KO로 흡수 저지·기절 시도, 희생 근력4/예약 공격, 전멸 권속 반복 부활, 실제 KO와 희생 구별 [3E/3D (BG-B04 비교 미채택)] | L-B03: BASE, BLINK, HIT, KO, ABSORB, EMPOWER, REVIVE |
| L-B04 | 세 뿌리의 심장 | B05 / deep_conductor / 심해의 지휘자 | 세 뿌리의 심장 / Heart of Three Roots | IDEA_UNCHANGED/IDEA; L/Q 정체·배분 HOLD | BG-T01 — P1 마지막 권속 KO 플레이어 N→적 N 기존 행동→N+1 부활→N+2 P2 정상 행동, 링크·본체 면역/최종 승리 [3E/3D (BG-B05 비교 미채택)] | L-B04: BASE, HIT, KO, WAVE2, COMMAND + WAVE2_HIT/WAVE2_COMMAND (WAVE2_BASE 별칭) |
| L-B05 | 큰물주머니 | NEW / 엔진 ID 미등록 | 큰물주머니 | 신규 후보 | BG-T02 — V04 O8 개인·1AP 회복3(상한8) 및 다음 단계 호흡 감소 면제, 현재 감소 정상; 무사용 5번째 O0 KO, 5번째 사용 O2/6번째 O2; 본체 KO 취소·동시 전멸 [호흡 V03→V04 우선] | L-B05: BASE, BLINK, HIT, KO, RELEASE, SWELL |
| L-B03/M04 | 양분 나르는 공생체 | M04 / tribute_minion / 헌납체 | 양분 나르는 공생체 / Nutrient-Bearing Symbiont | IDEA_UNCHANGED/IDEA | A — 동종3, A7→A10, 지정/희생/반복 부활 — MD04/E25~28 [3D/3E P1 비교] | L-B03/L-M04: BASE, HIT, KO |
| L-B04/M05 | 몰아치는 균사체 | M05 / deep_executor / 심해의 집행자 | 몰아치는 균사체 / Striking Mycelial Growth | IDEA_UNCHANGED/IDEA; 부모 HOLD | A — 집중·연속 공격 및 지휘, 링크50 — MD05/E29~33 [3D/3E P1 비교] | L-B04/L-M05: BASE, HIT, KO, WAVE2 |
| L-B04/M06 | 충격을 퍼뜨리는 균사체 | M06 / deep_breaker / 심해의 파쇄자 | 충격을 퍼뜨리는 균사체 / Shockwave Mycelial Growth | IDEA_UNCHANGED/IDEA; 부모 HOLD | A — 광역 공격 및 지휘, 링크40 — MD06/G-OPEN-15 [3D/3E P1 비교] | L-B04/L-M06: BASE, HIT, KO, WAVE2 |
| L-B04/M07 | 힘을 빼는 균사체 | M07 / deep_eroder / 심해의 침식자 | 힘을 빼는 균사체 / Disruptive Mycelial Growth | IDEA_UNCHANGED/IDEA; 부모 HOLD | 기존 상태·지휘·침잠 유지; B 비교 P2 첫 슬롯 단일 화상5→전체 약화2→전체 무방비2 (미채택) [3D/3E P1 비교] | L-B04/L-M07: BASE, HIT, KO, WAVE2 |
| L-B02/M01 | 수액주머니 | NEW / 엔진 ID 미등록 | 수액주머니 | 신규 후보 | 수액주머니: 교란 활성 상한3→2 (제거 후), 독립 HP/행동, 5D V02 [신규 권속 원문] | L-B02/L-M01: BASE, HIT, KO |
| L-B02/M02 | 포자봉오리 | NEW / 엔진 ID 미등록 | 포자봉오리 | 신규 후보 | 포자봉오리: 첫 파종 draw top 조건, 독립 HP/행동, 5D V02 [신규 권속 원문] | L-B02/L-M02: BASE, HIT, KO |
| H-N01 | 보호막 운반기 | N02 / ward_carrier / 역장 운반체 | 보호막 운반기 / Shielded Hauler | IDEA_UNCHANGED/IDEA | 역장3, 양수 유효 공격 타격(완막 포함) 소모, 간접 제외, 소진 무방비2 [3A/3E P1] | H-N01: BASE, HIT, KO |
| H-N02 | 고정식 천공기 | N03 / fixed_shooter / 고정 사격수 | 고정식 천공기 / Stationary Drill | IDEA_UNCHANGED/IDEA | 전체 정상 공격의 실제 HP손실0이면 자기 취약2 [3A/3E P1] | H-N02: BASE, HIT, KO, DRILL, RECOIL |
| H-N03 | 진동 감지기 | N06 / overreactor / 과잉 반응체 | 진동 감지기 / Vibration Sensor | IDEA_UNCHANGED/IDEA | B10 이후 실제 양수 공격 적격 여부로 A13/A6, 슬롯/기절 [3A/3E P1] | H-N03: BASE, HIT, KO, MEASURE |
| H-N04 | 신호를 흐리는 송신기 (구명/아트 별칭) | N07 / seal_caster / 기술 봉인자 | 전파 간섭기 / Radio Interference Unit | DIRECTOR_SPECIFIED/IDEA | 잡음2 실제 draw top 생성, 드로우/교란 상한 및 KO [3A/3E P1] | H-N04: BASE, HIT, KO, JAM |
| H-N05 | 남은 전력을 모으는 기계 (구명/아트 별칭) | N10 / energy_eater / 에너지 포식자 | 잔류 전력 수집가 / Residual Power Collector | DIRECTOR_SPECIFIED/IDEA | B12 이후 다음 플레이어 종료 실제 일반 방어 R, AoE7+min(6,R) [3A/3E P1] | H-N05: BASE, HIT, KO, STORE, DISCHARGE |
| H-N06 | 먼지등 짐승 | NEW / 엔진 ID 미등록 | 먼지등 짐승 | 신규 후보 | 첫 정상 몸 털기 B5 정화1, 1회, 각 인스턴스 독립 [4A~D] | H-N06: BASE, BLINK, HIT, KO, SHAKE |
| H-N07 | 쌍날 파쇄기 | NEW / 엔진 ID 미등록 | 쌍날 파쇄기 | 신규 후보 | A7×2 첫 실제 HP양수면 다음 A9 후 B4, 둘째만 양수/기절 제외 [4A~D] | H-N07: BASE, HIT, KO, CUT, SHIELD |
| H-N08 | 작업 경보기 | NEW / 엔진 ID 미등록 | 작업 경보기 | 신규 후보 | 경보 최초 적격 동료 근력1, 대상 무효 일반 공격, 재지정 없음 [4A~D] | H-N08: BASE, HIT, KO, ALARM |
| H-N09 | 보강판 정비기 | NEW / 엔진 ID 미등록 | 보강판 정비기 | 신규 후보 | 보강판2, 단계당 첫 실제 공격 HP양수→B5/소모1, 정비 재충전 없음 [4A~D] | H-N09: BASE, HIT, KO, PLATE |
| H-E01 | 철벽 (구명/아트 별칭) | EL01 / armored_sentinel / 철갑의 파수꾼 | 아이언 이터 / Iron Eater | DIRECTOR_SPECIFIED/IDEA | EH-T04 — HP75 시작10%, 실제 피해 내림7/15/22/30/37 및 다음 라운드 확대 때 일반 근력1, 한도 초과/기절/KO/해제 [EL01 V02 + 5H V02 §3] | H-E01: BASE, HIT, KO, ARMOR_MID, ARMOR_OPEN + ARMOR_MID_HIT/ARMOR_OPEN_HIT |
| H-E02 | 숨을 참는 탑 (구명/아트 별칭) | EL05 / pressure_colossus / 축압의 거상 | 숨을 참는 것 / The Breath-Holding Thing | DIRECTOR_SPECIFIED/IDEA | EH-T05 — 치명 진입 뒤 온전한 다음 플레이어 단계, 축압 고정 및 최후 방출·실제 최종 KO; 가시/전멸 [3B/3E + 5H V01/V02] | H-E02: BASE, HIT, KO, CHARGE, CRITICAL, RELEASE |
| H-E03 | 정비 지휘기 | NEW / 엔진 ID 미등록 | 정비 지휘기 | 신규 후보 | EH-T06 — 정비 V03 지정 장비 원래 행동 대신 H14+2k, 슬롯 보존·실제 회복0도 대체, 기절 만료·원천 KO·단독 자기 정비 [5H V02 §4 + 5 마감 V03 채택] | H-E03: BASE, HIT, KO, ORDER, SERVICE |
| H-B01 | 땅울림 | B01 / pressure_gatekeeper / 압력의 수문장 | 땅울림 / Groundrumble | IDEA_UNCHANGED/IDEA | BG-T10 — 공격/비공격 실제 정상 완료 압력0~6, 저압/중압/고압 분기; BG-B01 별도 미채택 [3E/3C (BG-B01 비교 미채택)] | H-B01: BASE, HIT, KO, MID, LOW (HIGH 제외) |
| H-B02 | 쇠로 된 산 (구명/아트 별칭) | B02 / steel_diver / 강철 잠수자 | 평지 제작자 / Flatland Maker | DIRECTOR_SPECIFIED/DIRECTOR_SPECIFIED | BG-T01/BG-T09 — 실제 부위 KO 기능 영구 상실, 부위 재소환 없음·M02 반격 방향 U·M03 타격; 본체 KO 정지 [3E/3D + EN8 H_B02 V02 (BG-B02 비교 미채택)] | H-B02: BASE, HIT, KO, ATTACK (BRACE 제외) |
| H-B03 | 천둥통 (구명/아트 별칭) | B03 / runaway_capacitor / 폭주하는 축전기 | 끝 없는 발전 / Endless Generation | DIRECTOR_SPECIFIED/IDEA | BG-T10 — 양수 유효 타격(완막 포함) 전력+1, 10 과부하 자기 간접20/정상 공격 스킵, BG-B03 유예 별도 [3E/3C (BG-B03 비교 미채택)] | H-B03: BASE, HIT, KO, CHARGED, OVERLOAD |
| H-B04 | 메아리 | B07 / information_corruptor / 정보 오염체 | 메아리 / Echo | IDEA_UNCHANGED/IDEA | BG-T07 — 실제 discard 교란 C 기반 공격, 실제 유료 제거/소멸·재섞기·버림 및 전투 종료 [3E/3C] | H-B04: BASE, HIT, KO, CORRUPT, ECHO |
| H-B05 | 끊임없는 생산 | NEW / 엔진 ID 미등록 | 끊임없는 생산 | 신규 후보 | BG-T08/BG-T01 — 권속0, q1로 생성1/2/3, 다음 만석 정상 행동 희생3→합산 AoE24, 신규 생성 행동 대기, 빈자리면 생산, 버프 없음 [5E + 생산 직접 방향] | H-B05: BASE, HIT, KO, ASSEMBLE, FULL, COMMAND |
| H-B02/M01 | 충격 흡수판 | M01 / diver_armor / 방호 모듈 | 충격 흡수판 / Impact Shield Plate | IDEA_UNCHANGED/IDEA | A — 본체 공격 피해25% 감소, 간접 제외 — MD01/E23 [3D/3E P1 비교] | H-B02/ZONE A DOWN: 독립 그림 대신 본체 국소 구역 상태 1 |
| H-B02/M02 | 충격 대응 장치 | M02 / diver_counter / 반격 모듈 | 충격 대응 장치 / Impact Response Unit | IDEA_UNCHANGED/IDEA; 반격 방향 U | U — 본체가 받은 양수 공격 일반 방어 완막→공격자 간접3 명시 후보 — MD02/P0-T05 실제 방향/훅 미확인 [3D/3E P1 비교] | H-B02/ZONE B DOWN: 독립 그림 대신 본체 국소 구역 상태 1 |
| H-B02/M03 | 동력 공급기 | M03 / diver_power / 동력 모듈 | 동력 공급기 / Power Supply Unit | IDEA_UNCHANGED/IDEA | 생존 시 개별 기본+3; 파괴 후 해당 A9×2→A9×1 B 비교 (미채택) [3D/3E P1 비교] | H-B02/ZONE C DOWN: 독립 그림 대신 본체 국소 구역 상태 1 |
| H-B05/M01 | 생산 잔재 | NEW / 엔진 ID 미등록 | 생산 잔재 | 신규 후보 | 생산 잔재: HP22/A7 시험, 독립 인스턴스, 새 플레이어 단계 후 행동, 만석 희생은 KO 아님; 5E [신규 권속 원문] | H-B05/H-M01: BASE, HIT, KO |
| Q-N01 | 길목의 검객 | N01 / duelist / 결투가 | 길목의 검객 / Swordsman at the Pass | IDEA_UNCHANGED/IDEA | 첫 직접 공격 카드 실제 HP합>=10이면 자기 취약1, 아니면 B6 [3A/3E P1] | Q-N01: BASE, BLINK, HIT, KO, GUARD, OPEN |
| Q-N02 | 자세를 바꾸는 무인 (구명/아트 별칭) | N05 / mimic / 모방형 능력자 | 응수 전문가 / Counter Specialist | DIRECTOR_SPECIFIED/IDEA | 첫 카드 유형 공격이면 B6 및 예정 기본-2, 아니면 +4 [3A/3E P1] | Q-N02: BASE, BLINK, HIT, KO, DEFENSIVE, OFFENSIVE |
| Q-N03 | 움직임을 읽는 무인 (구명/아트 별칭) | N11 / pattern_reader / 패턴 해석자 | 기다리는 고수 / Waiting Master | DIRECTOR_SPECIFIED/IDEA; 정체/대체 HOLD | A7×2의 첫 양수 타격 실제 HP0이면 둘째 생략 [3A/3E P1] | Q-N03: BASE, BLINK, HIT, KO, COMBO, INTERRUPTED |
| Q-N04 | 상처를 기억하는 짐승 (구명/아트 별칭) | N12 / avenger / 복수의 추적자 | 상처 추적자 / Wound Tracker | DIRECTOR_SPECIFIED/IDEA | 실제 피해 귀속 순위 표적과 +5, 유인/전담 정상 [3A/3E P1] | Q-N04: BASE, BLINK, HIT, KO, TRACK |
| Q-N05 | 바위발 사냥개 | NEW / 엔진 ID 미등록 | 바위발 사냥개 | 신규 후보 | A6 정상 원표적 다음 A9 유지, 개체별 예약·KO 유효표적 [4A~D] | Q-N05: BASE, BLINK, HIT, KO, CHASE |
| Q-N06 | 돌비늘 산짐승 | NEW / 엔진 ID 미등록 | 돌비늘 산짐승 | 신규 후보 | B6 실제 획득 뒤 공격으로 양수→0이면 예정 A14→9; 자연 소실 제외 [4A~D] | Q-N06: BASE, BLINK, HIT, KO, BRACE, BROKEN_STANCE |
| Q-N07 | 안개사냥꾼 | NEW / 엔진 ID 미등록 | 안개사냥꾼 | 신규 후보 | 선행 타 적 정상 공격 완료 및 양수 유효 타격→A6+3, 완막 포함 [4A~D] | Q-N07: BASE, BLINK, HIT, KO, FOLLOW |
| Q-N08 | 운송 제동기 | NEW / 엔진 ID 미등록 | 운송 제동기 | 신규 후보 | 예정 A10 일반 방어/잔광 부분 우회50% 시험, 실제 HP/전담 [4A~D] | Q-N08: BASE, HIT, KO, BRAKE, RAM |
| Q-N09 | 가시털 채집쥐 | NEW / 엔진 ID 미등록 | 가시털 채집쥐 | 신규 후보 | A5→A3×2→B4+가시2, 동종 [0,1,2]/[0,1,2,0], 상태 기간 [4C/4D + Q-N09 V02] | Q-N09: BASE, BLINK, HIT, KO, BRISTLE |
| Q-E01 | 성난 바위뿔 | EL02 / frenzied_fighter / 광란의 투사 | 성난 바위뿔 / Raging Craghorn | IDEA_UNCHANGED/IDEA | EH-T07 — 광란4에서 실제 HP타격3→광란5 및 추가2타, 폭주5×7 기본, 탈진 유지, 평시 적 단계 광란+1 [5H V01 EH04 + V02] | Q-E01: BASE, BLINK, HIT, KO, BURST, FATIGUE, RAGE |
| Q-E02 | 생각을 묶는 자 | EL04 / mind_eroder / 정신 침식자 | 생각을 묶는 자 / Mindbinder | IDEA_UNCHANGED/IDEA; Q/H 정체·완전봉쇄 HOLD | EH-T08 — AoE3+점착물→A8+봉쇄, 생성 다음 플레이어 단계 반복 창, 첫 적격 공격자 자신의 봉쇄 실제 소멸, 완전 손패 봉쇄 HOLD [5H V02 §5 (B2 역사)] | Q-E02: BASE, BLINK, HIT, KO, STICKY, LOCK |
| Q-E03 | 긴갈기 사냥대장 | NEW / 엔진 ID 미등록 | 긴갈기 사냥대장 | 신규 후보 | EH-T09 — 선봉 실제 HP양수 완료→후속 첫 타격 +4+k; 완막은 N07 협공 가능·지휘 보너스 없음, 공동 표적 마지막 적격 공격자/고정 예약 우선 [5C + 5H V01 EH06 + V02] | Q-E03: BASE, BLINK, HIT, KO, COMMAND, LUNGE |
| Q-B01 | 속박의 집행자 | NEW / 엔진 ID 미등록 (역사: 검보를 훔치는 자) | 속박의 집행자 | 감금 V02 개명 방향; 속박의 집행자는 후속 이름 후보, 정식 ID 미등록 | BG-T03 — 솔로 감금 금지 A14+k, 2~4인 감옥1/포로1, 실제 파괴 구출 및 비상 해제/본체 KO·포로 KO, AP/드로우 소급 없음 [감금 V02 (압류 폐기)] | Q-B01: BASE, BLINK, HIT, KO, CAPTURE, STRIKE |
| Q-B02 | 철의 감독관 | B06 / absolute_enforcer / 절대 집행관 | 철의 감독관 / The Iron Overseer | IDEA_UNCHANGED/IDEA; Q/H 정체·배분 HOLD | BG-T09/BG-T01 — 개별 규약 실제 완료/위반 1회 및 준수, 감시 KO/본체 KO·무료 자동 카드 경계, 단계2와 소환 [3E/3D] | Q-B02: BASE, HIT, KO, SUMMON, PHASE2, DECREE |
| Q-B03 | 산길의 추격자 | NEW / 엔진 ID 미등록 | 산길의 추격자 | 신규 후보 | BG-T04/BG-T06 — 거리2→24, 1AP+3 공동2회, 실제 HP12 견제-1, 처치/거리 성공 동일 기본 보상·비KO/정산1회 [추격 V02 + 동일보상 V03] | Q-B03: BASE, BLINK, HIT, KO, PURSUE, CHECKED |
| Q-B04 | 안개 속의 그림자 | NEW / 엔진 ID 미등록 | 안개 속의 그림자 | 신규 후보 | BG-T08 — 개전 실제 본체1+분신2, seed 표시 순열 고정, 실제 유효 효과/행동 식별·전체 공개, 갱신 정지/실제 KO 및 후반 분신3 [5F2 §4] | Q-B04: BASE, HIT, KO, RENEW, MASKED (BLINK 제외) |
| Q-B05 | 흉조를 읊는 도술사 | NEW / 엔진 ID 미등록 | 흉조를 읊는 도술사 | 신규 후보 | BG-T05 — 개전 첫 적 단계 보호2+B12만, 플레이어2/5/8... 고정 선택, 별도 정상 공격12/14/AoE7+무방비1, 누적·저장·기절 시간 [5F1 + 조기흉조 V02] | Q-B05: BASE, BLINK, HIT, KO, OMEN, CURSE_ATTACK, WARD |
| Q-B02/M08 | 감시 장치 | M08 / enforcer_watch / 감시 장치 | 감시 장치 / Watch Unit | IDEA_UNCHANGED/IDEA; 부모 HOLD | A — 집행 시 생존 +4, A6 — MD08/E35 [3D/3E P1 비교] | Q-B02/Q-M03: BASE, HIT, KO |
| Q-B02/M09 | 공격 장치 | M09 / enforcer_strike / 집행 장치 | 공격 장치 / Strike Unit | IDEA_UNCHANGED/IDEA; 부모 HOLD | 원형 단일/연속 공격; B 비교 A12→A7×2→비공격 재정비 (미채택) [3D/3E P1 비교] | Q-B02/Q-M04: BASE, HIT, KO |
| Q-B02/M10 | 방어 지원 장치 | M10 / enforcer_guard / 방호 장치 | 방어 지원 장치 / Defense Support Unit | IDEA_UNCHANGED/IDEA; 부모 HOLD | A — 본체 B12→자신 제외 다른 생존 적 보호1 — MD10/E37~38 [3D/3E P1 비교] | Q-B02/Q-M05: BASE, HIT, KO |
| Q-B01/M01 | 속박의 감옥 | NEW / 엔진 ID 미등록 | 속박의 감옥 | 신규 후보 | 속박의 감옥: HP28+4k 생성시 고정 시험, 수동, 실제 파괴 구출; 감금 V02 [신규 권속 원문] | Q-B01/Q-M02: BASE, HIT, KO |
| Q-B04/M01 | 안개 분신 | NEW / 엔진 ID 미등록 | 안개 분신 | 신규 후보 | 안개 분신: HP18/A5 시험, 실제 HP/ID, 갱신 정지는 KO 아님, 공용 MASKED; 5F2 §4 [신규 권속 원문] | Q-B04/Q-M06: BASE, HIT, KO |

## 2. 고정 출처
- [EN-2/EN2E_ENEMY_NAMING_CANDIDATES_V02.csv](../EN-2/EN2E_ENEMY_NAMING_CANDIDATES_V02.csv) — blob `ba35bfb56bee3ed4b7ca9d641af44996040a0708`
- [EN-7/EN7E_ASSET_REQUIREMENTS_MATRIX_V01.md](../EN-7/EN7E_ASSET_REQUIREMENTS_MATRIX_V01.md) — blob `29c1ccefb3d83288d929b11852c8198699ee18f7`
- [EN-6/EN6E_VALIDATION_EXPECTED_EVENTS_V01.md](../EN-6/EN6E_VALIDATION_EXPECTED_EVENTS_V01.md) — blob `061e2e41e23a1218a6d6342de3edb79f13b328df`
- [EN-3/EN3E_P1_FINAL_RECOMMENDATIONS_V01.md](../EN-3/EN3E_P1_FINAL_RECOMMENDATIONS_V01.md) — blob `a2444dc0fe750de97692535660dc7b0c1ed9bb64`
- [EN-7/EN7B_LUANA_IDENTITY_VISUAL_DESIGN_V01.md](../EN-7/EN7B_LUANA_IDENTITY_VISUAL_DESIGN_V01.md) — blob `44d143158b907c262585ad42c56f4e198f2e5698`
- [EN-7/EN7C_HAVENRIDGE_IDENTITY_VISUAL_DESIGN_V01.md](../EN-7/EN7C_HAVENRIDGE_IDENTITY_VISUAL_DESIGN_V01.md) — blob `0bbd60b7137cb589acfb15e3754a82307a59555b`
- [EN-7/EN7D_QINGHE_IDENTITY_VISUAL_DESIGN_V01.md](../EN-7/EN7D_QINGHE_IDENTITY_VISUAL_DESIGN_V01.md) — blob `d7208d2f4783048a01ddbf9644fe9798bc0ca185`
- [실물 검수 및 변경 V02](../EN-8/EN8_ENEMY_ZIP_VISUAL_QC_V01.md). 309 실물 확인 기록 및 추가9장 제작 완료 보고(추가 파일 미검수), 예상318. GAURD→GUARD 등 alias는 실물 확인 뒤 처리. 위 표는 원문의 정확한 전체 효과/조건을 대체하지 않는다.

## 3. 명칭 정정 — 총감독 2026-12-12
총감독 지적: “2번에선 정반대잖아. 이전 연구 호칭이 아니라, 그게 내가 정한 명칭들이야.” [직접 명명 원문](../EN-2/EN2E_DIRECTOR_NAMING_OVERRIDE_V02.md) blob `71403544a974ae880cc62c37dbb955704a04190d` 재확인. 명칭 14행의 우선값/구명 반전 오류를 정정. 이전 이관 커밋 0311f199d65a411195b580dca783ed44da28da79의 명칭 해석은 폐기하고 본 수정판 우선. Q-B01은 EN2E 14건과 별개로 감금 V02에서 개명 방향이 직접 지정되고 속박의 집행자는 이름 후보로 제시되었음. 기믹·ID·외형·수치 승인 범위 불변.
