# EN-8 — H-B02 쇠로 된 산 (The Iron Mountain) V01
PROMPT_DRAFT / ART_NOT_GENERATED / QC_NOT_RUN. V5 Full 픽셀아트, BASE 선정 후 참조 편집.
- [7C](../EN-7/EN7C_HAVENRIDGE_IDENTITY_VISUAL_DESIGN_V01.md), [7E](../EN-7/EN7E_ASSET_REQUIREMENTS_MATRIX_V01.md). B02/steel_diver/R02, 평지 제작자 연구 호칭, The Iron Mountain 총감독 지정. 산처럼 겹친 몸체·넓은 받침·주 굴착 팔·외장 모듈 연결 위치3, 암회색 강철·퇴색 황색·청회색 지지부, 무안. H-B01 건축물형 외관 피드백을 이어 다층 계단형 중공업 요새, 콘크리트 기초/철골/창문/점검 통로/굴착 집게를 외형 후보로 제시. 실제 크기/층수/건축 구조 확정 아님. BASE/HIT/KO/ATTACK/BRACE 5슬롯. ATTACK 굴착 팔 전개, BRACE 방어 자세. 건축물 전체의 이동/지형 변화 기믹 추가 없음. 세 모듈 독립 HP/KO/기능, 본체 연결 위치와 독립 모듈 그림 일치. 본체 기본 그림에는 소켓 위치 고정, 모듈 별도 합성 레이어, 실제 KO 시 해당 모듈만 제거, 2^3 조합 별도 전체 생성 금지. HIT/KO/ATTACK/BRACE 시 실제 모듈 생존 상태 보존. M02 반격 연출 HOLD, M03 타격 변화 B 비교 미채택. 실제 기술/밸런스 NOT_RUN.
## BASE
```
masterpiece, detailed pixel art, sci-fi RPG boss sprite, colossal mountain-shaped industrial megastructure, monumental brutalist excavation fortress, enormous multi-story terraced industrial architecture, mountain-like layers of massive steel structures, extremely wide reinforced concrete foundation, gigantic articulated excavation arm integrated into the front of the building, massive hydraulic joints, three distinct external module attachment bays, towering steel support columns, thick industrial exterior walls, multiple floors of maintenance corridors, tiny industrial windows, staircases, elevated catwalks, safety railings, dark charcoal-gray steel, faded industrial yellow paint, blue-gray structural supports, weathered architectural surfaces, overwhelming architectural scale and weight, low-angle three-quarter view, facing left, entire building visible, isolated structure, transparent background
```
## HIT
```
same colossal mountain-shaped industrial fortress, massive architectural structure trembling from impact, gigantic excavation arm shaking, vibrating steel support columns, dust falling from exterior walls, small metallic sparks, minor cracks and dents, all existing external modules remaining attached, unchanged monumental architectural scale, same structure and colors, same pixel art style, transparent background
```
## KO
```
same colossal mountain-shaped industrial fortress, ruined multi-story industrial megastructure, partially collapsed terraced steel structures, buckled support columns, gigantic damaged excavation arm resting on the ground, broken maintenance corridors, cracked concrete foundation, extinguished indicator lights, scattered architectural debris, recognizable original mountain-shaped silhouette, same monumental scale, same pixel art style, transparent background
```
## ATTACK
```
same colossal mountain-shaped industrial fortress, gigantic articulated excavation arm fully extended forward, enormous industrial excavation claw lowered into an attacking position, massive hydraulic joints extended, towering steel architecture supporting the excavation arm, reinforced concrete foundation firmly grounded, scattered dust and small mechanical sparks, overwhelming mechanical force, unchanged building structure and architectural scale, same pixel art style, transparent background
```
## BRACE
```
same colossal mountain-shaped industrial fortress, defensive bracing state, gigantic excavation arm folded inward against the main structure, lowered mechanical center of gravity, massive structural supports firmly braced, layered steel exterior walls forming a compact defensive silhouette, intact external module attachment bays, overwhelming architectural weight and stability, unchanged building proportions, same colors and pixel art style, transparent background
```
## Negative
```
small machine, standalone industrial machine, miniature excavator, ordinary construction vehicle, compact robot, computer chip, microchip, CPU, motherboard, circuit board, mechanical box, toy, vehicle, wheels, caterpillar tracks, humanoid robot, combat mech, military tank, natural mountain, rocky landscape, organic creature, simple geometric structure, single-story building, diorama, isometric game tile, chibi, photorealistic, 3d render, blurry, cropped building, background scenery, text, watermark
```
- 총감독 다음 진행 지시. H-B01 V03 수정 실물 및 실제 제작 완료 명시 미확인. §71 추가 포트레잇 집계 방침 및 일괄 QC 유지. main/공식 원문/코드/자산 변경 없음.


## V02 — 구역 파괴형 외관 / 총감독 채택
- 총감독 제공 BASE 후보: 계단형 다층 철골 건축물, 암회/청회 금속, 황색 띠. 별도 모듈 합성은 AI 결과물 제작 난도 때문에 폐기. 총감독 "좋은 아이디어야. 그 아이디어를 살려서 진행해보자." 이후 "이번 포트레잇에서 BRACE는 안만들거야. 다음 적 이미지 생성으로 넘어가자."
- 현재 본체 제작 대상 BASE/HIT/KO/ATTACK 4종. BRACE 독립 포트레잇 제외, BASE 재사용 후보이며 방어 행동 삭제 아님. 기존 M01/M02/M03 개별 포트레잇 9슬롯 대신 본체 국소 구역 정지 마스크 또는 상태 이미지 3종 후보. A 하층 방진(M01), B 좌측 반응(M02), C 우측 동력(M03) 배치는 이전 제시안이며 실제 마스크 좌표/구역 겹침은 EN-9 및 Codex 확인 필요. 서로 다른 구역 정지 조합을 전체 이미지로 재생성할 필요 없음. 독립 공격 대상/HP/기존 기능 유지, M02 반격 연출/방향 HOLD 유지. 굴착 팔은 건축물형 이미지에서 필수 시각 요소로 강제하지 않음. ATTACK은 하층 내부 설비 가동/먼지·스파크 후보. 기믹 자체 변경 아님.
- 현재 제작 계획 4 본체+3 국소 상태 후보, 기존 14슬롯 역사 기준과 구분. 실제 제출 수량 및 최종 승인 미확인; §71 초과 수량 허용. 공식 요구표 및 기획 원문, main/코드/자산 변경 없음. Codex 구현/기술 검증 NOT_RUN.
