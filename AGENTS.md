# AGENTS.md

- 먼저 [plan.md](plan.md)(기획)와 [spec.md](spec.md)(구현 명세)를 읽는다. 이름과 자료형은 [spec.md](spec.md) 그대로 쓴다
- HTML, CSS, 순수 JS만. 라이브러리, 빌드 도구, ES 모듈(`import`/`export`), 런타임 AI API 금지. `index.html` 더블클릭으로도 동작해야 한다
- [spec.md](spec.md)에 없는 파일, 함수, 기능을 새로 만들지 않는다. 명세와 다르게 해야 하면 고치지 말고 먼저 알린다
- `game.js`는 DOM 없이 Node에서 돌아가야 한다
- 끝나면 `node tests/game.test.js` 실행 결과를 보고한다
- 코드: 들여쓰기 2칸, 세미콜론, camelCase, 상수 대문자, `const` 기본, 주석은 한국어 한 줄
- 브랜치·커밋은 [CONTRIBUTING.md](CONTRIBUTING.md)를 따른다
- 필수 기능이 끝나기 전에는 선택 기능(효과음, 흔들림, 말풍선, 장식)을 넣지 않는다
