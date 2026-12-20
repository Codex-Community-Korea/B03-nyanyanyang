# 화면 공유 중입니다 구현 명세

## 적용 범위

이 문서의 아래 계약과 `tests/game.test.js`는 저장소 **루트의 기존 3라운드 게임**에 적용한다. 대학 발표 프로토타입은 [prototype/stage1](prototype/stage1)에 독립 실행 가능한 `index.html`, `style.css`, `game.js`, `assets/`, `tests/`, `README.md`를 둔다. 프로토타입은 일반 스크립트와 상대 경로만 사용해 `file://`에서 실행하며, 스토리 모드는 네 발표 각 2분, 무한 모드는 웅성임 100까지 이어진다. 두 버전을 하나의 API나 데이터 형식으로 결합한 것으로 취급하지 않는다.

대학 한 학기 4라운드에서 4방향 세로 낙하 리듬과 위험·안전 메시지는 모두 기본 조작이다. 마이크와 연결선 조작은 사용하지 않는다. 2차부터 다른 창 아무 곳이나 클릭, 3차부터 교수님 질문 말풍선 클릭이 누적되며 4차에는 두 요소가 더 자주 등장한다. 스토리 모드는 12장면의 오프닝에서 시작해 각 성공 결과 뒤 중간 이야기(4차는 엔딩)로 이어진다. 웅성임 100으로 발표가 중단되면 학점 F와 실패 안내를 표시하고 해당 발표를 다시 시작할 수 있다. 대화는 클릭·Space·Enter·→로 넘기며 무한 모드는 오프닝을 건너뛰고 추가 방해 요소를 단계별로 적용한다. 프로토타입 테스트는 `node prototype/stage1/tests/stage1.cjs`, `node prototype/stage1/tests/round2.cjs`, `node prototype/stage1/tests/endless.cjs`, `node prototype/stage1/tests/round34.cjs`, `node prototype/stage1/tests/endless-evolution.cjs`, `node prototype/stage1/tests/sound.cjs`, `node prototype/stage1/tests/notice-grace.cjs`로 실행한다.

기본 진행은 2배속(게임 시간 2분, 실제 약 1분)이다. 1차 발표의 노트는 시작 4.6 게임초 간격에서 마지막 3.2 게임초 간격까지 점차 빨라지며 4개 방향 레인에서 내려온다. 노트 낙하 시간은 4.8초에서 3.8초로 완만하게 줄고, 박자 소리 간격도 노트에 맞춰 줄어든다. 내려오는 방향과 같은 `← ↓ ↑ →` 키 또는 화면 버튼을 누른다. 판정선 전후 0.16초 이내는 PERFECT, 0.45초 이내는 GOOD이며 둘 다 슬라이드를 넘기고 콤보를 올린다. 다른 방향을 누르거나 판정 구간을 놓치면 MISS로 자동 진행하고 콤보를 0으로 만든다. 판정 구간, 콤보와 PERFECT/GOOD/MISS를 화면에 표시하고 서연·교수님 스탠딩 표정을 잠시 바꾼다.

2차 발표는 처음 3.4초부터 마지막 2.5초까지 노트 간격이 줄고 낙하 시간도 4.4초에서 3.4초로 줄어든다. PPT 위에 다른 창이 다섯 번 열리며 창을 클릭해 닫을 때까지 웅성임이 초당 4씩 추가된다. 결과 점수는 웅성임, MISS, GOOD, 안전 알림 오처리로 계산하고 A+, A0, B+, B0, C+, C0, D+, D0, F로 표시한다. 종료 창은 학점 또는 무한 모드의 생존 시간을 크게 표시하고, 세부 기록은 평가 항목과 기록의 표, 들킨 문구는 별도의 목록으로 표시한다. 실패 시 학점 F와 실패 안내를 유지하며 발표 중단에 대한 총점은 표시하지 않는다.

### 3·4차 발표와 화면 전환

| 발표 | 슬라이드 / 노트 | 노트 간격 | 알림 / 위험 | 창 | 질문 / 응답 시간 |
| --- | --- | --- | --- | --- | --- |
| 1 | 31 / 30 | 4.6→3.2초 | 41 / 19 | 0 | 0 |
| 2 | 41 / 40 | 3.4→2.5초 | 49 / 27 | 5 | 0 |
| 3 | 46 / 45 | 3.1→2.1초 | 56 / 28 | 6 | 5 / 5초 |
| 4 | 51 / 50 | 2.9→1.8초 | 60 / 30 | 7 | 6 / 4.5초 |

- `round3Slides`, `round4Slides`는 `[title, detail]` 배열, `round3NoticePool`, `round4NoticePool`은 `[sender, message, risk]` 배열이다. `buildRoundNotices(pool, counts)`는 30초 구간별 개수에 맞춰 `[time, sender, message, risk]` 배열을 생성한다. 각 풀은 위험/안전을 번갈아 배치한다.
- `round3Questions`, `round4Questions`는 `[time, question, answer]` 배열이다. 질문 시간은 3차 15.1, 37, 58, 78, 99초와 4차 13, 31, 48, 66, 83, 101초다. 2차 `strayWindows`, `round3Windows`, `round4Windows`는 `[time, title, detail]` 배열이며 창은 2차 13, 35, 57, 79, 101초, 3차 8, 27, 47, 67, 88, 109초와 4차 5, 23, 40, 57, 75, 92, 110초에 시작한다. 기존 창이 닫히지 않았다면 새 창은 닫기 입력 이후에 등장할 수 있다. 창은 X를 누르기 전 자연 소멸하지 않는다.
- `state.questionIndex: number`, `state.questionOpen: boolean`, `state.questionDeadline: number`, `state.questionMisses: number`를 라운드 시작 시 초기화한다. `openQuestion(): void`는 질문 버튼 `#question-bubble`과 문구 `#question-text`, 남은 시간 `#question-time`을 표시한다. `closeQuestion(): void`는 플레이 중 열린 질문 클릭 시 말풍선을 닫고 정답을 `#toast`에 표시한 뒤 다음 질문으로 이동한다. 기한 이상 경과하면 말풍선을 닫고 웅성임 8과 미응답 횟수를 한 번 증가시킨다. 일시정지 중에는 게임 시간·질문 기한이 멈추며, 이미 닫힌 질문 클릭은 무시한다.
- 질문 말풍선은 기존 교수님 반응 `#dialogue`와 별개이며 질문 중 안전 알림 오처리 반응이 질문을 덮지 않는다. 발표 중 서연의 기본 안내 말풍선은 표시하지 않는다. 3·4차에는 두 추가 요소가 함께 등장하되 시작 시각을 교대로 배치한다.
- `round3Scenes`, `round4Scenes`, `endingScenes`는 기존 대화 객체와 같은 형식이다. `showBetween()`은 현재 발표에 맞는 다음 대화를 표시하고 `nextOpening()`은 마지막 대화에서 다음 발표 또는 엔딩 뒤 타이틀로 전환한다. 4차 결과에서 엔딩으로 가고, 엔딩의 마지막 대화 및 건너뛰기는 타이틀로 돌아간다. `roundNames`는 네 발표명 배열이다.
- 3·4차는 각각 낙하 시간을 4.1→3.1초, 3.8→2.8초로 완만하게 줄이고 기존 판정창을 유지한다. 노트·알림·다른 창·질문의 개수를 점진적으로 늘리되 노트 간격은 최소 1.8 게임초로 유지한다. 기존 발표 자료는 관련 내용을 한 장에 묶어 노트 수를 줄인다. 무한 모드는 1차의 마지막 노트 간격을 계속 유지한다. 질문 미응답의 웅성임 외에는 기존 학점 산식을 변경하지 않는다. `state.questionMisses`는 3·4차의 결과에 표시한다.


무한 모드는 시작부터 2분까지 알림만, 2분부터 다른 창, 4분부터 교수님 질문 말풍선, 6분부터 두 방해의 동시 등장과 더 촘촘한 알림이 적용된다. 열린 창은 아무 곳이나 클릭해 닫으며 초당 웅성임 4가 추가된다. 교수님 질문은 별도의 `#professor-question` 말풍선을 클릭해 답하며, 스토리 모드의 제한 시간 대신 응답하기 전까지 초당 2.5가 추가된다. 무한 모드의 단계명은 상단에 유지하고 100을 채울 때까지 계속 진행한다. `node prototype/stage1/tests/endless-evolution.cjs`로 6분 이후까지 확인한다.

반주는 Web Audio로 합성하며 슬라이드 노트 시점을 각각 1차 및 무한 모드 8칸, 2~4차 4칸으로 나눈 박자에 맞춰 진행한다. 스토리 모드 1~4차는 각기 다른 멜로디와 반주 패턴을 사용한다. 1차는 부드러운 비트와 밝은 멜로디, 2차는 촘촘한 드럼·베이스, 3차는 단조의 당김음과 사인파 멜로디, 4차는 장조의 화음과 힘 있는 피날레 멜로디다. PERFECT·GOOD 판정과 창 열기/닫기·결과 효과음이 있으며 MISS에는 별도 효과음이 없다. ♪ 버튼은 반주와 효과음을 모두 음소거한다. 재생은 게임 시작 클릭 이후에 시작하고 일시정지 중에는 새 소리를 내지 않는다.

위험 알림은 나타난 뒤 1.5초 동안 발견 지연을 둔다. 이때 닫으면 웅성임이 오르지 않는다. 알림에는 남은 시간과 `노출 중` 상태를 표시한다. 지연을 넘긴 노출 시간에만 기존 위험 알림당 초당 3, 합계 최대 초당 10의 웅성임을 적용한다. `node prototype/stage1/tests/notice-grace.cjs`로 조기 클릭과 지연 경계를 확인한다.

### 실수 피드백 (스토리·무한 모드)

- 리듬 노트 MISS마다 웅성임을 3 올린다(최대 100). 기존 콤보 초기화와 결과 점수 2점 감점은 유지한다. 안전 알림 오처리는 기존 결과 점수 감점만 적용한다.
- 상단 위험 알림 노출 또는 다른 창 방치로 웅성임이 오르면 `#desktop` 전체에 `fx-miss`를 붙이고 왼쪽 서연의 `#upper-feedback` / `#upper-feedback-text`에 원인을 알린다. 하단 MISS 때는 `#rhythm-console` 전체에 동일한 `fx-miss`를 붙이고 오른쪽 교수님의 `#lower-feedback` / `#lower-feedback-text`에 안내한다. 두 창은 같은 빨간 테두리·glow·흔들림 효과를 사용한다. 어느 쪽이든 경고 중에는 오른쪽 강의실 `#room`에 `reaction-miss`를 유지하고 두 인물의 실수 표정을 표시한다. 두 말풍선과 클릭 가능한 교수님 질문은 독립적으로 표시한다.
- `upperFeedbackUntil: number`, `lowerFeedbackUntil: number`는 게임 시간 기준 만료 시각이다. `showMistakeFeedback(side, line): void`는 해당 반응을 1.6초 표시하며 상단 노출이 계속되면 갱신한다. `clearMistakeFeedback(): void`는 반응과 경고를 초기화한다. 시작·종료·타이틀 전환 시 초기화하며 일시정지 중에는 만료 시간이 진행되지 않는다.
- 위험 알림 노출이나 다른 창 방치로 웅성임이 증가할 때 `playEffect('rumor')`로 웅성거림을 합성 재생한다. MISS로 웅성임이 증가할 때는 재생하지 않는다. `rumorBuffer`는 합성 음원, `nextRumorAudioAt: number`는 재생 제한 시각이며, 연속 상승에서는 0.65초보다 자주 재생하지 않는다. 음소거 중에는 재생하지 않는다.

## 기존 루트 3라운드 게임 명세

[plan.md](plan.md)의 기획을 구현하는 데 필요한 파일, 공개 이름, 자료형과 판정 기준을 정한다. 표의 자료형은 문서용 표기이며 구현은 순수 JavaScript로 작성한다.

## 실행과 파일

- `index.html`을 더블클릭한 `file://` 환경과 GitHub Pages 하위 경로에서 동일하게 실행한다. CSS와 스크립트 URL은 모두 상대 경로를 사용한다. 초기 데이터는 스크립트에 포함한다.
- 브라우저는 `rounds_data.js` → `game.js` → `hazards.js` → `presentation.js` → `fx.js` → `desktop.js` 순서로 고전 스크립트를 로드한다. 각 파일은 고유 네임스페이스만 노출한다. `game.js`는 브라우저의 `globalThis.Game`과 Node의 `module.exports`에 같은 API를 제공한다.
- 빌드 단계, 의존성 설치, ES 모듈, 런타임 AI API, 로컬 파일 `fetch`는 사용하지 않는다.

| 파일 | 역할 |
| --- | --- |
| `index.html`, `style.css` | 화면 구조, 빨간 공유 영역, 레이아웃, 조작 안내 |
| `rounds_data.js` | `globalThis.ROUND_DATA` 라운드 원본 데이터 |
| `game.js` | 상태, 시간, 겹침, 판정, 점수, 결과. DOM 및 브라우저 이벤트에 의존하지 않음 |
| `hazards.js` | `globalThis.Hazards`. 알림·탭·파일 렌더 및 포인터 조작 |
| `presentation.js` | `globalThis.Presentation`. 슬라이드·신호 자막 렌더 및 키 입력 연결 |
| `desktop.js` | `globalThis.Desktop`. 초기화, 화면 전환, 게임 루프, 디버그 |
| `fx.js` | 효과음과 시각 효과를 담당하는 `globalThis.Fx` 네임스페이스 |
| `tests/game.test.js` | Node 내장 `node:assert/strict`로 `game.js` 검증 |

## 라운드 데이터

`ROUND_DATA`는 `RoundConfig[]`이며 ID 1부터 3까지 순서대로 넣는다. 플레이 중 원본을 수정하지 않는다. 시각은 모두 라운드 시작 후 경과한 게임 시간의 밀리초다.

| 자료형 | 필드 |
| --- | --- |
| `RoundId` | `1 \| 2 \| 3` |
| `HazardKind` | `"notification" \| "tab" \| "file"` |
| `RoundConfig` | `id: RoundId`, `name: string`, `audience: string`, `setting: string`, `durationMs: number`, `failureSpeaker: string`, `failureLine: string`, `slides: SlideConfig[]`, `hazards: HazardConfig[]` |
| `SlideConfig` | `title: string`, `body: string`, `cueAtMs: number \| null` |
| `HazardConfig` | `id: string`, `kind: HazardKind`, `text: string`, `spawnAtMs: number`, `visibleMs: number`, `dangerousFor: RoundId[]` |

| ID · 이름 | 길이 | 관객 · 상황 | 등장 유형 | 슬라이드 신호 시각(초) |
| --- | --- | --- | --- | --- |
| 1 · 학교 | 45,000 ms | 교수님과 수강생 · 조별과제 발표 | 알림 | 9, 20, 32 |
| 2 · 회사 | 60,000 ms | 팀장님과 상무님 · 신입 첫 주간 보고 화상회의 | 알림, 탭 | 10, 22, 35, 48 |
| 3 · 명절 거실 TV | 75,000 ms | 할머니와 친척들 · 가족 여행 사진 소개 | 알림, 탭, 파일 | 10, 23, 37, 51, 65 |

- `cueAtMs`는 해당 슬라이드가 넘어갈 수 있는 시각이다. 마지막 슬라이드만 `null`이고, 모든 신호창은 겹치지 않으며 라운드 안에 닫힌다.
- 방해 요소는 `spawnAtMs` 오름차순으로 입력한다. 같은 유형의 표시 구간이 서로 겹치지 않게 배치한다. 다른 유형은 동시에 등장할 수 있다. 모든 라운드에 안전·위험 항목을 섞고, 2·3라운드에는 각 유형을 최소 한 번씩 보여 준다.
- 안전·위험 여부는 `dangerousFor.includes(roundId)`로 판정한다. 같은 문구와 분류를 여러 라운드의 데이터에서 재사용할 수 있다. 예를 들어 업무 메신저의 “주간 보고 수정본 먼저 공유해요” 알림을 학교와 명절 라운드에 배치하고 `dangerousFor: [1]`로 지정하면 학교에서만 위험하다.
- 기획의 위험 문구와 실패 대사를 포함한다. 추가 문구와 각 요소의 등장 시각은 구현 시 `rounds_data.js`에 고정한다.

## 게임 상태와 API

| 자료형 | 필드 |
| --- | --- |
| `Rect` | `x: number`, `y: number`, `width: number`, `height: number` |
| `ActiveHazard` | `config: HazardConfig`, `rect: Rect`, `overlap: number` (0~1) |
| `Screen` | `"start" \| "round" \| "failure" \| "result" \| "ending"` |
| `RoundResult` | `passed: boolean`, `gauge: number`, `accuracy: number` (0~1), `safeDismissals: number`, `score: number` (0~100 정수), `grade: "S" \| "A" \| "B" \| "C" \| "F"`, `exposedTexts: string[]` |
| `GameState` | `rounds: RoundConfig[]`, `screen: Screen`, `roundId: RoundId \| null`, `elapsedMs: number`, `gauge: number`, `activeHazards: ActiveHazard[]`, `nextHazardIndex: number`, `exposedTexts: string[]`, `safeDismissals: number`, `slideIndex: number`, `cueOpenedAtMs: number \| null`, `slideHits: number`, `slideAttempts: number`, `result: RoundResult \| null` |

`Game` API는 인자로 받은 상태를 갱신한다. DOM, 실제 시계, 난수에 직접 접근하지 않는다. 아래 이름을 브라우저와 테스트에서 공통으로 사용한다.

| 이름과 반환값 | 계약 |
| --- | --- |
| `createGame(rounds): GameState` | 시작 화면 상태 생성 |
| `startRound(state, roundId): void` | 해당 라운드 시작. 게이지, 방해 요소, 노출 목록, 감점, 슬라이드, 결과 초기화 |
| `advanceTime(state, deltaMs): void` | 라운드 화면에서만 양수의 게임 시간을 진행. 시간 경계를 순서대로 처리 |
| `getOverlapRatio(itemRect, shareRect): number` | 교차 영역 면적을 요소 면적으로 나눈 값. 면적이 0 이하이면 0 |
| `dismissHazard(state, hazardId): boolean` | 알림 또는 탭을 제거하면 `true`. 안전 항목이면 `safeDismissals`를 1 늘림 |
| `moveHazard(state, hazardId, rect): boolean` | 활성 파일의 위치와 겹침 갱신. 알림과 탭에는 적용하지 않음 |
| `dropHazard(state, hazardId): boolean` | 활성 파일의 겹침이 0인 드롭만 제거 처리. 안전한 파일 제거 시에도 감점 |
| `advanceSlide(state): boolean` | 활성 신호창 내 입력이면 정답으로 장을 넘기고 `true` |
| `getRoundResult(state, passed): RoundResult` | 현재 시도의 점수, 정확도와 노출 목록을 스냅샷으로 반환 |
| `confirmFailure(state): void` | 실패 화면에서 결과 화면으로 이동 |
| `retryRound(state): void` | 결과 화면에서 같은 라운드를 처음부터 시작 |
| `continueGame(state): void` | 성공 결과에서만 다음 라운드 시작. 3라운드 성공 뒤에는 엔딩으로 이동 |

- 라운드 상태가 아니거나 ID가 활성 항목에 없으면 해당 입력은 아무 상태도 바꾸지 않는다. `boolean` 반환 함수는 적용 여부를 반환한다.
- `Game.SHARE_RECT`는 `{ x: 140, y: 85, width: 720, height: 435 }`이다. 작업 화면의 기준 좌표계는 1000 × 600이고 브라우저에서 비율을 유지해 축소한다. 입력 좌표는 브라우저 크기와 관계없이 이 기준 좌표로 환산한다.
- `Game.SPAWN_RECTS`는 유형별 시작 위치다. `notification`은 `{ x: 550, y: 105, width: 280, height: 68 }`, `tab`은 `{ x: 165, y: 102, width: 340, height: 48 }`, `file`은 `{ x: 700, y: 350, width: 128, height: 96 }`을 사용한다. 각 활성 요소는 사본을 사용한다.

## 시간, 조작과 채점

- 브라우저는 `requestAnimationFrame`의 타임스탬프 차이를 `advanceTime`에 전달한다. 입력 시점까지 시간을 먼저 정산하고 입력을 적용한다. 탭이 숨겨진 동안은 시간을 멈추고 돌아올 때 기준 타임스탬프를 초기화한다.
- `advanceTime`은 등장, 자연 소멸, 신호 시작·만료, 게이지 100, 라운드 종료의 시점을 경계로 시간을 나눠 처리한다. 화면이 종료 상태로 바뀌면 남은 시간은 소비하지 않는다. 같은 순간 게이지가 100이 되고 라운드가 끝나면 실패가 우선한다.
- 각 활성 위험 요소는 자신의 면적 중 20% 이상이 공유 영역과 겹치는 순간 들킨 것으로 기록한다. 목록에는 문구별로 한 번씩, 최초로 들킨 순서대로 넣는다. 위험 요소가 하나 이상 노출된 구간에서는 게이지가 초당 10씩 한 번만 증가한다. 노출이 끝나도 게이지는 유지하고 최댓값은 100이다.
- 알림은 카드 클릭, 탭은 X 클릭으로만 제거한다. 파일은 드래그 중에도 겹침을 갱신하며, 완전히 밖에서 놓았을 때 제거한다. 일부가 겹친 채 놓으면 그 자리에 남는다. 포인터 취소 시 드래그 시작 위치로 돌려놓는다. `spawnAtMs + visibleMs`에 남은 항목은 자연 소멸하며 감점이 없다.
- 안전 요소를 조작으로 제거할 때마다 결과 점수에서 5점 차감하고 관객 반응 영역에 “어? 왜 숨겨요?”를 1.5 게임초간 표시한다. 이 감점은 게이지와 실패 판정에 영향을 주지 않는다.
- 신호 시작 시 자막에 “다음 장 보시면”이 나오고 입력 기회가 한 번 열린다. 신호 시작 이상, 시작 후 2,000 ms 미만에 → 또는 스페이스를 누르면 정답이다. 정확히 2,000 ms가 되면 오답으로 자동 진행한다. 키 반복과 신호 밖 입력은 무시한다. 신호가 열릴 때 `slideAttempts`를 1 늘리고 정답이면 `slideHits`를 1 늘린다.
- 정확도는 `slideHits / slideAttempts`이며 열린 신호가 없으면 1이다. 결과 점수는 `Math.round(0.6 * (100 - gauge) + 40 * accuracy - 5 * safeDismissals)`를 0~100으로 제한한다. 성공 시 S는 90점 이상, A는 80점 이상, B는 70점 이상, 그 외는 C다. 실패 시 F다.
- 실패 화면에서 관객 이름과 라운드별 대사를 표시한다. 확인 후 실패 결과로 이동하고 ‘다시 하기’로 같은 라운드를 처음부터 시작한다. 성공 결과에는 ‘다음 라운드’와 ‘다시 하기’를 표시한다. 3라운드 성공 결과에는 ‘엔딩 보기’를 표시한다. 엔딩의 ‘처음으로’는 새 시작 화면으로 이동한다.
- 결과는 현재 시도의 등급, 점수, 게이지, 슬라이드 정확도, 들킨 문구 목록을 표시한다. 정확도와 게이지 표시용 반올림은 실제 판정에 사용하지 않는다.

## UI 연결

| DOM ID | 사용처 |
| --- | --- |
| `start-screen`, `round-screen`, `failure-screen`, `result-screen`, `ending-screen` | 현재 상태에 해당하는 화면만 표시 |
| `desktop`, `share-area`, `hazard-layer` | 기준 좌표 공간, 빨간 공유 영역, 조작 가능한 방해 요소 |
| `round-label`, `round-timer`, `gauge`, `gauge-value` | 라운드, 남은 시간, 웅성임 게이지 및 값 |
| `slide-title`, `slide-body`, `subtitle`, `audience-feedback` | 슬라이드, 신호, 안전 항목 제거 반응 |
| `failure-line`, `result-grade`, `result-stats`, `exposed-list` | 실패 대사와 결과 |
| `start-button`, `failure-confirm`, `retry-button`, `next-button`, `ending-restart` | 시작, 확인, 재시도, 다음 단계, 처음으로 |
| `controls`, `debug-panel` | 하단 고정 조작 안내 및 화면 구석의 개발 정보 |

- `Hazards.render(container, state)`는 활성 요소를 ID별로 갱신한다. 드래그 중 요소나 포인터 캡처를 교체하지 않는다. `Hazards.bind(container, handlers)`에는 `onDismiss(hazardId)`, `onMove(hazardId, rect)`, `onDrop(hazardId)`를 전달한다. 파일 이동은 포인터 캡처로 드래그한다.
- `Presentation.render(state)`는 제목, 본문, 자막을 표시한다. `Presentation.bind(onAdvance)`는 라운드 화면에서 →와 스페이스를 `onAdvance()`에 전달하고 스페이스의 스크롤을 방지한다. 파일을 끄는 중에도 슬라이드 키를 입력할 수 있다.
- `Desktop.init()`이 이벤트와 게임 루프를 한 번 연결한다. `Desktop.render(state)`는 화면과 HUD를 갱신하고 두 렌더러를 호출한다. 화면이 전환되면 `main.scrollTop`을 0으로 되돌린다. 안전 제거 반응은 `safeDismissals`의 증가를 보고 표시한다. 라운드를 다시 시작하거나 넘길 때 기존 반응과 활성 드래그를 해제한다.
- 하단에는 알림 클릭, 탭 X, 파일 드래그, →/스페이스를 모든 화면에서 안내한다.
- `debug=1`일 때만 디버그 패널과 단축키를 활성화한다. `1`, `2`, `3`으로 해당 라운드를 새로 시작하고 `F`로 1배속과 2배속을 전환한다. 디버그 배속은 선택한 동안 유지하며 모든 게임 시간에 동일하게 적용한다. 패널에는 경과 시간, 게이지, 활성 요소마다 ID와 겹침 백분율을 표시한다.

## 선택 효과

- `Desktop.init()`에서 `Fx.init()`을 한 번 호출하고 `Desktop.render(state)`에서 매 렌더마다 `Fx.render(state)`를 호출한다. `Fx.playTone(kind)`는 위험 노출 시작에 `exposed`, 플레이어의 방해 요소 제거 성공에 `dismissed`, 실패 화면 진입에 `failure`를 받아 짧게 합성음을 재생한다.
- `#sound-toggle`은 모든 화면에서 접근 가능한 버튼이다. 소리는 기본으로 켜져 있다. 버튼의 문구와 `aria-pressed`는 켜졌을 때 `소리 켜짐`과 `true`, 꺼졌을 때 `소리 꺼짐`과 `false`로 설정한다. `Fx.init()` 내부의 `unlockAudio(event)`는 실제 사용자 클릭이나 키 입력 후에만 Web Audio 사용을 시작한다.
- `#audience-bubble`은 게이지가 30, 60, 85에 각각 도달하거나 넘어갈 때마다 라운드별 관객 반응을 2게임초간 표시한다. 안전 항목 제거 반응이 표시되는 동안에는 그 반응이 우선한다.
- 위험 요소가 공유 영역에 20% 이상 겹친 동안 `#desktop`에 `is-exposed`를 붙여 공유 영역 테두리를 깜빡이게 한다. 실패 화면에는 `#failure-screen`에 `is-shaking`을 붙여 흔들림을 재생한다. 운영체제의 모션 감소 설정을 존중해 깜빡임과 흔들림을 비활성화한다.
- 3라운드에만 `#desktop`에 `is-tv`를 붙이고 `#family-photo`를 표시한다. `#family-photo`에는 슬라이드별 인라인 SVG 일러스트 6장을 두고, `#family-photo > svg`의 `hidden` 속성으로 현재 슬라이드의 그림을 전환한다.
- 라운드를 다시 시작하거나 이동하면 이전 라운드의 효과 상태를 초기화한다. 소리 토글 설정은 유지한다.

## 구현 검증과 배포

1. `node tests/game.test.js`로 겹침 경계(20% 미만과 정확히 20%), 두 위험 요소 동시 노출, 게이지 유지와 100 실패, 노출 문구 중복 방지, 안전 제거 감점과 자연 소멸, 드래그 드롭 경계, 2초 신호 만료, 큰 시간 간격 처리, 실패 재시작, 다음 라운드 및 엔딩 전이를 검증한다.
2. 로컬에서 `index.html`을 직접 열어 세 라운드의 조작, 실패와 재시작, 성공 결과와 엔딩, 고정 안내를 확인한다. 기본 주소와 `?debug=1`에서 디버그 표시와 단축키가 구분되는지 확인한다.
3. 구현 병합 후 GitHub Pages의 배포 소스를 `main` 브랜치의 루트로 설정한다. 생성된 Pages 주소에서 초기 로딩, 상대 경로, 세 라운드 진입 및 조작을 확인하고 링크를 공유한다.
4. 로컬 필수 검증이 완료되면 선택 효과를 구현하고 검증한다. GitHub Pages 배포와 공개 주소 검증은 별도 미완료 항목으로 추적한다.
