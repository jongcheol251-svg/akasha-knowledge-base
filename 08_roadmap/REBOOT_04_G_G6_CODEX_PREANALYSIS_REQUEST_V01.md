# REBOOT 04-G · G6 자산·음향·표현 Codex 사전 기술 분석 요청서 v0.1

《먼빛의 항로 — FAR LIGHT》 · AKASHA PROJECT · 2026-12-02 KST

**작업 요청 준비 / G5 최종 채택 및 G6 착수 승인 대기.** 읽기 전용 기술 분석과 승인 기록의 KB 등록·검증만 요청한다. 신규 게임 코드/효과/수치/대사/자산 수정, 무단 에셋 생성·다운로드·재배포, main 병합 및 실제 구현 금지. 실제 구현 승인 단계는 G8 이후 별도다.

## 1. 작업 착수 및 KB 등록

1. 기준 저장소 `jongcheol251-svg/akasha-knowledge-base`, main `cc3d1f33852f5ef465e5a4808df97cb2eab4e596`(PR #10 병합), 이전 main `c870c825876b8770db957d1e1d66e24f0cc3b409`, 검토 head `b0609d8b1918b094fc40b8d0687a6f8758b6ee62`. 시작 main/브랜치/작업 트리/첨부 SHA-256/CRC 및 원문 고정 blob 확인. 변화가 있으면 차이를 기록하고 승인 대상과 실제 기준 혼동 금지.
2. AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE → CLAUSE_OVERLAYS → KB_MAINTENANCE. 승인 문서별 적용 범위 우선, 이전 초안·목업·검수 기록 보존. 사용자 전달 원문이 요약되면 작업 중단 및 확인, 미확인 조건은 미결로 기록.
3. G5-D01 B안 직접 승인 원문, G5 최종 통합 명세 및 총감독의 별도 최종 승인서(최종 패키지에 포함될 때)를 검증한다. 최종 채택 승인 원문 미제공 시 G5 명세 DRAFT 유지, 신규 등록/분석 착수 승인으로 추정하지 않는다. 직접 승인서/최종 승인서 `07_approvals/`, 채택 명세/본 요청서 `08_roadmap/`, 체크포인트와 체크섬 `09_development/history/reboot04_g5_closeout/` 신규 등록. 기존 바이트 변경 금지.
4. G5-D01 B안에 따라 G5-DEC-01 기획 정책 해결. 기존 반환표와 G5-T02의 클릭만 유지 문구는 당시 상태로 보존, 현행 오버레이로 중립 드롭 및 하위 검수 명시. G5-COND-01/02, G-OPEN-02, G4-COND-01, G-OPEN-17 등 미결 유지. G5 요청서 L28 실제 G-S blob `1093f10720a3c1665d0b1635b964be692421da96`로 대조하고 기존 오기 기록 보존.
5. 출처 등록과 관리 갱신을 분리, 현행 프로필/색인/조항 오버레이/CURRENT_STATUS/RESUME 갱신, 기존 보호 blob 확인, KB_MAINTENANCE 기준 `python3 -B tools/kb_index.py --write`, `kb_index.py`, `kb_validate.py`, `kb_current.py`, `kb_validate.py --references` 등 해당 절차 실행·실제 명령/exit/해시 기록. 고정 과거 T04 및 현재 적용 T04/T09/T12 실패 이력과 ART-04 원본 FAIL을 보존하고 신규 실패/링크/드리프트 분리. 무관한 기존 원본 수정으로 FAIL 숨김 금지. 검증 후 작업 브랜치 PR 반환, main 별도 승인.

## 2. G6 자산 범위와 상태 정의

| 그룹 | 현재 승인/기존 근거 | G6 검토 |
|---|---|---|
| 카드 | 고유299 PNG, 표시584판본. 기본285장/570판본+생성2+교란12. G2는 `974432bc5c30bc91eb771f356ace435944cb3ea1`의 유효 299 해시 일치 보고. 보정13 승인, 원본 ART-04 FAIL 유지 | 현재 tree 및 유효 파일 재검증·배포 경로·판본 공유 |
| 유물 | 최신 R6 v0.4 109종, G3 PNG109 SHA·디코딩 PASS(41,203,135 bytes) | 현행 tree·매니페스트·실제 로딩 경로; 기존 40종과 분리 |
| E5 포트레잇 | 제출130/중복4/고유126. 활성65표정124프레임, 보존 curious2. G4 기준 실제 동일 바이트42, 미확보84 | 126행 각각 원본 확보/해시/쌍/경로/표정 연결 |
| 동료 기믹 UI 레퍼런스 | 04-D 승인7종, 1024×1024 RGBA, 승인 해시·예정 경로 있음 | 원본 확보, 실제 blob 확인 및 역할 매핑. 이전 기록 미업로드이며 이번 분석의 tree에서 제안 `ui_references/` 경로 확인되지 않음. 다른 원본 위치 조사 |
| 기존 게임·인물·적·탐사·UI 자산 | 기존 MANIFEST/registry/실행 반환, 별도 원본 승인 | 실제 파일/기존 재사용 범위 목록화; 승인 미확인·주인공/적 스프라이트·Pained/Wound 등 별도 |
| 서체 | AUD-02/E5 승인4종 | 로컬 실제 배포본/라이선스/글리프/가독성/경로, 버전·굵기 검수 준비 |
| 음향 | 기존 실행 자산과 E5 타이핑음/채널 연출 규칙. 신규 실제 음원 미선정 | 후보 필요 여부·출처·라이선스 및 구현 연결 설계, 채택 별도 승인 |
| VFX | 04-B TFX, FB-11/F5 사건 기반 방향 승인. 구체 신규 파일/라이선스 미확정 | 표현 이벤트 계약/기존 자산 재사용/누락·후보 필요 목록. 실제 VFX 적용 및 신규 선택 별도 |

각 항목은 `approval_status`, `source_reference`, `expected_sha256`, `actual_sha256`, `git_blob`, `actual_bytes`, `availability`, `decode_status`, `license_status`, `deployment_status`, `runtime_status` 등 서로 독립된 상태로 기록. 디자인 승인과 바이너리 확보·규격·실제 배포·실행을 혼용하지 않는다. 메타데이터만 있음/원본 미확보는 `ORIGINAL_NOT_FOUND` 또는 `METADATA_ONLY`, 원본 확인은 실제 해시 일치 때만. 확인하지 않은 시험은 NOT_RUN. 기존 정적 PASS를 실제 게임 로딩 PASS로 승격 금지. 새로운 키/경로는 기술 제안 표시.

## 3. 상세 기술 분석

### 3.1 카드와 유물 — 원본 및 유효 경로
- G2 카드 판본 매핑/G5 카드 선택 매핑/04-C 승인·감사 반환/카드 아트 참조 색인에서 정의·소유자·규칙 세트·판본·ART KEY·effective_path·SHA를 조인한다. 동일 이름은 소유자/정의로 분리, 기본/강화 285쌍 아트 공유, 생성/교란14는 단일 판본. 299 정의/584 표시판본 매핑 행 모두 원본 참조. 128 기존 규칙 세트 ID와 17 충돌, 동료·생성171 ID 미지정(패시브24 ID 별도) 유지. 자산명이나 KB 키를 정식 엔진 ID로 승격하지 않는다. 오염 전하=불안정한 전하 별칭, 별도 추가 파일/정의로 세지 않음.
- 원본 ART-04 286/299 적합·13 보정 승인. 원본 FAIL과 보정본 적용 승인 분리. 보정 13의 실제 effective_path/해시를 우선, 원본 수정 금지. 299 실제 PNG의 해시·Git blob·디코딩·1024 RGBA 및 투명 영역, 파일명/경로·중복 검수. 이전 원본 ZIP/감사 자료가 없으면 미확보, 승인 메타데이터만으로 원본 PASS 주장 금지. 원래 규격/실제 게임 연결 NOT_RUN 유지.
- 유물 v0.4 등록표/자산 매니페스트/G3 효과별 매핑을 비교한다. 109 개인89/공유20 및 승인 등급/명칭/정의 ID 유지. PNG109의 SHA·blob·디코딩·1024 RGBA 및 알파, 누락·추가·중복을 현행 tree 기준 확인. G3 당시 PNG 총 바이트 41,203,135는 비교 기준, 실제 변화는 보고. 구40 정의의 효과·ID·자격을 신109에 자동 연결하지 않는다. 원본 Relic.zip이 없으면 별도 역사 원본 재검수 미실시. G3-D01 B 신규 도감109만 유지.
- 실제 배포 상대 경로 설계: 원본 경로와 런타임 경로 분리, 대소문자/한글 NFC·파일명 충돌/상대경로/URL 인코딩/빌드 포함/오프라인 로딩·참조 실패 대체 표현. 실제 원본 바이트를 바꾸거나 복제 자산을 무단 커밋하지 않는다. 기술적으로 배포 검증은 향후 구현 단계에 수행하며 본 분석에서 실행하지 않은 항목은 NOT_RUN. 기존 실행 MONITOR v1.2의 실제 사용 자산 및 코드 위치를 읽기 전용으로 대조.

### 3.2 포트레잇126프레임과 통신 표정
- 기준 E5 자산 승인·E5 연출 승인·G4 포트레잇 인수인계126행·기존 `06_art_ui/PORTRAIT_REGISTRY_CURRENT.json`·E5 승인 대사 JSON 294개. 기존 registry는 구 정지 참조이므로 'CURRENT'라는 파일명만으로 E5 완료판으로 간주하지 않는다. E5 채택 JSON의 원고 ID/text/speaker/group/trigger/condition 불변, 표정36 변경/258 유지, Pained/Wound 일반 통신 제외. FIELD 원고 전체는 미확인(G-OPEN-17), REMOTE294만 확정 수량.
- E5 감사 ZIP `REBOOT_04_E_E5_PORTRAIT_ASSET_AUDIT.zip` SHA-256 `a986eab392216d0ec532bab0125b4787ecf2f548fbb9dad58b0f3c4e64c05a8e` 는 감사 반환 10파일, 원본 PNG 미포함. 당시 60쌍 중52 PASS/8 REVIEW_REQUIRED, Pained6 PASS; 디자인 의도 승인과 실제 눈 깜박임 검수 분리. 기존 G4 42프레임 동일 바이트, 84 미확보를 기준 삼아 실제 원본 확보 여부 조사. 총감독의 작업 폴더/원본 ZIP 등이 접근 가능할 때만 읽기. 누락이면 정확한 파일명·역할·기대 해시·가능 출처와 필요한 첨부 요청을 반환(84개 전체 목록, 확보 시 새 상태와 차이). 원본 재제작·새 얼굴 생성 금지.
- E5 활성65표정=59쌍+6 Single=124프레임. 루이 curious 1표정2프레임 호환 보존, 전체66표정126프레임. eureka 신규 시그니처, curious는 neutral 통합 방향과 개별 15 대사 재배치 승인 유지(일괄 치환 아님). 루이/볼트 동시 깜박임 허용, 루벨리아 happy 신규 Open/기존 Closed, 루벨리아·시리우스 Wound 쌍 실제 시각 검수. Pained Single/no blink; 동일 쌍 부재로 FAIL 처리 금지. Open/Closed 위치·크기·광원·투명/표정 의도·파일명 겹침과 실제 프레임 차이 확인, 의도된 눈 감은 표정/윙크는 깜박임과 구분. 기존 승인 원본·중복 기록 보존.
- F4: KO > Pained > Wound > 기본/현재 전투 표정. Pained 실제 양수 공격/간접 HP 피해 및 생존, 완막/자발·강제 체력 소모/최대HP 초과 제거 제외. 기본0.5초(2배속0.25초), 새 피해 시 타이머 갱신, KO 즉시 우선. Wound 생존 HP*4≤현재 유효 최대HP, 회복/최대HP 변경 즉시 재평가, 회색조 SIGNAL LOST/KO 깜박임 정지. 장비/기믹/부상 규칙 영향 없음. 주인공 Pained/Wound 원본 미확인 시 기존 승인 자산과 상태 텍스트/프레임 대체. OPERATION 표정과 전투 표정 독립, E4 중상/KO 통신은 전투 종료 판정.
- E5: 표정 변경 Open 초기화, 독립 3~7초 간격, 기본 Closed 130ms, 화면 이탈/변경 타이머 정리, 미제공 Closed 정지. 표현 RNG는 전투/탐사/보상/통신 RNG와 분리. GIF 등 다른 형식 자동 채택 근거 없음. 승인 Open/Closed 전환이 기준. 현행/구 레지스트리와 새 기술 매핑 제안의 관계를 명시하고 직접 수정 금지.

### 3.3 동료 기믹 UI 및 기타 기존 자산
`06_art_ui/COMPANION_UI_REFERENCES_V01.md`의 7개 원본(카드299/포트레잇126과 별도) 레퍼런스를 실제 확인한다. 승인 파일명·역할·1024 RGBA·SHA-256 및 Git blob과 대조, 아직 확보되지 않은 경우 원본 목록을 요청한다. 예정 경로는 실제 업로드 증거가 아니다.

| 원본 | 역할 | 기대 SHA-256 |
|---|---|---|
| 전투모드.png | 루이 전투 | `6354a6ff44d87a89dd1ba8a79e2f64f4102862362f499ba4102bbcf47614274c` |
| 지원모드.png | 루이 지원 | `978e53e1121fa78006f816631afb0699b14f3c19e9f2b72e87be9e719e6f6760` |
| 끈기.png | 리샤 끈기 | `3c6cc08c4029ce91058c49dd12a3ba9ef675c93e123a8dfe4b1044bcae2881c6` |
| 오닉스.png | 루벨리아 물 정령 | `32b87fc194b677beb14a1f7e3b416d017f9af4773c8faba160e4d48eab007558` |
| 페블스.png | 루벨리아 대지 정령 | `075bc0e6679d4a5814664407db40b8a68d7b53917a841a75e1ae3d35a1366d32` |
| 청명검.png | 백하 참 누적 | `4d9861794933f6f5c5c41b3e3cdd93acb3138a6d9866917f107e4862b175630a` |
| 소드캐리어.png | 백하 검3슬롯 | `459cd36b225291505fe3b28660a8a444f84db35b2b3a3c5c3b2e8f212867cc1e` |

루이 아이콘은 파일명에 따른 모드 역할, 백하 검 하나를 3슬롯/배치 표식에 재사용, 리샤 숫자 총량·루벨리아 독립 표식. 보든/시리우스는 별도 치비 생략 승인, 기능형 심볼. 실제 원본 색/구도/비율 보존 및 표시 축소 검수. 6인·주인공4이능 위젯은 G5 원문 기반, 별도 신규 스프라이트나 자원 임의 생성 금지. 기존 ASSET_MANIFEST와 실제 실행본의 기타 캐릭터/적/탐사/배경/아이콘/브랜드·UI 참조를 조사해 승인/구 실행/미확인 분리. 과거 파일 경로가 현재 존재한다고 가정하지 않는다.

### 3.4 서체4종·타이핑·음향
- 최신 FB-14/AUD-02/E5: Chakra Petch(전술 수치·영문; 피해 숫자 Bold700 승인 방향), IBM Plex Sans KR(일반 UI/대사, E5 이름600/대사400), D2Coding(로그/시스템), Noto Serif KR(장 제목600/내면 독백500). 실제 글꼴 파일/버전/굵기/라이선스 출처·동봉 필요 파일·해시 및 로컬 배포 가능 여부 조사. 이전 Pretendard 및 목업 대체 글꼴 이력 유지. Chakra Petch 한글 미지원이므로 승인 폰트 체계 내 fallback/숫자 span 검토, 한글/한자/영문/기호/숫자(±, ×, + 등 실제 원문 사용 글리프), 320 CSS px/긴 원고/확대/로딩 성능 검수 계획. 구체 크기·굵기 세부 제안은 실측/승인과 구분. 외부 네트워크 의존 및 폰트 라이선스 불명 배포 금지.
- E5 기본38ms/글자, 문장부호 추가 지연, 느리게/기본/빠르게/즉시. 목업65/38/18/0ms는 실측 가능한 제안값. 일반 대화 진행 입력은 출력 도중 전문 완성→완료 뒤 다음 대사; OPERATION 비차단, 선택적 전문 표시, 새 통신 즉시 교체, 미출력 큐 없음, E4 실제 채택 전문 기록. G4-D01 B 차용 전용 발화 후보 생략/로그 유지, G4-D02 A 현재 탐사 기록 귀환 정산 완료 확정까지. 표시 타이핑 도중 교체에도 채택 전문 유지, 복원은 전문(새 발화·새 RNG 아님).
- REMOTE/FIELD/SYSTEM/STORY 채널별 효과음, 발음 가능한 문자2~3개마다 짧은 음, 공백/문장부호 생략. 즉시 출력/교체/이탈 예약음 취소, 눈 깜박임/출력속도/타이핑음 켜기 끄기·음량/파형/기본 복원. 목업40% 음량은 테스트값, 새 기본값 임의 확정 금지. 기존 음원/코드/라이선스 조사, 실제 신규 음원·개별 캐릭터 음색 미선정 유지. 후보가 필요하면 승인 효과음의 목적·출처·라이선스(상업·변경·표기·배포)와 확인되지 않은 점을 반환, 사용자 선택 전 정식 채택/자산 수정 금지. 무음·비활성에서도 정보 동일. 사용자 설정 저장은 G7.

### 3.5 전투 표현·VFX 및 G5 접점
- F5 순차 재생: 실제 엔진 결과/시간순 사건 기록→표현 계층, 행동자·실제 대상·효과·피해/흡수/회복/상태/반응 출처·공개 시점, 유인/전담·KO·부활·다중/광역·정령·가시·볼트 실제 귀속, 전멸 후보와 결과 확정 분리. 애니메이션으로 엔진 이벤트/RNG/비용 실행 금지. 예고/실제 결과 구분, 미래 상태 선공개 금지.
- 04-B TFX-01~12의 기존 방향과 F5 시간 유지: 피해 약0.35초, 방어0.3, 회복0.5, 기믹0.25~0.5, KO0.7, 턴 전환0.35, 결과0.8. 적 강조0.2초 제안, 간략 피해0.1초 테스트값. 1배속/2배속/간략/현재 적 턴 건너뛰기 결과 동일, 중첩 연출 허용, 시간 합산 강제 지연 금지. Pained F4/F5 규칙, Wound/KO 및 통신 독립. 실제 스케줄·타이머·시각 프레임·성능 검수 NOT_RUN.
- FB-11/F5의 공격 VFX는 원점→이동→충돌→실제 결과를 표현하며 공용 계열 재사용 가능. 구체 신규 에셋/파일/라이선스/사용 범위는 미확정. 기존 승인 에셋 사용 가능 여부, 필요한 VFX 종류와 이벤트 접점, 라이선스 확인 필요 사항을 목록화한다. 승인되지 않은 효과/이미지/애니메이션 정식 채택 및 코드 추가 금지. 미제공 시 기존 승인 프레임·숫자·텍스트로 정상 작동. VFX/사운드 비활성·미로딩 시에도 모든 기능·결과·정보 유지.
- G5-D01 B 공용 중립 드롭과 단일 스프라이트의 실제 히트 영역, 표시 상태, 공개 효과 분석, 선택/취소/임계값/오발 및 키보드 동등 경로와 연결. 장식 효과가 입력 표면이나 포커스/스크롤을 가리지 않고 렌더링 위치와 실제 적격 대상 일치. 실제 모바일 치수는 G5/G6 실측 및 구현 검수에 남긴다. 지원 드래그/패드 신규 도입 금지. G1-D06 필수 선택/표현 중 재개와 G4-D02 종료 저장은 G7 이관.

## 4. 고정 자료(기준 main, 재조회 및 원본 기준 우선)

| 경로 | Git blob |
|---|---|
| `07_approvals/REBOOT_04_C_ASSET_FINAL_APPROVED_V01.md` | `e207792f3edacd4179ae37fd163f521a822b96ec` |
| `09_development/returns/REBOOT_04_C_CARD_ASSET_CLOSEOUT_REPORT_V12.md` | `46155f816bd6cba1f9324b0706ba31e246ae737b` |
| `09_development/returns/reboot04_g2/G2_TECHNICAL_REVIEW_V01.md` | `67bfb1b6f16f60fafe4ffeb35e95e4c17c9eb754` |
| `09_development/returns/reboot04_g2/G2_STATIC_EVIDENCE_V01.json` | `dc556e0c28cfa9f3f71f0ead316c009b83a79913` |
| `08_roadmap/REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv` | `843821a8c912e1f02ddcfd5c24eae8db9bdca087` |
| `10_asset_index/RELIC_ASSET_MANIFEST_V01.csv` | `27cb86ffdc9a7ef0a06e068fd09cfae0b27e2fd2` |
| `10_asset_index/RELIC_ASSET_REPOSITORY_VALIDATION_V01.json` | `56bf2e2b39101938a06d901c063b501dc175e8d0` |
| `09_development/returns/reboot04_g3/G3_RELIC_ASSET_VALIDATION_V01.json` | `c8e3dab87dd4be3648ca092268c0576119c9df3d` |
| `06_art_ui/COMPANION_UI_REFERENCES_V01.md` | `f528bafb66caab8b85abcbc170d81c7ae400552f` |
| `06_art_ui/ASSET_MANIFEST.json` | `1c630b83fbec0959d25d335347d82da0e12d08ba` |
| `06_art_ui/PORTRAIT_REGISTRY_CURRENT.json` | `e5b9f34aedb8159e98061b4219acc0d6298ed148` |
| `07_approvals/REBOOT_04_E_E5_PORTRAIT_ASSET_APPROVED_V01.md` | `ddd63d3864daa7b4f42b007985709c36f5194da3` |
| `07_approvals/REBOOT_04_E_E5_PRESENTATION_APPROVED_V01.md` | `912892c7521698eec70fe40f384637977cdc3159` |
| `05_scenarios/approved/operator_expressions/OPERATOR_DIALOGUE_WITH_EXPRESSIONS_E5_APPROVED_V01.json` | `ce454ce788d6025354e1a6b0c40a18f692bd6abe` |
| `09_development/returns/reboot04_g4/G4_PORTRAIT_AND_PRESENTATION_HANDOFF_V01.csv` | `ec76b6db7e9771b791dbcc8be7534fe7e9e59ec8` |
| `07_approvals/REBOOT_04_CONSISTENCY_AUDIT_APPROVED_V01.md` | `cd285c03fe21feecfa87c34db700dbcf92f577a6` |
| `08_roadmap/PLAYTEST_FEEDBACK_V1_0.md` | `08a0128babc042d15dc5966954b7a70eced0d758` |
| `07_approvals/REBOOT_04_B_TACTICAL_UI_APPROVED_V03.md` | `5c5e27d09f15ec0015a14a96d11518091711c070` |
| `07_approvals/REBOOT_04_F_F4_KO_PORTRAIT_APPROVED_V01.md` | `3fb840d9975d051f4b4e13936b10d8894dc8f6a1` |
| `07_approvals/REBOOT_04_F_F5_ENEMY_PRESENTATION_APPROVED_V01.md` | `af0a8f43a4b1c05683fb471964943875703cd03b` |
| `07_approvals/REBOOT_04_G_G4_FINAL_INTEGRATION_APPROVED_V01.md` | `2e6bcbe17fb0e66a2629e98259b153d4ef9fc0e5` |
| `09_development/returns/reboot04_g5/G5_CARD_SELECTION_MAPPING_V01.csv` | `d24ec1b1d30188bfb98c356c8a62e6a312f17ec0` |
| `09_development/returns/reboot04_g5/G5_UI_LAYOUT_AND_INPUT_MAPPING_V01.csv` | `f85e42163c07bcb026bc9b583c02731d228f0eba` |

추가 확인: G2 카드 판본 매핑/카드 아트 INDEX(고정 commit `974432bc5c30bc91eb771f356ace435944cb3ea1`), G3 유물 매핑/145효과, G4 원고294행, G5 선택 계약/검수 계획, 각 04-D 동료 승인 원문, F/R/G1~G4 승인 및 현재 실행 반환. 첨부 G5-D01/통합 명세/최종 승인 해시 별도 매니페스트. MONITOR v1.2 ZIP 기존 SHA-256 `d947ed0d5b416e71d350782c94954226024428e245157f2bd9a0a0cdd0df9f32` 대조. 본 문서에서 접근하지 못한 원본은 확보 여부 자체가 분석 대상이다.

## 5. 반환 요구사항 (신규 파일명 제안)

경로 `09_development/returns/reboot04_g6/`. 각 표에는 고정 출처 경로·blob/행/JSON pointer, 원래 승인 상태, 실제 확보/검증 근거 및 불가 이유, 후속 검수 참조를 포함한다. CSV UTF-8 및 JSON 파싱 검증, 데이터 행 수와 중복 기준을 명시한다.

| 반환 파일 | 요구 내용 |
|---|---|
| `G5_KB_REGISTRATION_VALIDATION_V01.json` | 첨부/해시/승인/고정 출처/오버레이/현행 KB·색인·고정 실패/원격 tree 검증. |
| `G6_CARD_ASSET_MAPPING_V01.csv` | 299개 유효 아트, 원본·보정 상태 및 실제 경로·해시·디코딩·배포 제안. |
| `G6_CARD_VARIANT_ASSET_MAPPING_V01.csv` | 584 표시판본 각각의 정의/ART KEY 연결, 285 공유쌍/14 단일. |
| `G6_RELIC_ASSET_MAPPING_V01.csv` | 109개 최신 정의와 실제 자산·배포, 구40 자동 연결 없음. |
| `G6_PORTRAIT_FRAME_MAPPING_V01.csv` | 126프레임 각각의 활성/보존·기대/실제 해시·확보·쌍/Single·경로 및 표현 상태. |
| `G6_COMPANION_UI_ASSET_MAPPING_V01.csv` | 7개 레퍼런스 원본 상태·역할 및 검증. 기타 기존 자산은 별도 표. |
| `G6_OTHER_ASSET_INVENTORY_V01.csv` | 실제 기존 게임 자산/승인 여부/재사용 범위·참조와 누락. 행 수 근거 보고. |
| `G6_MISSING_ORIGINALS_V01.csv` | 미확보 파일별 이름·역할·기대 해시·원본 위치 후보·필요 첨부·차단 범위; 포트레잇84 기준 변동 증거. |
| `G6_FONT_AUDIO_LICENSE_MAPPING_V01.csv` | 서체4/실제 기존 음원/미선정 신규 음원·라이선스 근거/확인 상태. 후보는 승인 아님. |
| `G6_PRESENTATION_EVENT_CONTRACT_V01.md` | E5/F4/F5/TFX/FB-11/G5 연결, 표시/입력/엔진 분리·옵션·비활성 fallback·타이머. |
| `G6_ASSET_STATIC_VALIDATION_V01.json` | 실제 수행한 검증의 명령/환경/파일·해시/수량·누락·오류, 과거와 신규 구분. |
| `G6_CONFLICTS_AND_OPEN_ITEMS_V01.csv` | 신규 기획 결정·원본 확보 요청·기술 검수·조건부 미결·역사·비교 후보 분리. |
| `G6_VALIDATION_PLAN_V01.md` | 기존 ART/E/F/SEL/DRAG/G1~G5 연결 및 추가 검수 계획. |
| `G6_TECHNICAL_REVIEW_V01.md` | 실제 확보/누락/라이선스/표현 분석, 충돌 근거, 원본 미확보의 영향, 진행 가능 범위. |
| `G6_CHATGPT_HANDOFF_V01.md` | 총감독 신규 결정만 별도 제시, 필요한 원본 첨부 목록·다음 재개 위치·G7 이관. |

반환 CSV의 경로·스키마·ID는 기술 제안. 동일 기능의 더 적절한 반환 구조를 선택한다면 대응표와 이유를 남긴다. 신규 기획 결정에는 실제 승인 원문, 문제 사례, 선택지 및 영향(효과/수치/원고 변경 여부)을 붙인다. 누락 파일 확보 요청은 디자인 재승인으로 취급하지 않는다.

## 6. 검수 준비 및 완료 기준

| 제안 ID | 사전 분석/후속 실제 검수 |
|---|---|
| G6-PLAN-01 | 카드 유효299/584 연결·원본 ART-04 FAIL/보정13 구분·배포 경로. |
| G6-PLAN-02 | 유물109/PNG 해시·디코딩·최신 도감·구 정의 분리 및 로딩 경로. |
| G6-PLAN-03 | E5 126 실제 확보/42+84 이력·124 활성/2 보존·쌍/Single·294 표정 연결·원본 누락 보고. |
| G6-PLAN-04 | 기믹7·기타 실제 승인 자산·위젯10·원본 역할/크기/알파/재사용. |
| G6-PLAN-05 | 폰트4/라이선스·한글/한자/숫자/기호/320 CSS px/확대·로컬 로딩. |
| G6-PLAN-06 | E5 깜박임·타이핑/효과음/정지·교체·취소·설정·로그, F4 Pained/Wound/KO 및 통신 독립. |
| G6-PLAN-07 | F5 재생 속도/간략/스킵·TFX/VFX·미제공/비활성 fallback·실제 사건 순서 및 RNG/결과 동일. |
| G6-PLAN-08 | G5 B안 드롭/공개 분석/표현 겹침·오발/키보드 경로 및 포커스/스크롤, 입력과 장식 분리. |

위 검수는 계획이며 실제 게임/신규 UI 실행은 전부 NOT_RUN. 파일 해시·디코딩 등 실제 실행한 정적 검수만 증거 기반 결과 부여. 기존 ART-01~10, E-T01~06, F5-T01~10, SEL-T01~10, DRAG-T01~07, G1 152건/G2-T01~10/G3-PLAN-01~08/G4-PLAN-01~06/G5-T01~08 및 G5 B 보충(채택 시) 유지. G-OPEN 36개 이력 보존. 기존 실패를 통합 통과로 바꾸지 않는다.

작업 종료 기준: G5 승인 기록 등록 및 현행 KB 검증, 출처 고정, 실제 가용 자산 전수 분석과 미확보 구분, 표현 및 라이선스 기술 접점, 신규 결정/원본 요청/기술 미결 분리, G7 저장·복원 및 G8 통합으로의 인수인계, PR 반환. 원본 미확보로 분석 제한이 있으면 그 항목을 명시하고 가능한 범위 먼저 반환한다. 총감독 승인 전 main 병합 및 구현 금지.
