# REBOOT 04-G · G6 자산·음향·표현 최종 통합 명세 v0.1
《먼빛의 항로 — FAR LIGHT》 · 2026-12-02 KST

**상태:** G6-D01 A / G6-D02 A 및 적 포트레잇 공간 직접 지시 확정. 본 통합 명세와 G6 검수 계획의 최종 채택은 총감독 승인 대기. 게임 구현·런타임·실제 배포 NOT_RUN.

## 1. 기준과 권한

기준 main `d0f549fc76ae2ac3e81c6b6d180485202750ade4` (PR #11 MERGED, 검토 head `d8823d81dab0d825e6f997a8e87b14ddd8f37a78`, 이전 main `cc3d1f33852f5ef465e5a4808df97cb2eab4e596`). 최신 실행은 REBOOT 03.2 MONITOR v1.2, 소스 ZIP SHA-256 `d947ed0d5b416e71d350782c94954226024428e245157f2bd9a0a0cdd0df9f32`. 총감독 최종 승인, ChatGPT 기획·명세, Codex 기술 설계·관리·구현·검수. G1~G5 승인 및 기존 E/F/R/04-B/C/D의 유효 조항 유지. 직접 승인 파일 `REBOOT_04_G_G6_D01_D02_ENEMY_PORTRAIT_APPROVED_V01.md` §1~3이 본 명세의 변경 근거. Codex 반환표는 정적 기술 참조이며 기존 승인 원문을 대체하지 않는다. 일부 대화 요약 상태에서 직접 파일과 고정 원문 재조회; 실물의 독립 재감사 아님.

## 2. 자산 정적 대조와 적용 기준

| 분류 | 확인 범위 | 현행 적용·남은 일 |
|---|---|---|
| 카드 | 299 유효 PNG / 584 판본. 기본285×2, 생성2, 일반교란8, 오염교란4 | 유효 해시·PNG 1024 RGBA·알파 299 일치, 기본/강화 285쌍 공유, 단일14. 원본286 적합/13 ART-04 FAIL, 승인 보정13 적합. 원본과 보정본 각각 보존. 974432bc5c30bc91eb771f356ace435944cb3ea1 참조 커밋 및 로컬; 현재 main 카드 PNG 경로 없음. |
| 유물 | 109 PNG / 145 효과 | v0.4 승인 레지스트리·main·Relic.zip·로컬 폴더 일치. 41,203,135바이트, 개인89/공유20, 중복·누락0. 구40 자동 승계 금지. |
| 동료 포트레잇 | 제출130, 중복4, 고유126 | 활성65표정/124프레임(59쌍+6 single), 호환 curious 1쌍/2프레임. 전체 로컬 SHA 일치, main 동일 바이트42. G4 미확보84 전부 해소; 저장소 등록 및 실재생 별도. |
| 동료 UI | 원본7 | 로컬 SHA-256/Git blob/1024 RGBA/alpha0~255 일치. 예정 main 경로0, 등록·배포 후속. |
| 기타 | 인벤토리68행 | 역사 매니페스트10, 구 정지42, MONITOR 배포11, 후보/확인 항목5. 행의 중복 역할 허용; 고유 파일 총수로 오해 금지. |

위 주요 네 분류 541개는 분류별 검수 건수의 합이며 전체 게임 자산의 고유 파일 수가 아니다. 확인 근거는 G6_ASSET_STATIC_VALIDATION_V01.json 및 매핑 CSV. 원본 Relic.zip SHA-256 `c4105a48ddf605597a01a039789b41ad391b18d935699910c0fde65077db025f`. E5 감사 ZIP SHA-256 `a986eab392216d0ec532bab0125b4787ecf2f548fbb9dad58b0f3c4e64c05a8e`는 감사 자료이며 원본 PNG 패키지 아님.

### 2.1 카드 및 유물

카드 원본/보정/effective_path/ART KEY/소유자·정의·판본·규칙 세트·ID를 구별한다. 128 기존 규칙 세트 ID쌍, 충돌17, 동료169+생성2의 미지정 ID171 및 패시브24 미확인을 유지. 검색 키·표시 이름·파일명을 정식 엔진 ID로 승격하지 않는다. 오염 전하는 불안정한 전하 별칭, 아트 및 정의 공유. G2/G5 승인 비용·자격·선택 원문 유지. ART-04 원본 실패 삭제 금지; 보정본 적용은 04-C 최종 승인에 따라 승인 완료로 기록. 희귀도·강화명+초록·조건 충족 노란색 및 선택 강조는 G5 유지. 유물 v0.4의 109종만 신규 도감, 개인/공유·소유자·발견·밴·지참·획득 자격 분리. 동일 명칭이나 이미지로 효과를 추정하지 않는다.

### 2.2 동료 원본과 통신

E5 294 REMOTE 원고는 본문·ID·화자·조건·트리거 변경 없이 표정36 변경/258 유지. 루이18/루벨리아2/보든6/시리우스3/리샤2/백하5 변경. 루이 curious15 대사 재배치, eureka3. 호환 curious2 파일/ID는 보존하되 신규 일반 통신 후보로 부활시키지 않는다. 감사 60쌍 52 PASS/8 REVIEW_REQUIRED 역사 유지; 루이6쌍 동시 눈 변화, 루벨리아/시리우스 Wound 각1쌍은 정지 차이 확인. 실제 눈 깜박임은 NOT_RUN. 기존 정지42와의 감사 비교 41 동일/1 Open 교체와 현행 42 바이트 일치 집계는 기준이 다르다. 실제 확보된 84+7은 재첨부 요청하지 않는다. G-OPEN-17 FIELD 승인 전문은 미확인: 승인 원고가 있을 때만 연결하며 REMOTE 원고를 전열 발화로 변용 금지. OP11 차용 전용 발화 생략·사실 로그 및 다른 적격 E4 통신 유지.

동료 위젯 공식 파일 역할: 루이 전투모드/지원모드, 루벨리아 오닉스/페블스, 리샤 끈기, 백하 청명검/소드캐리어. `06_art_ui/COMPANION_UI_REFERENCES_V01.md`의 정확한 파일명·SHA와 G6_COMPANION_UI_ASSET_MAPPING_V01.csv 대조. 백하 한 파일을 3슬롯과 배치 표식 재사용, 보든/시리우스 기능형 심볼 유지. 원본 색·형태·비율 보존, 읽기 전용 기믹 표시와 실제 엔진 명령 구분. 주인공 Pained/Wound 원본은 미확인, F4 기존 상태 프레임/텍스트로 표시. 승인되지 않은 새 이미지·대사 제작 금지.

## 3. 적 포트레잇 추가 직접 지시 (G6-ENEMY-PORTRAIT)

**확정 요구사항:** 적 UI에는 총감독이 제작 중인 1024×1024 포트레잇 원본을 수용할 표시 공간이 있어야 한다. 피격 및 특정 전투 기믹의 이미지 전환은 연구 중이며 본 승인으로 세부 판정·타이밍·최종 원본이 확정된 것은 아니다.

기술 설계·실측 지침 (세부 제안): 적 인스턴스별 정사각 비율 표시 영역, 비율 보존 축소, 동일 패널 및 히트 영역 유지. 1024px는 원본 이미지 해상도이며 CSS 표시 크기가 아니다. PC/320 CSS px 및 확대 환경에서 적 이름·HP·방어도·상태·공개 행동 예고·선택 강조·중립 드롭·손패 접근을 유지. 여러 적·긴 이름·소환·KO·대상 변경 시에도 실제 개체 ID에 연결. 단일 대상 드래그/공용 중립 드롭은 G5-D01 B 유지. 장식 레이어와 포인터 판정 분리. 자산 미제공 시 자리 확보와 기존 승인 프레임/숫자/텍스트로 기능 유지. 임시 이미지를 정식 자산으로 간주하지 않는다.

기본/피격/고유 기믹 등의 확장 참조 구조를 제공하되 각 적의 지원 상태 목록·선택 조건·우선순위·지속 시간·복귀·연속 타격·KO/부활·동시 사건·재생 스킵의 구체 이미지 전환 규칙은 총감독 연구 결과와 신규 승인 원문이 필요하다. 아군 F4 Pained/Wound 임계값·0.5초·깜박임 정책을 적에게 자동 전용하지 않는다. 표현용 이벤트는 이미 확정된 엔진 사건의 실제 공격자/대상/효과/공개 결과를 읽으며 판정·RNG·소비를 변경하지 않는다. G6-REQ-02의 적 부분은 `DIRECTOR_IN_PRODUCTION / RULES_PENDING`로 최신 상태를 추적하고 역사적 미확인 행을 보존한다. 원본 도착 시 파일명/해시/대상 적 정의/상태/승인 근거/버전/배포 경로를 대조. G5의 화면·입력 및 G8의 구현 요구에 본 공간을 오버레이로 연결한다. G7은 표현 상태와 커서의 복원 인터페이스만 검토; 아직 없는 적 전환 규칙을 저장 정책으로 확정하지 않는다.

## 4. 음향·서체·전투 표현 확정 범위

### 4.1 G6-D01 A

신규 실제 음원 채택 보류. 승인 REMOTE/FIELD/SYSTEM/STORY 4채널, 타이핑, 파형, 표정, 전문·설정 계약을 유지하고 승인 파일이 없으면 무음으로 동일 정보와 기능을 제공한다. 채널별 짧은 효과음·발음 가능한 2~3문자마다 예약, 공백/구두점 제외, 즉시 출력·교체·이탈·설정 변경 시 예약 취소. 기본38ms/글자, 문장부호 지연; 65/38/18/0ms 및 음량40%는 목업·실측값으로 구분. 일반 대화 출력 중 진행은 전문 완성 후 다음 입력에서 다음 대사, OPERATION은 비차단·새 통신 즉시 교체·미출력 큐 없음. 실제 음원 후보·청취·라이선스·개별 음색은 별도 승인, 미승인 음원 다운로드·생성·배포 금지. 구 MONITOR의 222 ZIP 멤버 및 49 dist 텍스트 조사에서 실제 음원/재생 연결 미확인; 기존 실행 변경 없음.

### 4.2 승인 서체4종

Chakra Petch 전술 숫자/영문(피해700), IBM Plex Sans KR 일반 UI·대사400/이름600, D2Coding 로그/시스템, Noto Serif KR 장 제목600/독백500. 기존 Pretendard/SUIT/Oxanium은 역사적 배포. 공식 상류의 OFL 근거 확인과 실제 배포 파일/라이선스 고정은 별개. 현재 고정0/4. Noto Windows non-release 후보는 승인 배포 파일로 승격 금지. 공식 릴리스/커밋·원본 파일·버전·SHA-256·저작권 및 해당 라이선스 전문·예약 글꼴명/수정 조건을 함께 고정. 네트워크 의존 없이 배포, 필요한 굵기와 실제 한글·한자(白河·淸明劍)·기호 ±×+−→… 글리프 및 혼합 폴백·줄바꿈·가독성·용량·로드 시간 실측. 별도 서체 디자인 재승인은 불필요하나 공식 파일 선택·라이선스 검증은 미완료. 폰트 파일 자체는 본 전달 ZIP에 포함하지 않는다.

### 4.3 G6-D02 A / F4·F5·TFX

승인 기본 수치·프레임·전술 로그·광원 및 순차 행동 표현 우선. TFX-01~12: 작전 진입 0.7~1.0초, 포트레잇 스윕8초, 선택 AGENT 금빛5~6초, 대상 점등 약0.2초, 피해0.35초, 방어0.3초, 회복0.5초, 기믹0.25~0.5초, KO0.7초, 통신0.6초, 턴0.35초, 결과0.8초. 적 강조0.2초·간략 피해0.1초는 제안/테스트값. 기존 실제 카드/적 공격 결과 및 필수 반응을 시간순 표시; 공개 시점 정보만, 숨은 결과 선공개 금지. 1×/2×/간략/현재 적 턴 건너뛰기 결과 동일, 재생 중 충돌 입력 차단, 완료/동기화 후 입력 재개. 공격자→실제 대상→개별 타격/반응→결과 표현 접점 유지. 볼트는 루이 귀속, 별도 AGENT 슬롯 없음. 화염·투사체·참격·방어·회복 공용 VFX 파일 미선정; 추후 후보별 권리와 적용 승인. 기본 표현을 별도 VFX 없다는 이유로 제거하지 않는다.

아군 포트레잇 F4: KO > Pained > Wound > 기본/현재. Pained 생존 실제 공격·간접 HP 피해에서 0.5초(2배속0.25초), 새 사건 갱신, 완막/체력 소모/최대HP 초과 제거 제외. Single/no blink. Wound 생존 HP×4≤유효 최대 HP, 변화 즉시 재평가. KO 즉시 우선, 회색조·SIGNAL LOST, 깜박임 정지. OPERATION 독립, E4 KO/중상 통신은 전투 결과 시점. E5 Open 초기화, 독립 3~7초/Closed130ms, 화면 전환 예약 제거, 미제공 Closed 정지; 의도된 눈감기 구별. 표현 전용 난수는 탐사·전투·보상·통신 난수와 분리. UI 표현을 끄더라도 정보·효과·RNG·정산 불변.

## 5. 배포 및 저장 접점 (기술 설계)

원본·참조 위치와 실제 배포 경로 분리. Codex 경로 제안 `assets/cards/<SHA256>.png`, `assets/relics/<ID>.png`, `assets/portraits/<id>/<표정>/<프레임>.png`, `assets/widgets/<id>/<SHA256>.png`는 확정 스키마 아님. 원본 한글 파일명 보존; NFC/대소문자/인코딩 충돌, URL·MIME·디코딩·alpha·오프라인 내장·누락·중복·용량 검증. 승인 실물 확보와 저장소 등록 및 배포는 별도 상태. 로컬 인수인계 원본을 변경하거나 사용자에게 재첨부 요구하지 않는다. 승인 이미지 원본 등록 계획은 후속 Codex/총감독 승인 범위에 포함; 본 명세 자체는 바이너리 업로드 승인 아님.

G1-D06 확정 상태/재생 커서 분리, 마지막 완료 사건 다음부터 재생, 임의 반응 중 저장 금지. 통신 전문 실제 채택/반복 방지 기록은 현재 탐사 및 귀환 정산 완료 확정까지, 복원 전문 표시 및 새 발화/RNG 금지. G4-D02 이전 저장 소급 삭제 금지. 화면 타이머·사운드 예약·고스트·미확정 선택과 실제 엔진 상태 구분. 깜박임/타이핑 속도/음량·끄기/파형/연출 설정과 저장 오류·복원은 G7. 적 이미지 상태는 추가 승인 후 연결하며 현재는 확장 인터페이스·자리 검수만.

## 6. 채택 요청 검수 (모두 NOT_RUN)

G6-PLAN-01~08은 Codex 원문 전체 유지: 01 카드/ART/오프라인, 02 유물/도감/경로, 03 126프레임·294대사·실깜박임, 04 위젯10/원본7·미제공 fallback, 05 폰트4종·라이선스·320px·200%, 06 E4/E5/F4·메시지/설정/타이머·무음 동일성, 07 F5/TFX 및 재생 모드 결과 동일성, 08 G5 B안/SEL/DRAG/320px 충돌. G6-D01/D02 A에서 미선정 실제 음향/VFX의 재생 항목은 조건부 NOT_RUN, 기본 표현은 검수 대상. 기존 G1 152, G2-T01~10, G3-PLAN-01~08, G4-PLAN-01~06, G5-T01~08 및 G5-T02-B01~03/G5-T07-B01, SEL-T01~10, DRAG-T01~07, D/E/F/R 및 이전 공식 검수 모두 보존.

추가 지시 보충 계획(본 통합 채택 대상, 새 검수 ID 제안):
- G6-ENEMY-T01: 1024×1024 테스트용 형상 또는 승인 제공 원본으로 적별 정사각 비율·여러 적·320 CSS px·200%·긴 이름·정보 접근 확인. 테스트 형상은 정식 자산 아님.
- G6-ENEMY-T02: 동일 적 개체의 표현 변경/미제공/로드 실패에 패널·히트 영역·클릭·단일 드롭·중립 드롭 유지. 소비/카운터/RNG 변화 없음.
- G6-ENEMY-T03: 피격/고유 기믹의 확정 사건과 표현 확장 연결점·재생 모드/저장 커서 경계 확인. 실제 이미지 상태 전환 정책 시험은 총감독 별도 승인 후; 아군 규칙 자동 전용 금지.

## 7. 미결·이관 및 완료 기준

G6-DEC-01/02 정책 A 확정, 음원/VFX 파일 채택 자체는 후속. G6-RES-01 원본 위치 해소; 등록·배포·실재생 후속. G6-REQ-01 공식 서체 파일과 라이선스, G6-REQ-02 주인공 미확인/적 제작 중, G6-REQ-03 FIELD G-OPEN-17 계속 추적. G6-TECH-01~03 등록/배포/실재생/UI 실측은 G8 구현 검수로, 04 저장은 G7. G6-COND-01(G5-COND-01/02, G-OPEN-02, G4-COND-01)은 실제 경합/원문 사례 때만 검토. G-OPEN 36개 추적 행 보존. ART-04 FAIL13/승인 보정13, 과거 REVIEW_REQUIRED8 및 고정 KB T04/T09/T12 실패, G5 blob 오기와 정정 근거 보존. G6는 승인 통합 기획 마감 대상이며 실제 실행 완료 아님. G7 → G8 → 총감독 별도 구현 승인 → Codex REBOOT 04 구현 → 05 → 06.

## 8. 고정 출처

아래는 기준 main의 Git blob 식별자. 기존 직접 승인 파일은 별도 로컬 SHA-256으로 고정한다. Codex는 전체 경로·실물·해시를 재검사한다.

| 경로 | Git blob |
|---|---|
| 09_development/returns/reboot04_g6/G6_TECHNICAL_REVIEW_V01.md | fcb410f188a68f151a2e2575e59069ad63ac3c0f |
| 09_development/returns/reboot04_g6/G6_ASSET_STATIC_VALIDATION_V01.json | 7f2bad5d7462d70b86cca683942ba79d0b24df9b |
| 09_development/returns/reboot04_g6/G6_CARD_ASSET_MAPPING_V01.csv | 6ba55ff07f372eb9aea542addc3c69eba340abb8 |
| 09_development/returns/reboot04_g6/G6_CARD_VARIANT_ASSET_MAPPING_V01.csv | d2e705bbae67c92f4170f3452e36b9fd7ea1952c |
| 09_development/returns/reboot04_g6/G6_RELIC_ASSET_MAPPING_V01.csv | e36d294d4424289c5bdc8c59ed334cdbe8bc2670 |
| 09_development/returns/reboot04_g6/G6_PORTRAIT_FRAME_MAPPING_V01.csv | 6017ebe1f0a38ea03be8f18c03e91675768a089d |
| 09_development/returns/reboot04_g6/G6_COMPANION_UI_ASSET_MAPPING_V01.csv | 3f9b8f8a3db1ee6679d070271aff8d69a0dc32b8 |
| 09_development/returns/reboot04_g6/G6_OTHER_ASSET_INVENTORY_V01.csv | 9af999eeb3a302c819d21186675f61f3ccde9421 |
| 09_development/returns/reboot04_g6/G6_FONT_AUDIO_LICENSE_MAPPING_V01.csv | 380fdc03147da30dd619e6090645c8e601b744e0 |
| 09_development/returns/reboot04_g6/G6_MISSING_ORIGINALS_V01.csv | 96bf5e5fe10aff6dff6c0b7e778bc7406f0a4f13 |
| 09_development/returns/reboot04_g6/G6_PRESENTATION_EVENT_CONTRACT_V01.md | 4c311cfa08331e9c80307064c4b343eb496b6b10 |
| 09_development/returns/reboot04_g6/G6_CONFLICTS_AND_OPEN_ITEMS_V01.csv | f6bfcbb8792cefe2390b2b57a89cb14438da7f94 |
| 09_development/returns/reboot04_g6/G6_VALIDATION_PLAN_V01.md | d309aea0d07defba80db987348c5ad9bd5a4287c |
| 09_development/returns/reboot04_g6/G6_CHATGPT_HANDOFF_V01.md | 4b558dda7ebf3bf55e480f5c3cffff646b29a411 |
| 07_approvals/REBOOT_04_C_ASSET_FINAL_APPROVED_V01.md | e207792f3edacd4179ae37fd163f521a822b96ec |
| 07_approvals/REBOOT_04_E_E5_PORTRAIT_ASSET_APPROVED_V01.md | ddd63d3864daa7b4f42b007985709c36f5194da3 |
| 07_approvals/REBOOT_04_E_E5_PRESENTATION_APPROVED_V01.md | 912892c7521698eec70fe40f384637977cdc3159 |
| 07_approvals/REBOOT_04_F_F4_KO_PORTRAIT_APPROVED_V01.md | 3fb840d9975d051f4b4e13936b10d8894dc8f6a1 |
| 07_approvals/REBOOT_04_F_F5_ENEMY_PRESENTATION_APPROVED_V01.md | af0a8f43a4b1c05683fb471964943875703cd03b |
| 07_approvals/REBOOT_04_CONSISTENCY_AUDIT_APPROVED_V01.md | cd285c03fe21feecfa87c34db700dbcf92f577a6 |
| 06_art_ui/COMPANION_UI_REFERENCES_V01.md | f528bafb66caab8b85abcbc170d81c7ae400552f |
| 08_roadmap/REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv | 843821a8c912e1f02ddcfd5c24eae8db9bdca087 |
| 07_approvals/REBOOT_04_G_G5_FINAL_INTEGRATION_APPROVED_V01.md | 4319f08bacce3fab3ffc11afae34b500eece0720 |
| 07_approvals/REBOOT_04_G_G1_D06_RNG_SAVE_APPROVED_V01.md | 0047e759aa2a1bd380a9c5f7a2004b812e491317 |
| 07_approvals/REBOOT_04_G_G4_D01_D02_APPROVED_V01.md | 82df746c8cd66c5fa6e9bc91f8057a447a6ef1e9 |

등록 예정 `08_roadmap/REBOOT_04_G_G6_ASSET_AUDIO_PRESENTATION_INTEGRATION_DRAFT_V01.md`; 직접 승인 및 별도 최종 승인서는 `07_approvals/`. 총감독 최종 채택과 G7 분석 승인 후 KB 등록, PR 반환. 본 문서는 게임 코드/자산/KB 수정 없이 작성되었다.
