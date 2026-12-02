# FAR LIGHT · REBOOT 04 개발 실행본

## 오프라인

`FAR_LIGHT_REBOOT_04_DEVELOPMENT.html`을 압축 파일 밖에 꺼내 Chrome 또는 Edge에서 연다. 타이틀의 **개발 도구 → 전술 전투 검증**으로 들어간다. 새 개발 실행의 프롤로그와 전투는 기존 저장 키를 쓰지 않는다. 전투 화면의 메뉴에서 자동/수동 슬롯, JSON 내보내기·가져오기, 새 전투를 확인할 수 있다. 개발 검수용 고정 조우는 기본 및 강화 판본을 배치한다.

## 웹

전체 소스 ZIP을 푼 다음 `far-light-reboot04` 디렉터리에서 실행한다.

```powershell
py -3 -m http.server 8040 --bind 127.0.0.1 --directory dist
```

[웹 실행 주소](http://127.0.0.1:8040/reboot04.html)를 연다. Python이 `python`으로 설치된 환경에서는 위 명령의 `py -3`를 `python`으로 바꾼다. `dist/far-light.html`은 보존된 기존 실행 진입점이다. 기존 사용자 저장 보호 검수는 실제 브라우저 프로필 대신 별도 브라우저 컨텍스트와 제공 fixture를 사용했다.

## 재빌드 및 검수

```powershell
py -3 -B scripts/reboot04-build.py
node --test tests/reboot04.test.cjs
```

소스 ZIP에 고정 서체·라이선스와 승인 자산, 파생 카탈로그가 들어 있다. 별도로 다시 준비할 때는 `py -3 -B scripts/reboot04-stage.py --kb <KB 작업 경로> --project <AKASHA PROJECT 경로>`를 실행한다. 원본 바이트가 일치해야 추출·복사된다. `dist/reboot04/fonts`에는 OFL 전문이 포함되어 있고 단일 HTML에도 같은 전문이 들어 있다. 웹은 자체 배포 경로에서 서체를 불러오며 오프라인 HTML은 서체와 현재 실행 화면에 필요한 아트를 내장한다.

Chrome 브라우저 검증은 Playwright Core 1.56.1과 별도 브라우저 컨텍스트에서 수행했다. `REBOOT04_PLAYWRIGHT` 및 `REBOOT04_BROWSER`를 설정한 뒤 `node tests/reboot04-browser.cjs <증빙 디렉터리>`로 재실행할 수 있다. 전체 회귀의 DOM 묶음에는 기준 프로젝트와 같은 jsdom 26.1.0이 필요하다.

이 실행본은 G8 승인 규격으로 연결한 통합 개발 후보이다. 실제 구현 및 실행이 확인된 범위와 아직 연결하지 않은 요구사항은 KB 반환의 W01~W11 표와 검수 결과표에 명시되어 있다. 총감독의 최종 릴리스와 REBOOT 05 착수 승인은 별도다.
