(() => {
  'use strict';
  const $ = id => document.getElementById(id);
  const openingScenes = [
    {chapter:'3월 · 첫 수업',speaker:'나',line:'새 학기 첫 수업. 사회조사방법론 강의실에 들어가자마자 교수님이 조별과제를 발표했다.'},
    {chapter:'3월 · 조 편성',speaker:'교수님',line:'이번 학기는 네 명씩 한 조입니다. 같은 주제를 발전시켜 네 번 발표할 거예요.',focus:'professor',pose:0},
    {chapter:'3월 · 조 편성',speaker:'서연',line:'우리 4조 맞지? 나는 서연이야. 일정이랑 발표 흐름을 정리해 볼게!',focus:'seoyeon',pose:0},
    {chapter:'3월 · 조 편성',speaker:'지우',line:'나는 지우. 자료가 잘 보이도록 슬라이드를 만들게. 복잡한 표는 맡겨 줘.',focus:'jiwoo',pose:1},
    {chapter:'3월 · 조 편성',speaker:'민재',line:'민재야. 설문 결과와 숫자는 내가 확인할게. 틀린 값이 있으면 바로 말해 줘.',focus:'minjae',pose:0},
    {chapter:'3월 · 첫 회의',speaker:'나',line:'처음 만난 세 사람과 한 학기 동안 한 조가 됐다. 첫 주제는 「대학생의 수면과 학습」으로 정했다.'},
    {chapter:'4월 · 첫 발표 날',speaker:'서연',line:'자료는 준비됐어. 네가 발표하는 동안 우리는 옆에서 관객 반응을 볼게.',focus:'seoyeon',pose:1},
    {chapter:'4월 · 첫 발표 날',speaker:'교수님',line:'4조, 시작하세요. 발표 화면을 공유해 주시고요.',focus:'professor',pose:1},
    {chapter:'조작 연습 · 1 / 3',speaker:'서연',line:'아래 네 칸으로 노트가 내려와. 판정선에 닿을 때 같은 방향키 ← ↓ ↑ →를 눌러 슬라이드를 넘겨!',focus:'seoyeon',pose:0,tip:'← ↓ ↑ →'},
    {chapter:'조작 연습 · 2 / 3',speaker:'지우',line:'PPT 위 메시지는 위험한 것만 클릭해서 가려 줘. 학교 공지 같은 안전한 알림을 지우면 감점이야.',focus:'jiwoo',pose:1,tip:'위험 알림 클릭'},
    {chapter:'조작 연습 · 3 / 3',speaker:'민재',line:'PERFECT나 GOOD을 이어서 콤보를 쌓아 봐. 노트를 놓치거나 다른 방향을 누르면 MISS야.',focus:'minjae',pose:1,tip:'콤보 · 판정'},
    {chapter:'ROUND 01 · 첫 발표',speaker:'나',line:'심호흡 한 번. 이제 화면을 공유하고, 첫 발표를 끝까지 해 보자.'}
  ];
  let openingStep = 0;
  const slides = [
    ['대학생의 수면과 학습','조사 배경과 발표 목표'],
    ['우리 조의 질문','잠을 얼마나 자야 공부가 잘될까?'],
    ['발표 순서','배경 · 방법 · 결과 · 제안'],
    ['조사 대상','대학생의 실제 생활 패턴'],
    ['핵심 지표','수면 시간과 학습 집중도'],
    ['예상한 관계','수면 부족은 집중을 떨어뜨릴까?'],
    ['왜 수면을 조사했을까?','시험 기간의 불규칙한 생활'],
    ['강의실에서 생기는 일','피로와 졸음으로 놓치는 설명'],
    ['과제 마감의 영향','늦은 밤까지 이어지는 작업'],
    ['수면과 기억','배운 내용을 정리하는 시간'],
    ['집중도의 차이','같은 시간 공부해도 다른 결과'],
    ['조사 가설','규칙적인 수면이 학습을 돕는다'],
    ['설문 조사 방법','재학생 120명의 응답 분석'],
    ['조사 기간','학기 중 평일과 주말 비교'],
    ['질문 항목','잠든 시간과 일어난 시간'],
    ['학습 항목','수업 중 집중한 정도'],
    ['응답 정리','수면 시간대별로 분류'],
    ['자료의 한계','자기 보고식 응답을 사용'],
    ['조사 결과','평균 수면 시간 5.8시간'],
    ['짧게 자는 학생','6시간 미만 응답이 많았다'],
    ['주말의 변화','평일보다 늦게 자고 늦게 일어났다'],
    ['수업 집중도','피곤한 날에 더 낮게 나타났다'],
    ['과제와 수면','마감 전날 수면 시간이 줄었다'],
    ['결과 한눈에 보기','생활 리듬 차이가 뚜렷했다'],
    ['우리가 발견한 것','규칙적인 수면이 중요하다'],
    ['시간보다 리듬','취침 시각의 차이도 살펴봤다'],
    ['시험 기간','일정 변화가 더 크게 나타났다'],
    ['집중이 깨지는 순간','잠이 부족할 때 더 잦았다'],
    ['해석할 때 주의할 점','상관관계와 원인은 다르다'],
    ['다음 조사에서','더 긴 기간을 관찰해 보고 싶다'],
    ['결론과 제안','함께 실천할 수 있는 수면 습관'],
    ['첫 번째 제안','잠드는 시간을 일정하게 맞추기'],
    ['두 번째 제안','밤늦은 과제 일정을 줄이기'],
    ['세 번째 제안','잠들기 전 화면 보는 시간 줄이기'],
    ['우리 조의 결론','수면은 공부의 일부다'],
    ['감사합니다','질문 받겠습니다']
  ];
  const noticePool = [
    ['학사팀','강의실 변경 공지를 확인하세요.',false],
    ['민재','야 교수 오늘도 늦음ㅋㅋ',true],
    ['서연','발표 수치 5.8시간 맞아!',false],
    ['뒷담방','이 수업 진짜 끝나기만 해 봐',true],
    ['학교 공지','도서관 운영 시간 안내',false],
    ['민재','내 발표 대본 아직 못 외웠는데',true],
    ['과제 시스템','자료 업로드가 완료되었습니다.',false],
    ['뒷담방','교수님 질문하면 그냥 튀자',true],
    ['서연','마지막 장 결론 기억하지?',false],
    ['친구','수업 끝나면 PC방 갈 거지?',true],
    ['학과 사무실','다음 주 세미나 안내',false],
    ['민재','제출 파일 이름이 이상한데?',true],
    ['뒷담방','발표 망하면 민재 책임ㅋㅋ',true],
    ['학교 공지','기말 일정이 게시되었습니다.',false],
    ['민재','오늘 교수님 표정 안 좋다',true],
    ['서연','지금 그래프 설명하는 부분이야!',false],
    ['친구','끝나고 노래방 갈 사람?',true],
    ['도서관','예약한 책이 도착했습니다.',false],
    ['뒷담방','내가 만든 그래프 안 읽고 있지?',true],
    ['과제 시스템','팀 활동 기록이 저장되었습니다.',false],
    ['민재','교수님 방금 하품하셨다ㅋㅋ',true],
    ['학사팀','출석 확인이 완료되었습니다.',false],
    ['뒷담방','이 슬라이드 작년에 쓴 거 아님?',true],
    ['서연','호흡하고 천천히 말해!',false]
  ];
  const notices = [];
  for (let i = 0, t = 5; t < 176; i++) {
    notices.push([t,...noticePool[i % noticePool.length]]);
    if (i % 5 === 3) notices.push([t + .45,...noticePool[(i + 7) % noticePool.length]]);
    if (i % 11 === 8) notices.push([t + .9,...noticePool[(i + 13) % noticePool.length]]);
    t += i < 8 ? 4.6 : i < 24 ? 3.6 : 2.9;
  }
  notices.sort((a,b) => a[0] - b[0]);
  const duration = 120, hitWindow = .45, perfectWindow = .16, cueTotal = slides.length - 1;
  const gapAt = index => Math.max(2,Math.round((4.6 - 2.6 * Math.min(index,cueTotal - 1) / (cueTotal - 1)) * 10) / 10);
  const fallLeadAt = index => Math.max(2.2,4.8 - index * .075);
  const directionPattern = ['left','down','up','right','down','left','up','right','left','up','down','right','up','left','right','down'];
  const directionSigns = {left:'←',down:'↓',up:'↑',right:'→'};
  const directionAt = index => directionPattern[index % directionPattern.length];
  const beatTimes = [];
  let beatClock = 0;
  for (let i = 0; i < cueTotal; i++) {
    beatClock = Math.round((beatClock + gapAt(i)) * 10) / 10;
    beatTimes.push(beatClock);
  }
  const rhythmCycle = beatTimes[beatTimes.length - 1];
  const targetAt = index => index < cueTotal ? beatTimes[index] : rhythmCycle + (index - cueTotal + 1) * 2;
  const hasNextSlide = () => state.playMode === 'endless' || state.slide < cueTotal;
  const state = {mode:'title',playMode:'story',elapsed:0,rumor:0,slide:0,deadline:0,judge:'',judgeUntil:0,reaction:'',beatPulse:0,nextPulseAt:0,soundOn:true,hits:0,perfect:0,good:0,misses:0,combo:0,maxCombo:0,mistakes:0,notices:[],spawn:0,noticeSerial:0,endlessNoticeAt:176,endlessNoticeIndex:0,seen:[],speed:1};
  let last = 0, toastTimer = 0, dialogueTimer = 0, audioContext = null;

  function initAudio() {
    if (audioContext) return;
    const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (Context) try { audioContext = new Context(); } catch (_) {}
  }
  function playBeat(strong) {
    if (!state.soundOn || !audioContext) return;
    try {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      osc.type = 'square';
      osc.frequency.value = strong ? 880 : 520;
      gain.gain.setValueAtTime(.026,audioContext.currentTime);
      gain.gain.exponentialRampToValueAtTime(.001,audioContext.currentTime + .055);
      osc.connect(gain); gain.connect(audioContext.destination);
      osc.start(); osc.stop(audioContext.currentTime + .06);
    } catch (_) {}
  }

  function say(name,line,seconds=5) {
    $('speaker').textContent = name;
    $('dialogue-text').textContent = line;
    $('dialogue').classList.toggle('from-professor',name === '교수님');
    $('dialogue').hidden = false;
    $('seoyeon').style.backgroundPosition = name === '서연' ? '0% 0' : '33.333% 0';
    $('professor').style.backgroundPosition = name === '교수님' ? '33.333% 0' : '0% 0';
    clearTimeout(dialogueTimer);
    if (seconds) dialogueTimer = setTimeout(() => {
      $('dialogue').hidden = true;
      if (state.mode === 'playing' && !state.reaction) {
        $('seoyeon').style.backgroundPosition = '0% 0';
        $('professor').style.backgroundPosition = state.rumor >= 70 ? '66.666% 0' : '0% 0';
      }
    },seconds * 1000);
  }
  function toast(line) {
    $('toast').textContent = line;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => $('toast').textContent = '',2500);
  }
  function nextDeadline() {
    state.deadline = hasNextSlide() ? targetAt(state.slide) : Infinity;
  }
  function drawSlide() {
    const [title,detail] = slides[state.slide % slides.length];
    $('slide-title').textContent = title;
    $('slide-detail').textContent = detail;
    $('slide-count').textContent = state.playMode === 'endless' ? `${state.slide + 1} / ∞` : `${state.slide + 1} / ${slides.length}`;
    $('slide-foot-count').textContent = state.playMode === 'endless' ? `${String(state.slide + 1).padStart(2,'0')} / ∞` : `${String(state.slide + 1).padStart(2,'0')} / ${String(slides.length).padStart(2,'0')}`;
  }
  function showJudgement(kind,label) {
    state.judge = label;
    state.judgeUntil = state.elapsed + .9;
    state.reaction = kind;
    const consolePanel = $('rhythm-console');
    consolePanel.classList.remove('fx-perfect','fx-good','fx-miss');
    $('room').classList.remove('reaction-perfect','reaction-miss');
    void consolePanel.offsetWidth;
    consolePanel.classList.add(`fx-${kind}`);
    if (kind !== 'good') $('room').classList.add(`reaction-${kind}`);
    $('judgement-popup').textContent = label.split(' · ')[0];
    $('judgement-popup').className = `judgement-popup ${kind}`;
    $('seoyeon').style.backgroundPosition = kind === 'perfect' ? '100% 0' : kind === 'good' ? '33.333% 0' : '66.666% 0';
    $('professor').style.backgroundPosition = kind === 'miss' ? '66.666% 0' : kind === 'perfect' ? '100% 0' : '33.333% 0';
  }
  function hud() {
    const clock = state.playMode === 'endless' ? Math.floor(state.elapsed + .000001) : Math.max(0,Math.ceil(duration - state.elapsed));
    $('time-label').textContent = state.playMode === 'endless' ? '버틴 시간' : '남은 시간';
    $('time').textContent = `${String(Math.floor(clock / 60)).padStart(2,'0')}:${String(clock % 60).padStart(2,'0')}`;
    const offset = state.elapsed - state.deadline;
    const ready = hasNextSlide() && Math.abs(offset) <= hitWindow;
    $('rhythm-console').classList.toggle('is-ready',ready);
    for (let i = 0; i < 4; i++) {
      const note = $(`rhythm-note-${i}`);
      const target = state.playMode === 'story' && state.slide + i >= cueTotal ? undefined : targetAt(state.slide + i);
      const away = target - state.elapsed;
      const direction = directionAt(state.slide + i);
      const fallLead = fallLeadAt(state.slide + i);
      note.style.display = target !== undefined && away >= -hitWindow && away <= fallLead ? 'grid' : 'none';
      note.style.left = `${(Object.keys(directionSigns).indexOf(direction) + .5) * 25}%`;
      note.style.top = `${78 - away / fallLead * 85}%`;
      note.textContent = directionSigns[direction];
      note.className = `falling-note ${direction}${i === 0 ? ' current' : ''}`;
    }
    const judging = state.elapsed < state.judgeUntil;
    $('judgement-popup').classList.toggle('visible',judging);
    if (!judging && state.reaction) {
      state.reaction = '';
      $('room').classList.remove('reaction-perfect','reaction-miss');
      $('seoyeon').style.backgroundPosition = '0% 0';
      $('professor').style.backgroundPosition = state.rumor >= 70 ? '66.666% 0' : '0% 0';
    }
    $('combo-count').textContent = state.combo;
    $('tempo-display').textContent = `${(4.6 / gapAt(state.slide)).toFixed(1)}× SPEED`;
    $('beat-judgement').textContent = judging ? state.judge : !hasNextSlide() ? '마지막 장' : '노트가 판정선에 닿으면 같은 방향키!';
    $('cue').classList.toggle('active',ready);
    $('cue').textContent = judging ? state.judge : ready ? `지금! ${directionSigns[directionAt(state.slide)]}` : !hasNextSlide() ? '마지막 장 · 발표 마무리' : '← ↓ ↑ → 노트를 맞춰 슬라이드 넘기기';
    $('suspicion-number').textContent = Math.floor(state.rumor);
    $('suspicion-fill').style.width = `${state.rumor}%`;
    if (!$('debug').hidden) $('debug').textContent = `${state.mode} · ${state.elapsed.toFixed(1)}초 · ${state.speed}배속\n위험 알림 ${state.notices.filter(n => n.risk).length} / ${state.combo} 콤보 / 다음 ${directionSigns[directionAt(state.slide)]}\nF 배속 · 1 알림 · T +15초`;
  }
  function modal(kicker,title,body,button,action) {
    $('overlay').hidden = false;
    $('modal').replaceChildren();
    const small = document.createElement('small'), h = document.createElement('h2');
    const p = document.createElement('p'), b = document.createElement('button'), home = document.createElement('button');
    small.textContent = kicker; h.textContent = title; p.textContent = body; b.textContent = button;
    p.style.whiteSpace = 'pre-line';
    b.onclick = action;
    home.textContent = '타이틀로'; home.className = 'secondary'; home.onclick = showTitle;
    $('modal').append(small,h,p,b,home);
  }
  function showTitle() {
    state.mode = 'title';
    $('overlay').hidden = true;
    $('title-screen').hidden = false;
    $('opening-screen').hidden = true;
    $('toast').textContent = '';
  }
  function renderOpening() {
    const scene = openingScenes[openingStep];
    $('opening-chapter').textContent = scene.chapter;
    $('opening-progress').textContent = `${String(openingStep + 1).padStart(2,'0')} / ${String(openingScenes.length).padStart(2,'0')}`;
    $('opening-speaker').textContent = scene.speaker;
    $('opening-line').textContent = scene.line;
    $('opening-next').textContent = openingStep === openingScenes.length - 1 ? '발표 시작 ▶' : '계속 ▶';
    $('opening-tip').hidden = !scene.tip;
    if (scene.tip) {
      $('opening-tip-label').textContent = scene.chapter;
      $('opening-tip-control').textContent = scene.tip;
    }
    for (const person of ['professor','seoyeon','minjae','jiwoo']) {
      const portrait = $(`opening-${person}`);
      portrait.classList.toggle('active',scene.focus === person);
      portrait.style.backgroundPosition = scene.focus === person ? `${(scene.pose || 0) * 100 / 3}% 0` : '0% 0';
    }
  }
  function showOpening() {
    state.mode = 'opening';
    openingStep = 0;
    $('title-screen').hidden = true;
    $('overlay').hidden = true;
    $('opening-screen').hidden = false;
    renderOpening();
  }
  function nextOpening() {
    if (state.mode !== 'opening') return;
    openingStep++;
    if (openingStep >= openingScenes.length) start('story');
    else renderOpening();
  }
  function start(playMode='story') {
    Object.assign(state,{mode:'playing',playMode,elapsed:0,rumor:0,slide:0,deadline:0,judge:'',judgeUntil:0,reaction:'',beatPulse:0,nextPulseAt:0,hits:0,perfect:0,good:0,misses:0,combo:0,maxCombo:0,mistakes:0,notices:[],spawn:0,noticeSerial:0,endlessNoticeAt:176,endlessNoticeIndex:0,seen:[],speed:1});
    initAudio();
    audioContext?.resume?.();
    nextDeadline();
    $('notifications').replaceChildren();
    $('overlay').hidden = true;
    $('title-screen').hidden = true;
    $('opening-screen').hidden = true;
    $('mode-label').textContent = playMode === 'endless' ? '무한 모드 · 기록 도전' : '스토리 모드 · 첫 발표';
    $('cue').textContent = '내려오는 방향 노트를 맞추기';
    $('rhythm-console').classList.remove('fx-perfect','fx-good','fx-miss');
    $('room').classList.remove('reaction-perfect','reaction-miss');
    $('judgement-popup').className = 'judgement-popup';
    clearTimeout(dialogueTimer);
    $('dialogue').hidden = true;
    $('seoyeon').style.backgroundPosition = '0% 0';
    $('professor').style.backgroundPosition = '0% 0';
    drawSlide(); hud();
  }
  function addNotice(sender,message,risk) {
    const item = {sender,message,risk,age:0,visibleTime:0,id:Math.random().toString(36).slice(2)};
    state.notices.push(item);
    const b = document.createElement('button');
    const copy = document.createElement('span'), from = document.createElement('small');
    const body = document.createElement('strong');
    b.type = 'button'; b.className = risk ? 'notice risk' : 'notice safe'; b.dataset.id = item.id;
    const position = state.noticeSerial++;
    b.style.left = `${3 + (position * 37) % 51}%`;
    b.style.top = `${5 + (position * 29) % 65}%`;
    b.setAttribute('aria-label',`${sender} 알림 ${message} 닫기`);
    copy.className = 'copy'; from.textContent = sender; body.textContent = message;
    copy.append(from,body); b.append(copy);
    b.onclick = () => dismiss(item.id);
    $('notifications').prepend(b);
    if (risk) toast('위험한 알림이 발표 화면에 떴습니다!');
  }
  function dismiss(id) {
    if (state.mode !== 'playing') return;
    const n = state.notices.find(x => x.id === id);
    if (!n) return;
    if (!n.risk) {
      state.mistakes++;
      say('교수님','어? 왜 학교 공지를 숨겨요?',4);
      toast('공지 삭제 · 결과 점수 -9');
    } else toast('위험한 알림을 닫았습니다.');
    state.notices = state.notices.filter(x => x.id !== id);
    document.querySelector(`.notice[data-id="${id}"]`)?.remove();
    hud();
  }
  function missNote(label='MISS · 노트를 놓쳤어요') {
    if (!hasNextSlide()) return;
    state.misses++;
    state.combo = 0;
    state.slide++;
    nextDeadline();
    drawSlide();
    showJudgement('miss',label);
    hud();
  }
  function slideKey(direction) {
    if (state.mode !== 'playing' || !hasNextSlide()) return;
    const key = $(`key-${direction}`);
    key.classList.remove('flash');
    void key.offsetWidth;
    key.classList.add('flash');
    const offset = state.elapsed - state.deadline;
    if (Math.abs(offset) > hitWindow) return;
    if (direction !== directionAt(state.slide)) {missNote('MISS · 방향이 달라요'); return;}
    const perfect = Math.abs(offset) <= perfectWindow;
    state.hits++;
    if (perfect) state.perfect++;
    else state.good++;
    state.combo++;
    state.maxCombo = Math.max(state.maxCombo,state.combo);
    state.slide++;
    nextDeadline();
    drawSlide();
    showJudgement(perfect ? 'perfect' : 'good',perfect ? 'PERFECT · 박자 딱 맞음' : 'GOOD · 슬라이드 넘김');
    hud();
  }
  function pause() {
    if (state.mode === 'playing') {
      state.mode = 'paused';
      modal('잠시 멈춤','발표 일시정지','시간과 웅성임이 멈춰 있습니다.','계속하기',() => {state.mode = 'playing'; $('overlay').hidden = true;});
    } else if (state.mode === 'paused') {state.mode = 'playing'; $('overlay').hidden = true;}
  }
  function end(failure) {
    state.mode = failure ? 'failed' : 'result';
    for (const n of state.notices) if (n.risk && n.visibleTime >= 1 && !state.seen.includes(n.message)) state.seen.push(n.message);
    const seen = state.seen.join(' / ') || '없음';
    if (state.playMode === 'endless') {
      const survived = Math.floor(state.elapsed);
      const time = `${String(Math.floor(survived / 60)).padStart(2,'0')}:${String(survived % 60).padStart(2,'0')}`;
      modal('무한 모드 · 기록 종료',`버틴 시간 ${time}`,`최고 콤보 ${state.maxCombo} · 넘긴 슬라이드 ${state.slide + 1}장 · PERFECT ${state.perfect} / GOOD ${state.good} / MISS ${state.misses} · 들킨 문구: ${seen}`,'다시 도전',() => start('endless'));
      return;
    }
    if (failure) {
      say('교수님','잠깐, 방금 그거 뭐죠?',0);
      modal('ROUND 01 · 발표 중단','잠깐, 방금 그거 뭐죠?',`웅성임이 100이 되었습니다.\n들킨 문구: ${seen}`,'처음부터 다시하기',() => start('story'));
      return;
    }
    const score = Math.max(0,Math.round(100 - state.rumor * .35 - state.misses * 2 - state.good * .6 - state.mistakes * 9));
    const grade = score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 60 ? 'B' : 'C';
    modal('ROUND 01 · 발표 완료',`등급 ${grade} · ${score}점`,`최고 콤보 ${state.maxCombo} · PERFECT ${state.perfect} / GOOD ${state.good} / MISS ${state.misses} · 안전 알림 오처리 ${state.mistakes}회 · 들킨 문구: ${seen}`,'다시 발표하기',() => start('story'));
  }
  function tick(now) {
    const dt = Math.min(.12,(now - last) / 1000 || 0); last = now;
    if (state.mode === 'playing') {
      state.elapsed += dt * state.speed;
      if (state.elapsed >= state.nextPulseAt) {
        playBeat(state.beatPulse % 4 === 0);
        state.beatPulse++;
        state.nextPulseAt = state.elapsed + (.65 - .3 * Math.min(1,state.elapsed / duration));
      }
      while (state.spawn < notices.length && state.elapsed >= notices[state.spawn][0]) {
        const n = notices[state.spawn++]; addNotice(n[1],n[2],n[3]);
      }
      if (state.playMode === 'endless') while (state.elapsed >= state.endlessNoticeAt) {
        const n = noticePool[(state.endlessNoticeIndex++ + 5) % noticePool.length];
        addNotice(n[0],n[1],n[2]);
        state.endlessNoticeAt += Math.max(1.3,3.1 - state.elapsed / 450);
      }
      while (hasNextSlide() && state.elapsed + 0.000001 >= state.deadline + hitWindow) {
        missNote('MISS · 자동으로 넘어감');
      }
      for (const n of [...state.notices]) {
        n.age += dt * state.speed;
        if (n.risk) {
          n.visibleTime += dt * state.speed;
          if (n.visibleTime >= 1 && !state.seen.includes(n.message)) state.seen.push(n.message);
        }
        if (n.age >= (n.risk ? 16 : 9)) {
          state.notices = state.notices.filter(x => x !== n);
          document.querySelector(`.notice[data-id="${n.id}"]`)?.remove();
        }
      }
      const hazardRate = Math.min(10,state.notices.filter(n => n.risk).length * 3);
      state.rumor = Math.min(100,state.rumor + hazardRate * dt * state.speed);
      if (state.rumor >= 70 && !state.reaction) $('professor').style.backgroundPosition = '66.666% 0';
      hud();
      if (state.rumor >= 100) end(true);
      else if (state.playMode === 'story' && state.elapsed >= duration) end(false);
    }
    requestAnimationFrame(tick);
  }
  $('story-btn').onclick = showOpening;
  $('endless-btn').onclick = () => start('endless');
  $('opening-next').onclick = nextOpening;
  $('opening-skip').onclick = () => {if (state.mode === 'opening') start('story');};
  for (const direction of Object.keys(directionSigns)) $(`key-${direction}`).onclick = () => slideKey(direction);
  $('pause-btn').onclick = pause;
  $('beat-sound').onclick = () => {
    state.soundOn = !state.soundOn;
    $('beat-sound').textContent = state.soundOn ? '♪' : '×';
    $('beat-sound').setAttribute('aria-label',state.soundOn ? '박자 소리 끄기' : '박자 소리 켜기');
    if (state.soundOn) audioContext?.resume?.();
  };
  document.addEventListener('keydown',e => {
    if (state.mode === 'opening') {
      if (e.key === 'Enter' || e.key === 'ArrowRight' || e.code === 'Space') {e.preventDefault(); if (!e.repeat) nextOpening();}
      else if (e.key === 'Escape') showTitle();
      return;
    }
    if (e.key === 'Escape') {pause(); return;}
    if (state.mode !== 'playing') return;
    const arrowKeys = {ArrowLeft:'left',ArrowDown:'down',ArrowUp:'up',ArrowRight:'right'};
    if (arrowKeys[e.key]) {e.preventDefault(); if (!e.repeat) slideKey(arrowKeys[e.key]);}
    if (location.search.includes('debug=1')) {
      if (e.key.toLowerCase() === 'f' && !e.repeat) {state.speed = state.speed === 1 ? 2 : 1; toast(`${state.speed}배속`);}
      if (e.key === '1') addNotice('뒷담방','교수님 오늘도 늦음ㅋㅋ',true);
      if (e.key.toLowerCase() === 't') state.elapsed = state.playMode === 'endless' ? state.elapsed + 15 : Math.min(duration,state.elapsed + 15);
    }
  });
  document.addEventListener('visibilitychange',() => {if (document.hidden && state.mode === 'playing') pause();});
  if (location.search.includes('debug=1')) $('debug').hidden = false;
  hud(); requestAnimationFrame(tick);
})();
