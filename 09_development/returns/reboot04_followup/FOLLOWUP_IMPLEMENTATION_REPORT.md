# REBOOT 04 후속 실제 구현·검수

2026-12-02 KST · FB-R04-01~04 · 제1차 PR #14 후속 · 개발 후보

- 적을 중앙 상단에 두고 AGENT 2×2와 독립 OPERATOR, 고정 OPERATION, 컴팩트 전술 로그와 전체 기록을 배치했다. 모바일에서 후열을 AGENT 아래로 옮기고 손패 영역만 ANALYSIS로 전환한다.
- 카드 조회와 발동을 분리했다. 사용 불가 카드도 전문과 사유를 읽을 수 있다. 별도 드롭 상자를 제거했다. 수동 지정 없는 카드의 패널 드롭은 실제 효과 대상을 변경하지 않는다. 실제 드래그의 적격·현재 위치·ANALYSIS 갱신을 확인했다.
- 공용 카드 24종·48판본 및 1~4명·복수 적 편성, 되감기 CARD 선행, 루이 발동 지원과 승인 통신, S05/S06 거래 포트를 연결했다. 전체 카드·유물·지원·기믹·다층 정산은 미완료다.
- 1024×1024 적 원본 공간을 유지했다. 설명용 예시와 미승인 전환을 제외했고 FB05~08은 기획 목록에만 등록했다.

## 검수

Node 269건 PASS. Chrome 158.0.8127.37 웹·320 CSS px 모바일·오프라인 PASS. G6-PLAN-05는 4종 공식 서체·굵기·글리프, 200% 확대, TTF7/OFL4 및 외부망 0건 확인으로 현 개발 후보 PASS. 보충 검수 12종은 PASS 3·PARTIAL 8·BLOCKED 1이며 기존 803행과 이전 상태를 보존했다. [보충 검수](FB_SUPPLEMENTARY_RESULTS.csv) · [공식 대응표](OFFICIAL_ACCEPTANCE_FOLLOWUP.csv) · [화면 증빙 색인](SCREEN_EVIDENCE_MANIFEST.json)

확장 개발 조우 32시드에서 제1차 방식의 한도 초과를 재현했다. 개발 전투 로그를 잘라내지 않고 상태 전체를 필요할 때만 무손실 압축한다. 64시드(기존/확장)에서 일반 JSON 최대 163,542바이트, 실제 저장 최대 32,046바이트 및 동등 복원을 확인했다. 기존 32,768바이트 한도·구 형식·키·실제 사용자 저장 보호. 전체 다층·정산까지의 최대 상태는 미실측. [저장 실측](SAVE_CAPACITY_FOLLOWUP.json)

**W11은 BLOCKED**다. [W01~W11 실제 결과](WORKSTREAM_FOLLOWUP.csv)

| 파일 | SHA-256 |
|---|---|
| FAR_LIGHT_REBOOT_04_FOLLOWUP_DEVELOPMENT.html | 9d65835817d462b285f2461bda06e17a08ca3476e5e3104878beb8193117f38b |
| AKASHA_REBOOT_04_FOLLOWUP_SOURCE.zip | d71febd29f42ed0149985f7fc7cd7caeff4a558a56036b476544a8424f2231e4 |

웹 진입점 dist/reboot04.html. 승인 원문, MONITOR 222개 파일과 제1차 원본 ZIP/HTML을 보호했다. 신규 PR의 main 병합·릴리스·05 착수는 별도 승인이다. [변경·무결성](INTEGRITY.json)
