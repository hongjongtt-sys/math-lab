# 수학 노선도

중1부터 고등 선택과목까지 수학 단원을 지하철 노선도처럼 펼친 수업용 웹앱입니다. 역(단원)을 누르면 개념마다 카드뉴스, 쉬운 설명, 실험대, 10문제 게임이 열립니다.

- 주소: https://hongjongtt-sys.github.io/math-lab/
- 지금 준비된 과목: 중1 (10단원, 36개념)
- 서버·로그인 없음. 최근 본 역과 게임 최고 기록만 브라우저(localStorage, `mr_` 키)에 저장.

## 고치는 방법
- 화면·기능: `src/` 를 고치고 `python3 build.py` 로 `index.html` 을 다시 만듭니다.
- 내용: `courses/m1.js` (과목마다 파일 하나, `MATH.add({...})`).
- 점검: `node test/run.js` (모든 개념을 열어 카드·설명·실험·게임을 눌러 봄, Playwright 필요. 글꼴 파일 `fonts/Pretendard-*.woff2` 를 넣어야 함).
