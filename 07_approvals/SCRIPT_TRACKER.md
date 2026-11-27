# Codex 원고 요청 추적
기준 원문: `06_codex/original/SCRIPT_REQUESTS(1).md` 또는 stage02 ZIP 내 docs/adventure/SCRIPT_REQUESTS.md (v3/v2 확인). 원본이 최우선.
| 요청 ID | 현재 | 다음 필요한 원고 |
|---|---|---|
| SCRIPT_REQ_REBOOT_PROLOGUE_001 v3 | 기존 승인 패키지 32장면, 300 조합 구조 검증 | 실제 엔진 원문 보존, 등록/능력 선택 중간 저장, 중복 지급 방지, 웹/오프라인 확인 |
| SCRIPT_REQ_REBOOT_CREW_001 v2 | 시설 9공간, 생활4, 동료 프로필 및 초상6 확보 | 영입/보류/재방문/조건 미달/정원/완료, 동료 반복 및 은퇴·개인 서사, 나머지 4명 이상, 능력/지참 작중 설명 |
| SCRIPT_REQ_REBOOT_TRAVEL_001 | 시작 거점과 환경 확정 | 정식 항로 및 지역 시간, 최초/반복 거점, 첫 항행/탐사, 심층 선택·귀환·임시 허가, 시야/리롤 안내 |
| SCRIPT_REQ_REBOOT_QUESTS_001 | 일반 의뢰 15, 상황별 등록관 대사 일부 승인 | 타일/공략 등 부족 유형, 수락/보류/포기/납품/완료/미달/기한, 변수·영수증 계약 |
| SCRIPT_REQ_REBOOT_EVENTS_001 | 미작성 | 일반 사건/행운·도전 히든/보류·재방문·승패·보상 없음 |
| SCRIPT_REQ_REBOOT_RETURN_001 | 미작성 | 첫 BattleNext 안내, 성공/철수/전멸/솔로/지원 유무/주인공 KO, 외우주 정산 설명 |
| SCRIPT_REQ_REBOOT_PROMOTION_001 | 등록관 축하 대사만 승인 | 승급 실제 의뢰 2개/허가/재도전/정산, 특별·서사 의뢰 |

원고 계약: UTF-8 BOM 없음, schemaVersion/scenes, 장면 id/track/title/blocks/choices, narration/speech/system, speech speakerId, choices id/kind/text/target 및 조건. 기존 effects는 flag/reveal/clue/relation만; 등록·이동·보상·영입 등 게임 명령 검증 후 적용. 읽기/재열람으로 지급/시간 경과 없음. 승인 원고 hash 고정, 화자/조건/분기/도달성/웹오프라인 검증. Codex가 미작성 원고를 창작하지 않는다.
