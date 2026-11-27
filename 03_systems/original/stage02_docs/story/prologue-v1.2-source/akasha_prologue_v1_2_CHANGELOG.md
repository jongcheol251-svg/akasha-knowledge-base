# 프롤로그 v1.2 사용자 컨펌 문구 변경 이력

**기준:** v1.1 자유교전구역 초안 → v1.2 사용자 문구 적용 초안
**상태:** DRAFT / 최종 승인 전

**적용 범위:** 13개 장면 ID 유지, 31개 기존 `blocks[].text` 필드 수정. 선택지 문장, 분기 조건, 효과, 인물 ID, 제목은 변경하지 않음.

## 장면별 변경 블록 수

- `prologue.planet-introduction`: 1개
- `prologue.registration.hero`: 1개
- `prologue.registration.villain`: 2개
- `prologue.personal-recollection`: 1개
- `prologue.yura-first-meeting`: 4개
- `prologue.orientation`: 8개
- `prologue.first-match.before`: 2개
- `prologue.first-match.win`: 3개
- `prologue.first-match.loss`: 3개
- `prologue.lodging`: 3개
- `prologue.free-activity`: 3개

## 중요 유지 사항

- JSON 승인 파이프라인의 `schemaVersion: 1` 유지.
- 서유라 공개 상태 및 first_tone 조건 분기 유지.
- 최초 승리 35 Cr 지급은 게임 엔진에서 1회만 지급하며 출력 문구 변경과 무관함.
- 첫 전투는 자유교전구역 위험 셀에서 시작하는 비예약 대결.
- 오탈자·띄어쓰기 포함 사용자 문구 무단 수정 금지.
- Codex는 스토리 원문을 재집필하지 않고 구현·검증만 담당.
