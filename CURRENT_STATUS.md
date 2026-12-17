# 현재 상태 · REBOOT 04 실제 구현

**기획**　G8-FINAL-01~03 승인 및 PR #13 병합으로 G0~G8 기획 마감. 별도 개발 실행본의 구현·빌드·검수 착수 승인. [총감독 승인](07_approvals/REBOOT_04_G_G8_FINAL_IMPLEMENTATION_APPROVED_V01.md) · [실제 구현 지시](09_development/checkpoint/REBOOT_04_CODEX_IMPLEMENTATION_DIRECTIVE_V01.md)

**실행**　보존 기준 REBOOT 03.2 MONITOR v1.2. 별도 REBOOT 04 개발 후보 실행 중 일부 결과 확인. G6-PLAN-05 PASS, Node 회귀265건·브라우저3환경 실행. 적 1024×1024 원본 수용 공간을 확인했다. [구현·검수 보고](09_development/returns/reboot04_implementation/IMPLEMENTATION_VALIDATION_REPORT.md) · [실제 실행 상태](09_development/returns/reboot04_implementation/WORKSTREAM_RESULTS.csv)

**미결**　W02~W08 일부와 W10 전체 규격의 통합 구현·검수가 남아 있다. W11 완료 차단. 승인 카드·유물·지원·저장·재생의 전체 동작과 검수 증빙이 필요하다. 적 원본과 전환은 제작·연구 중, 예시 제외. 정책이 필요한 실제 경합은 [미결 표](09_development/returns/reboot04_g8/G8_BLOCKERS_AND_DEFERRED_ITEMS_V01.csv) 조건을 따른다.

**재개**　[재개](08_roadmap/RESUME.md)에서 구현 범위와 테스트 증거를 확인한다. 최종 릴리스, 새 PR main 병합, REBOOT 05 착수는 별도 승인이다.

**후속 기획(별도 작업선)**　[탐사 이벤트 로드맵](08_roadmap/EXPLORATION_EVENTS_ROADMAP.md) · [v0.6 체크포인트](08_roadmap/EXPLORATION_EVENTS_V06_DESIGN_CHECKPOINT.md) · [승인 기록](07_approvals/EXPLORATION_EVENTS_V01_V05_APPROVAL_RECORD.md). 상세10종/승인6종/검토4종. EV-14 보류, v0.6 검토 8건 대기. 기존 REBOOT 04 실행·검수 범위 및 후속 착수 승인 경계 유지.

**검토 경계**　PR15는 별도 개발 검토 브랜치 병합, main과 구분. CCI v0.3/v0.4 원문 미확보; [통합 인계 후보](09_development/returns/exploration_event_kb_review_20261206/ROADMAP_INTEGRATION_CHECKPOINT.md). W11 BLOCKED. 탐사 기획 후보 정식 채택·자동 색인 검수·병합은 보류.

## EN 적 콘텐츠 · 2026-12-12

[기술 이관 및 재개](08_roadmap/enemy_content/EN-10/EN_INTEGRATION_REPORT.md) · [검수](08_roadmap/enemy_content/EN-10/EN_VALIDATION.md) · [미결](08_roadmap/enemy_content/EN-10/EN_OPEN_DECISIONS.md). 이전 제작 중 표기는 역사 상태다. 제작 보고 318장 실물 확인, 배포 미등록. §74 명칭 정정·EN5 마감·호흡 V04 우선. 로컬 ECI01과 EN 연구 66종 및 조우 83개를 구별한다. W11 차단 유지.

## EN-11 전투 통합 개발 후보

[EN 연구 자료](08_roadmap/enemy_content/EN-10/EN_MECHANIC_IMPLEMENTATION_TRACE.csv) · [실제 구현 및 검수](09_development/returns/en11_combat_integration/EN11_FINAL_IMPLEMENTATION_REPORT.md) · [재개 지점](09_development/returns/en11_combat_integration/EN11_RESUME_CHECKPOINT.md). 83개 연구 조우를 시험실에서 실행했다. 개별 기믹·저장 크기·배치 검토가 남아 EN-11은 PARTIAL, W11은 BLOCKED다. EN-10 당시 실측과 승인 이력을 보존한다.

## REBOOT 04-I · 2026-12-13

PR #20 일반 병합 7bd32ae로 EN-11 기술 자료를 인수했다. 기존 전술 단말기에서 연구 전투를 실행한다. [착수 지시](09_development/checkpoint/REBOOT_04_I_IMPLEMENTATION_DIRECTIVE_V01.md) · [통합 검수](09_development/returns/reboot04_i_combat_integration/REBOOT_04_INTEGRATION_REPORT.md) · [재개](09_development/returns/reboot04_i_combat_integration/REBOOT_04_RESUME_CHECKPOINT.md).

I0 PASS, I1~I6 PARTIAL. W01·W09 기존 PASS 유지, 이번 서체 검사는 일부다. W02~W08·W10 및 EN-11 PARTIAL, W11 BLOCKED. D01~16 미결. 정식 배치·출시·후속 개발 미승인.


## CX-IMP-03 · 04-I 후속 개발 검토

[세 카드셋 통합 기준선 후보](09_development/returns/cx_imp03/README.md) · [회귀 결과](09_development/returns/cx_imp03/FINAL.md) · [후속 7개 카드셋 지침](09_development/returns/cx_imp03/GUIDE.md) · [공통 기술 부채](09_development/returns/cx_imp03/DEBT.md)

PR #21 기반의 별도 검토 분기다. 공통 UI 33건 통과. 정식 항행·배포와 병합은 보류하며 W11 및 역사 저장 실패를 유지한다.
