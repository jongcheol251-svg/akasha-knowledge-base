# EN-11 개발본 재현
압축 해제 후 far-light-reboot04 루트에서 실행한다. dist/en11.html이 시험실 입구다. 단일 HTML은 별도 파일로 바로 열린다. 시험실에서 조우와 편성, 시험 정책을 선택하고 전투를 시작한다. 기존 개발본으로 나갈 수 있다. 연구 저장은 별도 영역을 쓴다.

Windows · Node 24.22.3 · Python 3.13.9 · jsdom 26.1.0 · pngjs 7.0.0 · playwright-core 1.55.0 · Chrome 158.0.8127.108. 외부 의존성은 별도 설치한다. 반환 env-package.json과 env-pnpm-lock.yaml은 jsdom 환경이다. CHROME 환경변수로 브라우저 실행 파일을 지정할 수 있다.

    npm install --no-save --package-lock=false jsdom@26.1.0 pngjs@7.0.0 playwright-core@1.55.0
    python3 -B scripts/reboot04-build.py
    python3 -B scripts/en11-build.py ../FAR_LIGHT_REBOOT_04_EN11_DEVELOPMENT.html
    node --test --test-reporter=tap tests/*.test.cjs
    python3 -m http.server 8080 --bind 127.0.0.1 --directory dist

브라우저에서 http://127.0.0.1:8080/en11.html 을 연다. 별도 셸에서 아래 명령을 실행한다. 각 출력 폴더는 먼저 만든다. SHARDS와 SHARD를 비워 전체를 재현한다.

    node tests/en11-sample.cjs out full 241202
    node tests/en11-sample.cjs repeat2 seed2 241203
    node tests/en11-sample.cjs repeat3 seed3 241204
    node tests/en11-sample.cjs boundary quick 241202
    node tests/en11-browser.cjs http://127.0.0.1:8080/en11.html out http
    node tests/en11-browser.cjs ../FAR_LIGHT_REBOOT_04_EN11_DEVELOPMENT.html out offline

320px PNG 322장을 포함한다. 원본 ENEMY가 있을 때만 아래 명령으로 별도 폴더에 재생성하거나 검수한다. 변경분만 적용할 경우 textures의 내용을 dist/en11에 복사한 후 빌드한다.

    node scripts/en11-assets.cjs ../ENEMY textures out/EN11_TEXTURES.csv
    node tests/en11-visual.cjs ../ENEMY out

npm 배포 압축 파일의 SHA-256
- pngjs  c4b71873d48a692dd5eeb1dcb62185c7aafe40f2180c7cc7f30ec71e89a080be
- playwright-core  6b63fdf41725afb924880728d39cf560d770f785a861d18c15611e99dd3172bd

기준 엔진을 다시 생성하므로 공통 처리 수정은 scripts/en11_patch.py에서 한다. 시험실 데이터는 dist/js/en11-data.js에 고정했다.
