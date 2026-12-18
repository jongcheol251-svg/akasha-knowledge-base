# AV-01~02 · 외부 무료 효과음/VFX 후보 등록

2026-12-19 · CANDIDATE / 정식 반영 대기. 총감독 요청에 따라 무료 자산 3개 ZIP을 직접 내려받아 일부만 편집·연결했다. 기존 COMTECH 및 GitHub main을 보존한다.

## 원본 및 라이선스

* untamedpixels — 800 Free Game Sound Effects / CC0 1.0, 원래 제작자와 URL은 동봉 LICENSES.txt 및 파일의 `sNN` 접미사로 확인한다.
* QuietStack Labs — CC0 Game UI SFX Starter / CC0 1.0, 동봉 README와 LICENSE 원문 보존.
* AD_FX — Free VFX 1 / itch.io 상품 페이지 CC0 1.0 표시. ZIP에는 별도 라이선스 파일이 없었다. 실제 내용은 분홍 하트 아틀라스이며 공격용으로 부적합. 회복 전용 녹색 변형의 제한적 후보로만 사용한다. 페이지 https://ad-fx.itch.io/free (2026-12-19 확인).

원본 ZIP 3개는 로컬 다운로드 폴더에 보존했다. 각 ZIP·선택 원본·파생물 SHA-256 및 원본 멤버는 AV_MANIFEST.json에 기록한다. 원본 814 음원 전체나 대형 HTML은 저장소에 업로드하지 않는다. 이 디렉터리의 `runtime/`은 실제 다운로드에서 변환한 18 WAV + PNG 1개이다.

## 연결 범위

| 이벤트 또는 표현 | ID | 상태 |
|---|---|---|
| 공격 적중(기존 분류) | impact, slash, shot-launch | 연결 후보 |
| 화상 변화·피해 | fire | 연결 후보 |
| 방어·흡수·완막 | defense | 연결 후보 |
| 회복 | recovery, vfx-recovery | 연결 후보, 아틀라스 9프레임 |
| 상태 부여 | status | 연결 후보 |
| 카드 영역 이벤트 | card | 연결 후보 |
| 턴·통신·고유 자원 | turn, communication, gimmick | 기존 표현 분류 연결 후보 |
| 개발 지도 이동 성공 | exploration | 연결 후보 |
| 시설 화면 진입 | facility | 연결 후보 |
| 카드 보상 확정 | reward | 연결 후보 |
| 앱 버튼 클릭 | ui-click | 연결 후보 |
| 추가 강타·거절·물 | heavy-impact, denied, water | 보유만, 미연결 |

`apply-av.cjs`는 로컬 CX-COM-TECH.html의 두 JS 스크립트만 치환한다. 모든 원본은 수정하지 않는다. 기존 확정 전투 이벤트에만 연결하며 화면/상태 판정, RNG, 자원, 저장/보상 규칙은 변경하지 않는다. 기존 효과음 설정(기본 OFF), 음소거, 0~100 음량 및 감소된 움직임 설정 유지. 전투 표현에서 동시에 최대 다섯 음원, 같은 음원 재생 간격 제한, 탭 숨김에서 음소거. 정식 캠페인 전체의 효과음 설계 및 캐릭터별 VFX는 후속 과제다.

## 재현

`node apply-av.cjs <CX-COM-TECH.html> <새 후보 HTML 경로>` 실행. `AV_MANIFEST.json`의 runtime 해시로 확인하고 재빌드한다. `prepare.cjs`는 원본 선택본을 이용한 변환 과정 기록 전용(원본 파일은 로컬 보존). `test-runtime.cjs`의 모의 검수 및 `BUILD_RESULT.json`의 실물 빌드 증빙을 참조한다. Edge headless 초기화 종료로 실제 브라우저 실행/청취는 미완료, `test-av.cjs`로 다시 검사할 것. 현 단계는 테스트 통과 보고가 아닌 제한적 개발 후보이며 기존 COM ART 인수 결과도 별도 반영해야 한다. main 병합과 정식 게임 배포는 별도 승인.
