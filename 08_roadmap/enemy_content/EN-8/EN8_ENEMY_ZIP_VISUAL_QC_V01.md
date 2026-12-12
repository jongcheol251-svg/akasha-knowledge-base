# EN-8/EN-9 준비 — ENEMY.zip 전수 축소 시각 검수 V01
2026-12-12 KST / 총감독 제작 완료 선언 및 ENEMY.zip 제출. VISUAL_SCREENING_COMPLETE / TECH_INTEGRATION_NOT_RUN / DIRECTOR_FINAL_APPROVAL_PENDING. 총감독 추가 포트레잇 허용 §71. 원본 이미지 파일·공식 원문·main·엔진 변경 없음.

## 1. 검수 범위와 한계
ZIP 282,296,377 bytes, 총 엔트리 376(폴더67, 파일309), 전 파일 PNG 디코딩 성공. 61 실제 적 폴더, H18/L21/Q22. 309개 전부 154px 이하 썸네일 행별 비교, 주요 의심 자산 300~400px 별도 확인. 모든 원본 픽셀 육안 검수/실제 게임 화면 검수는 아님. SHA256 동일 파일 중복 없음(시각 유사도/근접 중복 별도). RGBA 309, alpha 0 존재 모두, 최대255 297/254 12; 해상도1024² 93, 1254² 207, 1248² 9. 알파 채널 존재가 배경 제거 완료를 보장하지 않음. 11개 파일 alpha>=128 경계 접촉, 실제 몸통 잘림 여부와 저알파 잔여는 Codex 별도 검사. L-M06 BASE 배경 잔여 및 L-B05 RELEASE 오른쪽 물줄기 잘림 육안 확인. 공통 BASE 기준 발/바닥 anchor 및 scale, 외곽선·그림자, 실제 전투 가독성 기술 검수 필요.
- 비교: [EN7E](../EN-7/EN7E_ASSET_REQUIREMENTS_MATRIX_V01.md), [H-B02 V02](H_B02_PROMPTS_V01.md), [Q-B04 V02](Q_B04_PROMPTS_V01.md). 역사 66정의/319슬롯. H-B02 모듈9→구역3 및 BRACE 제외(-7), Q-B04 BLINK 제외(-1). 현 비교 기준 63 독립 그림 그룹/311 슬롯(66 연구 정의는 그대로, H-B02 모듈3은 독립 그림만 대체).
- L 계획111, 실제108, 미제출9, 추가6. H 계획87, 실제88, 미제출1, 추가2. Q 계획113, 실제113, 미제출0, 추가0(권속 ID 별칭 적용). 총311=제출된 계획 대응301+미제출10. 실제309=301+추가8. 추가8 오류 아님. 정확한 상태 파일 명칭은 아래. 미제출은 ZIP 기준, 제작 여부/의도적 제외는 총감독 확인 필요.
- 미제출: L-N08 BASE/HIT/KO 3, L-E01 BASE/HIT/KO/RES_ATTACK/RES_INDIRECT 5, L-N09 KO 1, H-B01 HIGH 1. L-N08 정체/연결 HOLD 유지. H-B01 MID가 밝은 상태라 HIGH 대체 가능성 있으나 임의 매핑 금지. L-N09 KO 없음, 저장 소진 상태의 생존 그림 KO 재사용 금지.
- EXTRA: L-N09 STORE0BLINK/STORE0HIT/STORE1BLINK/STORE1HIT 4; L-B04 WAVE2_HIT/WAVE2_COMMAND 2 (WAVE2_BASE=계획 WAVE2); H-E01 ARMOR_MID_HIT/ARMOR_OPEN_HIT 2.
- 실제 권속 폴더 → 연구 ID 후보(부모/외형으로 대조, 정식 ID 변경 아님): H-B05/H-M01→H-B05/M01; L-B02/L-M01→M01, L-M02→M02; L-B03/L-M04→M04; L-B04/L-M05/06/07→M05/06/07; Q-B01/Q-M02→Q-B01/M01; Q-B02/Q-M03→Q-B02/M08, Q-M04→M09, Q-M05→M10; Q-B04/Q-M06→Q-B04/M01. Q-N01 GAURD→GUARD, L-N09 STORE1.PNG 대소문자, H-B02 ZONE A/B/C DOWN 공백 및 EXTRA 파일 표준명은 Codex 매핑/승인 후 처리.

## 2. 적별 시각 검수
PASS 후보=현 썸네일에서 중대한 디자인 문제 없음(최종 승인 아님). MINOR=기존 이미지 유지하면서 기술 보정/실전 가독성 확인 권장. REWORK=특정 상태 수정 우선, 전 세트 재생성 아님. HOLD=정체/배분 미확정, 미제출 또는 매핑 확인. EXTRA 별도.
| 적 | 실제 장수 | 시각 판정/메모 |
|---|---:|---|
| L-N01 |5|PASS, 수면 Z/KO 구별, 피격 별도|
| L-N02 |6|PASS 후보, KO 앞다리 접혀 주저앉은 수정 방향 반영, HIT/STAGGER 구별은 축소 화면 확인|
| L-N03 |6|MINOR, FOLD/KO 비슷, OPEN 뒤집힌 복부 노출로 기믹 선명; 노출 의도 확인|
| L-N04 |4|PASS, 균사 피격/파괴/회복 광원 분리|
| L-N05 |4|PASS, 둥근 갓과 포자, 요청한 덜 징그러운 방향 반영|
| L-N06 |4|REWORK 후보 DEPLOY, 접이식 직물 덮개 대신 본체 전체 파란 육각 보호막, 대상 덮개 의도 불일치. BASE 바퀴형 차체는 외형 변형 후보 유지|
| L-N07 |6|MINOR, 붉은 외곽선 강함, LISTEN 귀 세움과 LUNGE 명확|
| L-N08 |0|HOLD, ZIP 미제출 3, 정체/연결 미확정|
| L-N09 |9|PASS+EXTRA4, 뺨 저장2/1/0 차이 명확(300px 확인), KO 미제출1|
| L-E01 |0|HOLD, ZIP 미제출 5|
| L-E02 |6|MINOR, 녹색 외곽선/REST-KO 구별 UI 확인, SHELTER 자세 확보|
| L-E03 |5|PASS, 수막 CAST 명확|
| L-B01 |7|PASS, 큰 뿔과 돌진/가로 휩쓸기/교차 동작 차별, 효과 anchor 확인|
| L-B02 |5|PASS, 다수 수액형 봉오리와 뿌리 공격/시듦 명확|
| L-B02/M01 |3|PASS, 녹색 구체 및 KO 변색|
| L-B02/M02 |3|PASS, 분홍 봉오리, 굽힘/시듦|
| L-B03 |7|MINOR, ABSORB/EMPOWER 가까운 개구부 자세, REVIVE 균사 선명; HIT 자세 변화/흰 외곽 차이 확인|
| L-B03/M04 |3|PASS, 작은 버섯형, 본체와 구별|
| L-B04 |7|PASS+EXTRA2/HOLD 정체 배분, 녹청→보라 웨이브 변화 명확, 1단계 HIT/COMMAND 차이 작아 UI 보완|
| L-B04/M05 |4|PASS 후보/HOLD, 두 돌출부와 웨이브2 색 차이|
| L-B04/M06 |4|MINOR 필수 배경 제거 BASE, 어두운 사각형 저알파 잔류(코너 alpha23/17 측정), 나머지 디스크/물결/붕괴 양호, HOLD 정체|
| L-B04/M07 |4|PASS 후보/HOLD, 해파리형 분화, WAVE2 보라|
| L-B05 |6|MINOR 필수 RELEASE 물줄기 우측 캔버스 잘림, 좌향 몸과 방출 방향/표적 관계 확인, SWELL/KO 선명|
| H-N01 |3|PASS, 운반차 실루엣/파손|
| H-N02 |5|PASS, 고정 드릴 및 공격/반동|
| H-N03 |4|MINOR, MEASURE와 BASE 차이 미약, 측정 UI 필수|
| H-N04 |4|PASS, 안테나/JAM 광원|
| H-N05 |5|PASS, STORE 주황 저장/방출 번개|
| H-N06 |5|MINOR, 다른 기계와 달리 야생종 구별, KO 경계 불투명 접촉 확인|
| H-N07 |5|PASS, 총감독 쌍 체인톱 방향 반영, SHIELD 방호판|
| H-N08 |4|PASS, ALARM 선명; BASE 경계 점검|
| H-N09 |4|MINOR, PLATE/BASE 차이 미약, 예비판2/1/0 UI 및 체결 의미 확인|
| H-E01 |7|PASS+EXTRA2, 외피 제거 단계 및 각 피격 조합 우수|
| H-E02 |6|PASS, CHARGE/CRITICAL/RELEASE/KO 구별 우수, HP0 CRITICAL 비KO 계약 유지|
| H-E03 |5|PASS, 정비 팔/신호 분리|
| H-B01 |5|MINOR/HIGH 미제출, 건축물화 성공, LOW/MID 광원 구분, HIGH 추가 또는 상태 매핑 승인 필요|
| H-B02 |7|PASS 후보, 건축물과 A 하층/B 좌측/C 우측 파괴 위치 명확, 부분 마스크 합성·동시 파괴 기술 미검증|
| H-B03 |5|PASS, 발전탑 충전 링/과부하 차이 우수, BASE 경계 점검|
| H-B04 |5|PASS, 교란·메아리 효과 분명|
| H-B05 |6|MINOR, 공장 건축물 성공, FULL/COMMAND 적색 광원 유사, UI로 분리|
| H-B05/M01 |3|PASS, 독립 생산잔재 차체|
| Q-N01 |6|PASS, 검객 방어/노출 자세, GAURD 철자 별칭|
| Q-N02 |6|PASS, 공방 자세 분명|
| Q-N03 |6|PASS 후보/HOLD, 연계/중단 자세 및 흰 의복 차별|
| Q-N04 |5|MINOR, TRACK/BASE 차이 작아 표적 표시|
| Q-N05 |5|PASS, 낮은 체형 큰 발, CHASE 낮은 자세|
| Q-N06 |6|PASS, 석비늘, BRACE 낮춤/BROKEN_STANCE 일어섬|
| Q-N07 |5|MINOR, BASE/BLINK 지면 그림자 다른 변형과 불일치, 발 기준/톤 확인, 협공 자세 확보|
| Q-N08 |5|PASS, 제동 받침 및 RAM 돌출|
| Q-N09 |5|PASS, 가시털 BRISTLE 및 KO 구별|
| Q-E01 |7|PASS 후보, 격노/돌진/피로 선명, BASE/BLINK 외곽선·경계 확인|
| Q-E02 |6|MINOR/HOLD, 후드 작은 얼굴 BLINK 가독성/LOCK 자세 차이 약함, 끈 STICKY 명확|
| Q-E03 |6|PASS, 거대한 갈기/포효/도약 차별|
| Q-B01 |6|PASS, 황동 고리·봉, CAPTURE/STRIKE/KO 차별|
| Q-B01/M01 |3|PASS, 빈 감옥/격자 피격/열린 파괴 통로|
| Q-B02 |6|MINOR/HOLD, 청록 황동 기둥 공통 모티프, DECREE/SUMMON 미세 광원, 보스 대 권속 표시 크기 구분|
| Q-B02/M08 |3|PASS 후보/HOLD, 세로 감시 렌즈|
| Q-B02/M09 |3|PASS 후보/HOLD, 쌍 타격봉|
| Q-B02/M10 |3|PASS 후보/HOLD, 가로 방호판 및 중앙 광원|
| Q-B03 |6|MINOR, 추격/급제동/KO 동작 명확, BASE/BLINK 큰 지면 그림자, 실제 게임 shadow 통일; 비KO 탈출에 KO 금지|
| Q-B04 |5|PASS, 눈 작은 BLINK 제외 반영, MASKED 불투명 안개/RENEW 분명|
| Q-B04/M01 |3|PASS, 공개 본체 외형 유지, 반투명 분신 및 붕괴, MASKED 본체 동일 파일 재사용 기술 확인|
| Q-B05 |7|PASS, 은회 머리·먹보라 의복, WARD/OMEN/CURSE_ATTACK 명확; OMEN 선택/공격 분리|

## 3. 우선 후속
1. 총감독 미제출 10슬롯의 실제 제작 여부/제외 승인, 특히 L-E01 및 L-N08. L-N09 KO 별도 및 H-B01 HIGH 또는 승인된 대체 상태.
2. L-N06 DEPLOY는 직물 덮개 전개로 수정하거나 현재 에너지 방호막 디자인 채택 여부 총감독 확인. L-M06 BASE 저알파 사각 배경 제거, L-B05 RELEASE 물줄기 잘림 수정 또는 별도 효과 분리. 원본 재생성은 필요한 상태만.
3. Codex 원본 보존, 알파 잔여/외곽선/그림자/해상도·anchor 표준화, 권속 alias와 상태명 대조, H-B02 부분 마스크 및 조합 실증, Q-B04 MASKED 정보 비누설 계약. UI 상태/수치/대상 표시(예고, MINI, OVL 등)는 이번 ZIP의 포트레잇 검수와 별도. 11 경계 접촉 파일은 H-B03 BASE, H-E02 BASE, H-N06 KO, H-N08 BASE, L-B04/M05 WAVE2, L-B05 RELEASE, Q-B01/M01 BASE, Q-E01 BASE/BLINK, Q-N01 BASE/BLINK. 접촉 자체는 결함 확정 아님.
4. 행성 디자인 통일은 양호: H 공업 건축물/장치와 야생종, L 균류·야생종·농업 장치, Q 무인·의례 장치·산악 생물. 외곽선 흰색/유색/무색, 픽셀 밀도, 상대 크기는 실전 스프라이트 비교로 통일. 전면 재제작 권장하지 않음. 기술/엔진 작업 및 최종 승인 NOT_RUN.

## 4. V02 — 총감독 추가 제작 범위 결정 (2026-12-12 KST)
- 직접 지시: “L-N08, L-E01, L-N09를 만들겠다. H-B01의 HIGH, L-N06의 DEPLOY는 제작하지 않는다.”
- 신규 제작 대상 총9슬롯: L-N08 동수하초 BASE/HIT/KO(3), L-E01 허물갈이 BASE/HIT/KO/RES_ATTACK/RES_INDIRECT(5), L-N09 열매주머니 짐승 KO(1). 나머지 L-N09 기존9장은 보존. L-N08 정체/연결 HOLD는 그림 제작 허용과 별개, 실제 연결 규칙 확정 아님. 신규 이미지 아직 미제출/QC_NOT_RUN.
- H-B01 HIGH 독립 포트레잇 제작 제외 승인. 고압 기믹/공격은 유지. MID 재사용 및 고압 표시 UI 후보, 실제 자산 매핑/기술 검증 미결.
- L-N06 DEPLOY 신규/재생성 작업 제외 승인. 기존 ZIP에는 DEPLOY(푸른 육각 방호막)가 있으므로 원본 보존. 기존 DEPLOY 채택 또는 BASE+공용 효과 대체는 최종 매핑 미확정으로 분리(삭제/기믹 변경 지시 아님). 신규 직물 덮개 이미지 요구하지 않음.
- 직전 311슬롯 대비 HIGH 제외, 기존 DEPLOY 슬롯 보존 기준 310슬롯(루아나111, 헤이븐릿지86, 칭허113), 제출309장=계획 대응301+EXTRA8, 미제출9. 추가9장만 완료하면 원본 유지 기준318장/63 독립 그림 그룹 예상. DEPLOY 최종 독립 사용 제외를 결정하면 309슬롯+추가/보존9장으로 별도 재분류, 물리 파일수 예상318은 동일. 실제 추가 수량과 최종 승인 미확인.
- L-M06 BASE 잔여 배경, L-B05 RELEASE 잘림, 기타 기술 검사와 실제 전투 화면 확인은 이전 기록대로 유지. 공식 원문/main/코드/원본 이미지 변경 없음.
