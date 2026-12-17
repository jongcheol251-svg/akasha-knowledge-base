# 변경 근거

- cx/runtime.js cxBegin과 reboot04-engine.js finishPartyStart는 기본 드로우 뒤 충전 선택이 생기면 startFrame에 소유자·턴·잔여 전열을 기록한다. chooseCharge는 응답과 L03을 처리하고 프레임을 한 번 소진한 다음 resumeStart로 진행한다. 기존 개전 유물과 P13을 같은 시점에 덮어쓰지 않는다. safety.json과 branches.json 참조.
- reboot04-battle.js는 대기 소유자와 계속점 검증, 모드별 대상 및 실제 소비량·할인 표시, CX 정의별 카드군을 연결한다. reboot04-ui.js는 기존 전술 단말기의 agentWidgets, submitPlay, 카드 이미지와 슬롯 메뉴에 CX를 연결한다. 수량을 큰 배열로 열거하지 않고 입력 시 재검증한다.
- store.js의 expected 비교를 토큰에서 원문 전체로 바꿨다. slots.js가 쓰기를 순서대로 수행한다. setItem 예외 후 동일 원문이면 통지 유실로 기록하고 재확인한다. 처음 복구 버튼이 삭제 처리 내부에 들어간 문제를 수정해 슬롯 행에 분리했다. 자동화는 복구 서비스 경로를 검증했다.
- reboot04-app.js의 exploration이 지도의 원문과 타일 식별자를 붙인다. settle은 잠금 아래 원문 일치를 확인하고 기존 FarExplore.dispatch로 한 번 정산한다. integrate.cjs는 보존 HTML의 모듈 경계를 찾아 독립 파일을 쓴다. 단일 게임 빌드는 node integrate.cjs를 사용한다.
- IMP01의 L-C05 피난 대상 선택 오류는 기존 runs.json에 보존했다. IMP02에서는 생존한 피난처가 있는 적을 제외해 일반 표본 전체를 재실행했다.