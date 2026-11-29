# REBOOT 04-R R6-4 — 유물 외형·NovelAI 제작 및 자산화 검토안 v0.1
2026-11-30 KST · DRAFT / 총감독 승인 대기. 실제 이미지 0/109 검증, 실제 제작·구현 NOT_RUN. 
근거 [R6-3 승인](../07_approvals/REBOOT_04_R_R6_DESCRIPTION_APPROVED_V01.md), [109종 평가 기준](REBOOT_04_R_INDEPENDENT_REVIEW_PACKET_V02.md) blob 01ee02256bf8dbf7ec8f9fa5ea8927642e60f506, [설명문 v0.2](REBOOT_04_R_R6_DESCRIPTION_AUDIT_DRAFT_V02.md) blob 76ada17f3f3c894ac79caa65f678b2b4d1734fa1, [04-C UI 승인](../07_approvals/REBOOT_04_C_TACTICAL_CARD_UI_APPROVED_V04.md), [04-C 자산 승인](../07_approvals/REBOOT_04_C_ASSET_FINAL_APPROVED_V01.md).
## D01 외형/스타일
기존 물건 콘셉트 전부 보존. 손으로 그린 애니메이션 게임 인벤토리 물품, SF+판타지 혼합, 단독 물체, 선명한 윤곽/제어된 조명/작게 축소해도 식별되는 실루엣. 인물, 손, 서사 스포일러, 문자/로고/UI 프레임 제외. 일반 청회색·희귀 보라색·특별 금빛은 기존 카드 UI 방향 계승을 제안하되 물체 고유 색상 강제하지 않음. 희귀도 프레임은 UI 별도 레이어, 이미지 자체에 생성 금지. Rarity 이름/형태도 병용. C01 기본 아이콘은 중립 오팔빛 단일 결정 1개, 능력 분기 표시문 기존대로. 능력별 색조는 후속 UI 표현 후보(실제 파일 추가/정체 노출 금지), C04 단일 계측기.
## D02 생성/납품 규격 제안
정사각형 1024×1024 최종 PNG RGBA, 배경 투명, 물체 바깥 그림자 제거. 생성 단계에서 단색 중성 회색 배경을 사용하고 별도 마스킹/알파 처리를 거쳐 납품. NovelAI가 직접 투명 PNG를 생성한다고 가정하지 않음. 물체 외곽 안전 여백 최소 8%를 권장 목표로 설정(기존 카드와 다른 유물 신규 제안), 1024px 기준 약82px; 중앙 배치, 세로/가로 긴 물건의 자연 비율 보존. 64/96/128px 축소 검토, 실제 UI 크기 04-G. 원본과 가공본 별도 저장, 기존 이미지 원본 덮어쓰기 금지. 모델/샘플러/seed/steps/guidance는 총감독 사용 환경별 시범 제작 후 결정, 임의 고정 없음. 동일 스타일 프롬프트 + 개별 물체 프롬프트 + 네거티브 프롬프트.
## D03 109종 제작 연결표
[109종 전체 프롬프트 및 자산 레지스트리 CSV](REBOOT_04_R_R6_RELIC_ASSET_REGISTRY_DRAFT_V01.csv): 109개 고유 code/기존 원문 정의 ID, 이름, 등급, 소유/자격, 지참, 획득 정책, 최신 L1, L2/L3 및 카운터 참조, 기존 외형, 개별 영문 프롬프트, 완성형 positive/negative, 제안 파일명/경로, 검수군, NOT_CREATED/빈 해시. P21 최신 L1 반영. C01/C04 능력별 L1은 R6-3 v0.2 분기 표 참조. 엔진 ID와 실제 배포 경로는 04-G에서 확정, 이 파일명은 원문 정의 ID를 이용한 제안이며 실제 연결 아님. S18/P28 지참 불가. 기존 효과/명칭/분포 불변. 
공통 positive: `game inventory item icon, single isolated object, detailed hand-painted anime game item illustration, grounded science fantasy, clean confident silhouette, controlled three-quarter view, centered composition, crisp edges, soft studio lighting, plain solid neutral gray background, no cast shadow outside object,` + 개별 subject + `, no character, no hands, no scenery, no interface frame, no readable text, no logo, no watermark`.
공통 negative: `person, character, hands, face, scenery, complex background, pedestal, interface, border, frame, lettering, logo, watermark, cropped object, excessive glow, blurry, low contrast, photorealism, duplicate object`.
|코드|명칭|기존 외형|NovelAI 개별 subject|
|---|---|---|---|
|P01|중량 분산 버클|하중을 분산하는 자석 버클|wide magnetic load-distribution buckle, brushed titanium, two opposed locking jaws, dark blue inset|
|P02|미세 파쇄침|균열을 남기는 세라믹 침|single slender ivory ceramic fracture needle, angular faceted tip, fine hairline cracks on ceramic|
|P03|충격 기록계|충격 파형이 찍힌 손목 계기|compact circular wrist impact recorder, dark metal cuff, cyan waveform behind glass|
|P04|회복 반응 섬유|치유에 반응하는 생체 섬유 띠|rolled strip of pale green bioresponsive woven fibers, luminous threads, soft medical fabric|
|P05|세 번째 리벳|세 개의 표시등이 있는 리벳|short industrial rivet with three distinct amber indicator lights along the shaft, dark steel|
|P06|잔편 수집통|카드 파편을 담는 투명 용기|small transparent cylindrical collection jar, angular card fragments inside, silver screw cap|
|P07|지연 점화 캡슐|두 번째 눈금에서 점화되는 캡슐|upright ignition capsule with two gauge marks and warm orange spark at the second mark, dark alloy shell|
|P08|위험 반응 패치|변색하는 경고 패치|flexible warning patch with a diagonal transition from yellow to red, small rectangular textured fabric|
|P09|정비용 호흡기|소형 호흡기와 필터|compact respirator with twin rounded filters, cream ceramic mask shell and gray straps|
|P10|재편성 표식|재배열 방향이 그려진 금속 표식|flat hexagonal metal marker engraved with circular rearrangement arrows, worn steel|
|P11|접이식 차폐판|접힌 세 면의 차폐판|three hinged dark-blue shielding panels folded into a shallow zigzag, solid metal|
|P12|생존자의 인장|오래된 구조대 인장이 새겨진 부적|aged oval rescue-service amulet, engraved abstract rescue emblem, weathered copper|
|P13|별실의 실타래|은은하게 빛나는 별빛 실을 감은 실패|small spool of fine silver-blue luminous starlight thread, dark wooden core|
|P14|야생의 이슬결정|외계 식물 잎에 응결된 투명 결정|single translucent dew crystal resting on a curled alien plant leaf, clear aquamarine|
|P15|압력 조절 밴드|압력 게이지 달린 밴드|adjustable dark pressure-control band, round analog pressure gauge and narrow buckle|
|P16|과부하 적산계|회전식 적산 계기|cylindrical rotating totalizer instrument, stacked counting drums with abstract ticks, gunmetal and amber|
|P17|경량 연동 클립|초경량 탄성 클립|single lightweight spring clip, narrow open jaws, polished pale titanium|
|P18|연계 조준 렌즈|두 렌즈가 하나의 초점을 만드는 광학구|compact binocular-like double optical lenses converging on one central focal point, cool teal glass|
|P19|연속 충격 분석기|세 단계 파형을 분석하는 모듈|rectangular shock analysis module with three separate stepped waveform windows, charcoal and orange|
|P20|차폐 정렬 장치|차폐판의 각도를 맞추는 조절기|small angular shield alignment jig, adjustable articulated bracket with graduated arc, slate steel|
|P21|복원 완충액|파손된 생체조직을 복원하는 완충액|short sealed medical vial of pearlescent turquoise restorative fluid, protective silver collar|
|P22|숙련 회로|강화 표시가 새겨진 회로|flat rectangular circuit chip with a raised abstract upward-chevron marking, green traces|
|P23|기억의 책갈피|기억의 흔적을 남기는 오래된 책갈피|aged narrow bookmark with faint silver traces of memory, folded ribbon tip, dark indigo|
|P24|응급 각인기|휴대형 카드 각인 도구|handheld compact card-engraving stylus with a short precision head, warm brass and black grip|
|P25|개인용 교정 틀|카드 모서리를 교정하는 금속 틀|rectangular metal calibration frame sized for a card corner, adjustable screws and square jaws|
|P26|이중 리듬 발진기|교차 박동하는 쌍발 발진기|paired oscillating cylinders linked by a bridge, alternating amber and cyan pulse lights|
|P27|과밀 연산실|발열하는 다층 메모리 상자|dense stacked memory blocks in a compact dark housing, thin red heat vents, layered silhouette|
|P28|분기 인쇄 원판|두 갈래로 갈라지는 인쇄 원판|round printing die split into two branching halves, polished brass, bifurcating etched groove|
|P29|수집가의 진열함|작은 물건을 정리하는 황동 테두리 진열함|small open shallow display case with brass rim, several empty neat compartments, dark velvet lining|
|P30|비움의 백옥|아무 문양도 없는 매끄러운 백옥 조각|single smooth unmarked polished white jade pebble, simple asymmetrical silhouette|
|P31|소수의 방패|작은 방패 두 개가 겹쳐 새겨진 금속 휘장|small round metal insignia engraved with two overlapping shields, one larger shield behind|
|P32|홀로 걷는 별|고독한 항해자의 별 모양 목걸이|single star-shaped pendant on a short necklace loop, silver with one soft blue point of light|
|S01|보행 보정 비콘|작은 발걸음 표시 비콘|short standing navigation beacon, abstract footprint symbol on a small illuminated panel, orange-gray base|
|S02|정밀 채집망|세밀한 다층 채집망|folded fine multilayer harvesting mesh, green-gray fibers and oval frame, visible layered net|
|S03|변경 통행 증표|낡은 개척단 통행증|worn rectangular frontier expedition pass, faded abstract route mark, aged metal card|
|S04|교환용 인장|동전 모양의 교환 인장|round coin-shaped trade seal with abstract exchange arrows, warm bronze|
|S05|정화의 인장|정화 문양을 새긴 오래된 인장|old upright stamp with carved cleansing motif, pale stone handle and circular base|
|S06|개척자의 보급함|낡은 개척대 보급 상자|weathered expedition supply crate with reinforced corners and a simple latch, olive gray|
|S07|야전 수분 저장기|분배관 달린 수분 저장기|compact field water reservoir with several branching distribution tubes, translucent pale blue tank|
|S08|협동 차폐 매트|네 방향으로 펼쳐진 차폐 매트|four-direction unfolded shielding mat, square central hub and four flexible reinforced flaps, deep blue|
|S09|교란 신호탄|노란 전파 신호탄|single yellow radio signal flare canister, small stylized wave motif, bright yellow cap|
|S10|수호자의 매듭|여러 가닥의 보호 부적 매듭|protective charm knot made from several thick interwoven cords, ochre and dark blue|
|S11|전진 기지 좌표판|접이식 지역 좌표판|open folding coordinate board with abstract topographic grid, slate plates and teal markings|
|S12|희귀 표본 추출기|외계 표본을 분리하는 정교한 추출기|precision alien sample extractor, narrow pronged tool with a tiny sealed specimen chamber, silver and violet|
|S13|공방 협약 문서|공방 서비스 도장이 찍힌 문서|folded workshop agreement paper with one abstract service stamp, beige and dark red wax|
|S14|고객 신용패|전자 신용패|slim electronic credit token, rounded rectangular shape, luminous violet circuit stripe|
|S15|공동 전술 시계|여러 초침이 맞물린 전술 시계|round tactical clock with multiple interlocking clock hands, dark case and pale dial, no numerals|
|S16|전술 교신 허브|여섯 불빛의 연결 허브|compact hexagonal communication hub with six separate glowing lights, blue-gray casing|
|S17|선봉 깃발|찢어진 선봉대 깃발|small torn vanguard flag on short pole, weathered crimson fabric, abstract unlettered emblem|
|S18|발굴권 증서|두 개의 인증인이 찍힌 발굴권|archaeological excavation certificate with two distinct abstract authentication seals, parchment and brass|
|S19|선행 점화 엔진|과열 경고등이 켜진 소형 엔진|small exposed ignition engine, heavy round housing and orange overheat warning lamp|
|S20|귀환 화물 봉인기|봉인된 화물 상자의 금속 잠금장치|solid metal cargo-lock mechanism with a sealed latch and reinforced rectangular base, dull gold and steel|
|M01|익숙한 주문의 색인|자주 쓰는 주문의 위치가 표시된 접이식 색인표|fold-out spell index with several colored tabs and abstract glyph marks, aged cream paper, blue binding|
|M02|청금석 주문패|얇은 사각판과 청금석으로 장식된 주문패|thin rectangular spell tablet with lapis lazuli inlays and abstract etched glyphs, deep ultramarine|
|M03|접힌 결계도|접어서 작은 틈새를 표현한 결계 설계도|folded barrier blueprint, triangular folds forming a small protected pocket, violet ink lines on parchment|
|M04|미완의 주문집|연구자의 주석과 빈 페이지로 채워진 주문집|open unfinished spellbook, blank pages and sparse abstract margin markings, dark leather and brass clasp|
|H01|풀잎으로 엮은 부적|마른 풀과 작은 돌로 엮은 부적|small talisman woven from dried grass and tiny stones, natural tan and moss green|
|H02|흙으로 빚은 표상|표면에 단순한 무늬가 새겨진 흙인형|simple hand-shaped clay figurine with shallow abstract carved patterns, terracotta|
|H03|상생의 고리|두 줄기의 덩굴이 서로를 감싼 목제 고리|wooden ring wrapped by two entwined vine stems, olive green and warm wood|
|H04|계절의 원환|싹·바람·돌을 표현한 세 조각의 원형 목판|circular wooden disk made of three distinct segments bearing sprout, wind and stone motifs, earthy tones|
|N01|현장 수리 공구|접이식 공구와 정밀 절단 날|folding repair multitool with precision cutting blade and hinged tool body, industrial steel|
|N02|전술 거리계|거리 눈금과 조준 표시가 있는 휴대 광학계|portable optical rangefinder with graduated marks and reticle, dark olive housing and red optical glass|
|N03|예비 장비 가방|모듈을 빠르게 교체하도록 설계된 장비 파우치|compact modular equipment pouch with removable tool cartridges, gray fabric and straps|
|N04|현장 작전 교범|전술 도식과 교전 절차가 인쇄된 휴대 교범|small tactical field manual, dark olive cover and exposed abstract engagement diagrams, no writing|
|Q01|마음의 닻|손안에 쥘 수 있는 매끈한 무채색 돌|single smooth palm-sized charcoal stone, muted gray, softly rounded irregular shape|
|Q02|심상 증폭구|심상을 집중하도록 제작된 반투명 구체|translucent focus orb with a small bright center, lavender glass, simple spherical silhouette|
|Q03|고요한 심상|한 가지 점을 바라보며 집중하는 데 쓰는 작은 흑경|small black meditation mirror, flat obsidian disk with one central focal dot, thin silver rim|
|Q04|단일 심상의 렌즈|여러 상이 하나의 점으로 모이는 투명 렌즈|clear optical lens assembly with several faint images converging into one point, crystal glass|
|W01|수련자의 납추|오래 사용한 무게추 한 쌍|pair of worn training weights, short dense metal plummets with cloth loops|
|W02|호흡의 매듭|호흡과 동작의 순서를 기억하는 매듭끈|single training cord with several clearly tied breathing rhythm knots, red-brown fiber|
|W03|전환의 옥대|힘을 다른 방향으로 유도하는 수련을 상징하는 옥제 허리띠|curved jade training belt with segmented green jade plaques and cloth backing|
|W04|기혈 순환도|경혈과 동작의 흐름을 도식화한 비단 수련도|folded silk training diagram showing abstract meridian paths and movement curves, ivory silk and red lines, no text|
|C01|기억의 공명석|불규칙한 빛을 내는 작은 결정; 능력별 색상, 기원 미확정.|small irregular crystal emitting soft opalescent light, faceted asymmetrical shape, neutral iridescence|
|C02|먼 길의 표식|오래된 항로 표식이 새겨진 작은 금속 패.|small worn metal route token engraved with an abstract long-distance navigation mark, dark silver|
|C03|흩어진 기억의 색인|내용 일부가 지워진 작은 색인 수첩.|small battered index notebook with partly erased abstract marks, faded blue cover|
|C04|미지의 파형 기록기|네 가지 파형을 기록할 수 있는 손바닥 크기 계측기; 실험/정체의 비공개 설정 노출 금지.|palm-sized waveform recorder with four abstract waveform traces on one dark glass screen, neutral metal casing, no readable labels|
|L01|볼트의 작은 배터리|볼트가 좋아하는 AA형 배터리 한 쌍.|pair of compact AA-shaped cylindrical batteries, bright blue and copper terminals, no brand labels|
|L02|전환 회로|두 출력 방향을 가진 교체식 회로.|replaceable circuit board with two clearly diverging output connectors, green circuit traces|
|L03|공명하는 톱니바퀴|서로 맞물린 두 개의 소형 톱니바퀴.|two small meshing gears, one brass and one steel, subtle blue energy at the point of contact|
|R01|페블스의 조약돌|곰 발자국을 닮은 작은 둥근 돌.|small rounded river pebble with a natural bear-paw-shaped marking, warm gray stone|
|R02|맑은 물의 병|투명한 물을 담은 작은 유리병.|small clear glass bottle filled with transparent water, cork stopper, delicate pale blue reflections|
|R03|함께 걷는 두 발자국|개와 곰 발자국이 나란히 새겨진 부적.|simple small wooden amulet engraved with a dog paw and a bear paw side by side, natural brown|
|B01|예비 클로버|클로버 모양의 작은 행운 장식.|small four-leaf clover-shaped lucky charm, polished green enamel and bronze loop|
|B02|방송 사고 매뉴얼|급한 상황에 펼쳐 보는 방송 대응 수첩.|compact emergency broadcast pocket handbook with folded page corner and abstract studio symbol, red cover|
|B03|베테랑의 행운 주사위|모서리가 닳은 주사위 두 개.|pair of visibly worn six-sided dice with rounded corners and conventional pips, ivory and dark blue|
|SIR01|충격 완충 모듈|교란 신호를 흡수하는 완충 부품.|compact shock-buffer module with layered shock-dampening pads and a dark metal housing, cyan accents|
|SIR02|폐열 회수기|회수한 열을 방출하는 작은 방열판.|small finned heat sink, stacked copper fins with subtle orange heat glow, compact rectangular form|
|SIR03|중복 백업 장치|두 개의 기억 매체가 결합된 백업 장치.|dual memory cartridges physically joined by one bridge connector, black metal and twin amber lights|
|RI01|가족사진이 든 펜던트|가족을 떠올리게 하는 닫힌 사진 펜던트.|closed oval hinged photograph locket, worn silver and small soft ribbon, no visible portrait|
|RI02|헌신의 방패끈|무지개 결속 방패에 어울리는 보강 끈.|reinforced shield strap, multicolored woven fabric with a sturdy metal buckle, compact loop|
|RI03|생명의 맥박|박동을 시각화하는 생체 반응 계측 장식.|small wearable biometric pulse ornament with a soft red pulse waveform in glass, warm metal rim|
|BA01|정비된 검집|소드캐리어의 수납·전개를 돕는 작은 정비 부품.|small swordcarrier storage and deployment fitting, polished steel bracket shaped like a miniature sheath mount|
|BA02|호위의 옥패|검을 지키는 문양이 새겨진 옥패.|flat green jade plaque engraved with an abstract protective sword motif, braided short loop|
|BA03|검흔의 비단|검흔이 남은 비단 조각; 청명검의 비공개 서사 노출 금지.|folded piece of pale silk bearing a single sword-cut mark, restrained gray and ivory palette|
|AG01|협공의 표식|서로 교차한 두 화살표가 새겨진 전술 표식.|flat tactical marker engraved with two intersecting arrows, angular steel plate|
|AG02|상호 엄호 휘장|등을 맞댄 방패 두 개가 새겨진 휘장.|tactical insignia with two shields standing back to back, wide symmetrical metal shape|
|AG03|현장 수신기|작전실 통신 주파수에 맞춘 휴대 수신기.|compact handheld field radio receiver with short antenna and teal frequency display, dark rubber casing|
|AG04|교대 지휘봉|두 사람이 번갈아 작전을 지시하는 모습을 상징한 작은 지휘봉.|small command baton with two alternating colored grip sections, black metal and brass tips|
|OP01|긴급 엄호 신호기|짧은 엄호 신호를 보내는 휴대 발신기.|compact emergency signal transmitter, small push button and short orange wave indicator, dark casing|
|OP02|현지 의료 안내서|치료 설비의 이용 절차와 응급 정비 순서가 담긴 안내서.|small field medical guidebook with abstract medical equipment diagram, cream and green cover|
|OP03|잔류 통신 전원|비상 통신만 유지하는 소형 축전지.|small emergency communications capacitor, single weak blue power indicator, squat cylindrical body|
|OP04|합동 브리핑 자료|작전 참가자별 행동 지침을 정리한 브리핑 카드 묶음.|neat fan of several briefing cards bound by a clip, abstract colored action diagrams, slate blue|
|OP05|예비 보급 단말기|비상 보급 자원을 지원 전력으로 전환하는 보급 단말기(추상적 작전 지원 장비).|compact emergency supply terminal with square screen and recessed power connector, pale gray with green accent|
|OP06|장거리 작전 송수신기|긴 탐사 작전을 위해 대용량 전원과 장거리 안테나를 갖춘 통신 장비.|large portable communications transceiver with long antenna and bulky battery housing, dark slate metal|
|OP07|제압 작전 지도|적의 공격 경로가 표시된 접이식 지도.|folding tactical map with several abstract enemy attack-route arrows, tan and red markings|
|OP08|취약점 분석 렌즈|표적의 취약 지점을 표시하는 광학 렌즈.|single thick optical analysis lens showing an abstract target weak-point reticle, violet glass and black rim|
|OP09|절전 작전 기록계|세 칸의 절전 기록이 표시되는 계측기.|small tactical power-saving recorder with exactly three distinct indicator windows, dark green housing|
|OP10|광역 탐사 안테나|접이식 광역 관측 안테나.|folding wide-area observation antenna, broad fan-shaped array on a compact mount, silver and teal|
|OP11|합동 전술 중계기|여러 동료의 작전 신호를 연결하는 소형 중계 장치.|small multi-channel tactical relay with radial connectors converging on a central luminous core, dark metal and multicolor ports|
## D04 제작 검수
R6-ART01 109 ID/파일명 고유·누락, ART02 최종 해상도/PNG/RGBA/알파 및 안전 여백, ART03 실제 투명 배경/체크무늬·가짜 알파·잔여 halo, ART04 64/96/128px 가독성 및 콘셉트 일치, ART05 SHA-256/동일 픽셀 및 유사 이미지 후보 육안 판정, ART06 실제 UI 프레임·등급·도감/소유 매핑 및 스포일러, ART07 원본/가공본 추적·재실행·런타임 경로, ART08 최종 총감독 이미지 승인. 전부 NOT_RUN. 현재 CSV는 설계 레지스트리이지 실제 생성/등록/해시 확인 보고가 아님. 
시범 6종 추천 P04(섬유), P21(액체), M03(종이), C01(결정), RI01(닫힌 장신구), OP11(기계)로 공통 스타일 확인 후 분류별 제작. 109종 전부 승인/실제 파일 전달·감사 이후 최종 자산화 완료 판정. 미래 이벤트 전용 유물/카드는 이번 세트 제외. 실제 구현·카드 전체 표시문 감사·입력/저장/최종 UI 치수/경로는 04-G.
## 승인 항목
R6-D01 외형/스타일 방향; R6-D02 생성 및 납품 규격; R6-D03 109종 프롬프트/자산 연결표; R6-D04 시범 제작 및 검수 방침. 승인 후 총감독 이미지 제작, 기획 최종 마감은 실제 자산 제작·검증 상태와 분리.