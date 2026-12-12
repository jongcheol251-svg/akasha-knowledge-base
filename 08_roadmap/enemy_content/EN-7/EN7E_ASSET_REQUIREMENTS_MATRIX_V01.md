# EN-7E — 66 정의별 시각 자산 제작 요구표 V01
- 기준 355f85c4ee0340f3011faac1ec07ea95218b694a, 7B~D blob 44d143158b907c262585ad42c56f4e198f2e5698, 0bbd60b7137cb589acfb15e3754a82307a59555b, d7208d2f4783048a01ddbf9644fe9798bc0ca185. 원문 변형 목록 66행/319슬롯 검산. [종합 제작 계획](EN7E_VISUAL_PRODUCTION_PLAN_V01.md), [7A](EN7A_VISUAL_ASSET_STANDARD_V01.md). IDEA/ART_NOT_GENERATED.
- P0 BASE/BLINK(눈 존재 시)/HIT, KO 권장 P1. R=참조 자세 편집 우선, 실패시 별도 변형; L=기관/광원/외피/마스크 부분 파생; U=기존 BASE 및 공용 UI/효과 우선, 새 그림 강제 없음. MECH 중 필수 정보는 UI, 기믹 상태 강조 P1, 일반 동작 연출 P2. MINI66은 BASE 크롭 후보(319 별도). 제작 방식/정체 모두 후보, 승인 전 대량 생성 금지.

| PLAN | 호칭 | P0 | P1 | R 자세 | L 레이어 | U UI | 슬롯 | 미결 |
|---|---|---|---|---|---|---|---:|---|
| L-N01 | 웅크린 산짐승 | BASE/BLINK/HIT | KO | SLEEP | — | — | 5 | BASE 승인 필요 |
| L-N02 | 삽뿔 짐승 | BASE/BLINK/HIT | KO | CHARGE, STAGGER | — | — | 6 | BASE 승인 필요 |
| L-N03 | 접시등 짐승 | BASE/BLINK/HIT | KO | FOLD, OPEN | — | — | 6 | BASE 승인 필요 |
| L-N04 | 피어나는 균사 | BASE/HIT | KO | — | REPAIR | — | 4 | BASE 승인 필요 |
| L-N05 | 철먹이 버섯 | BASE/HIT | KO | — | SPORE | — | 4 | BASE 승인 필요 |
| L-N06 | 차광막 운반기 | BASE/HIT | KO | DEPLOY | — | — | 4 | BASE 승인 필요 |
| L-N07 | 긴귀 굴사냥꾼 | BASE/BLINK/HIT | KO | LUNGE | LISTEN | — | 6 | BASE 승인 필요 |
| L-N08 | 동수하초 | BASE/HIT | KO | — | — | — | 3 | 연결 상대/정체 |
| L-N09 | 열매주머니 짐승 | BASE/BLINK/HIT | KO | — | STORE1, STORE0 | — | 6 | BASE 승인 필요 |
| L-E01 | 허물갈이 | BASE/HIT | KO | — | RES_ATTACK, RES_INDIRECT | — | 5 | BASE 승인 필요 |
| L-E02 | 묵각 숲지기 | BASE/BLINK/HIT | KO | SHELTER, REST | — | — | 6 | BASE 승인 필요 |
| L-E03 | 수막 등지기 | BASE/BLINK/HIT | KO | CAST | — | — | 5 | BASE 승인 필요 |
| L-B01 | 거암뿔 | BASE/BLINK/HIT | KO | CHARGE, SWEEP, CROSS | — | — | 7 | BASE 승인 필요 |
| L-B02 | 뿌리 어미 | BASE/HIT | KO | ATTACK | SOW | — | 5 | BASE 승인 필요 |
| L-B03 | 굶주린 숲의 왕 | BASE/BLINK/HIT | KO | ABSORB | EMPOWER, REVIVE | — | 7 | BASE 승인 필요 |
| L-B04 | 세 뿌리의 심장 | BASE/HIT | KO | — | WAVE2, COMMAND | — | 5 | L/Q 배분·정체 |
| L-B05 | 큰물주머니 | BASE/BLINK/HIT | KO | RELEASE | SWELL | — | 6 | BASE 승인 필요 |
| L-B03/M04 | 양분 나르는 공생체 | BASE/HIT | KO | — | — | — | 3 | BASE 승인 필요 |
| L-B04/M05 | 몰아치는 균사체 | BASE/HIT | KO | — | WAVE2 | — | 4 | 본체 정체 |
| L-B04/M06 | 충격을 퍼뜨리는 균사체 | BASE/HIT | KO | — | WAVE2 | — | 4 | 본체 정체 |
| L-B04/M07 | 힘을 빼는 균사체 | BASE/HIT | KO | — | WAVE2 | — | 4 | 본체 정체 |
| L-B02/M01 | 수액주머니 | BASE/HIT | KO | — | — | — | 3 | BASE 승인 필요 |
| L-B02/M02 | 포자봉오리 | BASE/HIT | KO | — | — | — | 3 | BASE 승인 필요 |
| H-N01 | 보호막 운반기 | BASE/HIT | KO | — | — | — | 3 | BASE 승인 필요 |
| H-N02 | 고정식 천공기 | BASE/HIT | KO | DRILL, RECOIL | — | — | 5 | BASE 승인 필요 |
| H-N03 | 진동 감지기 | BASE/HIT | KO | — | MEASURE | — | 4 | BASE 승인 필요 |
| H-N04 | 전파 간섭기 | BASE/HIT | KO | — | JAM | — | 4 | BASE 승인 필요 |
| H-N05 | 잔류 전력 수집가 | BASE/HIT | KO | — | STORE, DISCHARGE | — | 5 | BASE 승인 필요 |
| H-N06 | 먼지등 짐승 | BASE/BLINK/HIT | KO | SHAKE | — | — | 5 | BASE 승인 필요 |
| H-N07 | 쌍날 파쇄기 | BASE/HIT | KO | CUT | SHIELD | — | 5 | BASE 승인 필요 |
| H-N08 | 작업 경보기 | BASE/HIT | KO | — | — | ALARM | 4 | BASE 승인 필요 |
| H-N09 | 보강판 정비기 | BASE/HIT | KO | — | PLATE | — | 4 | BASE 승인 필요 |
| H-E01 | 아이언 이터 | BASE/HIT | KO | — | ARMOR_MID, ARMOR_OPEN | — | 5 | BASE 승인 필요 |
| H-E02 | 숨을 참는 것 | BASE/HIT | KO | — | CHARGE, CRITICAL, RELEASE | — | 6 | BASE 승인 필요 |
| H-E03 | 정비 지휘기 | BASE/HIT | KO | ORDER, SERVICE | — | — | 5 | BASE 승인 필요 |
| H-B01 | 땅울림 | BASE/HIT | KO | MID, HIGH | LOW | — | 6 | BASE 승인 필요 |
| H-B02 | 쇠로 된 산 | BASE/HIT | KO | ATTACK, BRACE | — | — | 5 | BASE 승인 필요 |
| H-B03 | 끝 없는 발전 | BASE/HIT | KO | — | CHARGED, OVERLOAD | — | 5 | BASE 승인 필요 |
| H-B04 | 메아리 | BASE/HIT | KO | — | — | CORRUPT, ECHO | 5 | BASE 승인 필요 |
| H-B05 | 끊임없는 생산 | BASE/HIT | KO | ASSEMBLE | — | FULL, COMMAND | 6 | BASE 승인 필요 |
| H-B02/M01 | 충격 흡수판 | BASE/HIT | KO | — | — | — | 3 | BASE 승인 필요 |
| H-B02/M02 | 충격 대응 장치 | BASE/HIT | KO | — | — | — | 3 | 반격 연출만 HOLD, BASE 가능 |
| H-B02/M03 | 동력 공급기 | BASE/HIT | KO | — | — | — | 3 | BASE 승인 필요 |
| H-B05/M01 | 생산 잔재 | BASE/HIT | KO | — | — | — | 3 | BASE 승인 필요 |
| Q-N01 | 길목의 검객 | BASE/BLINK/HIT | KO | GUARD, OPEN | — | — | 6 | BASE 승인 필요 |
| Q-N02 | 자세를 바꾸는 무인 | BASE/BLINK/HIT | KO | DEFENSIVE, OFFENSIVE | — | — | 6 | BASE 승인 필요 |
| Q-N03 | 움직임을 읽는 무인 | BASE/BLINK/HIT | KO | COMBO, INTERRUPTED | — | — | 6 | 정체/대체 |
| Q-N04 | 상처를 기억하는 짐승 | BASE/BLINK/HIT | KO | — | — | TRACK | 5 | BASE 승인 필요 |
| Q-N05 | 바위발 사냥개 | BASE/BLINK/HIT | KO | CHASE | — | — | 5 | BASE 승인 필요 |
| Q-N06 | 돌비늘 산짐승 | BASE/BLINK/HIT | KO | BRACE, BROKEN_STANCE | — | — | 6 | BASE 승인 필요 |
| Q-N07 | 안개사냥꾼 | BASE/BLINK/HIT | KO | — | — | FOLLOW | 5 | BASE 승인 필요 |
| Q-N08 | 운송 제동기 | BASE/HIT | KO | BRAKE, RAM | — | — | 5 | BASE 승인 필요 |
| Q-N09 | 가시털 채집쥐 | BASE/BLINK/HIT | KO | BRISTLE | — | — | 5 | BASE 승인 필요 |
| Q-E01 | 성난 바위뿔 | BASE/BLINK/HIT | KO | BURST, FATIGUE | RAGE | — | 7 | BASE 승인 필요 |
| Q-E02 | 생각을 묶는 자 | BASE/BLINK/HIT | KO | STICKY, LOCK | — | — | 6 | Q/H 정체 |
| Q-E03 | 긴갈기 사냥대장 | BASE/BLINK/HIT | KO | COMMAND, LUNGE | — | — | 6 | BASE 승인 필요 |
| Q-B01 | 속박의 집행자 | BASE/BLINK/HIT | KO | CAPTURE, STRIKE | — | — | 6 | BASE 승인 필요 |
| Q-B02 | 철의 감독관 | BASE/HIT | KO | — | SUMMON, PHASE2 | DECREE | 6 | Q/H 배분·정체 |
| Q-B03 | 산길의 추격자 | BASE/BLINK/HIT | KO | PURSUE, CHECKED | — | — | 6 | BASE 승인 필요 |
| Q-B04 | 안개 속의 그림자 | BASE/BLINK/HIT | KO | — | RENEW, MASKED | — | 6 | BASE 승인 필요 |
| Q-B05 | 흉조를 읊는 도술사 | BASE/BLINK/HIT | KO | OMEN, CURSE_ATTACK | WARD | — | 7 | BASE 승인 필요 |
| Q-B02/M08 | 감시 장치 | BASE/HIT | KO | — | — | — | 3 | 본체 배분 |
| Q-B02/M09 | 공격 장치 | BASE/HIT | KO | — | — | — | 3 | 본체 배분 |
| Q-B02/M10 | 방어 지원 장치 | BASE/HIT | KO | — | — | — | 3 | 본체 배분 |
| Q-B01/M01 | 속박의 감옥 | BASE/HIT | KO | — | — | — | 3 | BASE 승인 필요 |
| Q-B04/M01 | 안개 분신 | BASE/HIT | KO | — | — | — | 3 | BASE 승인 필요 |

| 행성 | BASE | BLINK | HIT | KO | R | L | U | 합 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| L | 23 | 10 | 23 | 23 | 16 | 16 | 0 | 111 |
| H | 21 | 1 | 21 | 21 | 11 | 14 | 5 | 94 |
| Q | 22 | 15 | 22 | 22 | 24 | 6 | 3 | 114 |
| 합 | 66 | 26 | 66 | 66 | 51 | 36 | 8 | 319 |
- 66 기본 원본 대상은 HOLD 포함. 실제 독립 생성 수/비용·시간 아님. MASKED 공유 한 슬롯, 부위/개체/웨이브/KO 조합을 곱하지 않음. 정체 및 눈 승인 후 조정. 실제 생성0.
