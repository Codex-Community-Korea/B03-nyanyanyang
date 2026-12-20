# 화면 공유 중입니다 · 구현 명세

## 범위 및 로컬 실행

현재 게임은 대학 발표 4라운드와 무한 모드다. 저장소 루트의 index.html을 더블클릭해 실행한다. HTML, CSS, 일반 JavaScript, 상대 경로의 로컬 에셋을 사용하며 라이브러리, 빌드 도구, ES 모듈, 런타임 AI API 및 로컬 파일 fetch는 사용하지 않는다.

| 파일 | 역할 |
| --- | --- |
| index.html | 타이틀, 대화, PPT, 리듬판, 강의실, HUD, 결과 오버레이 |
| style.css | 화면 레이아웃, 반응형 스타일, 픽셀 글꼴·인물·경고·판정·성적표 스타일 |
| game.js | 게임 데이터, 상태, 시간 진행, DOM 렌더링, 조작, Web Audio, 결과 |
| assets/ | 글꼴(라이선스 포함), 도트 인물·강의실·타이틀 이미지 |
| tests/game.test.js | Node에서 전체 시나리오 테스트 실행 |
| tests/*.cjs | DOM 및 브라우저 API 모형 기반 개별 시나리오 테스트 |

game.js는 브라우저 DOM을 사용하는 즉시 실행 함수다. Node에서는 tests의 DOM/API 모형을 통해 실행한다. 별도 공개 Game API는 없다.

## 게임 상태 및 데이터

시간 단위는 게임초다. 스토리 모드 버튼 뒤 난이도를 Easy, Normal, Hard 중 선택한다. 기본 state.difficulty는 'normal'이며 선택값은 이야기, 다음 발표, 같은 발표 재시도까지 유지된다. 스토리는 모든 난이도에서 state.speed가 1이고 실제 발표 시간은 120초다. 난이도는 노트 간격과 낙하 시간만 바꾼다. 무한 모드는 난이도 선택 없이 2배속이고 제한 시간이 없다. tick(now)는 requestAnimationFrame의 시각 차이를 최대 0.12 실제초로 제한한 뒤 state.speed를 곱한다. mode가 playing일 때만 시간을 진행한다.

| 상태 | 자료형과 의미 |
| --- | --- |
| state.mode | 'title' / 'difficulty' / 'opening' / 'playing' / 'paused' / 'failed' / 'result' |
| state.playMode | 'story' / 'endless' |
| state.difficulty | 'easy' / 'normal' / 'hard': 스토리에서 선택한 난이도 |
| state.round, state.elapsed, state.speed, state.rumor | number: 발표 번호, 경과 시간, 배속, 웅성임(0~100) |
| state.slide, state.deadline | number: 0부터 시작하는 슬라이드 인덱스, 다음 판정 시각(마지막은 Infinity) |
| state.hits, state.perfect, state.good, state.misses, state.combo, state.maxCombo, state.mistakes | number: 정답, 판정별 횟수, 콤보/최고 콤보, 안전 알림 오처리 |
| state.hold | null 또는 {direction: string, perfect: boolean, endAt: number} |
| state.notices | 알림 객체 배열(id: string, sender: string, message: string, risk: boolean, age: number, visibleTime: number; 위험 알림은 status, button DOM 요소 포함) |
| state.spawn, state.noticeSerial, state.endlessNoticeAt, state.endlessNoticeIndex | number: 알림 생성 인덱스·일련번호·무한 추가 알림 시각·인덱스 |
| state.seen | string[]: 중복 없이 기록한 노출 문구 |
| state.windowOpen, state.questionOpen, state.soundOn | boolean |
| state.windowIndex, state.windowAge, state.questionIndex, state.questionAge, state.questionDeadline, state.questionMisses | number |
| state.endlessPhase, state.nextWindowAt, state.nextQuestionAt | number: 무한 단계 및 다음 방해 요소 예정 시각 |
| state.judge, state.reaction | string |
| state.judgeUntil, state.musicNote, state.musicStep, state.musicBeat | number |

- slides, round2Slides, round3Slides, round4Slides: [title, detail] 배열.
- noticePool, round2NoticePool, round3NoticePool, round4NoticePool: [sender, message, risk] 배열.
- notices, round2Notices, round3Notices, round4Notices: [time, sender, message, risk] 배열. 1차 알림은 무한 모드를 위해 176초 미만까지 생성된다. 스토리는 종료 전까지만 등장한다. buildRoundNotices(pool, counts)는 3·4차 알림을 30초 구간별로 생성하며 두 풀은 안전/위험을 교대로 배치한다.
- strayWindows, round3Windows, round4Windows: [time, title, detail] 배열.
- round3Questions, round4Questions: [time, question, answer] 배열.
- openingScenes, betweenScenes, round3Scenes, round4Scenes, endingScenes: {chapter: string, speaker: string, line: string, focus?: string, pose?: number, tip?: string} 배열. roundNames는 네 발표명 배열이다.

## 화면 흐름

- showDifficulty()는 스토리 모드 선택 뒤 난이도 화면을 표시한다. chooseDifficulty(difficulty)는 state.difficulty를 저장하고 showOpening()을 호출한다. 뒤로 버튼은 showTitle()을 호출한다.
- showOpening()에서 12장면의 오프닝을 표시한다. 계속 버튼 클릭, Space, Enter, →로 nextOpening()을 호출한다. 건너뛰기 버튼은 클릭하거나 포커스 상태에서 Enter/Space로 활성화하면 바로 다음 발표로 이동한다. 대화 본문 클릭에 별도 처리는 없으며 Escape는 타이틀로 돌아간다.
- start(playMode, round)는 상태와 방해 요소, 판정, 콤보를 초기화하고 configureRound(round)로 자료 및 리듬을 설정한다. 스토리 시작 시 선택 난이도의 노트 간격과 낙하 시간을 적용하고 게임 속도는 1배속으로 고정한다. 무한 모드는 2배속이다. 소리 설정은 유지한다.
- pause() 또는 Escape로 일시정지와 재개를 전환한다. Escape 반복 입력은 무시한다. 탭이 숨겨지면 일시정지 상태에서도 눌린 키와 화면 버튼 상태를 초기화하고, 재생 중이었다면 일시정지한다.
- end(failure)는 발표 중단/완료 또는 무한 기록 결과를 표시한다. 스토리 중단은 같은 발표를 다시 시작하며, 완료는 showBetween()으로 중간 이야기 또는 엔딩으로 이동한다. 4차 엔딩의 마지막 장면과 건너뛰기는 showTitle()로 돌아간다.
- 일시정지 및 결과 창의 타이틀로 버튼으로 시작 화면으로 돌아갈 수 있다. 타이틀, 이야기, 일시정지, 결과 화면에서는 뒤쪽 게임 조작부가 inert 상태이며, 화면 전환 시 활성 화면의 조작 요소로 키보드 포커스를 이동한다.

## 라운드별 난이도

| 발표 | 슬라이드 / 노트 | 노트 간격 | 낙하 시간 | 알림 / 위험 | 창 | 질문 / 응답 시간 |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | 31 / 30 | 4.6→3.2초 | 4.8→3.8초 | 41 / 19 | 0 | 0 |
| 2 | 41 / 40 | 3.4→2.5초 | 4.4→3.4초 | 49 / 27 | 5 | 0 |
| 3 | 46 / 45 | 3.1→2.1초 | 4.1→3.1초 | 56 / 28 | 6 | 5 / 5초 |
| 4 | 51 / 50 | 2.9→1.8초 | 3.8→2.8초 | 60 / 30 | 7 | 6 / 4.5초 |

baseGapAt(index)는 라운드별 기본 노트 간격을 보간한다. configureRound(round)는 선택한 난이도에 따라 beatGaps를 만든 뒤 누적하여 beatTimes를 만든다. Easy는 같은 총 길이의 균일한 박자, Normal은 기본 가속 박자, Hard는 짧은 간격 두 번과 긴 간격 두 번을 반복하며 총 길이를 Normal과 같게 맞춘다. fallLeadAt(index)는 기본 낙하 시간에 Easy 1.3배, Normal 1배, Hard 0.72배를 적용한다. targetAt(index)는 판정 시각을 반환하며 무한 모드는 1차 마지막 시각 이후 마지막 간격을 유지한다.

## 리듬 조작

- 4개 레인(왼쪽, 아래, 위, 오른쪽)에 해당하는 방향키, A/S/W/D 또는 화면 버튼을 누른다. 화면 버튼에 포커스가 있으면 Enter/Space로도 해당 방향을 누르거나 유지할 수 있다. 누름 상태는 키 또는 포인터별로 추적한다.
- hitWindow = 0.45, perfectWindow = 0.16. slideKey(direction)는 판정 시각 전후 0.16초 이내면 PERFECT, 0.45초 이내면 GOOD으로 판정한다. 판정 범위 안에서 방향이 다르면 MISS, 범위 밖 입력은 무시한다. 반복 키 입력도 무시한다. 입력 없이 판정창이 만료되면 tick에서 MISS 처리한다.
- holdDurationAt(index)는 0부터 센 인덱스가 4, 11, 18...인 노트에 Math.min(1.25, gapAt(index + 1) * 0.72)초 길이의 롱노트를 적용한다. 최초 입력 시점의 판정으로 기록하며 판정 시각 + 롱노트 길이까지 같은 방향을 유지하면 completeHit(perfect, true); 일찍 해제하면 releaseHold(direction)가 MISS 처리한다. finishHold()는 종료 시 실제 누름 상태를 확인한다.
- completeHit(perfect, long)으로 슬라이드를 넘기고 콤보 및 판정 기록을 갱신한다. missNote(label)는 콤보를 0으로 만들고 슬라이드를 넘기며 웅성임을 3 올린다(최대 100).
- 표시 노트의 중심은 판정선 78%를 기준으로 78 - (판정 시각 - 경과 시간) / 낙하 시간 * 85 (%)에 위치한다. GOOD과 PERFECT 색상 띠는 현재 각각 ±9%, ±4%의 고정 표시 영역이며 실제 시간 판정의 범위와는 별개다.

## 알림과 방해 요소

- addNotice(sender, message, risk)는 위험(분홍) 또는 안전(연두) 알림을 만들고 dismiss(id)는 플레이 중 해당 카드를 클릭하면 제거한다.
- noticeGrace = 1.5. 위험 알림은 visibleTime이 발견 지연 이상일 때 노출 중을 표시하고 문구를 state.seen에 기록한다. 발견 지연을 넘긴 프레임별 시간만 위험 알림당 초당 3, 알림 합계 최대 초당 10의 웅성임으로 적용한다. 현재 tick은 생성 프레임의 시간도 알림 나이에 더하므로 실제 표시 시작 기준 유예가 프레임 단위로 약간 짧아질 수 있다.
- 위험 알림은 나이 16초, 안전 알림은 9초 이상일 때 자연 소멸한다. 안전 알림 클릭은 state.mistakes를 1 늘린다. 스토리 모드는 결과 점수 9점 감점 안내를, 무한 모드는 알림을 닫았다는 안내를 표시한다. 웅성임은 올리지 않는다.

### 다른 창

- 예정 시각: 2차 13, 35, 57, 79, 101초 / 3차 8, 27, 47, 67, 88, 109초 / 4차 5, 23, 40, 57, 75, 92, 110초.
- openStrayWindow()는 PPT 위 #stray-window를 표시한다. 창 전체를 클릭하거나 창에 포커스가 있는 상태에서 Enter/Space로 closeStrayWindow()를 실행할 수 있다.
- 닫기 전에는 자연 소멸하지 않으며 초당 웅성임 4가 추가된다. 열린 시간이 1초 이상이면 창 상세 문구를 state.seen에 기록한다. 이전 창이 열려 있다면 다음 창의 예정 시각이 지나도 닫기 이후에 등장한다.

### 교수님 질문 (스토리)

- 예정 시각: 3차 15.1, 37, 58, 78, 99초 / 4차 13, 31, 48, 66, 83, 101초.
- openQuestion()은 #question-bubble, #question-text, #question-time을 표시하고 state.questionDeadline을 설정한다. 3차는 5초, 4차는 4.5초 이내에 말풍선을 클릭해 closeQuestion()으로 답변한다.
- 시간 초과 시 말풍선을 닫고 질문 인덱스 및 state.questionMisses를 1 증가시키며 웅성임 8을 한 번 추가한다.
- 질문과 다른 창의 예정 시작 시각을 교대로 배치한다. 질문 말풍선은 #dialogue 및 실수 피드백과 별개이며 질문 중 안전 알림 오처리 대사는 표시하지 않는다. 일시정지 중 질문 기한은 멈춘다.

### 무한 모드

- 게임 시간 2분마다 updateEndlessPhase()로 단계 전환(최대 4단계)을 처리한다. 기본 2배속에서는 일시정지 없이 실제 약 1분에 해당한다. 시작 시 1차의 첫 노트 간격 4.6초에서 117게임초까지 3.2초로 줄고 그 이후 유지된다.
- 1차 알림 일정을 사용하며 이후 176초부터 noticePool을 반복한다. 새 알림 간격은 4단계 이전 Math.max(1.3, 3.1 - state.elapsed / 450)초, 4단계 1.2초다.
- 2단계에서 다른 창(첫 예정 시각 130초), 3단계에서 교수님 질문(첫 예정 시각 250초)을 추가한다. 4단계에는 다음 예정 시각을 최대 3초 뒤로 앞당긴다. 닫기/응답 후 재등장 간격은 22초, 4단계는 13초다.
- openProfessorQuestion(), closeProfessorQuestion()은 #professor-question을 표시·종료하며 질문을 순환한다. 스토리와 달리 제한 시간 없이 응답하기 전까지 초당 웅성임 2.5가 오른다. 질문이 1초 이상 방치되면 문구를 state.seen에 기록한다.

## 점수와 결과

웅성임은 누적되며 최대 100이다. 100에 도달하면 스토리 발표 중단 또는 무한 기록 종료가 된다. 스토리에서 웅성임 100 미만으로 120초를 마치면 다음 결과 점수를 계산한다.

    Math.max(0, Math.round(100 - state.rumor * 0.35 - state.misses * 2 - state.good * 0.6 - state.mistakes * 9))

| 점수 하한 | 95 | 90 | 85 | 75 | 65 | 55 | 45 | 35 | 0 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 학점 | A+ | A0 | B+ | B0 | C+ | C0 | D+ | D0 | F |

- 결과 modal(kicker, title, body, button, action)는 학점 또는 생존 시간을 큰 제목으로 표시하고 평가 항목/기록 표 및 들킨 문구 목록을 렌더링한다.
- 스토리: 최고 콤보, PERFECT/GOOD/MISS, 웅성임, 안전 알림 오처리, 3·4차 질문 미응답, 완료 시 총점을 표시한다. 발표 중단 시 학점 F와 실패 안내를 보여 주고 총점은 표시하지 않는다. 완료 시 학점 F여도 다음 이야기로 진행한다.
- 무한: 생존 시간(분:초), 슬라이드 표시 수(state.slide + 1, 현행 UI 명칭은 '넘긴 슬라이드'), 최고 콤보, PERFECT/GOOD/MISS를 표시한다. 처음부터 보여 준 첫 장도 표시 수에 포함한다.
- 모든 기록 종료 화면에는 중복을 제거한 들킨 문구 목록을 따로 표시하며 비어 있으면 없음으로 표시한다.

## UI 연결 및 피드백

| DOM ID | 사용처 |
| --- | --- |
| title-screen, story-btn, endless-btn | 타이틀 및 게임 모드 선택 |
| difficulty-screen, difficulty-easy, difficulty-normal, difficulty-hard, difficulty-back | 스토리 난이도 선택 및 타이틀 복귀 |
| opening-screen, opening-line, opening-next, opening-skip | 이야기 화면, 진행 및 건너뛰기 |
| clock 관련 time-label, time, suspicion-number, suspicion-fill, slide-count, mode-label | 시간, 웅성임, 슬라이드 표시 수, 모드 |
| desktop, slide-title, slide-detail, slide-stat, notifications, stray-window | 공유 화면 및 방해 요소 |
| rhythm-console, rhythm-board, rhythm-note-0~3, key-left/down/up/right, tempo-display, combo-count, cue, judgement-popup, beat-judgement | 리듬 및 판정 표시 |
| room, seoyeon, professor, dialogue, question-bubble, professor-question | 강의실, 캐릭터, 반응 및 질문 |
| upper-feedback, upper-feedback-text, lower-feedback, lower-feedback-text | 상단 / 하단 실수 말풍선 |
| pause-btn, beat-sound, overlay, modal, toast, debug | 일시정지, 음소거, 결과 및 상태 안내 |

- hud()는 시간·게이지·노트 위치·현재 판정·콤보·박자를 갱신한다. 스토리는 현재 노트 간격을 초 단위로 표시하고, 무한 모드는 배속을 표시한다.
- showJudgement(kind, label)는 0.9 게임초 동안 판정과 인물 반응을 표시하며 PERFECT/GOOD에 판정 효과음을 재생한다.
- 알림 노출 또는 다른 창 방치 시 #desktop, 리듬 MISS 시 #rhythm-console에 같은 fx-miss 테두리·glow·흔들림을 적용한다. 상단은 서연, 하단은 교수님의 말풍선을 표시한다. 둘 중 하나라도 경고 중이면 #room에 reaction-miss를 유지하며 두 인물의 실수 표정을 표시한다.
- upperFeedbackUntil: number, lowerFeedbackUntil: number는 게임 시간 기준 만료 시각이다. showMistakeFeedback(side, line)는 1.6초간 표시하며 상단 노출이 지속되면 갱신한다. clearMistakeFeedback()는 시작·종료·타이틀 이동 시 초기화한다. 일시정지 중에는 게임 시간 기준 만료가 진행되지 않는다.
- 도트 타이틀 로고, 픽셀 인물 4표정 시트, 갈무리11 글꼴, 강의실 배경은 assets/의 파일을 사용한다.

## 오디오

- Web Audio로 합성하며 1차와 무한 모드는 노트 간격을 8칸, 2~4차는 4칸으로 나눈다.
- 1차 밝은 멜로디와 부드러운 비트, 2차 드럼과 베이스, 3차 단조·당김음과 사인파 멜로디, 4차 장조 화음과 피날레 반주를 사용한다.
- PERFECT/GOOD, 롱노트 시작, 다른 창 및 질문 열기·닫기, 모드 전환, 결과 효과음이 있다. MISS 자체에는 별도 효과음이 없다.
- playEffect('rumor')는 위험 알림 노출, 다른 창 방치, 스토리 질문 시간 초과 및 무한 질문 방치로 웅성임이 상승할 때 재생한다. 리듬 MISS로 인한 상승에는 재생하지 않는다. rumorBuffer는 합성 음원이며 nextRumorAudioAt: number로 실제 오디오 시간 0.65초 재생 간격을 제한한다.
- 리듬판의 ♪ 버튼은 반주와 효과음을 함께 음소거한다. 게임 시작 클릭 이후 오디오가 시작된다. 일시정지하면 기존 반주와 효과음 출력을 끊고, 재개하면 새로 발생하는 반주와 효과음만 재생한다.

## 로컬 검증

- 루트에서 node tests/game.test.js로 아래 테스트 9개를 실행한다. 각각 node tests/<파일명>으로도 실행한다.

| 파일 | 확인 사항 |
| --- | --- |
| difficulty.cjs | 스토리 난이도 선택, 발표 시간 2분, 다음 발표의 난이도 유지, 무한 모드 2배속 |
| stage1.cjs | 1차 판정, 알림, 콤보, 안전 감점 |
| round2.cjs | 2차 리듬, 창, 결과 |
| round34.cjs | 3·4차 질문, 창, 제한 시간, 성적표, 엔딩 |
| endless.cjs | 무한 진행, 안전 알림 안내 및 타이틀 복귀 |
| endless-evolution.cjs | 1~4단계, 창·질문 동시 등장, 무한 성적표 |
| long-notes.cjs | WASD, 롱노트 유지/해제, 화면 전환 포커스, 일시정지, 기본 배속 |
| sound.cjs | 라운드별 반주, 음소거, 일시정지 시 예약 음원 출력 차단, 웅성거림 효과음 |
| notice-grace.cjs | 알림 발견 지연 및 웅성임 경계 |

- index.html?debug=1에서 F는 2배속/1배속 전환, 1은 위험 알림 생성, T는 15 게임초를 진행한다.
- 로컬 index.html에서 타이틀, 대화, 네 발표와 무한 모드, 판정, 실패/재시도, 일시정지 및 결과의 표시와 상대 경로를 확인한다.
