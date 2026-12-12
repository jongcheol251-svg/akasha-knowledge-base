# FAR LIGHT — EN-8 파일럿 01 / L-N02 BASE 제작 카드 V01
2026-12-01 KST. 상태 PROMPT_DRAFT / ART_NOT_GENERATED / QC_NOT_RUN / BASE_APPROVAL_PENDING. 총감독 EN-8 착수 지시. 기준 HEAD 3f364b3869d58fbe2449f1c37b95f3556df620cc, §67 이후 추가 기록 없음. 정식 명칭/개별 아트/최종 규격·밸런스 승인 아님.

## 출처와 고정 특징
- [인수인계](../EN8_IMAGE_PRODUCTION_HANDOFF_V01.md), [7B L-N02](../EN-7/EN7B_LUANA_IDENTITY_VISUAL_DESIGN_V01.md), [4A §2](../EN-4/EN4A_LUANA_NORMAL_ENEMIES_V01.md), [7A](../EN-7/EN7A_VISUAL_ASSET_STANDARD_V01.md), [7E 요구표](../EN-7/EN7E_ASSET_REQUIREMENTS_MATRIX_V01.md).
- NEW / R01 / 삽뿔 짐승(Shovelhorn Beast, 연구 호칭). 비균류 야생 네발 짐승, 낮은 몸·두꺼운 앞다리·단일 넓고 납작한 수평 이마뿔·작은 측면 귀·흙갈색 피부·거친 골질 뿔·황토색 측면 줄무늬·눈2/눈꺼풀. 먹이터 영역 방어 가설. 거암뿔의 높은 실루엣과 구별.
- B4→A12→A7, 적격 돌진 완막 시 다음 A7만 B3 균형회복 대체; 계산0·면역·기절 취소 등 제외. 기존 연구, NOT_RUN. 별도 스턴/취약/부위 파손 아님.
- 세부 후보: 단단한 낮은 체구, 넓은 어깨, 짧고 둔한 주둥이, 뼈색 삽뿔, 짧은 털 없는 피부 질감과 짧은 꼬리, 황갈색 눈, 몸통의 굵은 황토 줄무늬. 실제 종·정확한 뿔 윤곽·눈/꼬리/줄무늬 수·색은 총감독 선택 후 고정. 게임용 단독 전신, 3/4 측면, 임시 왼쪽 방향, 네발 착지, 눈 뜸, 중립 경계. 돌진 중 아님. 배경 단색, UI 없음.

## BASE Positive (V01)
```
solo, one creature, non-anthropomorphic quadrupedal wild animal, original fantasy wildlife, low-slung stocky body, broad muscular shoulders, thick powerful forelegs, four sturdy legs, a single broad flattened shovel-shaped bony horn attached to the center of the forehead, the horn projects horizontally forward with a wide blunt digging edge, rough weathered ivory bone texture, short blunt muzzle beneath the horn, two small lateral ears, two natural open eyes, earthy brown leathery skin, ochre stripes along the flanks, short tail, alert neutral standing pose, all four feet planted, three-quarter side view, facing left, full body visible, horn and feet and tail fully inside frame, centered isolated enemy sprite, clean silhouette, anime-style fantasy RPG creature illustration, refined linework, controlled painterly shading, soft neutral lighting, plain light gray background
```

## Undesired Content (V01)
```
human, humanoid, anthro, biped, person, clothing, armor, saddle, mechanical parts, robot, mushroom growing on body, fungal infection, glowing runes, magical aura, wings, antlers, branching horns, multiple horns, nasal horn, long pointed upright horn, tusks, metal shovel, separate tool, huge spikes, dragon, rhinoceros, oversized head, chibi, extra legs, missing legs, extra eyes, deformed anatomy, closed eyes, sleeping, running, charging, jumping, roaring, open mouth, injury, blood, cropped body, cropped horn, cropped feet, cropped tail, multiple creatures, detailed scenery, text, watermark, logo, frame, UI
```

## 설정 후보 (사용자 환경 미확인)
- 공식 모델 문서 https://docs.novelai.net/en/image/models/ 확인: 최신 V5 Full/Curated, 이전 V4.5 Full/Curated. V5 Full 또는 기존 승인 아군과 동일 모델 우선. V5 23 steps 시작, V4.5 28 steps 후보, Guidance 5~6(시작5), sampler 기본값, 1장씩, seed 무작위 탐색 후 기록. 1024x1024 첫 시험(아군 등록표 규격), 768x1024 3:4 원본 비교 후보. 최종 적 규격 미확정. Add Quality Tags 기본 OFF 시험(인간형 편향 방지), UC preset 적용 여부 기록. V5 알파 생성 지원하나 최초 회색 배경 시안과 별도 알파 검수; V4.5 배경 제거 후처리. 공식 https://docs.novelai.net/en/image/stepsguidance/ , https://docs.novelai.net/en/image/qualitytags/ .
- [아군 등록표](../../../06_art_ui/PORTRAIT_REGISTRY_CURRENT.json) 1024x1024 RGBA 승인 자산 확인. PNG 실제 fetch base64 빈 결과로 실물 화풍 직접 검수 불가. 사용자 원본 1장 및 모델/설정 화면 제공 시 스타일 보정. Vibe Transfer 사용 가능 모델에서 스타일 참조 0.2~0.35, information extracted 기본값 시험. 아군 체형/의상 복제 금지. https://docs.novelai.net/en/image/vibetransfer/ .
- 실제 사용 모델, seed, 프롬프트 실행, 이미지 파일, 승인 모두 미확정. 처음 2~4개 후보는 한 장씩, 뿔 모양 우선 검수. 승인된 BASE 이후만 파생.

## 파생 지침 (실행 전)
- P0 BLINK: BASE 그대로 눈꺼풀만 닫는 눈 영역 inpaint; 눈 이외 변화 불허, 수면 아님. HIT: 같은 개체의 짧은 움찔/눈 찡그림·머리 소폭 후퇴, 위치/체형/뿔/줄무늬 유지. Image2Image 낮은 Strength 0.2~0.35/Noise 0~0.1 후보, 실제 모델에 맞게 조정. https://docs.novelai.net/en/image/inpaint/ , https://docs.novelai.net/en/image/controltools/ . 모델별 Precise Reference 지원 차이, https://docs.novelai.net/en/image/precisereference/ .
- P1 KO 전투 불능(사망 단정/유혈 없음); R CHARGE 뿔 낮추고 앞발 고름; STAGGER 실제 적격 완막 후 앞발 미끄러짐·뿔 기울어 균형 상실, B3 예고. 일반 HIT와 구별, 스턴/파손 없음. MINI BASE 크롭 우선, 아이콘 별도.
- QC 기준: 단일 수평 삽뿔 및 위치·형태, 4발·두 눈(가려진 반대눈 해부학적 정상), 측면 줄무늬·색·기관 일관성, 전신 크롭 여백, 작은 크기 식별, 아군 스타일·알파 가장자리·기준선. 파일명 후보 L-N02__base__v01.png. 원본/후처리 구분. 생성 및 승인 이력은 실제 제출 이후 기록. 코드·main·공식 원문 및 자산 변경 없음. 전체 KB 해시/기술 검수 NOT_RUN.

## 2026-12-01 실제 이미지 제출 및 1차 QC
- 총감독 사용 모델 NovelAI V5 Full 확인. BASE.png/BLINK.png/CHARGE.png/HIT.png/STAGGER.png/KO.png 6종 실제 제출, GENERATED / QC_REVIEWED / DIRECTOR_APPROVAL_PENDING. 실제 파일 6개 1024x1024 RGBA 확인, 알파 합성 시 미리보기의 이전 자세 잔상은 나타나지 않음. 실제 자산 GitHub 업로드/엔진 연결 없음.
- BASE: 단일 수평 골질 삽뿔, 낮은 네발 체형, 갈색 피부·황토 줄무늬, 픽셀아트 채택 후보. BLINK/HIT 동일성 우수, CHARGE 준비 표현 및 STAGGER 미끄러짐 적절. 5종 통과 권장(총감독 승인 아님). KO는 고개 숙임/어두운 얼굴에 그쳐 전투 불능·부상 가시성 약함, 재수정 권장. STAGGER/KO 하단 접지 위치 BASE와 다름, 최종 UI 앵커 EN9 확인. 기존 아군 실물 화풍 대조 및 실제 실행 NOT_RUN.
- 총감독 요청: 이후 답변은 적 간략 개요와 복사용 프롬프트 위주로 간결하게. KO는 네발로 주저앉고 부상 표현, 사망 확정 아님. 실제 seed/세부 생성 설정 미제공. 승인 0/6, 실제 생성 제출 6/6. 공식 원본/main/엔진/자산 변경 없음.

## 총감독 제작 완료 보고 및 다음 대상 전환
- 총감독 직접 지시: “제작 완료. 다음으로 넘어간다.” L-N02 6슬롯 제작 완료 보고 및 다음 파일럿 진행 승인으로 기록. 수정 KO 실물 재제출 없음, 재검수 NOT_RUN; 명시적 개별 최종 아트 승인/EN9 연결은 별도. 실제 파일 저장소 등록 없음. 다음 L-N03 BASE.
