# AKASHA PROJECT — 오퍼레이터 표정 배정 v1.0

- 대사 본문: 기존 최종 승인 원고 그대로 (246 기본 + 48 추가 = 294).
- 신규 표정 배정: 총감독 연출 검토 대기. 원문 승인과 구분한다.
- 원본 대사 ZIP, 초상화 ZIP 6종, MASTER CHECKPOINT는 변경하지 않았다.
- 통합 JSON은 기존 schemaVersion/status/모든 필드를 유지하고 개별 대사에 `expression`만 추가했다. status=approved_text는 본문 승인만 뜻한다. 별도 EXPRESSION_ASSIGNMENTS.json의 상태가 표정 배정 승인 여부를 나타낸다.
- `OPERATOR_EXPRESSION_REVIEW.md`: 원문과 표정 ID를 함께 읽는 검토본.
- `PORTRAIT_REGISTRY.json`: 캐릭터별 실제 ZIP 및 내부 PNG 경로와 해시. PNG 자체는 중복 수록하지 않는다.
- 표정은 상황별 일괄 규칙 대신 개별 발화의 정서/의도를 반영했다. 평상시와 시그니처를 구분하고, 걱정과 슬픔도 분리했다. 분노는 실제 분노가 어울릴 때만 사용하며 전 표정을 강제하지 않았다.
- 루벨리아 원본 manifest의 pending_review는 수정하지 않았으며, 후속 총감독 승인에 따라 이 레지스트리에서만 approved로 기록했다.

## 엔진 연동 시 적용할 제안 규칙 (구현 미검증)
- speakerId + expression으로 캐릭터 내에서 조회. 누락/미등록/로드 실패는 같은 캐릭터 neutral로 대체(개발 로그 경고).
- 이전 대사의 표정 자동 계승 없음. 일반 스토리 speech 블록에도 선택 필드 expression 확장 가능.
- 기존 브리핑 우선순위, 판정, 지원 횟수, 대사 선택 및 RNG 변경 없음. 대사 ID와 표정을 함께 표시.
- 엔진 경로, 스키마 변경 및 실제 테스트는 Codex 연동 단계에서 검증할 사항. 본 패키지는 데이터 배정 및 파일 검증만 완료.
