# REBOOT 04-G · G7 저장 용량과 구 캠페인 호환 검토

## 실제 비교

| 기준 | 쓰기/가져오기 검사 | 유효 범위 |
|---|---|---|
| Stage1/2 개발 캠페인 | `adventure-save.js` L3–27. 읽을 때 `raw.length` 32,768 UTF-16 코드 단위, `encode` 자체 길이 검사 없음. Stage2 당시 파일 입력 바이트 제한은 명세에 별도 기록 | `akasha-adventure-v1` 자동 및 수동 1~10, envelope 1→2. Stage1 종족을 사용자가 고르는 구 환경 전환. |
| Stage03 원 명세 | 32,768 UTF-8 바이트 파일 입력과 32,768 JS 코드 단위 디코더 | `far-light`/스키마2 formal, 정식과 개발 시험 키 분리. |
| MONITOR v1.2 정식 | `far-app.js` L280–283 `file.size`, `far-story.js` L182–221 `TextEncoder`로 read/write 모두 **32,768 UTF-8 바이트**. 이력 최대130은 별도 검증 | 자동1·수동10, 잘못된 프로필/형식 거부. 수동 로드는 자동 저장을 즉시 덮어쓰지 않는다. 기존 자동을 교체하는 신규 진행·가져오기는 확인을 거친다. |
| MONITOR v1.2 전투 실험실 | `battle-next.js` L1577–1580, `battle-lab.js` L395–432의 별도 **2,000,000 UTF-16 코드 단위** 검사. 개발 wrapper의 최초 JSON parse는 L415 | 실험실의 별도 보호 수치. 정식 저장 한도나 새 캠페인 허용 크기로 채택하지 않는다. |

[Stage2](../../../03_systems/original/stage02_docs/adventure/STAGE02_SAVE_SPEC.md) · [Stage03](../reboot03/STAGE03_SAVE_SPEC.md) · [MONITOR v1.2 반환](../reboot03_2/AKASHA_REBOOT_03_2_IMPLEMENTATION_REPORT_MONITOR_V12.md)

## 정적 측정과 용량 전망

기준 ZIP에서 공식 구 fixture `tests/fixtures/far-pre-v12-saves.json` 260개 raw 문자열을 Python UTF-8 및 UTF-16LE로만 측정했다. 파일 SHA-256은 `c697bbf90111337084fb2dc2f3382ea23d1ef269b2f81dedccfefffa781e20cb`. 정식 프로필 `far-light` 260건이다. 개인 저장 또는 게임 엔진을 사용하지 않았다.

| 집계 | UTF-8 바이트 | JS UTF-16 코드 단위 |
|---|---:|---:|
| 최소 / 중앙 / P95(순위법) / 최대 | 189 / 1,657.5 / 4,081 / 4,373 | 189 / 1,657.5 / 4,081 / 4,373 |
| 260개 원시 문자열 합 | 516,305 | 516,305 |
| 최대 표본으로 11슬롯 가정 | 48,103 | 48,103 |

Stage03 별도 과거 표본은 300조합 완료 저장 최대 4,025 UTF-8 바이트, 지도 단독 1,611바이트다. 둘 다 통합 전투/통신 최대치 계산에는 사용할 수 없다. 17/21/25 격자 및 최대 25×25는 `far-explore.js` L3–7의 기존 개발 시드 규격이며 장기 상태 용량의 보증과 독립이다. [Stage03 보존 기록](../reboot03/STAGE03_SAVE_SPEC.md) · [공식 C04/C06](../../checkpoint/CODEX_ACCEPTANCE_TEST_SPEC.md)

동일 32,768 바이트를 11개로 채우면 JSON 본문 **360,448바이트(352 KiB)**다. 이것은 키·인덱스·마이그레이션 임시 복제·다른 앱 상태·브라우저 내부 저장 오버헤드 및 UTF-16 저장량을 제외한 합이다. 합계가 작아도 개별 32 KiB 입력 검사를 먼저 통과해야 한다.

- 합성 UTF-8 경계: JSON `{"text":"…"}`에서 ASCII 32,757개는 32,768바이트/32,768코드 단위, 다음 글자에서 32,769로 넘어간다. 한글 `한` 10,919개는 32,768바이트/10,930코드 단위이며 한 글자 더하면 32,771바이트다. 한자 보충평면 `𠀀` 8,189개는 32,767바이트/16,389코드 단위이고 1개를 더하면 32,771바이트/16,391단위다. 정확 32,768/32,769의 보충평면 혼합 케이스에는 32,767 표본에 ASCII 1/2자를 덧붙인다.
- 합성 부하 모델: 17/21/25 배열의 타일 ID·발견 절반·상태 배열 10,298바이트, 인스턴스 레코드 82개 7,513, 사건 160개 12,341, 한글 전문 60회 21,111, 합성 헤더81·대기183 및 JSON 키·구분자를 포함해 **51,591바이트 / 39,831코드 단위**다. 11개 동형이면 567,501바이트다. 합성 후보이며 유효 엔진 저장·최대치·권장 한도가 아니다. 수량과 데이터 길이의 곱으로 병목 어디서 생기는지 보여 준다. 보존 대상 통신과 미재생 사건을 임의 절단할 수 없다.

## 제안과 측정 계획

**슬롯 정책** 자동1·수동10을 유지한다. 기존 파일의 32,768 경계는 그대로 검증한다. 신규 통합 저장에서 유효한 게임 진행의 최대치를 승인 원문만으로 산정할 수 없으므로 새 숫자는 정하지 않는다. 첫 실측은 빈 덱·정상 초기·다층 최대 보행/발견·4 AGENT+OPERATOR·생성 편중·다중 반응/재생 대기·활성 필수 선택·장문 통신·마지막 정산을 조합한다. 슬롯 0/1/10을 포함한 11개와 동시 수동 내보내기, 다른 출처 데이터·백업 staging, 처리시간 P50/P95/max, 용량 초과·할당 거부·음영 접근·두 탭 interleave를 격리 브라우저에서 측정한다. 웹 HTTPS, 단일 HTML `file:`, 네트워크 차단, 터치와 저장 차단 옵션에서 각각 확인한다.

- **기존 localStorage** 단일 키 set의 실패 처리와 관측값 비교는 그대로 재현한다. 두 탭의 read/compare/write는 한 트랜잭션이 아니다. 저장소 명세의 quota는 환경 측정의 출발점이다. `file:` 동작은 환경 실측 대상으로 두고 JSON 입출력 회귀를 별도로 본다. [HTML Web Storage](https://html.spec.whatwg.org/multipage/webstorage.html) · [Storage Standard](https://storage.spec.whatwg.org/) · [localStorage와 file URL](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage)
- **새 슬롯 기술안** 동일한 JSON 손실 없는 슬롯 레코드를 먼저 실측한다. 여러 레코드 간 atomic commit과 경쟁 제어가 필요할 경우 새 캠페인만 IndexedDB의 같은 readwrite 트랜잭션에서 관측 revision과 레코드를 다루는 방안을 비교한다. 구 슬롯/키를 옮기지 않으며 파일/웹 상호 가져오기, quota/권한 실패와 재구축의 증거를 확보한다. [IndexedDB 트랜잭션 표준](https://www.w3.org/TR/IndexedDB-3/#transaction-construct)
- **실제 정책 변경의 판단** 지원 환경에서 승인 보존 상태가 손실 없이 맞지 않거나 구 파일 접근이 막힌 재현 사례가 있을 때만 선택과 영향을 상정한다. 용량 실패로 마지막 정상 슬롯을 잃지 않고 현재 메모리 상태와 사용자 내보내기 경로를 보존 가능한지 측정한다. Q18과 C06은 기술 실측 대기다. [Q18 원문](../../../07_approvals/OPEN_ITEMS.md) · [공식 C06](../../checkpoint/CODEX_ACCEPTANCE_TEST_SPEC.md)

실제 신규 게임/브라우저 파일, 11슬롯 할당량·시간, 레거시 로드 재현은 **NOT_RUN**이다.
