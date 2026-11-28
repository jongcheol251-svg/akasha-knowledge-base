# 새 ChatGPT 채팅용 재개 지시서

먼빛의 항로 — FAR LIGHT의 창작 기획을 이어간다. 총감독 이번 요청과 CORE_CONTEXT.md, CURRENT_STATUS.md를 먼저 확인한다. 최신 실행 반환은 REBOOT 03.2 MONITOR v1.2. 최신 UI 기준은 [04-C 전투·카드 UI v0.4](../07_approvals/REBOOT_04_C_TACTICAL_CARD_UI_APPROVED_V04.md) 및 [04-D 루이 전열 상세 기획 v0.1](../07_approvals/REBOOT_04_D_LOUIS_COMBAT_UI_APPROVED_V01.md) 승인. 실제 전투 구현 완료가 아니다.

재개 위치: **REBOOT 04-E 오퍼레이터 지원 및 통신 통합 기획**. 04-D 동료 전열 상세 기획 6/6명, 169종/338판본, 선택 패시브24종 전원 승인 완료. [루이](../07_approvals/REBOOT_04_D_LOUIS_COMBAT_UI_APPROVED_V01.md) · [리샤](../07_approvals/REBOOT_04_D_RISHA_COMBAT_UI_APPROVED_V01.md) · [루벨리아](../07_approvals/REBOOT_04_D_RUBELIA_COMBAT_UI_APPROVED_V01.md) · [보든](../07_approvals/REBOOT_04_D_BORDEN_COMBAT_UI_APPROVED_V01.md) · [시리우스](../07_approvals/REBOOT_04_D_SIRIUS_COMBAT_UI_APPROVED_V01.md) · [백하](../07_approvals/REBOOT_04_D_BAEKHA_COMBAT_UI_APPROVED_V01.md) 승인 기록 참조. 시리우스 교란 상세 조회 버튼과 별도 패널 삭제, 보든·시리우스 별도 치비 없음. 루이 전투모드.png/지원모드.png, 리샤 끈기.png, 루벨리아 오닉스.png/페블스.png, 백하 청명검.png/소드캐리어.png 공식 자산 지정(7종, 카드 아트299종과 별도). 리샤 제외 6종 원본 해시 승인 기록 참조. 바이너리 미업로드, 리샤 해시·패키징·실측 별도. 기존 카드 효과·수치 재창작 금지. 동료 엔진 ID는 04-G까지 미확정. FB-09 피격/중상 공통 판정 및 기술 미결은 04-F/G 유지.

04-E는 [오퍼레이터 공통 승인](../02_characters/approved_operator/OPERATOR_COMMON_APPROVED.md), [능력 승인](../02_characters/approved_operator/OPERATOR_ABILITIES_APPROVED.md), [통신 데이터](../02_characters/approved_operator/OPERATOR_DIALOGUE_APPROVED.json), 04-B/C UI 승인 및 [플레이 피드백](PLAYTEST_FEEDBACK_V1_0.md)을 우선 대조한다. 후열 능력12종, 승인 통신294종 및 초상화42종, 후열 OPERATOR 독립 슬롯과 상단 OPERATION 통신, 지원 잔량/쿨다운, FB-05/06/08 눈깜박임·OFFLINE·텍스트 연출 및 공통 대화 호환을 검토. 신규 효과나 대사 임의 변경 금지.

병행 **04-C 최종 적용 승인**: [Codex 감사 마감 v1.2](../09_development/returns/REBOOT_04_C_CARD_ASSET_CLOSEOUT_REPORT_V12.md)에서 고유 아트299, 정적 매핑584판본, ART-10 재현성 PASS 보고. 원본 규격 FAIL(286/299), 별도 보정13/13 적합 보고. 비교 시트 5장 시각 검토 및 총감독 보정본 적용 승인 대기. 실제 연결 NOT_RUN. 128종 정적 엔진 정의, 17 중복 규칙 세트 구분, 171종 null, 오염 전하 별칭. 이미 완료한 카드 프롬프트 재생성 금지. 보정본 승인과 04-E 기획 병행, 04-C 전체 마감 및 실제 구현 완료로 오기하지 않는다.

이후 04-F 공통 미결→04-G 통합 구현 명세→총감독 승인 후 Codex 구현. 대화 맥락이 불확실해지면 즉시 경고하고 마지막 결정과 출처를 보존한다.

- [4-B 승인](../07_approvals/REBOOT_04_B_TACTICAL_UI_APPROVED_V03.md)
- [4-C 인수인계](HANDOFF_V15_REBOOT_04_C.md) (과거 기준)
- [카드 아트 마일스톤](REBOOT_04_C_CARD_ART_MILESTONE_20261128.md) (과거 기본 285종)
- [플레이 피드백 v1.0](PLAYTEST_FEEDBACK_V1_0.md)
- [루이 현행 규칙](../02_characters/louis/CURRENT_RULES.md)

[빠른 찾기](../QUICK_INDEX.md) · [작업별 선택 열람](TASK_CONTEXT_GUIDE.md)
