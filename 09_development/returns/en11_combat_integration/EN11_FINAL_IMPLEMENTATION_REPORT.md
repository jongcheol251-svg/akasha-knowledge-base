# 먼빛의 항로 · EN-11 전투 통합 개발 후보
**종합 PARTIAL · 정식 배치 보류 · W11 BLOCKED**

FAR_LIGHT_REBOOT_04_EN11_DEVELOPMENT.html을 열면 연구 전투 시험실이 시작된다. 기본 BC5-L04에서 숨 고르기 후 턴 종료, 저장 및 복원을 시험할 수 있다. 조우를 바꾸고 전투 시작을 누르면 새 전투가 열린다. 기존 개발본으로 돌아가는 버튼도 제공한다. 파일이 약 600 MB이므로 로딩 여유가 필요하다. 웹 실행은 EN11_RUNBOOK.md를 따른다.

## 검증한 범위
- 기존 35개 엔진 ID를 유지하고 31개를 추가했다. 66종 모두 실제 엔진에서 배치, 예고, 첫 턴과 복원을 검사했다. 지정 한글 14종과 Flatland Maker를 유지했다. 시험실은 기존 카드·지원·유물·전투 거래 경로를 사용한다. 탐사 풀에는 연구 조우를 배치하지 않았다.
- 기준 소스에서 544/544, 통합 소스에서 656/656 통과했다. 신규 112건은 등록 1건, 정의별 66건, 별도 사건 45건이다. 사건 일부는 조건을 주입했다. 기존 회귀 통과가 모든 카드 299종·584판본, 패시브 24종, 스타터 45종, 유물 109종과 신규 적의 교차 검증을 뜻하지 않는다.
- 연구 83개에서 1,665전과 분리한 정책 비교 90전을 실행했다. 주 표본 986승 679패, 개별 예외 0, 미정산 0이다. 원본 318장과 파생 4장의 텍스처를 로드했고 HTTP·오프라인에서 카드 사용, 호흡, 흉조 선택, 저장·복원, 가면을 검사했다.
- 원본 KB 보호 526건에 현행 승인 68건이 포함된다. 이미지 318장과 EN_LOCAL_BUILD 기준 100건의 SHA-256이 일치했다. 기준 100건의 정렬 경로·NUL·해시·LF 목록 해시는 923320051222fcfa1b073e768abcb7c4f01003deee4a2aee9513a342183e49d9다. 기존 개발본은 별도 위치에 보존했다.

## 완료를 막는 결과
1. 합성 손패에서 공격 수단이 사라진 Q-E02 관련 2개 조우를 차단했다. BC6-L02는 주 표본 20전에서 승리가 없었다. 실성장과 경제는 미검증이다.
2. 저장 크기 기준을 주 표본 2건과 별도 비교 6건이 넘었다. 최대 36,864바이트다. 한도와 백엔드를 바꾸지 않았다.
3. EN11_ENEMY_IMPLEMENTATION_MATRIX.csv의 expected는 검수 목표다. 세부 사건 모두를 증명하지 못한 66종은 보수적으로 PARTIAL이다. EN11_REQUIREMENT_TRACE.csv의 NOT_RUN은 개별 원문과 실행 단언 사이의 검증이 남았음을 나타낸다.
4. 물줄기 분리, 상태별 실화면 전수와 G6-PLAN-05 잔여, 기존 저장 전수 및 W02~08·W10이 남았다. EN11_OPEN_DECISIONS.md의 D01~16은 비교안이다.

## 검토 자료
EN11_WORKSTREAM_RESULTS.csv에서 단계별 상태를, EN11_EVENT_CONTRACT.md에서 사건 순서를 확인한다. EN11_BALANCE_ANALYSIS.md와 EN11_SAVE_REPLAY_VALIDATION.md는 주 표본과 별도 비교를 구분한다. EN11_ASSET_QC_REPORT.md와 EN11_PORTRAIT_STATE_CONTRACT.md에 화면 검수 범위를 적었다. EN11_CHANGES.csv는 기준 대비 변경 파일이고 source_delta는 생성 HTML과 이미지가 빠진 코드 사본이다. 전체 실행본과 ZIP, 원시 캡처 및 SHA-256 목록은 로컬 반환 폴더에 둔다. 아래 값은 대용량 파일의 SHA-256이다.

- EN11_BATTLE_EVIDENCE.zip  55eca7f7edde9fc79bf813b6ca793eb01c3adf91e2fdfd09c380f5381a8a1170
- EN11_DEVELOPMENT_SOURCE.zip  08dca4fce0b83151c0faef00ee5065b3971ecb20d073294e7eccb9cd484f2c3f
- FAR_LIGHT_REBOOT_04_EN11_DEVELOPMENT.html  5f68f3a4f9e52c86d51d22a096fffca697f58b258079633dc5f13fabf9287f8f
