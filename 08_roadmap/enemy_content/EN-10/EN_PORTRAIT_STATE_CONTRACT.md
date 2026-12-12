# EN 포트레잇 전환 기술안 · 미승인

[318장](EN_ASSET_INVENTORY.csv)의 group과 state로 조회하고 plan으로 [전투 계약](EN_MECHANIC_IMPLEMENTATION_TRACE.csv)에 연결한다. 같은 PLAN이 반복되어도 battle / instance / life / committedEvent 순번 단위로 처리한다. HP·상태·예약·슬롯은 인스턴스에, 원본 텍스처만 그룹에 귀속한다. 표시는 판정이 끝난 사건만 읽으며 카드 소비·피해·RNG·정산에 쓰지 않는다. 아군 F4 규칙은 적용하지 않는다.

## 전환 후보

정체 비공개 필터를 출력 전체에 먼저 적용한다. 공개된 개체는 실제 KO > HIT > 확정 행동 > BLINK 순으로 일시 표현을 선택하고 지속 상태 위에서만 재생한다. KO는 부활 또는 퇴장까지 유지한다. 부활은 새 life로 이전 큐를 지우고 현 단계로 재계산한다. 희생·정지·갱신 제거는 즉시 퇴장, 감금은 잠금 UI, 탈출은 종료 화면, CRITICAL은 생존 연출로 분리한다. 호흡 고갈은 특수 KO 확정 후에만 KO다.

시험안은 실제 HP 손실 양수인 공격·간접에 HIT 120ms, 완막은 방어 효과만, 비용은 제외한다. 연타는 마지막 확정 타격부터 120ms로 갱신하되 한 묶음은 300ms 이내다. 행동은 360ms, 피격으로 중단되면 남은 행동 시간이 있을 때만 이어간다. BLINK는 자산이 있고 대기 중인 개체만 표시 전용 시계로 3~6초마다 90ms, 피격 시 취소한다. 배속으로 시간만 나누고 스킵은 마지막 확정 상태로 이동한다. 저장은 영속 상태와 공개 순열·재생 커서만 사용하고 로드 시 이미 소비한 사건과 일시 효과는 다시 만들지 않는다. 미제공 조합은 현 상태를 유지하고 피격 공용 강조만 덧댄다. 대체 그림 때문에 예약이나 단계가 이전으로 돌아가지 않는다.

## 상태별 사건

아래는 파일명과 행동의 연결 후보로, 수치 판정은 전투 계약이 담당한다. BASE는 별도 상태가 없는 대기, HIT·KO·BLINK는 위 공통 규칙이다. 행동 전용 그림은 해당 행동 확정 때만 재생한다.

| 대상 | 지속 상태와 행동 |
|---|---|
| L-N01~03 | 수면 SLEEP 해제 시 기상. 돌진 CHARGE, 후속 대체 STAGGER. 외피 FOLD, 노출 OPEN |
| L-N04~08 | 회복 REPAIR, 포자 생성 SPORE, DEPLOY 보존·비활성. 집중 LISTEN 후 습격 LUNGE. 동수하초 연결은 별도 선 표시 |
| L-N09 | 잔량 2 BASE, 1 STORE1, 0 STORE0. 각각 전용 HIT/BLINK 접미사 적용 |
| H-N01~05 | 역장 잔수 UI, 전체 공격 DRILL 후 무손실 RECOIL, 판정 대기 MEASURE, 잡음 JAM, 방어 축적 STORE 후 DISCHARGE |
| H-N06~09 | 털기 SHAKE, 두 전방 체인톱 CUT 및 방호 SHIELD, 경보 ALARM, 판 소모 PLATE |
| Q-N01~04 | 방어 GUARD와 노출 OPEN, 대응 DEFENSIVE/OFFENSIVE, 연격 COMBO와 중단 INTERRUPTED, 추적 TRACK |
| Q-N05~09 | 추격 CHASE, 버팀 BRACE와 파괴 BROKEN_STANCE, 후속 FOLLOW, 제동 BRAKE와 충돌 RAM, 가시 BRISTLE |
| L-E01~03 | RES_ATTACK/RES_INDIRECT는 반대 실제 손실로 해제, HIT로 초기화 금지. 피난 SHELTER와 휴식 REST. CAST 후 두 막의 파열 여부를 대상별 표시 |
| H-E01~03 | 한도 확대에 따른 ARMOR_MID/OPEN 전환 임계 미정, 전용 _HIT 유지. CHARGE→CRITICAL→RELEASE→실제 KO. 정비 지정 ORDER와 실행 SERVICE |
| Q-E01~03 | 광란 RAGE, 폭주 BURST, 탈진 FATIGUE. 생성 LOCK/STICKY. 선봉 지휘 COMMAND와 돌진 LUNGE |
| L-B01~03 | 구역 공격 CHARGE/CROSS/SWEEP. 파종 SOW와 공격 ATTACK. 흡수 ABSORB 후 EMPOWER, 권속 부활 REVIVE |
| L-B04~05 | 지휘 COMMAND. 2단계 WAVE2_BASE/HIT/COMMAND 전용, M05~07은 WAVE2 유지. 수위 SWELL, 방출 RELEASE |
| H-B01~03 | LOW/MID, HIGH는 MID와 실제 수치 표시. ATTACK과 파괴 조합 분리. 충전 CHARGED와 과부하 OVERLOAD |
| H-B04~05 | 교란 CORRUPT와 반향 ECHO. 생산 ASSEMBLE, 만석 FULL, 희생 지시 COMMAND |
| Q-B01~03 | 감금 CAPTURE, 공격 STRIKE. 규약 DECREE, 소환 SUMMON, PHASE2. 추격 PURSUE, 견제 CHECKED |
| Q-B04~05 | 미공개 MASKED 고정, 공개 후 갱신 RENEW. 개전 WARD, 필수 선택 OMEN, 별도 공격 CURSE_ATTACK |
| 그 외 권속 | 기본 3종과 소유자별 생명 상태. Q-M06 공개 전 예외. 감옥은 파괴 사건 후 구출하며 포로와 HP 공유 금지 |

Q-B04 및 Q-M06의 미공개 뷰에는 하나의 Q-B04/MASKED 핸들, 동일 배율·크롭·선택·접근성명·효과와 공개 슬롯만 전달한다. 실제 ID, 개별 파일명·로드 순서·DOM 속성·로그·예고·툴팁·숨은 HP로 구별되지 않게 한다. 초깃값으로 정한 표시 순열은 취소·재개로 재추첨하지 않는다. 실제 효과 해결로 공개된 슬롯만 개별 그림으로 바꾸고 본체 확인 때 전체 공개한다. BLINK 없음. 실화면 및 보조기술 검수 전까지 차단한다.

## H-B02 구역

M01 하단 방호 A, M02 왼쪽 대응 B, M03 오른쪽 공급 C. 각 부위 HP와 선택 대상은 독립이고 실제 파괴 때 비트와 기능 상실을 영구 기록한다. 000 기본, 001 A, 010 B, 100 C는 제출본으로 대응한다. 011 AB, 101 AC, 110 BC, 111 ABC는 [변경 영역 측정](zones.txt)에서 겹치는 픽셀이 각 3989·3069·2111·5793이다. 256² premultiplied RGBA, BASE 대비 채널 차이 32 초과, 두 구역 이상 변화 기준이다. 전체 그림 덮어쓰기는 선행 파손을 복원한다. 경계가 겹치는 좌우 하단은 정합 후 수동 분할 마스크와 우선 경계를 검토하고 실패하면 네 조합 전용 파생본을 제작한다. 그 전에는 파괴된 구역 전부를 별도 UI에 표시하는 안만 비교한다. BRACE 없음. 합성 품질·공격 중 유지 미검증.

## 파일 검수

원본은 Desktop/ENEMY 기준 상대경로다. Q-N01 GAURD→GUARD, L-N09 STORE1.PNG는 대소문자를 원본대로 읽는다. 좌표는 알파 128 이상 경계의 정규화 값, deltaCenter·deltaGround와 heightRatio는 그룹 BASE 대비 변화다. 하단 15% 알파 점유율은 그림자 검토용이며 실제 발 위치와 다를 수 있다. 동일 그룹은 BASE 바닥선을 공유하고 장면별로 등급과 원본 비율을 유지해 최근접 보간을 비교한다. 개별 프레임마다 자동 맞춤 금지. PNG RGBA 1024² 95장, 1248² 9장, 1254² 214장. 전체 디코드·해시·투명도·가장자리·32² premultiplied RGBA 최근접 RMSE 검사. 동일 SHA 0쌍, RMSE 0.02 미만 최근접 46파일은 BASE/BLINK 및 저장량별 일시 상태다. 삭제 근거가 아니다.

알파 128 이상 경계 접촉 11장은 edge128 참조. [초기 육안 검수](../EN-8/EN8_ENEMY_ZIP_VISUAL_QC_V01.md)와 이번 축소 비교에서 L-M06 BASE 사각 잔여, L-B05 RELEASE 우측 잘림 재확인. 모서리만으로 사각형을 판정할 수 없다. 별도 파생본에서 전경 마스크·물줄기 분리를 검토한다. 추가 9장은 대응 외형과 상태를 축소 확인했다. L-N08 HIT 바닥 -3.82%, L-E01 내성 2종 바닥 변화 0.4% 이내, L-N09 KO 중심 +3.23%. 자세 변화와 잘림을 구분한다. 개별 외곽선·그림자 원배율 승인과 실전 배율·지면 고정은 NOT_RUN. 새 배포본 없음.
