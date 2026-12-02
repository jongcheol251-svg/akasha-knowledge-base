# ChatGPT 기획 재개 · REBOOT 04-G G8

《먼빛의 항로 — FAR LIGHT》 · 2026-12-02 KST · 총감독 검토용

G7 직접 승인을 등록했다. G7 저장·회귀 기술 분석과 검수 G7-T01~12가 채택됐다. 신규 검수는 NOT_RUN이다. 기존 32,768 UTF-8 바이트 정식 한도, 자동1·수동10, 구 캠페인·저장 파일 보존, G3 구40/신109 자동 비승계, G4 현재 탐사 통신 종료 및 G1-D06 승인 조항을 이어 적용한다. 새 스키마 이름·저장 백엔드·새 한도와 포맷 이관은 승인 대기 또는 기술 후보다. [G7 직접 승인](../../../07_approvals/REBOOT_04_G_G7_FINAL_INTEGRATION_APPROVED_V01.md) · [G7 최종 통합](../../../08_roadmap/REBOOT_04_G_G7_SAVE_REGRESSION_INTEGRATION_V01.md)

G8 검토는 [Codex 구현 지시서 초안](G8_CODEX_IMPLEMENTATION_SPEC_DRAFT_V01.md), [요구사항 2,762행](G8_REQUIREMENT_TRACE_MATRIX_V01.csv), [11개 구현 단위](G8_IMPLEMENTATION_WORKSTREAM_MAP_V01.csv), [검수 803행](G8_REGRESSION_TRACE_MATRIX_V01.csv)에서 재개한다. 현재 코드 비교 기준은 MONITOR v1.2다. 541개 카드/유물/포트레잇/UI 원본을 다시 해시했고, 공식 서체4종의 TTF7·OFL4를 확보해 버전·출처·SHA-256을 기록했다. 배포/장착/실행은 승인 이후다. [자산·배포 준비 표](G8_ASSET_AND_RELEASE_READINESS_V01.csv)

- **REBOOT 04 의무**　Chakra Petch, IBM Plex Sans KR, D2Coding, Noto Serif KR 실제 적용. 승인 용도와 굵기, 자체 웹 배포/무통신 단일 HTML, 한글/한자/영문/수치/기호와 모바일 가독성을 실제로 확인하고 G6-PLAN-05를 통과한다. 05/06 이관 제외. 적 UI의 1024×1024 원본 수용 공간도 별도 필수다. [서체 직접 지시](../../../07_approvals/REBOOT_04_G_G8_DIRECTOR_FONT_SCOPE_APPROVED_V01.md) · [적 직접 지시](../../../07_approvals/REBOOT_04_G_G6_D01_D02_ENEMY_PORTRAIT_APPROVED_V01.md)
- **조건부 기획 요청**　G-OPEN-02 실제 승인 명시 무료 직접과 할인 경합, G4-COND-01 실제 지원 안내 경합, G5-COND-01/02 실제 턴 경고나 어검방진 드래그 충돌, G7-POLICY-01/02 구 접근 장애 또는 무손실 용량 결격에서만 원문·영향·재현/대안을 갖춰 총감독 확인을 요청한다. 확인된 승인 범위에서 지금 즉시 필요한 새 설계 결정은 발견되지 않았다. [미결·이관표](G8_BLOCKERS_AND_DEFERRED_ITEMS_V01.csv)
- **후속·기술 적용**　적 전환 조건과 원본은 총감독 연구 중이며 예시 이미지는 제외한다. G6 A/A의 실제 음원·추가 VFX는 승인된 기본 표시를 쓰면서 후속으로 남긴다. FIELD·주인공 Pained/Wound는 원본을 확인할 때만 요청한다. 04 전투 결과 계약 이후 05 실제 캠페인·경제 정산, 06 후속 확장 순서를 유지한다. [데이터·인터페이스 계약](G8_DATA_ID_AND_INTERFACE_CONTRACT_V01.md)
- **검수 상태**　ART-04 원본13 FAIL과 보정13의 정적 적합, E5 8건 검토 필요/실재생 NOT_RUN, GIF 사본 불일치/브라우저 메뉴 확대 NOT_RUN, KB 과거 실패를 구별한다. 과거 376건/260 fixture를 신규 통과로 합치지 않는다. [G7 채택 명세](../../../08_roadmap/REBOOT_04_G_G7_SAVE_REGRESSION_INTEGRATION_V01.md)

총감독은 검토 PR에서 11개 단위의 범위·선행 조건·증빙을 확인한 뒤 G8 최종 명세 채택 여부와 실제 구현 착수 여부를 별도로 결정한다. main 병합은 별도 승인이다.
