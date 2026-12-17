# CX-IMP-03 · 차기 개발 기준선 후보

04-I 개발 PR #21의 e3fc399 위에서 리샤·루이·백하 전투 통합본을 인수했다. 개발 기준선은 조건부 사용 가능하다. #21과 이 변경 모두 병합 전이며 정식 배포 승인은 별개다. 이전 개발본과 사용자 저장을 변환하지 않는다.

## 인수 및 실행

- [통합 기술 명세](spec/CX-INT_FINAL_TECH_SPEC_v1.0.md)와 [승인 계약 11건](spec/CX-INT_APPROVED_EVENT_CONTRACT_v1.2.md)을 함께 적용한다. 같은 조항은 후속 승인과 [TECH05](spec/TECH05_FINAL.md)를 우선한다. spec의 세 인물별 원문과 [키워드 강화](spec/CARD_KEYWORD_ENHANCEMENT_CX_DESIGN.md)는 근거 자료다.
- [공식 ID](spec/CX_ID_REGISTRY_DESIGN.json)의 seed는 로컬 절대 경로를 생략했다. 설계 당시 등록 대기 표기는 역사 기록이다. [구동 목록](source_delta/cx/catalog.json)과 [판본 매핑](spec/ART_ID_JOIN_122_242.csv)을 대조한다. BA10~13의 구 키는 그림 파일 해시로 사용하지 않는다.
- 전체 개발 소스 CX-IMP-02_SOURCE_v1.0.zip을 별도 개발 디렉터리에 풀고 [빌드 안내](source_delta/BUILD.md)에 따라 Node 24에서 node integrate.cjs를 실행한다. out/CX-IMP-02.html이 현재 플레이 후보본이다. 서체와 기존 원본·자산은 로컬 전체 소스에 포함되며 이 자료실에는 source_delta의 변경 모듈과 검증 코드만 둔다. 자료실 단독으로는 빌드할 수 없다.
- 전체 소스 ZIP도 해당 개발 디렉터리에 두고 이 문서 위치에서 node verify.cjs "<개발 디렉터리>"를 실행하면 소스·빌드 해시와 연결을 재검사한다. 개발 폴더에서 jsdom 26.1.0을 Node가 찾을 수 있도록 설정하고 node base/tests/ui.test.cjs를 실행한다.
- [최종 검수](FINAL.md) · [공통 기술 부채](DEBT.md) · [후속 7개 카드셋](GUIDE.md) · [IMP02 측정 기록](review/TEST_RESULTS.json)