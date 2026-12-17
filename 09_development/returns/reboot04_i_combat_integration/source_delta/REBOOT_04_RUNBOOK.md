# REBOOT 04-I · 실행 및 재현

대형 단일 파일 FAR_LIGHT_REBOOT_04_INTEGRATED_DEV.html을 Chrome에서 연다. 타이틀에서 **개발 도구 → 연구 전투 · 04-I**를 열고 연구 조우·전열·이능·덱·지원·유물·시드를 선택한 다음 **연구 전투 시작**을 누른다. 확인창은 연구 자동 저장의 교체에만 적용된다. 기존 전술 전투 검증도 같은 단말기를 쓴다.

- 첫 확인은 BC5-L04, 2인, 근력, 확장 전투 덱, 시드 241202가 적합하다. 숨 고르기 후 열상 카드와 적을 선택하고 턴을 끝낸다. 수동 저장은 메뉴에서 한다.
- BC5-Q01에서 턴 종료 후 필수 흉조를 선택한다. BC6-H02의 A·B·C는 본체와 별도 대상으로 선택할 수 있다. BC6-L02는 권속을 공격한다.
- 동료 3명과 지원을 보려면 4인, 보든 · 리샤 · 백하 순, 루이 지원을 선택한다. 주인공은 기존 프롤로그 등록 정보가 없으면 초상 칸이 빈다. 확장 덱의 익명 검증 동료도 마찬가지다.
- 연구 모드는 기존 저장과 키가 다르다. 메뉴에서 내보낸 파일은 같은 종류의 전투에서만 가져온다. 과거 EN-11 시험실 자동 저장은 이전하지 않는다. 브라우저별 file 저장 영역이 다를 수 있다.

## 개발 환경
Windows, Node 24.22.3, Python 3.13.9, jsdom 26.1.0, playwright-core 1.55.0, Chrome 158.0.8127.108을 사용했다. 전체 ZIP을 풀고 far-light-reboot04에서 실행한다. CHROME으로 실행 파일 경로를 바꿀 수 있다. PowerShell에서는 python3 대신 설치된 Python 실행 파일을 지정할 수 있다.

    npm install --no-save --package-lock=false jsdom@26.1.0 playwright-core@1.55.0 pngjs@7.0.0
    python3 -B scripts/reboot04-build.py --offline ../FAR_LIGHT_REBOOT_04_INTEGRATED_DEV.html
    node --test --test-reporter=tap tests/*.test.cjs
    python3 -m http.server 8080 --bind 127.0.0.1 --directory dist

웹 진입 주소는 http://127.0.0.1:8080/reboot04.html 이다. 빌드에 EN-11 시험실 생성기를 추가로 실행할 필요가 없다. 통합 진입점의 생성 원본은 scripts/reboot04-build.py이며 공통 엔진 변경은 scripts/en11_patch.py를 거친다. 기존 EN-11 비교 파일은 이 페이지에서 불러오지 않는다.

## 별도 검수
PowerShell에서 검수 결과용 빈 폴더를 준비한다. extra에 한해 기존 EN11_DEVELOPMENT_SOURCE.zip을 별도 폴더에 풀고 OLD를 그 안의 far-light-reboot04로 설정한다.

    $env:OUT = (New-Item -ItemType Directory ../ri-proof).FullName
    New-Item -ItemType Directory "$env:OUT/events"
    python3 -B tests/ri-http_check.py mobile zoom input visual sweep web
    node tests/ri-browser.cjs offline ../FAR_LIGHT_REBOOT_04_INTEGRATED_DEV.html
    node tests/integrated-capacity.cjs "$env:OUT/events" check
    node tests/integrated-risks.cjs "$env:OUT/events" check
    $env:OLD = (Resolve-Path ../en11-source).Path
    python3 -B tests/ri-http_check.py extra

ri-input은 재생 커서와 별도 저장, ri-extra는 비교와 주입 경계, ri-visual은 다단 카드 주입을 포함한다. 브라우저 테스트는 새 프로필을 쓴다. 저장 덮어쓰기 확인창 자동 수락은 이 테스트 프로필에서만 한다. 화면 캡처와 로그는 OUT에 남긴다. 200%는 CSS 확대다. 웹은 127.0.0.1 임시 포트에서만 검사한다.

## 출처와 라이선스
기존 원본 및 개발 콘텐츠의 권리는 원권리자에게 있다. 시험용 자료를 공개 배포하는 권한은 포함하지 않는다. 폰트 TTF 7개와 OFL 4개를 기존 소스 및 오프라인 삽입 절차로 보존했다. ENEMY 원본은 별도 보관하며 320px 텍스처와 합성 4개를 포함한다. 원본·파생 경로 및 해시는 검토 자료에서 조회한다. JS 패키지 의존성은 각 배포본의 라이선스를 따른다. 기존 실행 설명은 REBOOT_04_LEGACY_RUNBOOK.md에 보관했다.
