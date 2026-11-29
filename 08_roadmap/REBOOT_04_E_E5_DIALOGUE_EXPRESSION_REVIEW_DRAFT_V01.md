# REBOOT 04-E E5 — 통신 원고 전수 표정 검토 제안 v0.1
2026-11-29 KST · PROPOSED / 총감독 매핑 승인 대기. 자산 디자인 승인과 별개. 원문/현행 레지스트리/매핑/엔진 불변.
원문: [표정 매핑 원본](../05_scenarios/approved/operator_expressions/OPERATOR_DIALOGUE_WITH_EXPRESSIONS.json), 파일 SHA 46a2712d6c2a3ca94430c667f0dcf3ac2b4ba740. 자산 승인 [기록](../07_approvals/REBOOT_04_E_E5_PORTRAIT_ASSET_APPROVED_V01.md). Codex 비교 시트 6인 및 후보55개 참조, 원문 전체294개 문맥별 검토.
총 294개 중 변경 후보36, 유지258. 루이 curious 15개 전부 재배치, 신규 eureka 3개. pained/wound 일반 통신 제외. 루벨리아 happy 3개 ID 유지(신규 Open 승인 반영 대상). 변경된 이미지 프레임과 변경된 표현 ID 구별. 신규 매핑 실적용/런타임 NOT_RUN.
| 캐릭터 | 검토 | 변경 | 유지 |
|---|---:|---:|---:|
| 루이 윌리엄 드 바이스 | 49 | 18 | 31 |
| 루벨리아 | 49 | 2 | 47 |
| 보든 이튼스 | 49 | 6 | 43 |
| 시리우스 | 49 | 3 | 46 |
| 리샤 티리어드 | 49 | 2 | 47 |
| 백하(白河) | 49 | 5 | 44 |
## 판단 기준
위기/미확정 히든은 기존 경계·걱정·놀람 유지 우선. 명시적 관심/깨달음/멋쩍음에 신규 표정 사용. 기존 시그니처와 성격 유지. ID·화자·원문·trigger·condition·group 불변. 아래 변경 없는 행도 검토 후 유지. 기존 승인 원문에서 그대로 가져온 대사이며 새 원고 없음.

## 루이 윌리엄 드 바이스 (louis)
| ID | trigger | condition | 승인 원문 | 기존 | 제안 | 판단 |
|---|---|---|---|---|---|---|
| LOU-01-A | exploration_start | — | 아, 아. 잘 들리나요? 이쪽은 준비 끝! 자, 이번엔 어떤 발견이 우리를 기다리고 있을까요? | curious | neutral | 평상시의 탐사 기대감 |
| LOU-01-B | exploration_start | — | 좋아, 통신 상태도 양호하고…… 볼트, 거기 건드리면 안 돼! 아무튼, 다들 잘 부탁해요! | happy | embarrassed | 볼트 제지 후 인사 수습 |
| LOU-01-C | exploration_start | — | 이번에는 제가 여기서 도울 차례네요. 현장에서 궁금한 게 생기면 언제든 말해 줘요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-02-A | rest_discovered | — | 오, 앞에 잠깐 쉬어갈 만한 곳이 있네요! 이럴 때 장비도 점검해 두면 좋죠. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-02-B | rest_discovered | — | 아무리 좋은 기계라도 정비는 필요한 법이죠. 사람이라면 더 말할 것도 없고요! 조금 쉬어가는 건 어때요? | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| LOU-02-C | rest_discovered | — | 저기서 쉴 수 있을 것 같은데요? 홍차랑 쿠키까지 있으면 더할 나위 없겠지만요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-03-A | enemy_discovered | — | 오, 저쪽에 적이 있네요. 어떤 녀석인지 잘 살펴보고 움직이죠. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| LOU-03-B | enemy_discovered | — | 적 발견! 먼저 상대의 움직임을 파악하는 게 좋겠어요. 필요하면 저도 도울게요! | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| LOU-03-C | enemy_discovered | — | 저 녀석과 싸울 건가요? 좋아요, 이쪽에서도 자세히 살펴볼게요. | curious | neutral | 교전 전 관찰 의지 |
| LOU-04-A | elite_discovered | — | 오호, 저 녀석은 확실히 다른 적들과는 달라 보이네요. 꽤 흥미로운 상대인데요! | curious | neutral | 강적에 대한 일상적 연구 호기심 |
| LOU-04-B | elite_discovered | — | 상당히 강한 녀석 같은데요? 충분히 준비하고 상대한다면 좋은 경험이 될지도 모르겠네요. | curious | concerned | 위험 평가와 준비 권고 |
| LOU-04-C | elite_discovered | — | 음…… 저런 녀석은 얕봤다간 큰코다치겠는데. 굳이 지금 상대할 필요는 없으니 신중하게 결정하죠. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| LOU-05-A | boss_discovered | — | 저 녀석이 이곳의 가장 큰 난관인가 보네요. 다들 준비는 됐나요? | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| LOU-05-B | boss_discovered | — | 이제 중요한 순간이네요. 서두르지 말고 지금 가진 수단부터 확인해 보죠. 분명 방법이 있을 거예요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| LOU-06-A | gather_discovered | — | 오! 저쪽에 쓸 만한 재료가 있을 것 같은데요? 조금 챙겨 오는 건 어때요? | curious | happy | 재료 발견의 반가움 |
| LOU-06-B | gather_discovered | — | 연구에는 생각보다 많은 재료가 필요하거든요. 쓸 만한 건 일단 챙겨 두는 게 좋죠! | curious | neutral | 연구 재료 확보 권유 |
| LOU-06-C | gather_discovered | — | 흔해 보이는 재료에서도 의외로 재미있는 성질을 발견할 수 있거든요. 저쪽도 한번 살펴봐 줘요! | curious | neutral | 미지 성질에 대한 일반적 관심 |
| LOU-07-A | shop_discovered | — | 앗, 물건을 파는 곳인가 봐요! 필요한 게 있는지 한번 둘러보는 것도 좋겠네요. | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| LOU-07-B | shop_discovered | — | 혹시 거기에 AA 사이즈 배터리도 팔려나……? 아, 볼트가 아까부터 간식을 찾고 있거든요. | curious | embarrassed | 볼트 간식 질문에 멋쩍게 설명 |
| LOU-08-A | treasure_discovered | — | 잠깐, 저쪽에 뭔가 있지 않나요? 뭐가 들어 있을지 궁금한데요! | curious | neutral | 내용물에 대한 아직 해결되지 않은 호기심 |
| LOU-08-B | treasure_discovered | — | 혹시 선각자들의 물건이라면…… 아, 아직 확인도 안 했는데 너무 앞서갔네요. 하하! | happy | embarrassed | 성급한 추측을 스스로 수습 |
| LOU-08-C | treasure_discovered | — | 어떤 물건이든 그게 만들어진 이유가 있을 거예요. 발견하면 저한테도 꼭 보여 줘요! | curious | neutral | 제작 이유에 대한 탐구 |
| LOU-09-A | hidden_triggered | positive | 우와! 이런 곳에 그런 게 숨어 있었다니! 이야, 정말 운이 좋았네요! | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| LOU-09-B | hidden_triggered | positive | 하하, 역시 모험은 계획대로만 흘러가지 않아서 재미있다니까요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-09-C | hidden_triggered | challenge_or_unresolved | 어라? 이런 건 예상하지 못했는데…… 잠깐, 어떤 상황인지부터 확인해 보죠. | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| LOU-10-A | ally_low_hp | — | 잠깐, 그 상처…… 지금은 더 나아가는 것보다 치료할 방법을 찾는 게 먼저예요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| LOU-10-B | ally_low_hp | — | 무리하지 마요. 탐사는 다음에도 할 수 있지만, 다친 몸은 그렇게 간단히 되돌릴 수 있는 게 아니니까요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| LOU-10-C | ally_low_hp | — | ……괜찮다고만 하지 말고 제대로 상태를 확인해 줘요. 부탁할게요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| LOU-11-A | ally_ko | — | 정신 차려요……! 제 목소리 들리나요? 다들, 쓰러진 동료의 상태부터 확인해 주세요! | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| LOU-11-B | ally_ko | — | ……이대로 계속 싸우는 건 위험해요. 다른 것보다 모두 무사히 돌아올 방법부터 생각하죠. | sad | sad | 유지 — 기존 감정과 문맥 적합 |
| LOU-12-A | support_exhausted | — | 아, 준비해 둔 전투 지원은 이걸로 전부 사용했네요. 그래도 통신은 계속 연결해 둘게요! | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| LOU-12-B | support_exhausted | — | 이런, 당장 더 해줄 수 있는 지원은 없겠는데…… 미안하지만 이제 조금 더 신중하게 움직여 줘요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| LOU-13-A | boss_defeated | — | 해냈다! 하하, 역시 서로 힘을 합치면 못 해낼 일이 없다니까요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-13-B | boss_defeated | — | 훌륭했어요! 방금 전투 기록은 나중에 다시 한번 살펴봐야겠는데요? | curious | happy | 승리 칭찬이 우선 |
| LOU-13-C | boss_defeated | — | 모든 톱니바퀴는 맞물리는 법이야! 다들 정말 고생했어요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-14-A | next_floor | — | 더 안쪽으로 들어가는군요. 과연 이번에는 무엇을 발견할 수 있을까요? | curious | neutral | 새로운 발견에 대한 기대 |
| LOU-14-B | next_floor | — | 좋아요, 새로운 구역이네요! 지금까지와는 다른 환경일 수도 있으니 주변을 잘 살펴봐 줘요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-14-C | next_floor | — | 통신은 아직 잘 연결돼 있어요. 저랑 볼트도 계속 함께할 테니 걱정 마요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-15-A | return | — | 고생 많았어요! 나머지는 돌아와서 이야기하죠. 볼트도 다들 기다리고 있거든요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-15-B | return | — | 오늘 발견한 것들은 돌아오면 같이 살펴보죠! 아, 물론 쉬고 난 다음에요. | curious | happy | 귀환 후 함께 연구할 기대 |
| LOU-15-C | return | — | 모험을 마치고 함께 돌아올 수 있다는 건 참 좋은 일이에요. 조심해서 와요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-SP-01 | assigned | — | 이번엔 제가 먼빛에 남는 거예요? 좋아요! 현장 지원이라면 저한테 맡겨 줘요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| LOU-SP-02 | support_used | — | 좋아, 지금이야! 제가 알려주는 순서대로 움직여 봐요! | curious | eureka | 전술적 해법을 즉시 안내 |
| LOU-SP-03 | support_used | — | 아하, 이제 알겠어! 거기서 한 번 더 움직일 수 있을 거예요! | curious | eureka | 명시적 깨달음과 해법 |
| LOU-SP-04 | support_used | — | 모든 톱니바퀴는 맞물리는 법이야! 자, 이어서 가죠! | happy | eureka | 대표 문구와 지원 해법의 성취감 |
| LOU-SP-05 | cooldown | — | 잠깐만요! 아직 다음 지원을 준비하고 있어요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| LOU-SP-06 | no_charges | — | 미안해요. 이번 탐사를 위해 준비해 둔 지원은 전부 사용했어요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| LOU-SP-07 | failed_return | — | ……괜찮아요. 지금은 모두 돌아오는 것만 생각하죠. 다시 시작할 수 있으니까요. | sad | sad | 유지 — 기존 감정과 문맥 적합 |
| LOU-SP-08 | failed_return | — | 실패했다고 해서 끝난 건 아니에요. 그러니까 제발, 모두 무사히 돌아와 줘요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |

## 루벨리아 (rubelia)
| ID | trigger | condition | 승인 원문 | 기존 | 제안 | 판단 |
|---|---|---|---|---|---|---|
| RUB-01-A | exploration_start | — | 제 목소리가 잘 들리시나요? 이곳에서 여러분의 탐사를 살펴보고 있을게요. 부디 조심해서 다녀오세요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-01-B | exploration_start | — | 준비는 모두 마치셨나요? 오늘도 좋은 여정이 되었으면 좋겠네요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-01-C | exploration_start | — | 오닉스, 오늘도 잘 부탁하마. 여러분도 도움이 필요하다면 언제든 말씀해 주세요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-02-A | rest_discovered | — | 앞쪽에 잠시 쉬어갈 만한 곳이 있네요. 무리하지 마시고 몸을 돌보는 건 어떨까요? | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-02-B | rest_discovered | — | 앞으로의 여정도 생각해야 하니까요. 쉴 수 있을 때 충분히 쉬어 두는 편이 좋겠어요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-02-C | rest_discovered | — | 잠시 마음을 가라앉히고 주변을 돌아보는 것도 좋겠지요. 마침 적당한 장소가 있는 모양이에요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-03-A | enemy_discovered | — | 앞쪽에 적이 있는 것 같아요. 상대의 움직임을 주의 깊게 살펴주세요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-03-B | enemy_discovered | — | 적을 발견했네요. 싸우기로 결정하셨다면 주저하지 않는 것이 좋겠어요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-03-C | enemy_discovered | — | 경계를 늦추지 말아 주세요. 익숙한 상대라고 해서 언제나 안전한 것은 아니니까요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-04-A | elite_discovered | — | 상당히 강한 적이 있는 모양이에요. 꼭 상대해야 하는 것이 아니라면 다른 길도 살펴보세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-04-B | elite_discovered | — | 만만한 상대는 아닌 것 같네요. 하지만 충분히 준비하셨다면 피해야만 할 이유도 없겠지요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-04-C | elite_discovered | — | 어떤 선택을 하시든 존중할게요. 다만 위험을 감수해야 할 이유가 있는지는 먼저 생각해 보셨으면 해요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-05-A | boss_discovered | — | 저곳이 이번 여정의 중요한 고비가 되겠네요. 모두 준비되셨는지 확인해 주세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-05-B | boss_discovered | — | 쉽지 않은 싸움이 되겠지만, 위협을 마주해야 할 때도 있는 법이지요. 제가 할 수 있는 일은 최선을 다해 도울게요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-06-A | gather_discovered | — | 저쪽에 채집할 만한 것이 있네요. 앞으로의 여정에 도움이 될지도 모르겠어요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-06-B | gather_discovered | — | 가까이에서 살펴보면 생각보다 쓸모 있는 것들을 발견할 때가 있지요. 저곳도 한번 살펴보시겠어요? | neutral | curious | 가까이 관찰할 때의 발견 가능성 |
| RUB-06-C | gather_discovered | — | 필요한 만큼 챙겨 두는 건 어떨까요? 미리 준비해 두어 나쁠 것은 없으니까요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-07-A | shop_discovered | — | 물건을 구할 수 있는 곳이 있네요. 필요한 것이 있다면 이 기회에 마련해 두세요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-07-B | shop_discovered | — | 모험을 하다 보면 미처 준비하지 못한 것들이 생기곤 하지요. 잠시 들러보는 것도 좋겠어요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-08-A | treasure_discovered | — | 저쪽에 무언가 있는 것 같아요. 오래된 물건이라면 다루실 때 조심해 주세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-08-B | treasure_discovered | — | 아버지도 저런 발견을 하실 때면 기뻐하셨지요. 무엇인지 조금 궁금해지네요. | gentle_smile | curious | 아버지 회상 뒤 물건에 명시적 호기심 |
| RUB-08-C | treasure_discovered | — | 귀중한 물건일수록 그것을 어떻게 사용하는지가 중요하겠지요. 먼저 무엇인지 확인해 보세요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-09-A | hidden_triggered | positive | 어머, 뜻밖의 발견이네요. 이런 행운은 언제나 반가운 법이지요. | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| RUB-09-B | hidden_triggered | positive | 좋은 일이 생겼네요. 가끔은 이렇게 예상하지 못한 기쁨도 찾아오는 모양이에요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RUB-09-C | hidden_triggered | challenge_or_unresolved | 예상하지 못한 일이 생긴 것 같네요. 섣불리 판단하지 말고 먼저 상황을 살펴보도록 해요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-10-A | ally_low_hp | — | 상처가 깊어 보여요. 지금은 더 나아가는 것보다 몸을 돌보는 편이 좋겠어요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-10-B | ally_low_hp | — | 모든 일을 오늘 안에 해내야 하는 것은 아니에요. 부디 무리하지 말아 주세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-10-C | ally_low_hp | — | 견딜 수 있다는 것과 견뎌야 한다는 것은 다른 이야기예요. 쉴 곳을 찾아보도록 하죠. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-11-A | ally_ko | — | 쓰러지신 분의 상태부터 확인해 주세요. 아직 할 수 있는 일이 있을 거예요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-11-B | ally_ko | — | 지금은 목표보다 동료의 안전이 먼저예요. 더 위험한 상황에 놓이지 않도록 조심해 주세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-12-A | support_exhausted | — | 준비해 둔 지원은 모두 사용했네요. 제가 직접 도울 수 있는 일은 줄었지만, 계속 여러분을 지켜보고 있을게요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-12-B | support_exhausted | — | 당분간 더 지원해 드리기는 어려울 것 같아요. 남은 여정에서는 조금 더 신중하게 움직여 주세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-13-A | boss_defeated | — | 해내셨군요. 정말 고생 많으셨어요. 모두의 노력이 좋은 결실을 맺었네요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RUB-13-B | boss_defeated | — | 다행이에요. 어려운 싸움이었지만 끝까지 서로를 믿고 싸우셨군요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-13-C | boss_defeated | — | 오늘의 결과는 여러분이 스스로 만들어 내신 것이겠지요. 축하드려요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RUB-14-A | next_floor | — | 더 깊은 곳으로 들어가시는군요. 새로운 환경에서는 이전과 다른 위험을 마주할 수도 있으니 조심하세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-14-B | next_floor | — | 지금까지 잘해 오셨지만, 앞으로도 같은 방법이 통하리라는 보장은 없겠지요. 주변을 잘 살펴주세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-14-C | next_floor | — | 통신은 잘 연결되어 있어요. 아직 여정이 남아 있으니 서두르지 말고 나아가도록 해요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-15-A | return | — | 고생 많으셨어요. 무사히 돌아오신다는 것만으로도 충분히 기쁜 일이네요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-15-B | return | — | 오늘 발견한 것들에 관한 이야기는 돌아오신 뒤에 들려주세요. 우선은 편히 쉬셨으면 좋겠어요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-15-C | return | — | 이번 여정에서 얻은 것들이 앞으로의 선택에 도움이 되었으면 좋겠네요. 조심해서 돌아오세요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-SP-01 | assigned | — | 이번에는 제가 이곳에서 여러분을 돕는 역할이군요. 알겠어요. 맡겨주신 일을 소홀히 하지 않을게요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-SP-02 | support_used | — | 오닉스, 저분을 도와주렴. 아직 싸움을 이어갈 수 있도록 말이야. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-SP-03 | support_used | — | 조금이나마 도움이 되었으면 좋겠어요. 너무 무리하지는 말아 주세요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-SP-04 | support_used | — | 오닉스, 부탁하마. 상처 입으신 분께 힘을 나누어 드리거라. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RUB-SP-05 | cooldown | — | 조금만 기다려 주시겠어요? 아직 다시 도와드릴 준비가 되지 않았어요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RUB-SP-06 | no_charges | — | 죄송해요. 이번 여정에서 준비해 둔 지원은 모두 사용했어요. | sad | sad | 유지 — 기존 감정과 문맥 적합 |
| RUB-SP-07 | failed_return | — | 이번 결과가 여러분의 모든 것을 결정하는 것은 아니에요. 지금은 무사히 돌아오시는 것만 생각하세요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |
| RUB-SP-08 | failed_return | — | 물러나는 것도 스스로 내릴 수 있는 선택이에요. 부디 자신을 탓하지 말고 돌아오세요. | gentle_smile | gentle_smile | 유지 — 기존 감정과 문맥 적합 |

## 보든 이튼스 (borden)
| ID | trigger | condition | 승인 원문 | 기존 | 제안 | 판단 |
|---|---|---|---|---|---|---|
| BOR-01-A | exploration_start | — | 자, 모험가 여러분! 베테랑 해결사 미스터 보입니다! 오늘도 미지의 세계를 낱낱이 파헤쳐 보도록 하겠습니다! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-01-B | exploration_start | — | 통신 상태 양호! 오늘은 제가 여러분의 든든한 후방을 책임지겠습니다. 모험가 집안 출신의 실력을 보여드리죠! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-01-C | exploration_start | — | 좋습니다, 오늘도 방송에 쓸 만한 이야기를 잔뜩 만들어 봅시다! 물론 안전이 제일입니다. 그건 잊으시면 안 돼요. | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-02-A | rest_discovered | — | 잠깐! 앞에 휴식을 취할 만한 장소가 보입니다. 베테랑은 쉴 때 쉴 줄도 알아야 하는 법이죠! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-02-B | rest_discovered | — | 저희 아버지도 항상 하시던 말씀이 있습니다. 모험에서 가장 중요한 건 무사히 집에 돌아오는 거라고요. 잠시 쉬어가시죠! | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BOR-02-C | rest_discovered | — | 자, 여기서 잠시 쉬어가는 것도 좋겠습니다. 방송에도 중간 광고 시간이 있는데 모험이라고 없을 이유가 있겠습니까? | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-03-A | enemy_discovered | — | 자, 전방에 적이 보입니다! 이런 상황일수록 침착함을 유지하는 게 중요하죠. 제가 호신술 방송에서도 여러 번 강조했습니다. | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-03-B | enemy_discovered | — | 저 녀석, 우리를 발견했습니까? 먼저 공격할지 지나갈지 잘 판단하십쇼. 괜히 싸움을 늘릴 필요는 없으니까요! | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BOR-03-C | enemy_discovered | — | 적이 나타났군요! 여러분, 방심하지 마세요. 겉보기에 별것 아닌 상대가 더 골치 아플 때도 있는 법입니다. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BOR-04-A | elite_discovered | — | 오오! 거물급입니다, 거물급! 저 정도 상대라면 방송 제목 하나는 제대로 뽑을 수 있겠는데요? | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-04-B | elite_discovered | — | 이거 보십쇼! 저 녀석은 확실히 다른 적들과 뭔가 다릅니다. 자, 뭐가 그렇게 특별한지 직접 확인해 보시겠습니까? | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-04-C | elite_discovered | — | 흠…… 저 정도면 제법 위험하겠는데. 여러분, 베테랑은 이길 수 있는 싸움을 고르는 사람입니다. 돌아가는 것도 전략이에요! | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BOR-05-A | boss_discovered | — | 드디어 등장했습니다! 오늘 탐사의 주인공이군요! 아, 물론 진짜 주인공은 여러분입니다. 준비되셨습니까? | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-05-B | boss_discovered | — | 오우…… 저건 좀 크네요. 자, 여러분! 무작정 들어가지 마시고 가진 수단부터 하나씩 점검해 보십쇼. | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| BOR-06-A | gather_discovered | — | 오, 저쪽에 돈이 될 만한 것들이 보입니다! 티끌 모아 태산이라고 했죠. 그냥 지나치기엔 아깝지 않습니까? | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BOR-06-B | gather_discovered | — | 여러분, 모험가의 수입은 꼭 거창한 보물에서만 나오는 게 아닙니다. 저런 것도 하나하나 챙겨 두셔야 해요! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-06-C | gather_discovered | — | 저게 얼마짜리인지 아시는 분 계십니까? 음, 일단 챙겨 오시면 누군가는 알아보겠죠! | neutral | curious | 물품의 가치를 질문 |
| BOR-07-A | shop_discovered | — | 상점이 발견됐습니다! 여러분, 거래하실 때는 반드시 물건과 가격을 꼼꼼히 확인하십쇼. 제가 이 분야에서 뼈아픈 경험이 있거든요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BOR-07-B | shop_discovered | — | 좋습니다, 필요한 물건을 구할 기회군요! 그런데 판매자가 무슨 투자 제안 같은 걸 하거든 절대로 바로 계약하지 마세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BOR-08-A | treasure_discovered | — | 오오오! 여러분, 저거 보이십니까? 저런 걸 발견하려고 우리가 이 고생을 하는 것 아니겠습니까! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BOR-08-B | treasure_discovered | — | 이렇게 외진 곳에 귀중한 물건을 숨겨놓는다…… 흠, 혹시 광명회의 비밀 자금 아닙니까? 아, 아직 확실한 건 아닙니다만! | broadcast_grin | curious | 보물의 출처 추리, 단정하지 않음 |
| BOR-08-C | treasure_discovered | — | 이거 잘하면 엄청난 특종이 되겠는데요? 열어보실 때 어떤 물건인지 저도 잘 볼 수 있게 해 주십쇼! | broadcast_grin | curious | 물건의 정체를 직접 보고 싶어함 |
| BOR-09-A | hidden_triggered | positive | 이것 보십쇼! 남들이 지나치는 곳에서도 기회를 발견하는 것! 바로 이게 베테랑의 감각입니다! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-09-B | hidden_triggered | positive | 이야! 제가 운 하나는 끝내준다고 했죠? 아, 물론 직접 발견하신 건 여러분이지만 말입니다! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BOR-09-C | hidden_triggered | challenge_or_unresolved | 잠깐, 이게 대체 어디서 튀어나온 겁니까? 여러분, 이거 보통 일이 아닐 수도 있습니다. 일단 상황부터 확인해 보죠. | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| BOR-10-A | ally_low_hp | — | 어어, 잠깐만요! 상처가 너무 심한 것 아닙니까? 이 정도면 일단 쉬어가는 게 좋겠습니다. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BOR-10-B | ally_low_hp | — | 여러분, 목숨을 걸 만한 특종이라는 건 없습니다. 일단 살아 있어야 세상에 이야기도 알릴 것 아닙니까! | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BOR-10-C | ally_low_hp | — | 아니, 이거 제가 생각했던 것보다 심각한데…… 더 싸우지 마시고 치료할 곳부터 찾아보십쇼. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BOR-11-A | ally_ko | — | 어, 어어?! 괜찮으십니까? 제 말 들리세요? 여러분, 쓰러진 분부터 좀 살펴봐 주세요! | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| BOR-11-B | ally_ko | — | 이건 더 무리하면 안 되겠습니다. 방송이고 특종이고 다 필요 없으니까 일단 돌아올 방법부터 찾아보십쇼. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BOR-12-A | support_exhausted | — | 이런, 제가 준비해 둔 전술 지원은 이걸로 끝입니다. 하지만 여러분! 미스터 보의 해설은 아직 끝나지 않았습니다! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-12-B | support_exhausted | — | 벌써 다 썼다고……? 아, 여러분! 이제 추가 지원은 어려우니 남은 전투에서는 조금 더 신중하게 움직이십쇼. | surprised | embarrassed | 예상보다 빠른 지원 소진에 당황 |
| BOR-13-A | boss_defeated | — | 여러분! 해냈습니다! 보셨습니까, 이 압도적인 실력! 이건 반드시 세상에 알려야 합니다! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-13-B | boss_defeated | — | 크으, 바로 이겁니다! 제가 여러분을 처음 봤을 때부터 보통 사람들이 아니라고 생각했다니까요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BOR-13-C | boss_defeated | — | 좋았습니다! 오늘 방송 제목은…… '충격! 정체불명의 강적을 쓰러뜨린 모험가들!' 음, 너무 평범한가? | broadcast_grin | embarrassed | 방송 제목을 고민하며 멋쩍어함 |
| BOR-14-A | next_floor | — | 자, 여러분! 더욱 깊은 곳으로 들어가고 있습니다. 과연 이곳에는 어떤 비밀이 숨겨져 있을까요? | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-14-B | next_floor | — | 이런 깊은 곳이라면 비밀 조직이 활동하기에 딱 좋겠는데요? 여러분, 혹시 광명회의 흔적이 있으면 반드시 기록해 두십쇼! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-14-C | next_floor | — | 통신 양호! 아직 미스터 보의 지원 방송은 계속됩니다. 여러분도 지금부터 더욱 조심하셔야 합니다! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-15-A | return | — | 자, 오늘의 모험은 여기까지! 모두 고생 많으셨습니다. 돌아오시면 오늘의 활약상을 제대로 정리해 보도록 하죠! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-15-B | return | — | 이 정도 이야기면 구독자가 확 늘겠는데요? 하하! 아무튼 여러분, 정말 고생하셨습니다! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BOR-15-C | return | — | 모험의 마무리는 무사 귀환입니다. 이건 저도 어릴 때부터 귀에 못이 박히도록 들은 말이거든요. 조심해서 돌아오십쇼! | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BOR-SP-01 | assigned | — | 오퍼레이터라! 좋습니다. 제가 원래 현장을 해설하고 정보를 전달하는 데에는 전문가거든요. 믿고 맡겨 주십쇼! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-SP-02 | support_used | — | 여러분! 저 녀석의 약점이 보이십니까? 제가 알려드리는 곳을 집중적으로 공격하십쇼! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-SP-03 | support_used | — | 지금입니다! 저 녀석의 움직임을 잘 보세요! 공격할 기회가 왔습니다! | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BOR-SP-04 | support_used | — | 자, 집중 조명 들어갑니다! 저 녀석이 얼마나 대단한지 어디 한번 낱낱이 파헤쳐 봅시다! | broadcast_grin | broadcast_grin | 유지 — 기존 감정과 문맥 적합 |
| BOR-SP-05 | cooldown | — | 잠깐만요, 여러분! 아무리 베테랑이라도 정보를 정리할 시간은 필요한 법입니다! | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BOR-SP-06 | no_charges | — | 아이고, 준비한 지원은 전부 써버렸습니다. 이 이상은 저도 어떻게 해드리기가 좀……. | sad | embarrassed | 지원 불가 설명에 난처함 |
| BOR-SP-07 | failed_return | — | 아니, 이게 이렇게 된다고……? 여러분, 일단 돌아오세요! 다시 도전하면 되는 겁니다. 지금은 그게 중요하지 않아요! | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| BOR-SP-08 | failed_return | — | 저도 한 번에 가진 걸 몽땅 날려본 사람이라 잘 압니다. 그래도 살아 있으면 다시 시작할 수 있어요. 그러니까 돌아오십쇼. | sad | sad | 유지 — 기존 감정과 문맥 적합 |

## 시리우스 (sirius)
| ID | trigger | condition | 승인 원문 | 기존 | 제안 | 판단 |
|---|---|---|---|---|---|---|
| SIR-01-A | exploration_start | — | 통신 연결 확인. 전술 지원을 개시합니다. 부디 제가 계산한 예상 손실을 초과하지 마십시오, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-01-B | exploration_start | — | 탐사를 시작하는군요. 합리적으로 행동한다면 별다른 문제는 없을 겁니다. 물론 휴먼에게 지나치게 많은 것을 기대하지는 않습니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-01-C | exploration_start | — | 수익은 최대한으로, 손실은 최소한으로. 어려운 지침이 아니니 잘 지키도록 하십시오, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-02-A | rest_discovered | — | 전방에 휴식 가능한 구역이 확인되었습니다. 유기체의 육체는 번거롭군요. 필요한 정비를 마치고 이동하십시오. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-02-B | rest_discovered | — | 부상을 방치하여 발생하는 손실은 잠시 휴식하는 데 필요한 비용보다 큽니다. 쉬어가는 것을 권고합니다, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-02-C | rest_discovered | — | 마침 휴식할 수 있는 장소가 있군요. 또 괜찮다는 말로 자신의 상태를 과대평가할 생각은 아니겠지요? | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| SIR-03-A | enemy_discovered | — | 전방에 적대 개체가 확인되었습니다. 교전 시 불필요한 피해가 발생하지 않도록 하십시오, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-03-B | enemy_discovered | — | 적이군요. 공격할 것인지 우회할 것인지 결정하십시오. 무의미한 고민으로 시간을 낭비할 필요는 없습니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-03-C | enemy_discovered | — | 위협 요소를 확인했습니다. 상대를 과소평가하는 것은 휴먼들이 자주 저지르는 실수입니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-04-A | elite_discovered | — | 고위험 개체가 확인되었습니다. 교전으로 얻을 수 있는 수익이 치료비보다 많기를 바랍니다, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-04-B | elite_discovered | — | 상당한 전투력을 지닌 개체로 판단됩니다. 기대 수익과 예상 손실을 비교한 후 행동하십시오. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-04-C | elite_discovered | — | 고위험에는 그에 상응하는 수익이 따르는 법입니다. 물론 살아 돌아온다는 전제하에서 말입니다, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-05-A | boss_discovered | — | 주요 위협 요소를 확인했습니다. 가용 전력을 점검하십시오. 섣부른 판단으로 전력을 손실하는 것은 사양하겠습니다. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| SIR-05-B | boss_discovered | — | 저 개체를 제거하면 이 구역의 주요 목표를 달성할 수 있겠군요. 확실하게 처리하십시오, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-06-A | gather_discovered | — | 전방에 회수 가능한 자원이 있습니다. 수익을 얻을 기회를 굳이 버릴 이유는 없겠지요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-06-B | gather_discovered | — | 소규모 자산도 축적되면 무시할 수 없는 가치를 지닙니다. 그 정도의 경제 관념은 가지고 계시리라 믿습니다, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-06-C | gather_discovered | — | 쓸 만한 자원이 발견되었습니다. 회수하십시오. 필요하지 않다면 이후에 처분하면 그만입니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-07-A | shop_discovered | — | 거래 가능한 장소가 확인되었습니다. 혹시 자금이 부족하시다면 시리우스 론을 이용해 보시는 건 어떻습니까, 휴먼? | sales_pitch | sales_pitch | 유지 — 기존 감정과 문맥 적합 |
| SIR-07-B | shop_discovered | — | 상점이군요. 갖고 싶은 물건이 있는데 자금이 부족하십니까? 마침 제가 아주 훌륭한 대부업체를 하나 알고 있습니다. 시리우스 론이라고 들어보셨습니까, 휴먼? | sales_pitch | sales_pitch | 유지 — 기존 감정과 문맥 적합 |
| SIR-08-A | treasure_discovered | — | 회수할 만한 물품이 확인되었습니다. 아직 가치는 확인되지 않았으니 성급하게 기뻐하지 마십시오. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-08-B | treasure_discovered | — | 귀중품으로 추정되는 물체가 있습니다. 안전성을 확인한 후 회수하십시오, 휴먼. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| SIR-08-C | treasure_discovered | — | 이제야 탐사 비용을 충당할 만한 것이 발견되는군요. 그 내용물이 실망스럽지 않기를 바랍니다. | happy | curious | 수익과 아직 확인되지 않은 내용물에 관심 |
| SIR-09-A | hidden_triggered | positive | 예상하지 못한 수익이 발생했군요. 운이 좋았습니다, 휴먼. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| SIR-09-B | hidden_triggered | positive | 우연히 얻은 성과라도 성과는 성과입니다. 다만 그것을 자신의 능력으로 착각하지는 마십시오. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-09-C | hidden_triggered | challenge_or_unresolved | 예측하지 못한 변수가 발생했습니다. 휴먼, 불필요한 추측은 삼가고 현재 상황을 확인하십시오. | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| SIR-10-A | ally_low_hp | — | 현재 상태로 탐사를 계속하는 것은 비합리적입니다. 손실 확대를 방지하십시오, 휴먼. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| SIR-10-B | ally_low_hp | — | 육체가 손상되었다는 사실을 인지하고 계십니까? 인지하고도 계속 진행할 생각이라면 더욱 이해하기 어렵군요. | angry | angry | 유지 — 기존 감정과 문맥 적합 |
| SIR-10-C | ally_low_hp | — | 휴먼. 자신의 생명까지 담보로 제공해야 할 만큼 가치 있는 의뢰는 아닙니다. 치료할 장소를 찾으십시오. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| SIR-11-A | ally_ko | — | 전투 불능 인원 발생 확인. 쓰러진 인원의 상태부터 확인하십시오. 다른 목표는 그 이후입니다. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| SIR-11-B | ally_ko | — | ……휴먼. 더 이상의 전력 손실은 허용하지 않겠습니다. 쓰러진 동료를 데리고 돌아올 방법을 찾으십시오. | angry | angry | 유지 — 기존 감정과 문맥 적합 |
| SIR-12-A | support_exhausted | — | 준비된 전술 지원을 모두 소진했습니다. 남은 교전은 여러분의 역량에 의존해야겠군요, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-12-B | support_exhausted | — | 가용 지원 횟수 제로. 추가 지원을 요청하기 전에 남은 전력부터 점검하십시오. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-13-A | boss_defeated | — | 주요 위협 제거 확인. 예상보다 우수한 성과입니다, 휴먼. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| SIR-13-B | boss_defeated | — | 훌륭합니다. 적어도 이번 교전에 대해서는 별다른 지적을 할 필요가 없겠군요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| SIR-13-C | boss_defeated | — | 목표를 달성했군요. 상당히 만족스러운 결과입니다. 이번에는 칭찬받으셔도 좋습니다, 휴먼. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| SIR-14-A | next_floor | — | 더 깊은 구역으로 진입하는군요. 이전에 지출한 비용을 이유로 무리하게 진행하지는 마십시오. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-14-B | next_floor | — | 새로운 구역입니다. 이전 구역에서 성공한 전략이 그대로 통할 것이라는 보장은 없습니다, 휴먼. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| SIR-14-C | next_floor | — | 통신 상태 양호. 아직 탐사가 끝난 것은 아닙니다. 지금까지 확보한 성과를 잃지 않도록 주의하십시오. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-15-A | return | — | 귀환 결정을 확인했습니다. 돌아오면 이번 탐사의 수익과 지출을 정산하도록 하지요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-15-B | return | — | 탐사의 마지막 단계입니다. 마지막에 방심하여 지금까지의 성과를 전부 잃는 어리석은 짓은 하지 마십시오, 휴먼. | angry | angry | 유지 — 기존 감정과 문맥 적합 |
| SIR-15-C | return | — | 귀환 경로를 확인하십시오. ……수고하셨습니다, 휴먼. | happy | embarrassed | 잠시 머뭇거린 뒤 어색한 격려 |
| SIR-SP-01 | assigned | — | 제가 후방에서 지원하는 편이 효율적이라고 판단하셨습니까? 좋습니다. 적어도 판단에 상응하는 결과는 제공하도록 하지요, 휴먼. | neutral | curious | 배치 판단의 이유에 대한 관심 |
| SIR-SP-02 | support_used | — | 비효율적인 공격 동작을 수정하십시오. 제가 전달한 지침대로 행동하면 충분합니다, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-SP-03 | support_used | — | 대상의 움직임을 분석했습니다. 공격 방법을 수정하십시오. 지금보다 효율적으로 제압할 수 있을 겁니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-SP-04 | support_used | — | 전술 지침을 전달합니다. 이해하셨다면 실행하십시오, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-SP-05 | cooldown | — | 아직 전술 분석을 진행 중입니다. 재촉한다고 해서 정확도가 높아지는 것은 아닙니다, 휴먼. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-SP-06 | no_charges | — | 가용 지원 횟수가 남아 있지 않습니다. 없는 자원을 사용할 수는 없지요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| SIR-SP-07 | failed_return | — | 이번 탐사는 손실로 기록하겠습니다. 그러나 회복 불가능한 손실을 추가할 필요는 없습니다. 즉시 귀환하십시오. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| SIR-SP-08 | failed_return | — | ……이미 잃은 것을 되찾겠다고 더 많은 것을 잃지 마십시오, 휴먼. 지금은 돌아오는 것이 우선입니다. | sad | sad | 유지 — 기존 감정과 문맥 적합 |

## 리샤 티리어드 (risha)
| ID | trigger | condition | 승인 원문 | 기존 | 제안 | 판단 |
|---|---|---|---|---|---|---|
| RIS-01-A | exploration_start | — | 다들 제 목소리 들리세요? 이쪽은 준비됐어요! 오늘도 무사히 다녀오시는 거예요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-01-B | exploration_start | — | 직접 따라가지 못하는 건 조금 아쉽지만…… 그래도 제가 할 수 있는 일은 열심히 할게요! | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-01-C | exploration_start | — | 좋아요, 출발이네요! 서로 잘 챙겨 주시고, 도움이 필요하면 언제든 말씀해 주세요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-02-A | rest_discovered | — | 앗, 앞에 쉴 수 있는 곳이 있어요! 다들 힘드셨을 텐데 잠시 쉬어가요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-02-B | rest_discovered | — | 다친 곳이 있다면 이번 기회에 제대로 치료해 주세요. 괜찮을 거라고 그냥 넘어가면 안 돼요! | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-02-C | rest_discovered | — | 저기서 잠깐 쉴 수 있겠네요! 아직 갈 길이 남아 있으니까 체력을 아껴 두는 것도 좋겠어요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RIS-03-A | enemy_discovered | — | 앞에 적이 있어요! 공격하는 분도, 막아주는 분도 서로 잘 살펴주세요. | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-03-B | enemy_discovered | — | 적이 나타났네요. 혼자서 너무 앞서가지 않도록 조심해 주세요! | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-03-C | enemy_discovered | — | 아, 저쪽에 적이 보이네요! 싸우게 되면 저도 이쪽에서 최대한 도울게요. | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-04-A | elite_discovered | — | 저 녀석은 다른 적들보다 강해 보여요. 싸우기 전에 다들 괜찮은지 한번 확인해 주세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-04-B | elite_discovered | — | 쉽지 않은 상대겠지만 다들 힘을 합치면 해낼 수 있을 거예요! 저도 열심히 도울게요. | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-04-C | elite_discovered | — | 꼭 지금 싸워야 하는 건 아니잖아요? 준비가 부족하다면 다른 길로 가도 좋을 것 같아요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-05-A | boss_discovered | — | 저 녀석이 이번 탐사의 가장 큰 난관인가 봐요. 다들 준비됐죠? 저도 끝까지 함께할게요! | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-05-B | boss_discovered | — | ……제가 직접 옆에서 막아드릴 수 있으면 좋을 텐데요. 그래도 여기서 할 수 있는 일은 전부 해볼게요! | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-06-A | gather_discovered | — | 저쪽에 챙길 만한 것들이 있네요! 모아 두면 먼빛에도 도움이 되겠죠? | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-06-B | gather_discovered | — | 작은 것들이라도 모이다 보면 꽤 큰 도움이 되더라고요. 한번 살펴보는 건 어때요? | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RIS-06-C | gather_discovered | — | 아, 저기 채집할 수 있는 곳이 있어요! 주변이 안전하다면 챙겨 와 주세요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-07-A | shop_discovered | — | 상점이 있네요! 방어에 도움이 될 만한 물건이 있는지도 한번 살펴봐 주세요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-07-B | shop_discovered | — | 필요한 물건을 살 기회네요. 아끼는 것도 중요하지만, 안전을 위해서라면 써야 할 때도 있겠죠? | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| RIS-08-A | treasure_discovered | — | 와, 저쪽에 뭔가 있어요! 좋은 물건이면 좋겠네요! | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| RIS-08-B | treasure_discovered | — | 저런 걸 발견하면 모험하러 온 보람이 느껴지죠! 어떤 물건인지 저도 궁금해요. | happy | curious | 물건이 무엇인지 명시적 호기심 |
| RIS-08-C | treasure_discovered | — | 귀중한 물건이라면 앞으로도 큰 도움이 되겠어요. 조심해서 확인해 봐 주세요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-09-A | hidden_triggered | positive | 와아! 이런 행운도 있네요! 다들 정말 잘됐어요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-09-B | hidden_triggered | positive | 전혀 예상하지 못했어요! 힘든 일만 있는 게 아니라 이런 좋은 일도 생기네요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-09-C | hidden_triggered | challenge_or_unresolved | 어, 무슨 일이 생긴 건가요? 다들 괜찮으세요? 우선 주변부터 살펴봐 주세요! | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| RIS-10-A | ally_low_hp | — | 많이 다치셨잖아요! 지금은 더 싸우지 말고 치료할 곳을 찾아보는 게 좋겠어요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-10-B | ally_low_hp | — | 제발 너무 무리하지 마세요. 아픈 걸 계속 참는다고 괜찮아지는 건 아니니까요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-10-C | ally_low_hp | — | 괜찮으실 리가 없잖아요……! 다른 분들도 좀 도와주세요. 잠시 쉬어갈 수 있도록요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-11-A | ally_ko | — | 괜찮으세요?! 제 목소리 들리세요? 다들, 부탁드려요! 쓰러진 분의 상태를 확인해 주세요! | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-11-B | ally_ko | — | ……제가 거기 있었더라면…… 아니에요, 지금은 그게 중요한 게 아니죠. 모두 무사히 돌아올 방법부터 찾아요. | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-12-A | support_exhausted | — | 앗, 준비했던 지원을 전부 사용했네요…… 그래도 계속 지켜보고 있을 테니까 너무 걱정하지 마세요! | surprised | embarrassed | 지원 소진에 당황한 뒤 안심시킴 |
| RIS-12-B | support_exhausted | — | 죄송해요. 이제 전투 중에 더 지원해 드리기는 어려워요. 남은 여정에서는 서로를 잘 지켜주세요. | sad | sad | 유지 — 기존 감정과 문맥 적합 |
| RIS-13-A | boss_defeated | — | 해냈어요! 다들 정말 잘하셨어요! 정말, 정말 고생 많으셨어요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-13-B | boss_defeated | — | 와아! 역시 혼자보다 함께 싸우는 게 훨씬 든든하네요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-13-C | boss_defeated | — | 다들 정말 멋졌어요! 저도 다음에는 함께 싸우고 싶어지네요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-14-A | next_floor | — | 더 깊은 곳으로 가시는군요. 좋아요! 저도 계속 함께할 테니 조심해서 나아가요. | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-14-B | next_floor | — | 지금까지 정말 고생하셨어요. 아직 끝난 건 아니지만, 여기까지 오신 것도 대단한 일이에요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-14-C | next_floor | — | 새로운 구역이네요! 혹시라도 위험한 게 있다면 서로 꼭 알려주세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-15-A | return | — | 다들 고생 많으셨어요! 돌아오시면 푹 쉬세요. 정말 열심히 싸우셨으니까요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-15-B | return | — | 이제 돌아오시는 거죠? 다행이에요! 먼빛에서 기다리고 있을게요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-15-C | return | — | 오늘도 함께 모험할 수 있어서 좋았어요. 다음에도 또 함께해요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-SP-01 | assigned | — | 이번에는 제가 먼빛에서 지원하는 거군요! 네, 알겠어요. 다들 무사히 돌아올 수 있도록 최선을 다할게요! | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| RIS-SP-02 | support_used | — | 다들 서로를 엄호해 주세요! 혼자서 모든 공격을 막으려고 하지 않아도 돼요! | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-SP-03 | support_used | — | 공격에 대비해 주세요! 제가 알려드리는 대로 움직이면 피해를 줄일 수 있을 거예요! | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-SP-04 | support_used | — | 아직 괜찮아요! 서로의 빈틈을 지켜주면서 싸우는 거예요! | determined | determined | 유지 — 기존 감정과 문맥 적합 |
| RIS-SP-05 | cooldown | — | 조금만 기다려 주세요! 어떻게 도와드리는 게 좋을지 생각하고 있어요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-SP-06 | no_charges | — | 죄송해요…… 준비해 둔 지원은 더 이상 남아 있지 않아요. | sad | sad | 유지 — 기존 감정과 문맥 적합 |
| RIS-SP-07 | failed_return | — | 괜찮아요, 다시 도전하면 되잖아요! 그러니까 지금은 다른 생각하지 마시고 무사히 돌아와 주세요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| RIS-SP-08 | failed_return | — | 실패한 건 안타깝지만…… 그래도 모두 돌아올 수 있다면 다시 시작할 수 있어요. 기다리고 있을게요. | sad | sad | 유지 — 기존 감정과 문맥 적합 |

## 백하(白河) (baekha)
| ID | trigger | condition | 승인 원문 | 기존 | 제안 | 판단 |
|---|---|---|---|---|---|---|
| BAE-01-A | exploration_start | — | 통신은 잘 연결된 모양이군요. 그럼 이번 여정도 잘 부탁드리겠습니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-01-B | exploration_start | — | 이번에는 제가 함선을 지키는 역할이군요. 후방의 일은 걱정 마시고 편히 다녀오시지요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-01-C | exploration_start | — | 후후, 오늘은 또 어떤 일이 기다리고 있을지 궁금하군요. 모쪼록 좋은 여정이 되기를 바랍니다. | sly_smile | curious | 새 여정에 명시적 호기심 |
| BAE-02-A | rest_discovered | — | 마침 쉬어갈 만한 장소가 있군요. 몸도 장비도 지나치게 혹사해서 좋을 것은 없지요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-02-B | rest_discovered | — | 갈 길이 멀수록 잠시 멈추어 숨을 고르는 것도 중요합니다. 저기서 쉬어가시는 건 어떻겠습니까? | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-02-C | rest_discovered | — | 제법 괜찮은 휴식 장소로 보이는군요. 후후, 저도 기회가 된다면 잠시 누워 있고 싶습니다만. | sly_smile | sly_smile | 유지 — 기존 감정과 문맥 적합 |
| BAE-03-A | enemy_discovered | — | 앞에 적이 있는 모양입니다. 상대가 먼저 무엇을 하는지 살펴보시는 것도 좋겠지요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-03-B | enemy_discovered | — | 이런 곳에서 마주치는 상대가 순순히 길을 비켜줄 것 같지는 않군요. 조심하시지요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-03-C | enemy_discovered | — | 적이로군요. 검을 뽑는 것이 언제나 가장 좋은 해결책인 것은 아니니, 잘 판단하시기 바랍니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-04-A | elite_discovered | — | 제법 만만치 않은 상대가 나타난 모양이군요. 싸우는 것도, 길을 돌아가는 것도 좋은 판단이 될 수 있겠지요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-04-B | elite_discovered | — | 호오, 저 정도라면 직접 검을 맞대어 보고 싶어지는군요. 물론 여러분께 무리하시라는 뜻은 아닙니다. | sly_smile | sly_smile | 유지 — 기존 감정과 문맥 적합 |
| BAE-04-C | elite_discovered | — | 강한 상대를 쓰러뜨리는 일에는 분명 가치가 있겠습니다만, 그만한 대가를 치를 준비도 필요하겠지요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-05-A | boss_discovered | — | 저곳이 이번 여정의 고비인 모양입니다. 마음을 가라앉히고 준비를 마친 뒤에 나아가시지요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-05-B | boss_discovered | — | 상당한 강적이군요. 그렇다고 조급해하실 필요는 없습니다. 가진 수단을 제대로 활용하면 길이 보일 테니까요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-06-A | gather_discovered | — | 오, 저쪽에 쓸 만한 재료가 있는 모양이군요. 한번 살펴봐 주시겠습니까? | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BAE-06-B | gather_discovered | — | 겉보기에는 별것 아닌 재료라도 공학적으로 활용할 방법은 얼마든지 있지요. 챙겨 오시면 좋겠습니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-06-C | gather_discovered | — | 저런 광경을 보니 아키츠에 있을 때가 조금 생각나는군요. 주변을 잘 살피시고, 쓸 만한 것은 챙겨두시지요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-07-A | shop_discovered | — | 상점이 있군요. 쓸 만한 공구나 부품이 있다면 저도 한번 보고 싶습니다만. | neutral | curious | 공구와 부품에 개인적 관심 |
| BAE-07-B | shop_discovered | — | 후후, 상인이라는 분들은 참으로 대단하지요. 이런 곳에서도 장사를 하시니 말입니다. 필요한 물건이 있는지 살펴보시지요. | sly_smile | sly_smile | 유지 — 기존 감정과 문맥 적합 |
| BAE-08-A | treasure_discovered | — | 저쪽에 제법 귀중해 보이는 물건이 있군요. 무엇인지 한번 확인해 보시겠습니까? | neutral | curious | 귀중품의 정체 확인 요청 |
| BAE-08-B | treasure_discovered | — | 지나치게 손쉽게 얻을 수 있는 귀중품이라…… 후후, 혹시 모르니 주변도 잘 살펴보시지요. | sly_smile | sly_smile | 유지 — 기존 감정과 문맥 적합 |
| BAE-08-C | treasure_discovered | — | 아무리 귀한 물건이라도 다룰 줄 모르면 곤란해지기 마련이지요. 조심해서 확인하시기 바랍니다. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-09-A | hidden_triggered | positive | 허어, 이런 곳에 숨어 있었다니. 뜻밖의 횡재로군요. | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| BAE-09-B | hidden_triggered | positive | 후후, 가끔은 이런 행운도 따라주는 모양입니다. 기분 좋은 일이군요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BAE-09-C | hidden_triggered | challenge_or_unresolved | 음? 무언가 예상하지 못한 일이 벌어진 모양이군요. 우선 상황을 확인하는 것이 좋겠습니다. | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| BAE-10-A | ally_low_hp | — | ……상처가 상당히 깊어 보이는군요. 더 나아가는 것은 몸을 추스른 뒤에 생각하시지요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-10-B | ally_low_hp | — | 무리를 해서라도 얻고 싶은 것이 있으시겠지만, 그 대가로 자신을 잃어서는 안 되겠지요. | sad | sad | 유지 — 기존 감정과 문맥 적합 |
| BAE-10-C | ally_low_hp | — | 지금은 멈추는 편이 좋겠습니다. 부탁입니다만, 이번만큼은 자신의 상태를 가볍게 여기지 말아 주십시오. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-11-A | ally_ko | — | ……쓰러진 분부터 살펴봐 주십시오. 다른 것은 전부 나중에 생각하셔도 됩니다. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-11-B | ally_ko | — | 부디 그분을 두고 가지는 말아 주십시오. 제가 이쪽에서도 돌아올 방법을 찾아보겠습니다. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-12-A | support_exhausted | — | 이런, 준비해 둔 지원 수단을 전부 사용한 모양이군요. 그래도 제가 할 수 있는 일은 계속 찾아보겠습니다. | surprised | surprised | 유지 — 기존 감정과 문맥 적합 |
| BAE-12-B | support_exhausted | — | 죄송합니다만 추가적인 전투 지원은 어렵겠습니다. 남은 여정은 조금 더 신중하게 진행하시지요. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-13-A | boss_defeated | — | 훌륭합니다! 제법 어려운 상대였는데, 모두 잘해내셨군요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BAE-13-B | boss_defeated | — | 후후, 멋진 싸움이었습니다. 저도 여러분께 배울 것이 많아 보이는군요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BAE-13-C | boss_defeated | — | 강한 상대를 쓰러뜨리고도 이렇게 돌아갈 수 있다는 것은 좋은 일이지요. 모두 고생하셨습니다. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BAE-14-A | next_floor | — | 더 깊은 곳으로 향하시는군요. 좋습니다. 이쪽에서도 계속 상황을 살펴보겠습니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-14-B | next_floor | — | 이제는 무엇이 나와도 이상하지 않겠군요. 후후, 모험이란 참으로 알 수 없는 일의 연속입니다. | sly_smile | sly_smile | 유지 — 기존 감정과 문맥 적합 |
| BAE-14-C | next_floor | — | 새로운 구역이군요. 기왕이면 서늘한 곳이었으면 좋겠습니다만…… 아, 제가 직접 들어가는 것은 아니었지요. | sly_smile | embarrassed | 현장에 있는 듯 말하다 스스로 정정 |
| BAE-15-A | return | — | 오늘도 고생 많으셨습니다. 먼빛에서 기다리고 있을 테니 조심해서 돌아오시지요. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BAE-15-B | return | — | 챙겨 오신 물건들은 돌아오시면 함께 살펴보도록 하지요. 후후, 재미있는 것이 있었으면 좋겠군요. | sly_smile | curious | 귀환 후 발견물에 대한 기대 |
| BAE-15-C | return | — | 무사히 돌아갈 곳이 있다는 것은 참 좋은 일이지요. 그럼, 함선에서 뵙겠습니다. | happy | happy | 유지 — 기존 감정과 문맥 적합 |
| BAE-SP-01 | assigned | — | 함선 운용이라면 저도 어느 정도는 알고 있으니 도움이 되겠지요. 모처럼 맡겨주신 일이니 잘해보겠습니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-SP-02 | support_used | — | 그 정도 문제라면 해결할 방법이 있지요. 자, 제가 알려드리는 대로 한번 해보시겠습니까? | sly_smile | sly_smile | 유지 — 기존 감정과 문맥 적합 |
| BAE-SP-03 | support_used | — | 힘으로만 해결하려 하실 필요는 없습니다. 조금만 운용 방법을 바꾸어 보시지요. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-SP-04 | support_used | — | 후후, 아무래도 이런 일에는 제가 조금 자신이 있는 편이라서 말입니다. 한번 믿어주시겠습니까? | sly_smile | sly_smile | 유지 — 기존 감정과 문맥 적합 |
| BAE-SP-05 | cooldown | — | 잠시만 기다려 주시지요. 아직 확인해야 할 것이 조금 남아 있습니다. | neutral | neutral | 유지 — 기존 감정과 문맥 적합 |
| BAE-SP-06 | no_charges | — | 이런, 더 준비해 둔 지원은 없습니다. 부디 양해해 주시기 바랍니다. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-SP-07 | failed_return | — | 한 번의 실패로 모든 것이 끝나는 것은 아니지요. 지금은 무사히 돌아오는 일에만 집중해 주십시오. | concerned | concerned | 유지 — 기존 감정과 문맥 적합 |
| BAE-SP-08 | failed_return | — | ……잃어버린 것은 되찾기 어려울 때도 있습니다. 그러니 부디 더 소중한 것을 잃기 전에 돌아와 주십시오. | sad | sad | 유지 — 기존 감정과 문맥 적합 |
