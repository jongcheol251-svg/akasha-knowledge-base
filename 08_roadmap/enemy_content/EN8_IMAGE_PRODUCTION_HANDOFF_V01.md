# AKASHA PROJECT — FAR LIGHT / EN-7 → EN-8 이미지 제작 인수인계서 V01

2026-12-01 KST. 총감독 지시: “좋다! 그리고 네 채팅이 제법 진행되었을 듯 하니. 지금은 여기서 마감하고 이미지 생성을 위한 채팅을 새로 파겠다. 이를 위한 인수인계서를 작성하라.”
이전 요청이 EN-7 연구 마감 승인 대기였으므로 위 지시를 EN-7 연구 범위 마감 승인 및 새 채팅 EN-8 재개로 해석한다. 개별 아트·실제 명칭·최종 수량·엔진 구현·정식 배치/밸런스까지 포괄 승인하지 않는다.

## 1. 새 채팅 재개 위치
- 저장소: jongcheol251-svg/akasha-knowledge-base (private). 연구 브랜치: planning/en-3d-3e-mechanics. 본문 기준 스냅샷: 0ff2bb649406c4e4895983d2ea82e1e98f212423. 이 인수인계 커밋 이후 브랜치 HEAD를 재확인하고 최신 체크포인트 §67 및 이후 기록을 읽는다. main 기준 c870c825876b8770db957d1e1d66e24f0cc3b409, 직접 변경하지 않는다.
- AGENTS.md, CORE_CONTEXT.md, 08_roadmap/enemy_content/README.md, EN_PROGRESS_CHECKPOINT_V01.md 및 아래 문서를 우선 읽는다. GitHub 접근 실패시 실패를 명시하고 총감독에게 필요한 문서만 제공 요청. 새 채팅이 이전 대화의 기억을 갖는다고 가정하지 않는다.
- EN-5 기믹 연구 및 EN-6 조우 연구 마감 승인 완료. EN-7A~E 외형/제작 요구 연구 완료·DIRECTOR_APPROVED_RESEARCH_CLOSURE. 다음 EN-8 NovelAI 프롬프트 및 총감독 이미지 제작, 미착수. 실제 적 이미지 생성/검수/자산 등록 0(이번 EN7 범위), ART_NOT_GENERATED. 엔진 미제작, 실제 전투 시험 NOT_RUN. G4 이후 엔진 개발 순서 유지, 적 콘텐츠 우선, CE 병렬 신설 안 함. EN-9 실물 QC/정의 연결, EN-10 종합 승인 이후 기존 개발 계획 유지.
- 총감독: 외형 결정/NovelAI 실제 이미지 생성·선택·승인. ChatGPT: 정체성/기믹/기존 아트 일관성 확인, 복사 가능한 프롬프트·negative 및 파생 지침, 실제 이미지가 제공되면 QC/수정 제안, 문서/진척 기록. Codex는 후속 엔진 기술 검수/구현, 이번 실제 요청 없음. main 병합/공식 원본/엔진 변경 금지.

## 2. 재검산 완료 제작 요구 (슬롯은 신규 원화 수 아님)
| 행성 | 기본 적 | 권속 연구 정의 | BASE | BLINK | HIT | KO | 기믹 R/L/U | 합 |
|---|---:|---:|---:|---:|---:|---:|---|---:|
| 루아나 |17|6|23|10|23|23|16/16/0|111|
| 헤이븐리지 |17|4|21|1|21|21|11/14/5|94|
| 칭허 |17|5|22|15|22|22|24/6/3|114|
| 합 |51|15|66|26|66|66|51/36/8|319|
- 일반27/엘리트9/보스15=51, 각 행성9/3/5 A 배분 후보. 권속15는 연구 정의, 최종 수 자유. 조우 연구 ID83(루아나28/H26/Q29), 정식 고유 조우 수 아님. 319에는 HOLD 및 눈 유무 후보 포함. 이전 25 BLINK/96 MECH/157 P0는 오류, 최신 26 BLINK/95 MECH/158 P0 우선.
- P0 BASE66+BLINK26+HIT66=158 슬롯. KO66 P1 권장. 전용 기믹95: R 자세 편집51 / L 부분 레이어36 / U 공유 UI 효과 우선8. MINI66 크롭 우선(별도), ICON/OVL/SCENE 및 신규 교란 카드 그림 후보2(기생 씨앗/엉킨 뿌리)는 별도. 기존 승인 자산 먼저 대조, 신규 아이콘 수/실제 생성 시도/원화 수/비용 미확정. 319개 별도 생성 강제 금지.

## 3. 반드시 지킬 제작 기준
- BASE 동일 개체의 눈 뜬 기본 이미지, BLINK 눈 있는 적만 같은 포즈/구도/조명에서 눈꺼풀만 변경. 휴면/수면/비활성/기절/KO와 BLINK 분리. 무안·렌즈 기계에 눈/깜빡임 강제 금지.
- HIT는 동일 개체의 일시 피격 반응. 외형·장비·기관·색·좌우·앵커/크기 유지. 지속 중인 내성/장갑/부위/연결/페이즈 정보 보존. KO와 비KO 감금/정지/희생/탈출 구별. 실제로 존재하지 않는 페이즈/기믹/장비 추가 금지.
- BASE 우선 승인 후 파생, 무작정 독립 이미지 재생성 금지. 실제 기능 기관/발/뿔/꼬리 안 잘리게 전신 또는 핵심 기관 포함 3/4 구도 후보, 3:4 원본 및 1:1 크롭·1024급은 시험값. 실제 화면/UI 규격/알파·최종 픽셀·좌우 방향 미확정. 기존 아군 그림과 승인된 스타일/구도/배경·파일 규칙 대조 우선. 원본 생성·알파/후처리 파일 구분, 그림에 UI 글자/숫자 새기지 않음.
- 실제 NovelAI 모델/버전·프롬프트 문법·지원하는 참조/편집 기능은 EN8에서 현재 사용 환경 및 필요시 공식 문서 확인 후 설정. 임의 모델/시드/파라미터 확정 금지. 같은 seed가 동일성을 보장하지 않음. 생성 원본 참조/seed/설정/프롬프트/negative/파일/승인 및 QC 이력 기록. 원본 아트가 제공되기 전 실제로 확인했다고 주장 금지.
- 태그·구도·색·재질·감각기관·금지 요소는 기존 7B~D 정의에서 추출. 적의 생태적/산업적 정체가 먼저, 기믹 시각화는 실제 공개 정보만 표현. 루아나=농업/균류와 비균류 생태+재배장비, 헤이븐리지=개척/산업 설비+야생동물, 칭허=무공/도술/산악·교역/성간 문명. 정상 주민/수련자 일반 적대 금지. 특정 문파·제조사·오염·초자연 기원 확정 금지.
- 특별: 아이언 이터는 실제 피해 허용 비율 확대 시 장갑 탈락 연출, 근력 수치 별도. 쇠로 된 산 3 독립 부위 레이어(8 조합 재생성 금지). 숨을 참는 것 임계 HP0과 실제 최종 KO 분리. 큰물주머니 V04 1AP 회복3(시험값) 상한8+정확히 다음 플레이어 단계 종료 호흡 감소 면제(현재 감소 정상), 개인 표시. 피난은 본체 피격으로 해제되지 않음. 감옥과 포로를 독립/연결 표시, 비KO 구출. 안개 본체/분신 미식별 시 이미지/크기/미니/효과 동일 MASKED 하나 공유, 공개 경계 전 정보 누설 금지. 추격 성공 탈출은 실제 KO 아님·동일 기본 보상. 도술사 2/5/8... 고정 불이익 선택·누적, 규약 준수와 구별. 정비 지휘기 V03 행동 대체, 이전 회로 원형 역사. 모든 실제 기술/수치 검수 NOT_RUN.

## 4. EN-8 첫 작업 — 파일럿 6종 (순서 제안 승인 범위)
| 순번 | PLAN ID | 연구 호칭 | 검증 |
|---|---|---|---|
|1|L-N02|삽뿔 짐승|BASE/BLINK/HIT, 납작한 이마뿔, CHARGE/STAGGER|
|2|L-N03|접시등 짐승|갑각 개폐 FOLD/OPEN|
|3|H-N07|쌍날 파쇄기|무안 장비, CUT/SHIELD|
|4|H-E01|아이언 이터(철벽 지정 후보)|장갑 레이어/근력 표현|
|5|Q-N01|길목의 검객|인간형 동일성·표정|
|6|Q-B04|안개 속의 그림자|본체/분신 및 동일 MASKED|
- 첫 재개시 L-N02 정의 원문 읽기 → 기존 아군 이미지 스타일 및 실제 NovelAI 사용 모델/참조 설정 확인(없으면 제안임을 명시) → BASE 영어 복사용 positive/negative/권장 구도/고정 특징을 작성. 한 번에 실제 쓸 프롬프트를 제공, 모든 적 프롬프트를 한꺼번에 생성하지 않음. 총감독이 NovelAI로 생성하고 이미지 공유/선택 → BASE 승인 → 동일 개체 BLINK/HIT 및 핵심 기믹 파생 지침. 이후 파일럿 반복/기준 보정, 일반→엘리트→보스+권속 묶음 제작. 실제 생성 전 대량 작업 강제 금지. 
- 각 제작 카드: PLAN ID/호칭(정식 여부)/원문 참조/외형 핵심/긍정·부정 프롬프트/설정(확정/후보 구분)/variant/실제 이미지·승인 이력/QC(동일성, 구도, 기능 가시성, 알파, 소형 식별)/다음 작업. 파일명 후보 L-N02__base__v01.png 등. 아직 파일 없음. 상태 IDEA/PROMPT_DRAFT/GENERATED/QC_PENDING/APPROVED 등은 향후 실제 작업을 기준으로 기록, 승인/생성 거짓 표시 금지.

## 5. 미결 및 양산 보류
- N13/L-N08 동수하초 정체·연결 적격(단독 금지), B05/L-B04 세 뿌리의 심장 L/Q 정체·배분 및 권속3, N11/Q-N03 대체/정체, EL04/Q-E02 Q/H 정체 및 완전봉쇄, B06/Q-B02 Q/H 정체·배분 및 권속3, H-B02/M02 반격 방향 U(기본 외형 가능, 공격 연출 보류). 전체 HOLD는 [66 요구표](EN-7/EN7E_ASSET_REQUIREMENTS_MATRIX_V01.md) 참조. 정식 이름·종·성별/연령·소속/실제 눈 유무/지역 재사용/배치·수치·권속 최종 수 승인 전 임의 확정 금지.
- EN-2E 직접 지정 명명 후보와 연구 호칭/엔진 ID 분리. H-B02 쇠로 된 산/The Iron Mountain 직접 지정 우선. Q-N02 자세를 바꾸는 무인, Q-N03 움직임을 읽는 무인, Q-N04 상처를 기억하는 짐승, H-E01 철벽, H-E02 숨을 참는 탑, H-B03 천둥통 지정 후보 유지.
- G1/P0/BG/EH/EN-T 및 VX01~14 검수 계약 보존. 실제 코드·자산/밸런스 미검증. 기믹 변경은 총감독 별도 승인 없이 이미지 편의에 맞추지 않는다.

## 6. 우선 읽을 문서 (enemy_content 상대 경로)
| 파일 | 목적 |
|---|---|
| [EN-7/EN7E_ASSET_REQUIREMENTS_MATRIX_V01.md](EN-7/EN7E_ASSET_REQUIREMENTS_MATRIX_V01.md) | 66개 정의별 모든 변형, R/L/U/미결 |
| [EN-7/EN7E_VISUAL_PRODUCTION_PLAN_V01.md](EN-7/EN7E_VISUAL_PRODUCTION_PLAN_V01.md) | 제작 순서·QC·부가 자산 |
| [EN-7/EN7A_VISUAL_ASSET_STANDARD_V01.md](EN-7/EN7A_VISUAL_ASSET_STANDARD_V01.md) | 공통 규격 |
| [EN-7/EN7B_LUANA_IDENTITY_VISUAL_DESIGN_V01.md](EN-7/EN7B_LUANA_IDENTITY_VISUAL_DESIGN_V01.md) | 루아나 적별 외형 |
| [EN-7/EN7C_HAVENRIDGE_IDENTITY_VISUAL_DESIGN_V01.md](EN-7/EN7C_HAVENRIDGE_IDENTITY_VISUAL_DESIGN_V01.md) | 헤이븐리지 적별 외형 |
| [EN-7/EN7D_QINGHE_IDENTITY_VISUAL_DESIGN_V01.md](EN-7/EN7D_QINGHE_IDENTITY_VISUAL_DESIGN_V01.md) | 칭허 적별 외형 |
| [EN-2/EN2E_ENEMY_NAMING_CANDIDATES_V02.csv](EN-2/EN2E_ENEMY_NAMING_CANDIDATES_V02.csv) | 명명 지시/원 키 |
| [EN-5/EN5_DIRECTOR_RESEARCH_CLOSURE_V01.md](EN-5/EN5_DIRECTOR_RESEARCH_CLOSURE_V01.md) | 기믹 마감 및 개별 최신 승인 |
| [EN-5/L_B05_BREATH_RECOVERY_NEXT_TURN_PROTECTION_V04.md](EN-5/L_B05_BREATH_RECOVERY_NEXT_TURN_PROTECTION_V04.md) | 호흡 최신 |
| [EN-6/EN6F_DIRECTOR_RESEARCH_CLOSURE_V01.md](EN-6/EN6F_DIRECTOR_RESEARCH_CLOSURE_V01.md) | 조우 마감·미결 |
| [EN-6/EN6E_VALIDATION_EXPECTED_EVENTS_V01.md](EN-6/EN6E_VALIDATION_EXPECTED_EVENTS_V01.md) | 51 정의/권속 검수 기대 사건 |
| [EN_PROGRESS_CHECKPOINT_V01.md](EN_PROGRESS_CHECKPOINT_V01.md) | 최신 §67 및 이후 재개 |
- 루트 01_canon/AKASHA_MASTER_CANON.md, 05_scenarios/approved/monitor_v1.2/PLANET_SCRIPTS_APPROVED.md, AGENTS.md/CORE_CONTEXT.md 먼저 확인. EN7 명세는 0ff2bb649406c4e4895983d2ea82e1e98f212423 고정 재현 가능.
- 진행마다 연구 브랜치에 문서 업데이트, 변경 범위/HEAD/본문 readback 확인. main 불변. 채팅 간 인수인계서 재갱신. 사용자가 이미 제공한 정보 재질문하지 않음. 실제 수행 가능한 작업부터 바로 진행.

**재개 명령: EN-8 파일럿 1번 L-N02 삽뿔 짐승의 BASE NovelAI 프롬프트를 시작하라.**
