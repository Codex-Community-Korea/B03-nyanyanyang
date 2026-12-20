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
  const betweenScenes = [
    {chapter:'4월 · 첫 발표 직후',speaker:'나',line:'첫 발표가 끝났다. 화면에 떴던 알림보다 교수님이 마지막에 남긴 말이 더 신경 쓰였다.'},
    {chapter:'4월 · 첫 발표 직후',speaker:'교수님',line:'설문은 흥미롭지만 응답 120개를 그대로 믿어도 될까요? 중복 응답과 표본 구성을 다시 확인해 보세요.',focus:'professor',pose:2},
    {chapter:'4월 · 팀 회의',speaker:'민재',line:'잠깐만. 같은 시간에 똑같은 답이 여러 번 들어왔어. 중복 응답이 섞인 것 같아.',focus:'minjae',pose:2},
    {chapter:'4월 · 팀 회의',speaker:'지우',line:'그럼 내가 만든 5.8시간 그래프도 다시 그려야 해? 이미 슬라이드에 다 넣었는데…',focus:'jiwoo',pose:2},
    {chapter:'4월 · 팀 회의',speaker:'서연',line:'괜찮아. 서로 탓하지 말자. 민재는 응답을 다시 정리하고, 지우는 수정된 숫자로 그래프를 바꿔 줘.',focus:'seoyeon',pose:1},
    {chapter:'5월 · 두 번째 발표 전날',speaker:'나',line:'중복 응답을 뺀 자료로 발표를 새로 만들었다. 이번에는 수면 시간뿐 아니라 규칙성까지 비교한다.'},
    {chapter:'5월 · 두 번째 발표 전날',speaker:'민재',line:'내가 검증표를 띄워 놨어. 대신 다른 창도 켜져 있으니까 화면 공유할 때 조심해.',focus:'minjae',pose:1},
    {chapter:'ROUND 02 · 조작 추가',speaker:'지우',line:'실수로 다른 창이 PPT 위에 뜨면 창 오른쪽 위 X를 눌러 닫아 줘. 그대로 두면 관객에게 보여!',focus:'jiwoo',pose:1,tip:'다른 창의 X 클릭'},
    {chapter:'ROUND 02 · 조작 추가',speaker:'서연',line:'이번에는 노트가 처음부터 더 빠르고 끝으로 갈수록 더 촘촘해져. 방향키와 화면 둘 다 봐 줘!',focus:'seoyeon',pose:3,tip:'빠른 4방향 노트'},
    {chapter:'5월 · 두 번째 발표',speaker:'교수님',line:'4조, 수정한 자료를 보여 주세요. 어떤 응답을 제외했는지도 설명해 주시고요.',focus:'professor',pose:1}
  ];
  let activeScenes = openingScenes;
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
  const round2Topics = [
    ['다시 모은 설문','중복 응답 8건 발견','제출 시간과 답변 조합 확인','유효 응답 112건','제외 기준을 먼저 공개','원본과 수정본을 함께 보관'],
    ['응답자 구성','학년별 비율이 고르지 않다','학년을 나눠 다시 집계','1학년 응답이 가장 많다','전체 학생으로 일반화 주의','학년별 추가 조사 제안'],
    ['평균 수면 시간','처음 계산한 5.8시간 검토','중복을 뺀 뒤 다시 계산','평균 6.1시간','숫자가 바뀐 이유 설명','수정값을 모든 표에 반영'],
    ['수면의 규칙성','시간만으로 충분할까?','취침 시각의 변동 폭 비교','규칙적인 집단이 더 집중했다','생활 리듬도 함께 살피기','수면 일지로 다시 확인'],
    ['시험 기간','마감이 수면을 바꾼다','시험 주간 응답 따로 보기','취침 시각이 더 늦어졌다','기간의 영향 분리','시험 전후를 이어서 비교'],
    ['주말과 평일','주말 보충 수면은 효과가 있을까?','평일과 주말 차이 계산','차이가 큰 집단이 있었다','하루 평균만 보지 않기','요일별 차이를 기록'],
    ['강의 시간','아침 수업 집중도가 낮다?','수업 시간대별 응답 비교','오전 응답의 편차가 컸다','시간표도 고려하기','수업별 표본을 더 모으기'],
    ['과제 마감','밤샘의 영향이 보인다','마감 전후 응답 분리','마감 전날 수면이 줄었다','일정 조정 제안','조별 일정표를 미리 공유'],
    ['자료의 한계','상관관계와 원인은 다르다','다른 생활 요인 기록','카페인과 통학 시간이 남았다','결론을 과장하지 않기','빠진 변수를 다음에 추가'],
    ['수정된 그래프','지우가 축을 다시 그렸다','단위와 표본 수 표시','집단 간 차이를 더 쉽게 읽는다','그림에도 근거 쓰기','수정 날짜를 슬라이드에 기록'],
    ['우리 조의 제안','한 가지 처방은 어렵다','실천 가능한 방법 비교','규칙적인 취침이 공통점','작은 변화부터 시작','각자 한 주씩 시도하기'],
    ['다음 조사','이번 발표의 빈칸','일주일 수면 기록 계획','자기 보고 오차를 줄일 수 있다','다음 발표에서 확인','질문받은 내용을 기록'],
    ['카페인 섭취','커피가 집중도에 영향을 줄까?','하루 섭취량을 함께 확인','밤늦은 카페인 응답이 있었다','수면과 별개로 살펴보기','다음 설문에 문항 추가'],
    ['통학 시간','긴 통학이 취침을 바꿀까?','왕복 시간별로 묶어 비교','통학 편차가 큰 집단이 있다','생활 여건을 함께 읽기','표본을 더 모으기'],
    ['조원의 역할','숫자 수정에 시간이 걸렸다','민재와 지우의 검증 순서 정리','수정값을 함께 확인했다','발표 책임을 나눴다','다음에는 중간 점검하기'],
    ['질문 대비','교수님이 다시 묻는다면?','중복 제외 기준을 말로 설명','112건의 근거를 보여 준다','한계도 솔직하게 인정','발표 뒤 질문을 기록']
  ];
  const round2Slides = [['수면과 학습 · 다시 보기','중복 응답을 고친 두 번째 발표'],...round2Topics.flatMap(([topic,...details]) => details.map((detail,index) => [`${topic} · ${['질문','확인','발견','의미','다음'][index]}`,detail]))];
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
  const round2NoticePool = [
    ...noticePool,
    ['민재','중복 응답 파일 예전 거 켜지 마',true],
    ['지우','수정 전 그래프 삭제했지?',true],
    ['학교 공지','중간고사 열람 기간 안내',false],
    ['뒷담방','교수님 그 질문 또 하겠지ㅋㅋ',true]
  ];
  const round2Notices = [];
  for (let i = 0, t = 3.5; t < 120; i++) {
    round2Notices.push([t,...round2NoticePool[(i * 3 + 1) % round2NoticePool.length]]);
    if (i % 4 === 2) round2Notices.push([t + .5,...round2NoticePool[(i * 5 + 7) % round2NoticePool.length]]);
    t += i < 15 ? 3.5 : 2.7;
  }
  round2Notices.sort((a,b) => a[0] - b[0]);
  const duration = 120, hitWindow = .45, perfectWindow = .16, noticeGrace = 1.5;
  let activeSlides = slides, activeNotices = notices, cueTotal = slides.length - 1, beatTimes = [], rhythmCycle = 0;
  const gapAt = index => {
    const progress = Math.min(index,cueTotal - 1) / Math.max(1,cueTotal - 1);
    return Math.round(((state.round === 2 ? 1.9 : 4.6) - (state.round === 2 ? .9 : 2.6) * progress) * 10) / 10;
  };
  const fallLeadAt = index => Math.max(state.round === 2 ? 1.1 : 2.2,(state.round === 2 ? 2 : 4.8) - index * (state.round === 2 ? .011 : .075));
  const directionPattern = ['left','down','up','right','down','left','up','right','left','up','down','right','up','left','right','down'];
  const directionSigns = {left:'←',down:'↓',up:'↑',right:'→'};
  const directionAt = index => directionPattern[index % directionPattern.length];
  function configureRound(round) {
    state.round = round;
    activeSlides = round === 2 ? round2Slides : slides;
    activeNotices = round === 2 ? round2Notices : notices;
    cueTotal = activeSlides.length - 1;
    beatTimes = [];
    let beatClock = 0;
    for (let i = 0; i < cueTotal; i++) {
      beatClock = Math.round((beatClock + gapAt(i)) * 10) / 10;
      beatTimes.push(beatClock);
    }
    rhythmCycle = beatTimes[beatTimes.length - 1];
  }
  const targetAt = index => index < cueTotal ? beatTimes[index] : rhythmCycle + (index - cueTotal + 1) * 2;
  const hasNextSlide = () => state.playMode === 'endless' || state.slide < cueTotal;
  const state = {mode:'title',playMode:'story',round:1,elapsed:0,rumor:0,slide:0,deadline:0,judge:'',judgeUntil:0,reaction:'',musicNote:0,musicStep:0,musicBeat:0,soundOn:true,hits:0,perfect:0,good:0,misses:0,combo:0,maxCombo:0,mistakes:0,notices:[],spawn:0,noticeSerial:0,endlessNoticeAt:176,endlessNoticeIndex:0,endlessPhase:1,nextWindowAt:130,nextQuestionAt:250,seen:[],speed:1,windowOpen:false,windowIndex:0,windowAge:0,questionOpen:false,questionIndex:0,questionAge:0};
  configureRound(1);
  let last = 0, toastTimer = 0, dialogueTimer = 0, audioContext = null, audioMaster = null;

  function initAudio() {
    if (audioContext) return;
    const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (Context) try {
      audioContext = new Context();
      audioMaster = audioContext.createGain();
      audioMaster.gain.value = state.soundOn ? .42 : 0;
      audioMaster.connect(audioContext.destination);
    } catch (_) { audioContext = null; audioMaster = null; }
  }
  function playTone(frequency,seconds,volume,type='triangle',endFrequency=frequency,delay=0) {
    if (!state.soundOn || !audioContext || !audioMaster) return;
    try {
      const osc = audioContext.createOscillator();
      const gain = audioContext.createGain();
      const at = audioContext.currentTime + delay;
      osc.type = type;
      osc.frequency.setValueAtTime(frequency,at);
      if (endFrequency !== frequency) osc.frequency.exponentialRampToValueAtTime(endFrequency,at + seconds);
      gain.gain.setValueAtTime(.0001,at);
      gain.gain.linearRampToValueAtTime(volume,at + Math.min(.012,seconds / 4));
      gain.gain.exponentialRampToValueAtTime(.0001,at + seconds);
      osc.connect(gain); gain.connect(audioMaster);
      osc.start(at); osc.stop(at + seconds + .01);
    } catch (_) {}
  }
  const round1Lead = [523,0,659,0,784,659,587,0,698,0,784,0,880,784,659,0];
  const round2Lead = [392,523,587,784,440,587,659,880,349,440,523,698,392,494,587,784];
  const roots = [131,175,110,147];
  function playGroove(beat) {
    const fast = state.round === 2 || (state.playMode === 'endless' && state.endlessPhase >= 2);
    const step = beat % 8;
    const root = roots[Math.floor(beat / (fast ? 16 : 32)) % roots.length];
    if (step === 0 || step === 4 || (fast && step === 3)) playTone(fast ? 150 : 125,.14,fast ? .19 : .13,'sine',45);
    if (step === 2 || step === 6) {
      playTone(fast ? 240 : 200,.085,fast ? .055 : .032,'sawtooth',92);
      playTone(1100,.025,fast ? .018 : .012,'square');
    }
    if (fast || step % 2 === 0) playTone(fast ? 1800 : 1450,.018,fast ? .012 : .008,'square');
    if (step === 0 || step === 4 || (fast && step === 6)) playTone(root,.23,fast ? .052 : .036,fast ? 'sawtooth' : 'triangle');
    const melody = (fast ? round2Lead : round1Lead)[beat % 16];
    if (melody) playTone(melody,fast ? .12 : .18,fast ? .027 : .032,fast ? 'square' : 'triangle');
  }
  function playEffect(kind) {
    if (kind === 'perfect') {
      playTone(659,.16,.095,'triangle');
      playTone(988,.19,.075,'triangle',988,.045);
      playTone(1319,.22,.06,'sine',1319,.09);
    } else if (kind === 'good') {
      playTone(587,.13,.07,'triangle');
      playTone(784,.15,.045,'sine',784,.055);
    } else if (kind === 'miss') {
      playTone(185,.21,.11,'sawtooth',75);
    } else if (kind === 'window') {
      playTone(330,.12,.065,'square',262);
      playTone(262,.13,.05,'square',196,.12);
    } else if (kind === 'close') {
      playTone(523,.08,.055,'triangle');
      playTone(784,.12,.05,'triangle',784,.07);
    } else if (kind === 'finish') {
      [523,659,784,1047].forEach((note,i) => playTone(note,.22,.055,'triangle',note,i * .09));
    } else if (kind === 'fail') {
      [220,165,110].forEach((note,i) => playTone(note,.24,.065,'sawtooth',note,i * .1));
    }
  }
  function musicTime(note,step) {
    const begin = note === 0 ? 0 : targetAt(note - 1);
    const end = targetAt(note);
    return begin + (end - begin) * step / (state.round === 2 ? 4 : 8);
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
    const [title,detail] = activeSlides[state.slide % activeSlides.length];
    $('slide-title').textContent = title;
    $('slide-detail').textContent = detail;
    $('slide-stat').textContent = state.round === 2 ? '6.1' : '5.8';
    $('slide-count').textContent = state.playMode === 'endless' ? `${state.slide + 1} / ∞` : `${state.slide + 1} / ${activeSlides.length}`;
    $('slide-foot-count').textContent = state.playMode === 'endless' ? `${String(state.slide + 1).padStart(2,'0')} / ∞` : `${String(state.slide + 1).padStart(2,'0')} / ${String(activeSlides.length).padStart(2,'0')}`;
  }
  function showJudgement(kind,label) {
    playEffect(kind);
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
    $('tempo-display').textContent = `${((state.round === 2 ? 1.9 : 4.6) / gapAt(state.slide)).toFixed(1)}× SPEED`;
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
    const scene = activeScenes[openingStep];
    $('opening-chapter').textContent = scene.chapter;
    $('opening-progress').textContent = `${String(openingStep + 1).padStart(2,'0')} / ${String(activeScenes.length).padStart(2,'0')}`;
    $('opening-speaker').textContent = scene.speaker;
    $('opening-line').textContent = scene.line;
    $('opening-next').textContent = openingStep === activeScenes.length - 1 ? `${activeScenes === openingScenes ? '첫' : '두 번째'} 발표 시작 ▶` : '계속 ▶';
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
    activeScenes = openingScenes;
    openingStep = 0;
    $('opening-skip').textContent = '바로 발표하기 ↗';
    $('title-screen').hidden = true;
    $('overlay').hidden = true;
    $('opening-screen').hidden = false;
    renderOpening();
  }
  function nextOpening() {
    if (state.mode !== 'opening') return;
    openingStep++;
    if (openingStep >= activeScenes.length) start('story',activeScenes === openingScenes ? 1 : 2);
    else renderOpening();
  }
  function showBetween() {
    state.mode = 'opening';
    activeScenes = betweenScenes;
    openingStep = 0;
    $('overlay').hidden = true;
    $('title-screen').hidden = true;
    $('opening-screen').hidden = false;
    $('opening-skip').textContent = '2라운드 바로 시작 ↗';
    renderOpening();
  }
  function start(playMode='story',round=1) {
    Object.assign(state,{mode:'playing',playMode,elapsed:0,rumor:0,slide:0,deadline:0,judge:'',judgeUntil:0,reaction:'',musicNote:0,musicStep:0,musicBeat:0,hits:0,perfect:0,good:0,misses:0,combo:0,maxCombo:0,mistakes:0,notices:[],spawn:0,noticeSerial:0,endlessNoticeAt:176,endlessNoticeIndex:0,endlessPhase:1,nextWindowAt:130,nextQuestionAt:250,seen:[],speed:1,windowOpen:false,windowIndex:0,windowAge:0,questionOpen:false,questionIndex:0,questionAge:0});
    configureRound(round);
    initAudio();
    audioContext?.resume?.();
    nextDeadline();
    $('notifications').replaceChildren();
    $('stray-window').hidden = true;
    $('professor-question').hidden = true;
    clearTimeout(toastTimer);
    $('toast').textContent = '';
    $('overlay').hidden = true;
    $('title-screen').hidden = true;
    $('opening-screen').hidden = true;
    $('mode-label').textContent = playMode === 'endless' ? '무한 모드 · 1단계 / 알림' : `스토리 모드 · ${round === 2 ? '두 번째' : '첫'} 발표`;
    $('desktop-title').textContent = round === 2 ? '수면과 학습 · 수정 발표 · 4조' : '수면과 학습 · 4조';
    $('slide-kicker').textContent = round === 2 ? '사회조사방법론 · 수정 자료 · 4조' : '사회조사방법론 · 4조';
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
    if (risk) {
      const status = document.createElement('em');
      status.className = 'notice-status';
      status.textContent = `발견까지 ${noticeGrace.toFixed(1)}초`;
      item.status = status;
      item.button = b;
      b.append(status);
    }
    b.onclick = () => dismiss(item.id);
    $('notifications').prepend(b);
    if (risk) toast('위험한 알림! 1.5초 안에 닫으면 들키지 않아요.');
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
  const strayWindows = [
    ['검색 창','발표 안 떨리는 법'],
    ['파일 탐색기','수정_전_진짜최종.pptx'],
    ['브라우저','교수님 질문 예상 답변 검색'],
    ['메신저','민재: 아까 그 표 잘못된 거였어?'],
    ['다운로드','중복응답_삭제전.csv']
  ];
  function openStrayWindow() {
    const [title,detail] = strayWindows[state.windowIndex % strayWindows.length];
    state.windowOpen = true;
    state.windowAge = 0;
    $('stray-title').textContent = title;
    $('stray-detail').textContent = detail;
    $('stray-window').hidden = false;
    playEffect('window');
    toast('다른 창이 발표 화면 위에 열렸습니다!');
  }
  function closeStrayWindow() {
    if (state.mode !== 'playing' || !state.windowOpen) return;
    state.windowOpen = false;
    $('stray-window').hidden = true;
    state.windowIndex++;
    if (state.playMode === 'endless') state.nextWindowAt = state.elapsed + (state.endlessPhase >= 4 ? 13 : 22);
    playEffect('close');
    toast('다른 창을 닫았습니다.');
  }
  const professorQuestions = [
    '중복 응답은 어떤 기준으로 제외했나요?',
    '평균만 보면 개인차를 놓치지 않나요?',
    '수면과 집중이 원인 관계라고 할 수 있나요?',
    '표본이 전체 학생을 대표하나요?',
    '수정 전 그래프와 차이가 나는 이유는요?'
  ];
  function openProfessorQuestion() {
    state.questionOpen = true;
    state.questionAge = 0;
    $('professor-question-text').textContent = professorQuestions[state.questionIndex % professorQuestions.length];
    $('professor-question').hidden = false;
    playEffect('window');
    toast('교수님이 질문했습니다. 말풍선을 클릭해 답하세요!');
  }
  function closeProfessorQuestion() {
    if (state.mode !== 'playing' || !state.questionOpen) return;
    state.questionOpen = false;
    $('professor-question').hidden = true;
    state.questionIndex++;
    state.nextQuestionAt = state.elapsed + (state.endlessPhase >= 4 ? 13 : 22);
    playEffect('close');
    toast('교수님 질문에 답했습니다.');
  }
  const endlessPhaseNames = ['','알림','다른 창','교수님 질문','종합 발표'];
  function updateEndlessPhase() {
    const phase = Math.min(4,Math.floor((state.elapsed + .0001) / duration) + 1);
    if (phase === state.endlessPhase) return;
    state.endlessPhase = phase;
    if (phase === 4) {
      state.nextWindowAt = Math.min(state.nextWindowAt,state.elapsed + 3);
      state.nextQuestionAt = Math.min(state.nextQuestionAt,state.elapsed + 3);
    }
    $('mode-label').textContent = `무한 모드 · ${phase}단계 / ${endlessPhaseNames[phase]}`;
    toast(phase === 2 ? '2단계 · 다른 창이 열리기 시작합니다!' : phase === 3 ? '3단계 · 교수님 질문이 등장합니다!' : '4단계 · 창과 질문이 더 자주 겹칩니다!');
    playEffect('window');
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
    for (const n of state.notices) if (n.risk && n.visibleTime >= noticeGrace && !state.seen.includes(n.message)) state.seen.push(n.message);
    const seen = state.seen.join(' / ') || '없음';
    if (state.playMode === 'endless') {
      playEffect('fail');
      const survived = Math.floor(state.elapsed);
      const time = `${String(Math.floor(survived / 60)).padStart(2,'0')}:${String(survived % 60).padStart(2,'0')}`;
      modal('무한 모드 · 기록 종료',`버틴 시간 ${time}`,`최고 콤보 ${state.maxCombo} · 넘긴 슬라이드 ${state.slide + 1}장 · PERFECT ${state.perfect} / GOOD ${state.good} / MISS ${state.misses} · 들킨 문구: ${seen}`,'다시 도전',() => start('endless'));
      return;
    }
    if (failure) {
      playEffect('fail');
      const line = state.round === 2 ? '방금 화면에 다른 창이 떴는데요?' : '잠깐, 방금 그거 뭐죠?';
      say('교수님',line,0);
      modal(`ROUND 0${state.round} · 발표 중단`,line,`웅성임이 100이 되었습니다.\n들킨 문구: ${seen}`,'이 발표 다시 하기',() => start('story',state.round));
      return;
    }
    const score = Math.max(0,Math.round(100 - state.rumor * .35 - state.misses * 2 - state.good * .6 - state.mistakes * 9));
    const grade = score >= 95 ? 'A+' : score >= 90 ? 'A0' : score >= 85 ? 'B+' : score >= 75 ? 'B0' : score >= 65 ? 'C+' : score >= 55 ? 'C0' : score >= 45 ? 'D+' : score >= 35 ? 'D0' : 'F';
    playEffect(score >= 55 ? 'finish' : 'fail');
    modal(`ROUND 0${state.round} · 발표 완료`,`학점 ${grade} · ${score}점`,`최고 콤보 ${state.maxCombo} · PERFECT ${state.perfect} / GOOD ${state.good} / MISS ${state.misses} · 안전 알림 오처리 ${state.mistakes}회 · 들킨 문구: ${seen}`,state.round === 1 ? '다음 이야기 ▶' : '2라운드 다시 하기',state.round === 1 ? showBetween : () => start('story',2));
  }
  function tick(now) {
    const dt = Math.min(.12,(now - last) / 1000 || 0); last = now;
    if (state.mode === 'playing') {
      state.elapsed += dt * state.speed;
      if (state.playMode === 'endless') updateEndlessPhase();
      let lastMusicBeat = -1, skipped = 0;
      while (state.elapsed + .0001 >= musicTime(state.musicNote,state.musicStep) && skipped++ < 1000) {
        lastMusicBeat = state.musicBeat++;
        state.musicStep++;
        if (state.musicStep >= (state.round === 2 ? 4 : 8)) {state.musicStep = 0;state.musicNote++;}
      }
      if (lastMusicBeat >= 0) playGroove(lastMusicBeat);
      while (state.spawn < activeNotices.length && state.elapsed >= activeNotices[state.spawn][0]) {
        const n = activeNotices[state.spawn++]; addNotice(n[1],n[2],n[3]);
      }
      if (state.playMode === 'endless') while (state.elapsed >= state.endlessNoticeAt) {
        const n = noticePool[(state.endlessNoticeIndex++ + 5) % noticePool.length];
        addNotice(n[0],n[1],n[2]);
        state.endlessNoticeAt += state.endlessPhase >= 4 ? 1.2 : Math.max(1.3,3.1 - state.elapsed / 450);
      }
      if (state.playMode === 'story' && state.round === 2 && !state.windowOpen && state.windowIndex < strayWindows.length && state.elapsed >= [13,35,57,79,101][state.windowIndex]) openStrayWindow();
      if (state.playMode === 'endless' && state.endlessPhase >= 2 && !state.windowOpen && state.elapsed >= state.nextWindowAt) openStrayWindow();
      if (state.playMode === 'endless' && state.endlessPhase >= 3 && !state.questionOpen && state.elapsed >= state.nextQuestionAt) openProfessorQuestion();
      while (hasNextSlide() && state.elapsed + 0.000001 >= state.deadline + hitWindow) {
        missNote('MISS · 자동으로 넘어감');
      }
      let riskExposureSeconds = 0;
      for (const n of [...state.notices]) {
        n.age += dt * state.speed;
        if (n.risk) {
          const before = n.visibleTime;
          n.visibleTime += dt * state.speed;
          riskExposureSeconds += Math.max(0,n.visibleTime - noticeGrace) - Math.max(0,before - noticeGrace);
          const remaining = Math.max(0,noticeGrace - n.visibleTime);
          n.status.textContent = remaining > 0 ? `발견까지 ${remaining.toFixed(1)}초` : '노출 중';
          n.button.classList.toggle('exposed',remaining <= 0);
          if (n.visibleTime >= noticeGrace && !state.seen.includes(n.message)) state.seen.push(n.message);
        }
        if (n.age >= (n.risk ? 16 : 9)) {
          state.notices = state.notices.filter(x => x !== n);
          document.querySelector(`.notice[data-id="${n.id}"]`)?.remove();
        }
      }
      if (state.windowOpen) {
        state.windowAge += dt * state.speed;
        if (state.windowAge >= 1 && !state.seen.includes($('stray-detail').textContent)) state.seen.push($('stray-detail').textContent);
      }
      if (state.questionOpen) {
        state.questionAge += dt * state.speed;
        const question = `교수님: ${$('professor-question-text').textContent}`;
        if (state.questionAge >= 1 && !state.seen.includes(question)) state.seen.push(question);
      }
      const noticeGain = Math.min(10 * dt * state.speed,riskExposureSeconds * 3);
      state.rumor = Math.min(100,state.rumor + noticeGain + ((state.windowOpen ? 4 : 0) + (state.questionOpen ? 2.5 : 0)) * dt * state.speed);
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
  $('opening-skip').onclick = () => {if (state.mode === 'opening') start('story',activeScenes === betweenScenes ? 2 : 1);};
  $('stray-close').onclick = closeStrayWindow;
  $('professor-question').onclick = closeProfessorQuestion;
  for (const direction of Object.keys(directionSigns)) $(`key-${direction}`).onclick = () => slideKey(direction);
  $('pause-btn').onclick = pause;
  $('beat-sound').onclick = () => {
    state.soundOn = !state.soundOn;
    $('beat-sound').textContent = state.soundOn ? '♪' : '×';
    $('beat-sound').setAttribute('aria-label',state.soundOn ? '게임 소리 끄기' : '게임 소리 켜기');
    $('beat-sound').title = state.soundOn ? '게임 소리 끄기' : '게임 소리 켜기';
    if (audioMaster) audioMaster.gain.value = state.soundOn ? .42 : 0;
    if (state.soundOn) {audioContext?.resume?.();playEffect('close');}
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
