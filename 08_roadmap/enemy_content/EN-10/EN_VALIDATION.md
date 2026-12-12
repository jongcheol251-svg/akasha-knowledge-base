# 실행 검수와 재현

로컬 reboot-04-enemy-encounter-v01-source/far-light-reboot04의 [파일 해시](EN_LOCAL_BUILD.csv), Node v24.22.3, 기존 개발본을 사용했다. main의 과거 Node 265·브라우저 3환경은 이번 집계에서 제외했다. 배포용 소스·HTML·사용자 저장은 변경하지 않았다.

| 범위 | 결과 | 기대 및 관찰 |
|---|---|---|
| 최초 전체 실행 | FAIL / 환경 INVALID | [첫 로그](engine.log) 543 통과, ui.test.cjs가 jsdom 탐색 실패로 시작하지 못했다. 사용자 경로만 가렸다 |
| 의존성 지정 재실행 | PASS | [TAP](REGRESSION.tap) 544/544. 기존 엔진과 UI 회귀다. [ECI 직접 기록](ECI01_DIRECT.json)은 이 실행군과 중복되므로 합산하지 않는다 |
| P0-T05 부분 | PASS 관찰 / 최종 BLOCKED | [일반 방어](M02.json) 중격 15→M01 적용 11, 방어 0/10/11/30에서 본체 손실 11/1/0/0, 공격자 손실 0/0/3/3. [추가 경계](BOUNDARIES.json) M02 파괴 뒤 0, 반대 방향 0, 잔광 11 및 방어6+잔광5도 공격자 손실3. 방향은 본체 피격→공격자. 일반 방어 한정 여부, 간접·0·전담·재귀 미결 |
| EH-T04 내림 비교 | FAIL | 같은 카드로 HP75 첫 허용 7 기대, 기존 장갑 판정에서 attackHit 및 hpLost 8. 최초 차이는 첫 타격이다. 수치 채택이나 기존 회귀 실패를 뜻하지 않는다 |
| VX12 흡수 분리 비교 | FAIL | [실제 사건](ABSORB.json) 3번째 적 단계 흡수 비용 뒤 defeated 및 enemyKilled 발생. 희생 전용 분류 필요. 플레이어 귀속이나 실제 보상 발동까지 관찰한 것은 아니다 |
| 격리 비교 | PASS | [리뷰 시험](REVIEW.tap) V04, 허용량 내림, 지속 상태·은폐 3건. 엔진·화면 통과에 합산 금지 |
| 신규 EN | NOT_RUN / BLOCKED | 등록되지 않은 31개와 변경 계약용 입력·공개 UI·정산 훅 미완. 83개 조우 실행 0. 기존 35개와 G1~G8의 공식 전수 검수도 별도 미실행 |

개발본 루트에서 NODE_PATH를 작업공간 work/node_modules 절대경로로, AKASHA_ECI_OUT을 빈 증빙 폴더 절대경로로 설정한다. 첫 실행에서는 NODE_PATH를 지정하지 않았다. 회귀는 각 테스트의 고정 입력이며 공통 단일 seed가 없다. probe는 ECI01 테스트의 init/stage/restore를 사용해 seed 241202, 2인 multiple/expanded에서 시작한다. 일반 공격은 첫 손패를 common_heavy_strike로 설정하고 에너지 12에서 저장 왕복 후 해결한다. 파괴 비교는 M02 HP6으로 시작한다.

    node --test --test-reporter=tap tests/*.test.cjs

빈 증빙 폴더에서 다음을 실행한다. EN10과 SOURCE는 각각 이 폴더와 개발본 루트의 절대경로로 바꾼다.

    node EN10/probe.cjs SOURCE
    node --test --test-reporter=tap EN10/review.test.cjs

원본 점검 스크립트는 KB 루트에서 실행한다. 형제 폴더 en-qc에 probe의 units.json을 두고 Python 3.13에 Pillow·NumPy를 준비한다. qc.py는 사용자 Desktop/ENEMY를 읽고 en-qc에 측정표와 구역 통계를 작성한다. map.py는 동일한 디렉터리 배치에서 EN-10 파생 CSV를 재생성하므로 별도 검토 체크아웃에서 실행한다. 정식 빌드나 화면 자산 변경 없음.
