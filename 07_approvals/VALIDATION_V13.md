# v1.3 검증 범위
- 원본 v1.2 SHA256 55a6a842ffa425d42e29157b9c89626b64b5df45be459cd3b8cfa9db34d15d27; 원본 manifest 280개 전수 size/hash 대조. 원본 281개 ZIP 항목 보존, 기존 START_HERE/manifest만 역사 경로로 이동. 신규 manifest 전수 대조.
- 최신 반환 8개는 이전 첨부와 모두 바이트 동일. `RETURN_VERIFICATION_V13.json`에 실제 수치. JSON 기록의 산출물 6개 중 소스/HTML/스크린샷/브라우저/회귀 5개 일치. GIF는 첨부 파일 실제 SHA256 f64dfe1d82726671c56f4781ea66efc37a43c50aec24fc9cd48f4c7f112f1be3, 기존 보고 기대 72e068c3e402bc6ba4fa318952e4ba7f67c36e9b14e383ac18fe8e1446a3a5d4. 차이 원인 미확인, 변환 가능성 추측으로 확정하지 않음. 첨부 그대로 보존. 보고서 및 integrity 자체는 원래 outputs 목록에 없음; 이전 첨부와 동일 확인.
- 03.1 source ZIP 208개, monitor overlay 해시 일치. 반환 파일을 수정하지 않음. V12 파일 미확보.
- 기존 03/Title/V11 반환 자료를 독립 역사 폴더에 보존. (4).zip은 실제 03 source SHA adc9f58e665d5ff88a3a6f682ae0f570b826410231455eab91bc51f024c5a55f.
- 이번 작업은 파일/manifest 검증 및 승인 원고 전문/핵심 규격 보존. 브라우저/자동 테스트 재실행 안 함, 전체 채팅 전문 보존 아님. 이전 Codex 지시서의 03.1/03.2 핵심 계약을 재구성했고, 03.1 원고 원본은 실제 overlay JSON, 03.2 원고는 대화 승인 전문 전사. 이 패키지의 README/manifest는 이전 원본을 대체하지 않고 버전 역사 보존.
