# REBOOT 03.2 — TYPOGRAPHY & PLANET INTRODUCTION
FAR LIGHT MONITOR v1.2 · 총감독 승인 구현 지시서의 재구성 보존본

## 기반 및 권한
V11 SOURCE SHA256 3795c785591ae3ab71958954d57b024ee5ebb92b697d3127e0aadec44835b132, HTML df4378925a7e46e23e1c8c81cbf6c2046ebe78fd022a14e97e37a2af0aa7b679, master v1.2 55a6a842ffa425d42e29157b9c89626b64b5df45be459cd3b8cfa9db34d15d27. 원본 prologue.approved.json SHA c7ab74f92c64cee9b330c6ec831aaac6351953fb51b49d752f9ebef14083da1e; monitor-v1.1.json SHA 4018c68876e11af22ff8d0e479930c9c74df41366ff2d1a1c70d3a7b6e2cbd50. 208개 소스 기반 독립 복사. Codex 기술만; 승인 원문/원본·타이틀·레거시 보존. 4단계 및 배포 금지.

## 타이포그래피
공식 https://github.com/orioncactus/pretendard Pretendard Variable WOFF2, 배포 버전/출처/파일명/크기/SHA256/라이선스 전문 기록. SIL OFL 확인. 웹 로컬+단일 HTML 동일 폰트 내장, 빌더 수정, 인터넷 차단 실 로딩 검증, 한글/영문/숫자/한자/사용자 입력 이름 글리프 유지. 임의 서체 대체 금지. 내부 모니터, 이름 입력, 메뉴/저장/환경/탐사 등 적용; 타이틀 본체와 4메뉴/브랜드·영문 장식 및 모노스페이스 슬롯 번호, 레거시/1·2단계 보존. 제목30–38px/700(기준34), 소제목20–24/650, 본문·NPC대사17–18/400(기준18), NPC이름18/650, 시스템·정보15–16/500, 선택지17–19/600(기준18), 메뉴18/650, 번호10/500, 영문 장식10–12/500 기존 계열. 본문 줄높이1.8–1.9, 문단1em, 버튼1.25. 과다 자간/발광/픽셀폰트 금지.

## 버튼·UI
기존 5×3, 슬롯1 진행 또는 첫 선택지, 15 메뉴, 나머지 행동/빈 슬롯. 기존 비대칭 padding 14px 5px 4px 제거; 번호 absolute 좌상단 약6px 여백, 문구 전체 영역 정확 중앙(가로/세로 각 2 CSS px 이내 목표), 대칭 패딩, grid/flex, 상태 전환 시 위치 고정. 높이48~63px 기본, 최소48. 긴 문구 기본2줄, 좁으면 추가 줄/행높이 조정, 말줄임/축약/겹침/클리핑 금지. 모바일 짧은14–16px, 긴12–14px 목표. 동일 행 높이 일치. 비활성 식별 가능, 빈 버튼 생성 금지. 기존 키/터치/IME/ESC/모달·설정·광원 FX01~08·색상·타이틀 보존. 본문 스크롤/하단 고정 분리.

## 행성 원고
전문: `03_content/approved/monitor_v1.2/PLANET_SCRIPTS_APPROVED.md` (총감독 승인). 기존 origin의 표시용 신규 분기 P-01 → 후보 luana/havenridge/qinghe → P-02A/B/C(각 독백 및 패널 같은 화면, 본문 스크롤) → 1 이곳이 맞다. 확정, 2 다른 행성을 떠올린다. 선택 목록으로 직접 복귀(앞 독백 재읽기 없음) → P-03 공통 → 1 함선 밖으로 나간다. → 기존 `reboot.prologue.{luana,havenridge,qinghe}.arrival`. 구 선택명령의 확정 의미 유지. 임시 후보는 확정 아님. 후보 재선택 자유, 시간/재화/등록/지급 부작용 없음, 확정 후 불변. 등록 시 150 Cr 1회. 이름/종족/기억/등록관/신분/능력/시설 등 기존 승인 원고 유지. 원고 문장·문단·구두점·한자·선택지 그대로. 패널 bg #17283A, border #526C88, 분류 #83AEC9, 행성명 #D7BD8A, 정보 #E8E2D5, padding12–16px. 국가명 생략 금지. 패널은 서사 정보이며 신규 탐사·자원·적·난이도·영입 보너스 구현 금지; 지도/이미지 추가 금지.
| 원고 ID | 엔진 후보 ID | 행성/항성계/국가/거점/등록관 |
|---|---|---|
| P-02A | luana / dev-planet-a | 루아나 / 나르베리아 / 스툴루손 왕국 / 피리나 / linea 리네아 벨로엔 |
| P-02B | havenridge / dev-planet-b | 헤이븐리지 / 오리언 / 리빌 자유 민주주의 공화국 / 브리지포트 / aaron 에런 밀러 |
| P-02C | qinghe / dev-planet-c | 칭허 / 닝싱 / 귀 황국 / 청운성 / xiaoyan 백소연 |
개발용 ID 플레이어에게 비노출. 권장 scene IDs `reboot.prologue.origin.preview.{luana,havenridge,qinghe}`, `.origin.confirmed`; P-01 별도 ID 가능. 원본 32장면 및 monitor-v1.1.json 바이트 보존, 별도 `dist/far-light/monitor-v1.2.json` overlay, builder/engine/app/css 갱신. 실제 구현 ID는 Codex 결정 가능하나 의미/원고/기존 저장 불변.

## 저장
schema2, campaign akasha-adventure, profile far-light, formal key akasha-adventure-v1-formal, 수동 -slot-1~10, 기존 akasha-adventure-v1/개발 akasha-adventure-v1-stage03-test 격리. 32768 UTF-8 bytes. 기존 결정적 이력 재생/검증 유지. 구 행성 선택명령은 확정 의미 유지하고 신규 preview/confirm/reselect 명령 구별. 확정 후 v1.0/v1.1 저장은 기존 페이지에서 그대로 복원, P-03/선택 강제 없음. 확정 전 구 페이지 안전 복원 후 신규 선택 연결. 새 P-01 각 페이지, 후보 3종, 재선택, 확정/P-03/arrival 저장 복원. 200회 이상 재선택 시험, 이력 무한 증가 방지, 후보 잔류 금지. lockedSeen/seen, 기존 자산·설정·위치 보존. 검증 무력화 금지.

## 검수 및 제출
FONT-01~07 실제 공식 폰트/동일 바이트/라이선스·해시/크기·굵기/문자/차단 오프라인/타이틀. UI-01~09 중앙/번호/확대/긴 문구/슬롯/상태/FX/reduced-motion/스크롤. PL-01~11 P01, 각 후보 3종, 소속/항성계/거점, 임시·확정, 재선택, P03, 도입 연결, 기존 원고, 모바일. SV-01~10 V10/V11/확정전후/미리보기/P03/반복/150Cr/시설/손상·프로필/슬롯·JSON. RG-01~10 해시, 기존372, 신규 테스트, 300조합, 3000지도, dev 기능, 레거시, 타이틀 픽셀/해시, 웹/오프라인/터치, 콘솔/외부요청. 1920×1080,1672×941,1250×880,680×500,390×844,320×480,836×470 DPR2; 실제 확대와 에뮬레이션 구분. DOM+육안 버튼 정렬. 실패/미실행 명시. 폰트 실제 적용 및 한자 확인. 동일 크기 v1.1/v1.2 전후 캡처(훈련실, 함선, 진행/복귀/메뉴/비활성/긴 버튼), 행성 P01/P02 3종/P03/재선택/기존 3 arrival, 이름·종족·NPC·프롤로그·타이틀·메뉴, 모바일 각 행성 및 긴 선택지. 스크롤 상하 캡처. 실제 화면 최소22초 GIF.
반환: AKASHA_REBOOT_03_2_SOURCE_MONITOR_V12.zip, FAR_LIGHT_REBOOT_03_2_MONITOR_V12_DEVELOPMENT.html, AKASHA_REBOOT_03_2_IMPLEMENTATION_REPORT_MONITOR_V12.md, FAR_LIGHT_MONITOR_V12_SCREENSHOTS.zip, FAR_LIGHT_MONITOR_V12_BROWSER.txt, FAR_LIGHT_MONITOR_V12_REGRESSION.txt, FAR_LIGHT_MONITOR_V12_INTEGRITY.json, FAR_LIGHT_MONITOR_V12_ANIMATION_PREVIEW.gif. 보고: 기준/폰트/구현/정렬/원고/상태/저장/파일/검사/차이/미결/재현. 총감독 실제 검수 전 배포 및 D 착수 금지. 이 문서는 이전 상세 지시서의 핵심 계약 재구성본이며 창작 원고는 별도 파일에 전문 보존.
