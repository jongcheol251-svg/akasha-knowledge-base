# REBOOT 04-G · G2-D01/D02 승인 기록 v0.1

## 총감독 직접 결정 원문

```text
G2 총감독 결정
D01: A
D02: A
```

기준: 직전 G2 최종 기획 검토의 A안 두 항목. 세부 결정 2/2 승인. G2 통합 명세의 별도 마감 승인 및 실제 구현 승인은 아직 받지 않았다.

## G2-D01 · 루이 기본 패시브

천재 마공학자를 기본 선택 패시브로 확정한다. 효과: 전투 시작 시 충전. 기존 충전·모드 선택 및 G1 개전/선택/저장 규칙 유지. 효율적인 마력 운용, 장난꾸러기 볼트, 완벽한 호흡의 기존 효과 유지. 기본 1종+추가 해금 3종, 동시에 1종 활성, 탐사 전 변경이라는 기존 시스템 정책 유지. 세부 해금 단계·비용은 REBOOT 05에서 검토한다. 기존 패시브의 효과·수치·자산 변경 없음.

근거: `02_characters/louis/LOUIS_V05_APPROVED_REDACTED.md` L48~56 (blob `1208522dda562dd4993889e81a6801bce460f24b`), `07_approvals/REBOOT_04_D_LOUIS_COMBAT_UI_APPROVED_V01.md`, `03_systems/original/01_SYSTEM_SPEC.md` L70, `09_development/returns/reboot04_g2/G2_PASSIVE_MAPPING_V01.csv` (blob `a28deb25ae05021d6169c7be53cfcb63c66fd254`).

## G2-D02 · 스타팅 카드 획득 자격

주인공과 동료의 스타팅 카드 정의를 레벨업, 상점, 일반 무작위 카드 보상 후보에서 제외한다. 기존에 명시적으로 승인된 개별 획득 예외가 있다면 우선 적용한다. 기존 카드 강화 및 적격 전투 중 복제는 유지한다. 기존 스타팅 덱, 카드 정의, 효과, 수치, 판본, 자산은 변경하지 않는다. G1-D07의 최소 덱 수 0장 허용 유지. F1의 소유자/능력/공용/전용 자격, 후보 생성 및 지급 양쪽 검사와 기존 밴·해금 정책 유지. 스타팅 정의의 식별은 개별 승인 스타팅 덱을 기준으로 하며 이름 또는 현재 덱의 보유 여부로 판정하지 않는다. 마지막 문장은 승인된 정의 단위 필터의 기술적 적용 설명이며, 실제 스키마·필드명은 Codex 검토 대상으로 남긴다.

근거: `04_cards/design/AKASHA_STRENGTH_DESIGN_v0.3.md` L91~100, `AKASHA_GRAVITY_DESIGN_v0.1.md` L81, `AKASHA_PRISM_DESIGN_v0.3.md` L105~114, `AKASHA_EMBER_DESIGN_v0.1.md` L76~85 (동일 design 디렉터리), `07_approvals/REBOOT_04_F_F1_BOUNDARY_APPROVED_V02.md`, 개별 동료 승인 스타팅 덱 및 G1 최종 통합 승인.

## G2 마감 준비 · 이관 및 검수

- Codex 반환 커밋 `495c4c72274ba72762b047eaa5bf31f705323a54`, PR #7 병합 커밋 `d9d1313c86af671647d7223519c9e24e83a56a43` (직전 대화에서 main 일치 및 MERGED 확인; 이번 승인 기록에서 원격 재조회하지 않음).
- `09_development/returns/reboot04_g2/G2_CARD_VARIANT_MAPPING_V01.csv` (blob `e1449bc817d4d31c8e75c6b4b35dd331221761b3`), `G2_PASSIVE_MAPPING_V01.csv`, `G2_TECHNICAL_REVIEW_V01.md`, `G2_CHATGPT_HANDOFF_V01.md`를 G2 통합 명세의 기술 근거 후보로 유지. 285 기본 카드, 생성2, 교란12항목, 표시584판본, 아트299, 패시브24의 정적 분석 결과는 Codex 반환 기준. 실제 효과 검증 아님.
- G-OPEN-02 명시 무료 직접 사용: 실제 사례 미확인, 판정 미결 유지. 기존 자연0 및 무료 자동 사용 승인 유지.
- 시리우스 과거 후보 미편입, 오염 신경·오염 침식 정의 보존 및 실제 배치 후속 결정. 과거 시험 수치의 정식 채택 아님.
- 미지정 카드 엔진 ID171종, 패시브 ID24종, 레거시 충돌17건은 기술 매핑 및 G7 저장 검수와 연결. 동명 카드 분리, 오염 전하 별칭 유지. G5 입력, G6 자산 배포, G7 저장/회귀, REBOOT05 성장 세부 이관 유지.
- 검수 추가 제안(실행 NOT_RUN): 루이 기본 패시브 적용·개전 모드 선택·다른 패시브 미동시 활성; 스타팅 정의 제외(주인공/동료, 후보 생성/지급, 강화/제거 이후에도 동일), 기존 승인 예외·강화·복제 보존; 기존 G1 검수152건 및 공식 검수군 유지. 신규 검수 ID 및 구체 케이스 매핑은 G2 마감 명세에서 확정할 것.

## 체크포인트

G2 신규 결정 D01/D02 승인 완료. G2 통합 명세 마감 검토 대기. 이 기록의 등록 예정 경로: `07_approvals/REBOOT_04_G_G2_D01_D02_APPROVED_V01.md`. 본 파일은 총감독 직접 승인 전사 및 적용 범위 기록으로, GitHub 등록/기존 원문 수정/게임 코드 변경/실제 검수는 하지 않았다. 다음 재개: AGENTS → CORE_CONTEXT → CURRENT_STATUS → RESUME → QUICK_INDEX → ACTIVE_SOURCE_REGISTRY → TASK_CONTEXT_GUIDE G2 → CLAUSE_OVERLAYS → G1 채택 명세와 G2 반환 자료 및 본 기록. 마감 승인 후 Codex KB 등록·검증, G3 유물109종 사전 분석. 실제 구현은 G8 이후 별도 승인.
