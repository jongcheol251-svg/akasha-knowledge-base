# 새 ChatGPT 채팅용 재개 지시서 — 04-G

**최신 재개 안내 (2026-11-30 KST):** R6-3 전체 승인, P21 개전HP 상한 폐지 확정, M03 마법사 전용 유지/첫 턴 종료 원하는 수 유지/교란 허용, P04 단계 제한 삭제, RI03 문구 수정, M01 전투2회 유지. 현재 **04-R 전체 기획 마감, 04-G 통합 구현 명세 진입**. [R6-3 최종 승인](../07_approvals/REBOOT_04_R_R6_DESCRIPTION_APPROVED_V01.md) · [R6-4 설계](REBOOT_04_R_R6_RELIC_ASSET_DESIGN_DRAFT_V01.md) · [109종 레지스트리](REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv). 전체109종 유지, R6-D01~06/ART08 승인 완료, 실제 이미지 109/109 수령 및 정적 감사 완료, 총감독 원본109종 최종 승인, 런타임 검수 대기. 실제 실행 REBOOT03.2 MONITOR v1.2, 실제 검수 NOT_RUN.

R6-4 명칭 최종 승인: 109종 중 표시명 변경27/유지82(M01/H02/C03 명시 유지), 중복0. [명칭 최종 승인](../07_approvals/REBOOT_04_R_R6_RELIC_NAMES_APPROVED_V01.md) · [최신 자산 등록표 v0.2](REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_DRAFT_V02.csv). name_ko 외 모든 필드 불변. 기존 이미지/프롬프트/ID/파일명/효과 유지. 총감독 이미지 109/109 수령 및 정적 감사 완료, R6-D01~04 및 ART08 승인 완료, 실제 자산 연결 검수 별도.

R6-4 설명문 간소화 전체 승인: [18종 L1 승인](../07_approvals/REBOOT_04_R_R6_COST_WORDING_APPROVED_V01.md), [최신 등록표 v0.3](REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_DRAFT_V03.csv), 109종 및 L1 이외 모든 데이터 유지. 총감독 이미지 109/109 수령 및 정적 감사 완료, R6-D01~04 및 ART08 승인 완료, R6-5 별도. **병행 작업: 04-G 공용 선택 UI 선행 설계** [상세 명세 v0.1](REBOOT_04_G_COMMON_SELECTION_UI_DRAFT_V01.md) G-S01~07 7/7 승인 완료. [공용 선택 UI 최종 승인](../07_approvals/REBOOT_04_G_COMMON_SELECTION_UI_APPROVED_V01.md). 04-G 전체 진입/구현 승인 아님. 카드 전체 선택 전수 매핑 및 실제 UI/저장 기술 검수 미결, NOT_RUN.

04-G 카드 사용 조작 추가: 총감독 직접 지시 [드래그 앤 드롭](../07_approvals/REBOOT_04_G_CARD_DRAG_DROP_DIRECTIVE_V01.md) 및 [세부 설계 검토안](REBOOT_04_G_CARD_DRAG_DROP_DRAFT_V01.md). 기존 클릭 대상 지정 유지, 유효 아군/적군 스프라이트 드롭 시 즉시 사용, 드래그 중 기존 효과 칸 표시. G-DR01~04 4/4 승인 완료. [드래그 앤 드롭 최종 승인](../07_approvals/REBOOT_04_G_CARD_DRAG_DROP_APPROVED_V01.md). DRAG-T01~07 및 실제 구현/검수 NOT_RUN.

R6-4 이미지 실물 수령 및 정적 감사: Relic.zip 109/109, PNG RGBA 1024×1024, 실제 투명 알파 전부, ID/파일명 누락·정확 중복0. [실물 감사 v0.1](REBOOT_04_R_R6_RELIC_ASSET_AUDIT_V01.md) 참조. 권장 여백8% 미달12(잘림 확인 없음), 외형 우선 검토5(P05/P25/M03/H02/W04), 총감독 원본 전체 채택 완료. 원본 무변경/바이너리 GitHub 미업로드. 실제 UI/런타임 검수 NOT_RUN. R6-D01~04/ART08/R6-5 별도.

R6-4 총감독 이미지 최종 승인: [109종 전체 원본 채택·R6-D01~04/ART08 승인](../07_approvals/REBOOT_04_R_R6_RELIC_ASSETS_APPROVED_V01.md). 원본 수정/재제작 없음, ART06/07 실제 연결 NOT_RUN. [실물 기준 명칭6종 및 범용 개인36종 통합 검토안](REBOOT_04_R_R6_VISUAL_NAMES_AND_GROUP_MERGE_DRAFT_V01.md) R6-D05~06 승인 완료(아래 최신 기록 우선). 기존 109종/52·35·22/개인89·공유20 및 기존 획득 자격/효과/ID/파일명 유지. R6-5 별도.

R6-4 최종 마감: [R6-D05~06 명칭·분류 승인](../07_approvals/REBOOT_04_R_R6_VISUAL_NAMES_AND_GROUP_MERGE_APPROVED_V01.md), [최신 승인 레지스트리 v0.4](REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv). 이름6종 변경(W04 순환하는 기맥), 나머지103 유지. 범용 개인36(P01~32+AG01~04), 공유20, 직업20, 캐릭터22, OPERATOR11. 전체109/52·35·22/개인89·공유20 유지, ID/자격/효과/파일명 불변. 원본109 ORIGINAL_APPROVED 및 SHA-256 등록 완료. R6-5 최종 통합 승인 완료, ART06/07 실제 연결 및 구현 NOT_RUN.

R6-5 최종 통합 검토안 작성: [최종 통합 및 04-G 이관 v0.1](REBOOT_04_R_R6_FINAL_INTEGRATION_DRAFT_V01.md) R6-E01~05 승인 완료(아래 최신 기록 우선). 최신 v0.4 109종 L1 원문+후속19개 오버레이 전수 대조 불일치0, 고유 ID/명칭/파일/해시109, 분류·희귀도·소유권 일치. L3 참조109 존재, 전체 개별 기계 판정 원문 재감사/실행 검증은 아님. 미결 사항과 비교 검수 04-G 이관, 전체 구현 NOT_RUN.

04-R 최종 기획 마감: [R6-E01~05 최종 승인](../07_approvals/REBOOT_04_R_R6_FINAL_INTEGRATION_APPROVED_V01.md) 5/5, 추가 지시 없음. [현행 유물 등록표 v0.4](REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_APPROVED_V04.csv) 109종·5개 분류 및 승인 원본109종 확정. **현재 재개 위치: 04-G 통합 구현 명세**. 전체 카드/유물 원문별 연결, 기존 미결 사항, 자산/ID/저장/입력 및 통합 검수 준비. 구현 승인 별도, 실제 실행 REBOOT03.2 MONITOR v1.2 유지, 실제 검수 NOT_RUN. 신규 유물 창작 중지.

04-G G0 착수: [통합 명세 작업·추적 기준 v0.1](REBOOT_04_G_ENTRY_AND_TRACEABILITY_DRAFT_V01.md) 및 [승인 출처 색인46건](REBOOT_04_G_APPROVAL_SOURCE_INDEX_V01.csv) 등록. 초기 미결/누락·충돌 후보17건, FB-01~17 범위 추적. 원문 조항별 전수 연결 미완료, 실제 검수 NOT_RUN. 다음 G1 공통 전투 및 비용/부분 방어 무시/관통·사건 경계 원문 대조. 이전 승인 원문/효과 변경 금지, 구현 승인 별도.

다음: G0 초기 추적 체계 작성 → G1 전투 공통 판정 원문 대조 → G2 카드 → G3 유물 → G4 지원/통신 → G5 UI/입력 → G6 자산/연출 → G7 저장/검수 → G8 최종 이관 → 총감독 별도 구현 승인 → Codex04 → 05 → 06. 세부 순서는 의존성에 따라 조정, 정확한 원문 참조 곤란 시 즉시 보고.

## 역사 기록 — 이전 재개 지시
# 새 ChatGPT 채팅용 재개 지시서 — R6-2

**최신 재개 안내 (2026-11-30 KST):** R6-1 R6-A01~A04 4/4 승인, M01 전투당 2회 상향 및 총감독 문구 확정. 전체109종/52·35·22/개인89·공유20 유지. 현재 **04-R R6-2 통합 효과·시너지 검토**. [R6-1 승인](../07_approvals/REBOOT_04_R_R6_ACQUISITION_ECONOMY_APPROVED_V01.md) · [R6-2 검토안](REBOOT_04_R_R6_INTEGRATION_DRAFT_V01.md). R6-2 신규 처리 순서는 검토 대기, 실제 실행 REBOOT03.2 MONITOR v1.2, 실제 검수 NOT_RUN. 과거 M01 1회 및 평가 기준선은 역사 보존.

다음: R6-2 신규 통합 판정 검토 및 승인 → R6-3 설명문 전수 감사 → R6-4 자산화 → R6 최종 승인 → 04-G → 구현 승인 → Codex04 → 05 → 06. 추가 창작 중단. 정확한 원문 참조 곤란 시 즉시 보고.

## 역사 기록 — 이전 재개 지시
# 새 ChatGPT 채팅용 재개 지시서 — R6 착수

**최신 재개 안내 (2026-11-30 KST):** 독립 평가 3건 종합 완료 및 총감독 A01~A04 4/4 승인. 109종 기준선 유지, M01 이번 사용 비용만 -1 명확화, 수치·구조 비교안 및 R6-V01~10 채택(효과 변경 미승인). 현재 **04-R R6 획득·경제·지참 통합 설계 검토**. [종합 승인](../07_approvals/REBOOT_04_R_INDEPENDENT_REVIEW_SYNTHESIS_APPROVED_V01.md) · [R6 검토안](REBOOT_04_R_R6_ACQUISITION_ECONOMY_DRAFT_V01.md). 실제 실행 REBOOT03.2 MONITOR v1.2, 신규 검수 NOT_RUN. 아래 독립 평가 대기 지시는 역사적 기록.

[HANDOFF v1.7](HANDOFF_V17_REBOOT_04_R_REVIEW.md)은 독립 평가 수령 이전 역사적 인수인계 및 승인 링크로 보존. 최신 종합 승인 및 R6 검토안 우선. 이후 109종 표시문/통합 판정/자산화 → 04-G → 총감독 구현 승인 → Codex04 → 05 → 06. 추가 유물 창작 중지, 맥락 요약/원문 참조 곤란 즉시 알림.

## 역사 기록 — 이전 재개 지시
# 새 ChatGPT 채팅용 재개 지시서 — v1.7

먼빛의 항로 — FAR LIGHT (AKASHA PROJECT), 2026-11-30 KST. 총감독 최신 요청, [CORE_CONTEXT](../CORE_CONTEXT.md), [CURRENT_STATUS](../CURRENT_STATUS.md)의 최신 상태 및 **[HANDOFF v1.7 — 04-R 독립 평가](HANDOFF_V17_REBOOT_04_R_REVIEW.md)** 우선 조회. v1.6의 04-E 재개 지시는 역사적 기록이다.

현재 재개 위치: **04-R R1~R5 기획 마감 후 독립 평가 결과 수령 및 종합 분석**. 유물109종 승인, 신규61종 평가/기존48종 참조. 총감독이 외부 에이전트 평가를 의뢰했으며 보고서 미수령. [최종 평가 자료 v0.2](REBOOT_04_R_INDEPENDENT_REVIEW_PACKET_V02.md), [최종 평가 지시 v0.2](REBOOT_04_R_INDEPENDENT_REVIEW_PROMPT_V02.md), [R5 최종 승인](../07_approvals/REBOOT_04_R_R5_FINAL_APPROVED_V02.md). 보고서가 제공되면 실제 내용을 읽어 검산·비교·수정 제안, 승인 후 R6 통합 밸런스/자산화. 기존 효과 임의 변경 금지, 추가 유물 창작 중단. 평가 결과 미제공이면 준비 상태만 확인. 이벤트 전용 카드/유물 미래 확장은 [R6 준비 기록](REBOOT_04_R_R6_PREPARATION_AND_EVENT_EXPANSION.md) 참조.

실제 실행 기준 REBOOT03.2 MONITOR v1.2, 04-C/D/E/F/R1~5 기획 승인과 구현을 구분. 모든 신규 실제 검수 NOT_RUN. R6 → 04-G → 총감독 구현 승인 → Codex04 → 05 → 06. 대화 요약/원문 인용 곤란 즉시 알림. 필요한 원문만 선택 조회, 이전 대화 전부 재현하지 않는다.

[과거 인수인계 v1.6](HANDOFF_V16_REBOOT_04_E.md) · [빠른 찾기](../QUICK_INDEX.md) · [작업별 선택 열람](TASK_CONTEXT_GUIDE.md)

## 역사 기록 — 이전 재개 지시 (현행 아님)
# 새 ChatGPT 채팅용 재개 지시서

먼빛의 항로 — FAR LIGHT (AKASHA PROJECT). 총감독 최신 요청 및 CORE_CONTEXT.md, CURRENT_STATUS.md, **[HANDOFF v1.6 — 04-E](HANDOFF_V16_REBOOT_04_E.md)** 먼저 조회. 이 문서가 과거 v1.5와 이전 대기 기록을 대체한다.

재개 위치: **REBOOT 04-E 오퍼레이터 지원 및 통신 통합 기획**. 04-C [UI 및 자산 최종 승인](../07_approvals/REBOOT_04_C_ASSET_FINAL_APPROVED_V01.md) 완료, 04-D 동료 6/6명, 169종/338판본, 패시브24 승인 완료. 카드 아트299/584판본 정적 매핑, 보정13 승인 완료. ART-04 원본 FAIL 유지, 실제 연결 NOT_RUN, 171종 엔진 ID 미확정. 03.2 MONITOR v1.2 실행 기준 유지. [동료 UI PNG 레퍼런스](../06_art_ui/COMPANION_UI_REFERENCES_V01.md) 원본 7종 검증 완료, GitHub 바이너리 미업로드. 업로드 패키지로 후속 배치·해시 확인. 기존 효과·수치·대사·캐논 변경 금지.

04-E 첫 작업: 오퍼레이터 공통/능력12/대사294/초상화42 승인 원문 대조, 후열 OPERATOR 및 상단 OPERATION, 지원 상태/사용/쿨다운, OFFLINE, 전열 발화, 통신 우선순위와 기록, FB-05/06/08 공통 대화 호환. 작업 순서와 기존 제약은 인수인계 v1.6 §5 참조. 
이후 04-F 공통 미결(FB-09/10) → 04-G 통합 명세(FB-11, D01~06) → 총감독 구현 승인 → Codex 구현/검증 → 05 정산·성장·승급 → 06 통합/배포. 후속 콘텐츠 FB-01/02/03/07/12/13 보존. 
[플레이 피드백](PLAYTEST_FEEDBACK_V1_0.md) · [빠른 찾기](../QUICK_INDEX.md) · [작업별 선택 열람](TASK_CONTEXT_GUIDE.md)
