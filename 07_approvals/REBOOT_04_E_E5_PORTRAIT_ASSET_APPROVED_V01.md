# REBOOT 04-E E5 — 신규 포트레잇 자산 디자인 승인 v0.1
2026-11-29 KST · 총감독 직접 7/7 승인, 추가 요청 없음. 자산 디자인 승인에 한함. 대사별 재배치 및 E5 전체 연출 규격 별도 승인.
## 승인 사항
1. 루이 신규 시그니처 eureka 채택.
2. 루이 curious를 neutral에 통합, 기존 curious 이미지 Open/Closed 및 ID 호환용 보존. 기존 15개 대사 매핑은 별도 문맥 검토 승인 후 변경; 일괄 치환 금지.
3. 루이와 볼트 동시 눈 깜박임 허용(감사 REVIEW_REQUIRED 6쌍의 연출 의도 승인).
4. 루벨리아 happy 신규 Open 채택, 기존 승인 정지 이미지와 동일한 Closed 활용.
5. 루벨리아·시리우스 wound Open/Closed 사용 승인, 실제 깜박임 검수 필수.
6. pained는 유일한 Single 프레임, blink=false, 쌍 검증 NOT_APPLICABLE. 실제 HP 피해 일시 반응, 일반 대사 후보 제외. wound는 지속 중상용 Open/Closed.
7. wound의 자세·장비·볼트 등 외형 변화는 시각 연출만; 장비/고유 기믹/전투 규칙 및 정산 부상 변화 없음. 실제 피격/중상 판정 04-F.
## 반환 감사 근거
REBOOT_04_E_E5_PORTRAIT_ASSET_AUDIT.zip SHA-256 a986eab392216d0ec532bab0125b4787ecf2f548fbb9dad58b0f3c4e64c05a8e, 10개 반환 파일, 원본 PNG 미포함. 감사 기준 commit 353ee106fa3890740b93c80218cdee277d3561ca. Codex 보고: 제출130/규격130 PASS, 중복4, 고유126, 60쌍 52 PASS/8 REVIEW_REQUIRED/0 FAIL, Pained6 PASS, 필수 누락0. 기존 42장과 비교 동일41/교체1(Open), Closed42 추가, 신규 표정42 프레임. 상대경로 이름 충돌 주의, 중복 원본 보존. 원래 검사 결과 유지, 총감독 디자인 의도 승인으로 별도 해소; 실행 검수 NOT_RUN. 활성 후보 65표정/124프레임(59쌍+6 single), 루이 curious 1표정/2프레임 호환 보존, 총66표정/126프레임. 원본 바이너리·실제 배포 경로·해시 재검증·레지스트리 적용은 별도. 이 기록은 원본 이미지 수정/업로드가 아님.
## 후속
기존 승인 원고294개 전수 표정 재검토. ID/텍스트/조건 불변, 변경 후보와 사유 제시 후 총감독 승인. Pained/Wound 일반 통신 후보 제외. 기존 레지스트리 및 매핑 직접 수정 금지(별도 적용 승인/구현 단계). E5 진행 중, E6 미진입.
근거: [기존 레지스트리](../06_art_ui/PORTRAIT_REGISTRY_CURRENT.json), [대사 매핑](../05_scenarios/approved/operator_expressions/OPERATOR_DIALOGUE_WITH_EXPRESSIONS.json), [FB](../08_roadmap/PLAYTEST_FEEDBACK_V1_0.md), [E4](REBOOT_04_E_E4_COMMUNICATION_APPROVED_V01.md).
