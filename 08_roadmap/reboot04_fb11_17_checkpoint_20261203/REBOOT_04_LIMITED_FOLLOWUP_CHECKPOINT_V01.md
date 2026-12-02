# REBOOT 04 제2차 제한 후속 구현 체크포인트 v0.1

2026-12-02 KST · 총감독 승인에 따른 실행 권한 오버레이

| 범위 | 기획/승인 상태 | 실제 실행 |
|---|---|---|
| G0~G8 | FINAL APPROVED | 기존 승인 진행 유지 |
| FB01~04 | APPROVED | PR15 부분 구현 유지 |
| FB06 전투 | ADOPTED / LIMITED IMPLEMENTATION APPROVED | 신규 후보 NOT_RUN |
| FB11 기존 승인 자산 | LIMITED IMPLEMENTATION APPROVED | 신규 후보 NOT_RUN |
| FB09/10 기본 개선 | LIMITED IMPLEMENTATION APPROVED | 신규 후보 NOT_RUN |
| FB05/06 잔여/07/08 | CP-13 FINAL APPROVED DESIGN | IMPLEMENTATION HOLD |
| FB11 추가 장식, FB12 | REVIEW CANDIDATES | HOLD |
| W11 | 완료 조건 미충족 | BLOCKED |
| GitHub/KB 수정, PR 생성/병합, 릴리스, 05/06 착수 | 별도 승인 | NOT_AUTHORIZED |

기준 main `f210de5ec8c2a8bdf9d882ef7a189f35e2643b80`, PR14 `78e07c283d033687111f43237944a08c4792441f`, PR15 `1ee77000ec65c2c45277bf75230430c59d1138e0`. 인수인계 재개 시 GitHub 읽기 전용으로 조회. 본 지시서 작성 시 새로운 원격 조회나 소스/실행 재검수는 수행하지 않았다. 착수 직전 다시 확인할 것.

신규 승인 원문은 동봉 LIMITED_APPROVED_V01, 실행 조건은 LIMITED_FOLLOWUP_IMPLEMENTATION_DIRECTIVE_V01. 기존 승인 패키지의 HOLD는 명시한 변경 범위만 해제되며 GitHub 쓰기 권한은 부여하지 않는다. 원문·동봉 자산·역사 검수 보존. 이번 전달 구성 및 문서명은 작업 관리를 위한 제안이며 기존 KB 경로나 공식 테스트 ID 변경이 아니다.

작성 검증: 원본 인수인계 ZIP 내부 계층 CRC 및 체크섬30건, CP-13 주인공 PNG5종의 SHA-256/1024×1024/RGBA/알파 범위0~255 확인. 인수인계 ZIP SHA-256 `cd4f2e66f20ac49c6ffd33214dcb3953d91f36da257c3f926a2673c3c374ac79`. PR15 실제 HTML/소스 ZIP/캡처22개 실물 미첨부로 독립 실행 및 해시 검수 미수행. 새 실제 구현·빌드·검수·GitHub 쓰기 미수행. 적 승인 정식 원본 및 매핑은 미확인, 예시 금지. 새 검수 ID/수량 채택 없음. 후보 치수는 실측 검토값.

다음 재개: ① 동봉 승인 원문 → 정식 지시서 → 원본 인수인계/CP-13 → 최신 기준 읽기 전용 대조 ② PR15 로컬 후보 안정화 ③ FB06/11 자산 연결 ④ FB09/10 개선 및 통합 검수 ⑤ 실제 개발 후보 반환 및 총감독 화면 검토. 변경된 자료만 재검토.