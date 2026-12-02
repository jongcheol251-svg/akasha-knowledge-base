# REBOOT 04-G · G6 자산·음향·표현 사전 기술 분석

기준 main은 `cc3d1f33852f5ef465e5a4808df97cb2eab4e596`이다. 로컬 원본, 고정 Git 트리 또는 봉인 ZIP의 바이트를 읽어 대조했다. 게임 로딩, 신규 브라우저 UI, 애니메이션 재생, 음향 청취, 성능은 **NOT_RUN**이다. [G5 등록 검증](G5_KB_REGISTRATION_VALIDATION_V01.json) · [정적 검증](G6_ASSET_STATIC_VALIDATION_V01.json)

| 범위 | 결과 |
|---|---|
| 카드 299/584 | 유효 PNG 299종의 해시·Git blob·PNG 디코딩·1024 RGBA·알파 확인. 현재 main에는 카드 PNG 경로가 없으며 고정 참조 브랜치 `974432bc…` 및 로컬 04-C 원본을 대조했다. 원본299 해시 일치, 원본 규격 286 적합·13 기존 FAIL 재확인, 승인 보정13 유효. 기본/강화 285쌍 및 단일14. 오염 전하는 불안정한 전하의 별칭이다. 기존 규칙 ID128쌍/충돌17/미지정 카드171·패시브24를 유지한다. |
| 유물 109/145 | 최신 v0.4 및 main, 로컬 Relic.zip, 압축 해제 폴더가 모두 일치. 새로 읽은 ZIP 해시와 기존 제출 보존 해시를 비교했다. PNG 합계 41,203,135바이트, 개인89/공유20, 중복 및 누락0. 구40의 자동 연결은 적용하지 않는다. |
| 포트레잇 126/294 | 바탕 화면 인수인계 폴더에서 130개 제출 항목의 SHA를 감사표와 대조하고 126개 고유 프레임을 모두 읽었다. 기존 main의 동일 바이트42와 이번에 로컬에서 확인한 84를 분리했다. 총 124 활성/2 호환, 60쌍/Single6, REMOTE294 ID·본문·화자·조건 그대로, 표정 36 변경/258 유지. |
| 동료 UI 7 | 동일 인수인계의 UI 폴더에서 7종 SHA-256·Git blob 계산값·1024 RGBA·알파0/255 모두 일치. 현재 main의 예정 경로에는 0개다. 보든·시리우스 기능형 심볼, 백하 소드캐리어 1개 재사용 규칙 유지. |
| 기타 68행 | 역사 자산 매니페스트 10개 로컬 동일 원본, KB 구 정지 42개, MONITOR 배포11개(이미지5·서체3·라이선스3), 주인공/적/표현/원고 확인 항목5. 행은 출처별이며 같은 이미지가 여러 역할/기록에 등장할 수 있다. |

[카드 원본](G6_CARD_ASSET_MAPPING_V01.csv) · [584판본](G6_CARD_VARIANT_ASSET_MAPPING_V01.csv) · [유물](G6_RELIC_ASSET_MAPPING_V01.csv) · [포트레잇](G6_PORTRAIT_FRAME_MAPPING_V01.csv) · [동료 UI](G6_COMPANION_UI_ASSET_MAPPING_V01.csv) · [기타 자산](G6_OTHER_ASSET_INVENTORY_V01.csv)

포트레잇은 G4까지 기록한 42/84를 보존했다. `USERPROFILE/Desktop/인수인계/핵심/포트레잇/포트레잇`의 126개 승인 해시가 모두 일치했다. 감사 ZIP은 접촉 시트와 메타데이터를 포함한다. 60쌍에서 Open/Closed의 실제 가시 픽셀 차이를 확인했다. 과거 REVIEW_REQUIRED 8쌍의 정지 비교에서 루이 6쌍은 루이와 볼트 눈 부위, 루벨리아와 시리우스 Wound는 각 인물의 눈 중심에서 변화가 보였다. 8쌍의 역사 상태와 실재생 NOT_RUN을 유지한다. 감사의 기존 42개 정지 참조 비교는 41 동일/1 Open 교체다. G4의 모든 승인 프레임 대상 해시 대조 42개에는 루벨리아 happy Closed의 재사용도 포함된다. UI 7개는 같은 상위 경로의 `UI` 아래 역할별 디렉터리에 있다. [확보 및 남은 원본 목록](G6_MISSING_ORIGINALS_V01.csv)

## 서체·음향·VFX와 배포

- Chakra Petch 700, IBM Plex Sans KR 이름600/대사400, D2Coding 로그/시스템, Noto Serif KR 600/500의 승인 역할을 유지한다. 공식 상류 안내에서 4종의 OFL 근거를 확인했다. Windows의 Noto 후보는 `non-release`이며 SFNT의 `wght` 200~900과 한글·白河·淸明劍·±×+− 표본 cmap은 확인했다. 배포할 공식 파일 및 해당 버전의 라이선스는 4종 모두 고정되지 않았다. 보관할 파일과 함께 원본 저작권·OFL과 예약 글꼴명/수정 조건을 대조한다. 라이선스 미확인 파일과 폰트 CDN 의존을 배포 계획에 넣지 않는다. [Chakra Petch](https://github.com/google/fonts/blob/main/ofl/chakrapetch/METADATA.pb) · [IBM Plex Sans KR](https://github.com/IBM/plex/blob/master/packages/plex-sans-kr/package.json) · [D2Coding](https://github.com/naver/d2-coding-font) · [Noto Serif KR](https://github.com/google/fonts/blob/main/ofl/notoserifkr/METADATA.pb) · [SIL OFL 원문](https://openfontlicense.org/open-font-license-official-text/)
- MONITOR v1.2 ZIP 222개 멤버·dist JS/HTML/CSS 49개를 조사했다. 별도 음원, 인라인 오디오, AudioContext 또는 파일 재생 연결을 확인하지 못했다. Pretendard/SUIT/Oxanium과 동봉 OFL은 구 배포 사실을 입증한다. E5 4채널 음향과 FB-11 투사체·참격·방어·회복 VFX는 역할만 승인됐고 실제 파일은 미선정이다. 후보를 가져올 때 배포·상업·수정·표기 조건과 버전을 파일별로 검토한다. 이번 분석에서 외부 음원·VFX·서체를 채택하거나 다운로드하지 않았다. [서체·음향 근거표](G6_FONT_AUDIO_LICENSE_MAPPING_V01.csv) · [표현 계약](G6_PRESENTATION_EVENT_CONTRACT_V01.md)
- 배포 경로는 기술 제안이다. 카드 `assets/cards/<SHA256>.png`, 유물 `assets/relics/<ID>.png`, 포트레잇 `assets/portraits/<id>/<표정>/<프레임>.png`, 위젯 `assets/widgets/<id>/<SHA256>.png`를 원본 위치와 매핑한다. NFC와 대소문자 충돌을 검증하고, 원본 한글 이름은 보관하되 URL에는 인코딩된 경로 또는 고정 ASCII 키를 사용한다. 실제 배포는 누락 참조·중복·대소문자·오프라인 내장·MIME·디코딩·알파·셋업·파일 용량을 점검한다. 현행 게임 연결이 없는 항목은 승인 프레임·숫자·텍스트를 쓰는 표현 계약으로 검수한다. [후속 검수](G6_VALIDATION_PLAN_V01.md)

G6 신규 기획은 실제 음향/VFX 후보가 있을 때 채택과 연출 범위를 판단하는 항목이다. 수량·원본 확보·경로·글리프·정적 PNG 검증과 저장 이관은 기술 항목으로 기록했다. [결정과 미결](G6_CONFLICTS_AND_OPEN_ITEMS_V01.csv)
