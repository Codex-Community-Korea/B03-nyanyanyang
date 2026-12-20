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
    {chapter:'조작 연습 · 1 / 3',speaker:'서연',line:'노트가 판정선에 닿으면 방향키나 WASD를 눌러! 긴 노트는 꼬리가 끝날 때까지 누르고 있어야 해.',focus:'seoyeon',pose:0,tip:'방향키 / WASD · 롱노트는 길게'},
    {chapter:'조작 연습 · 2 / 3',speaker:'지우',line:'PPT 위 메시지는 위험한 것만 클릭해서 가려 줘. 학교 공지 같은 안전한 알림을 지우면 감점이야.',focus:'jiwoo',pose:1,tip:'위험 알림 클릭'},
    {chapter:'조작 연습 · 3 / 3',speaker:'민재',line:'PERFECT나 GOOD을 이어서 콤보를 쌓아 봐. 노트를 놓치거나 다른 방향을 누르면 MISS이고 웅성임도 3 올라가.',focus:'minjae',pose:1,tip:'콤보 · 판정'},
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
    {chapter:'ROUND 02 · 조작 추가',speaker:'지우',line:'실수로 다른 창이 PPT 위에 뜨면 창 아무 곳이나 눌러 닫아 줘. 그대로 두면 관객에게 보여!',focus:'jiwoo',pose:1,tip:'다른 창 클릭'},
    {chapter:'ROUND 02 · 조작 추가',speaker:'서연',line:'이번에는 노트가 처음부터 더 빠르고 끝으로 갈수록 더 촘촘해져. 방향키와 화면 둘 다 봐 줘!',focus:'seoyeon',pose:3,tip:'빠른 4방향 노트'},
    {chapter:'5월 · 두 번째 발표',speaker:'교수님',line:'4조, 수정한 자료를 보여 주세요. 어떤 응답을 제외했는지도 설명해 주시고요.',focus:'professor',pose:1}
  ];
  const round3Scenes = [
    {chapter:'5월 · 두 번째 발표 직후',speaker:'교수님',line:'수정한 자료는 잘 봤습니다. 다음에는 수치가 무엇을 의미하는지 설명해 보세요. 발표 중간에도 질문하겠습니다.',focus:'professor',pose:1},
    {chapter:'6월 · 팀 회의',speaker:'민재',line:'중복도 빼고 그래프도 고쳤잖아. 이제 무슨 질문이 나올지 모르겠어.',focus:'minjae',pose:2},
    {chapter:'6월 · 팀 회의',speaker:'지우',line:'모르는 건 모른다고 하면 되지. 자료에 없는 얘기는 하지 말고.',focus:'jiwoo',pose:1},
    {chapter:'6월 · 팀 회의',speaker:'서연',line:'질문 목록부터 같이 만들어 보자. 민재 혼자 답할 필요 없어.',focus:'seoyeon',pose:1},
    {chapter:'6월 · 발표 전날',speaker:'나',line:'질문을 예상하며 서로 답해 봤다. 어느새 키보드 옆에는 답변 메모 대신 빈 커피잔이 쌓였다.'},
    {chapter:'6월 · 발표 당일',speaker:'민재',line:'자료를 다 확인했어. 근데 수면 연구하면서 밤샌 건 교수님께 비밀이야.',focus:'minjae',pose:0},
    {chapter:'ROUND 03 · 조작 추가',speaker:'지우',line:'다른 창은 아무 곳이나 눌러 닫아 줘. 이제 교수님 질문도 오른쪽에 나오면 5초 안에 클릭해서 답해야 해!',focus:'jiwoo',pose:1,tip:'창 클릭 · 교수님 질문 클릭'},
    {chapter:'6월 · 세 번째 발표',speaker:'교수님',line:'4조, 시작하세요. 이번에는 중간에 몇 가지 확인하겠습니다.',focus:'professor',pose:1}
  ];
  const round4Scenes = [
    {chapter:'6월 · 세 번째 발표 직후',speaker:'교수님',line:'자료의 한계를 솔직하게 설명한 점이 좋았습니다. 마지막에는 연구를 어떻게 활용할지 정리해 보세요.',focus:'professor',pose:0},
    {chapter:'6월 · 마지막 회의',speaker:'나',line:'마침내 최종 발표. 처음에는 서로 이름도 헷갈렸는데 이제 누가 무슨 일을 하는지 말하지 않아도 알겠다.'},
    {chapter:'6월 · 마지막 회의',speaker:'민재',line:'응답 112개, 평균 6.1시간. 이번에는 진짜 검증 끝났어.',focus:'minjae',pose:1},
    {chapter:'6월 · 마지막 회의',speaker:'지우',line:'파일은 최종_진짜최종_발표용.pptx. 비슷한 이름은 다 지워 뒀어.',focus:'jiwoo',pose:1},
    {chapter:'6월 · 발표 직전',speaker:'서연',line:'알림도 껐지? 오늘만 끝나면 종강이야.',focus:'seoyeon',pose:1},
    {chapter:'6월 · 발표 직전',speaker:'민재',line:'당연하지. …어? 방금 내 노트북에서 무슨 소리 난 거 아니지?',focus:'minjae',pose:2},
    {chapter:'ROUND 04 · 최종 발표',speaker:'지우',line:'오늘은 열린 창도 닫고 교수님 질문에도 답해야 해. 방향키 판정도 놓치지 말자!',focus:'jiwoo',pose:1,tip:'창 클릭 · 교수님 질문 클릭'},
    {chapter:'6월 · 최종 발표',speaker:'교수님',line:'4조, 한 학기 동안 준비한 연구를 보여 주세요.',focus:'professor',pose:1}
  ];
  const endingScenes = [
    {chapter:'6월 · 최종 발표 직후',speaker:'교수님',line:'한 학기 동안 수고했습니다. 4조의 발표는 여기까지 하겠습니다.',focus:'professor',pose:3},
    {chapter:'6월 · 종강',speaker:'서연',line:'끝났다! 진짜 끝났어!',focus:'seoyeon',pose:3},
    {chapter:'6월 · 종강',speaker:'지우',line:'이제 최종_진짜최종 파일 삭제해도 되지?',focus:'jiwoo',pose:1},
    {chapter:'6월 · 종강',speaker:'민재',line:'성적 나오고 삭제하자. 그보다 다들 어제 얼마나 잤어?',focus:'minjae',pose:1},
    {chapter:'6월 · 종강',speaker:'나',line:'순간 조용해졌다. 수면과 학습을 연구한 우리 조의 단톡방에는 밤샘 기록만 가득했다.'},
    {chapter:'6월 · 종강',speaker:'서연',line:'다음 학기에도 같이 수업 들을래?',focus:'seoyeon',pose:0},
    {chapter:'6월 · 종강',speaker:'민재',line:'조별과제 없는 수업이면.',focus:'minjae',pose:0},
    {chapter:'END · 화면 공유 종료',speaker:'나',line:'화면 공유가 종료되었습니다.'},
    {chapter:'END · 마지막 알림',speaker:'서연',line:'얘들아, 근데 우리 기말 보고서 제출했어?',focus:'seoyeon',pose:2}
  ];
  const roundNames = ['첫','두 번째','세 번째','최종'];
  const DIFFICULTIES = ['easy','normal','hard'];
  const DIFFICULTY_LABELS = {easy:'Easy',normal:'Normal',hard:'Hard'};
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
    ['주말의 변화와 집중도','평일보다 늦게 자고 늦게 일어났으며 피곤한 날에는 집중도가 낮았다'],
    ['과제와 수면','마감 전날 수면 시간이 줄었다'],
    ['결과 한눈에 보기','생활 리듬 차이가 뚜렷했고 규칙적인 수면이 중요했다'],
    ['시간보다 리듬','취침 시각의 차이도 살펴봤다'],
    ['시험 기간과 집중','일정 변화가 더 컸고 잠이 부족할 때 집중이 더 자주 깨졌다'],
    ['해석과 다음 조사','상관관계와 원인은 다르므로 더 긴 기간을 관찰하고 싶다'],
    ['결론과 제안','함께 실천할 수 있는 수면 습관'],
    ['첫 번째와 두 번째 제안','잠드는 시간을 일정하게 맞추고 밤늦은 과제 일정 줄이기'],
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
  const round2Slides = [['수면과 학습 · 다시 보기','중복 응답을 고친 두 번째 발표'],...round2Topics.flatMap(([topic,...details],index) => (index % 2 === 0 ? [details.slice(0,2),details.slice(2,4),details.slice(4)] : [details.slice(0,2),details.slice(2)]).map(group => [topic,group.join(' · ')]))];
  const round3Topics = [
    ['검토할 질문','수면과 학습은 어떤 관계인가','수면 시간과 규칙성을 구분','설문 응답 112건을 사용','관련성과 원인은 다르다','해석의 기준을 먼저 정한다'],
    ['응답 검증','원자료 120건','중복 응답 8건 제외','유효 응답 112건','정리 기준을 함께 공개','팀원 교차 확인'],
    ['평균 다시 읽기','초기 평균 5.8시간','정정 평균 6.1시간','응답 집합이 달라졌다','평균은 개인차를 가린다','분포도 함께 살펴보기'],
    ['자료의 성격','수면 시간은 자기보고','기억의 오차가 있을 수 있다','집중도 역시 주관적 응답','시험 점수와는 다른 자료','측정 방식 명시'],
    ['규칙적인 생활','취침 시각의 변동 폭','일정한 수면의 가능성','하루 수면량만으로는 부족','개인별 생활 리듬 고려','수면 일지로 확인'],
    ['학습 경험','수업 집중도 문항','공부 장소와 시간의 차이','환경에 따른 응답 차이','과목별 특성도 고려','후속 질문 설계'],
    ['시험 기간','시험 전후 생활 변화','평상시와 기간을 구분','일정의 영향을 고려','단순 평균 비교 주의','같은 사람의 변화 관찰'],
    ['상관관계','함께 변하는 두 항목','다른 변수가 있을 수 있다','원인이라고 단정하지 않는다','자료가 보여 주는 범위','표현을 신중하게 선택'],
    ['통학 시간','이동 시간 차이','아침 수업과 연결','수면 환경에 영향을 준다','생활 여건 함께 읽기','추가 문항으로 보완'],
    ['과제 마감','마감일과 취침 시각','팀 과제 일정도 확인','마감 전 응답 따로 보기','개인의 습관만 탓하지 않기','공동 일정 개선 검토'],
    ['카페인','섭취 시간도 중요하다','커피와 집중도 구분','수면과의 관계를 탐색','섭취량 단위 명시','별도 분석 필요'],
    ['표본 범위','참여 학생의 경험','학년별 구성 차이','전체 대학생을 대표하지 않는다','결론의 범위를 제한','다양한 표본 추가'],
    ['측정 보완','자기보고의 한계','수면 일지 도입 검토','취침·기상 시각 기록','응답 기준을 통일','장기간 관찰 제안'],
    ['개인정보','개별 응답은 공개하지 않는다','집계 자료만 발표','응답자 신원 보호','원자료 접근 범위 제한','연구 자료 안전 관리'],
    ['그래프 검토','축의 단위 확인','응답 집단의 크기 함께 표시','숫자는 동일 기준으로 비교','일부 사례를 전체처럼 제시하지 않기','그래프와 설명의 일치 확인'],
    ['대안적 해석','수면이 짧은 이유는 다양하다','학업 부담도 함께 고려','생활 환경을 통제하지 못했다','가능한 설명을 구분한다','다음 연구에서 검증할 질문 정리'],
    ['이번 분석의 의미','수면 시간을 넘어 규칙성','생활 여건과 일정도 고려','한 가지 원인으로 설명하지 않기','실천 가능한 제안 준비','최종 발표로 연결'],
    ['질의응답','검증 절차를 설명','자료의 범위를 밝힌다','모르는 것은 인정한다','질문을 다음 연구에 반영','감사합니다']
  ];
  const round3Slides = [['수면과 학습 · 자료 검증','교수님과 함께 결과를 살펴보기'],...round3Topics.flatMap(([topic,...details],index) => (index % 2 === 0 ? [details.slice(0,2),details.slice(2,4),details.slice(4)] : [details.slice(0,2),details.slice(2)]).map(group => [topic,group.join(' · ')]))];
  const round4Topics = [
    ['최종 연구 질문','대학생의 수면과 학습 경험','시간과 규칙성을 함께 분석','생활 여건도 함께 고려','네 차례 발표를 종합','실천 방향을 제안한다'],
    ['자료 정리 결과','초기 응답 120건','중복 8건을 제외','유효 응답 112건','평균 수면 6.1시간','정정 과정도 함께 공개'],
    ['수면 시간','개인별 차이가 큰 지표','평균만으로 판단하지 않기','평일과 주말을 구분','하루 수치에 매이지 않기','꾸준한 기록 권장'],
    ['생활 리듬','취침 시각의 일관성','기상 시각도 함께 살피기','시험 기간의 변화 비교','무리한 시간표 조정 피하기','실행 가능한 계획 세우기'],
    ['집중 경험','응답자가 느낀 학습 집중','수업 시간대별 차이','공부 환경도 함께 고려','성적과 동일시하지 않기','집중도 문항 개선'],
    ['해석의 한계','자기보고 자료를 사용','표본 구성의 차이','다른 생활 요인이 존재','인과관계는 확인하지 못함','과장 없는 결론'],
    ['실천 제안 1','일정한 생활 리듬 만들기','평소 일정부터 점검','개인 시간표에 맞추기','한 번에 모두 바꾸지 않기','실행 경험 공유'],
    ['실천 제안 2','조별 과제 일정 미리 정하기','파일과 자료 담당 구분','마감 전 중간 점검','새벽 작업 줄이기','마감일에 여유 두기'],
    ['실천 제안 3','수업과 통학 일정 고려','개인의 상황을 존중','늦은 일정부터 확인','가능한 변화 찾아보기','무리한 획일화 피하기'],
    ['후속 연구','다양한 학년 참여','기간을 늘려 변화 관찰','수면 일지 활용 검토','문항을 더 구체화','비교 기준을 미리 정의'],
    ['결과 활용','학생의 생활 계획에 참고','강의 시간표 고려','과제 일정 논의에 활용','집단별 특성을 존중','개인 처방으로 일반화 금지'],
    ['연구 윤리','응답자는 익명으로 처리','개인 자료는 공개하지 않음','제외 기준도 명확히 기록','원자료와 수정본 구분','확인 가능한 출처 제시'],
    ['자료 개선 절차','초기 자료 보존','중복 응답을 별도로 표시','수정본 계산값을 대조','발표용 자료와 원본을 연결','검토 기록 남기기'],
    ['실천 계획 점검','일주일 동안 생활 기록','과제 일정을 미리 나누기','변화가 어려운 이유 확인','개인별 상황에 맞춰 수정','작은 목표부터 이어 가기'],
    ['후속 비교 방법','같은 기준의 문항 사용','평상시와 시험 기간 구분','개인별 변화도 확인','누락된 응답의 이유 확인','결과를 다시 검토하기'],
    ['팀의 변화','서연은 일정 조율','지우는 시각 자료','민재는 데이터 검증','서로의 자료를 교차 확인','발표 책임을 함께 나눔'],
    ['발표를 통해 배운 점','숫자만 보여 주지 않기','잘못된 값은 바로 고치기','질문에는 근거로 답하기','한계를 솔직하게 인정','팀원과 결과 공유'],
    ['최종 결론','수면과 학습의 관계 탐색','수면량과 생활 리듬 고려','개인별 상황에 맞게 실천','자료의 한계를 잊지 않기','후속 조사 방향 제안'],
    ['마치는 말','첫 조사부터 최종 발표까지','오류를 함께 수정했다','질문을 연구에 반영했다','역할을 나눠 끝까지 완성','함께 준비한 모든 조원에게 감사']
  ];
  const round4Slides = [['수면과 학습 · 최종 발표','한 학기 동안의 연구 결과'],...round4Topics.flatMap(([topic,...details],index) => (index % 2 === 0 ? [details.slice(0,2),details.slice(2,4),details.slice(4)] : [details.slice(0,2),details.slice(2)]).map(group => [topic,group.join(' · ')])),['연구와 실천의 다음 단계','충분한 자료를 모아 다시 검증하고 팀 일정에 여유를 두며 발표 후 충분히 쉬기'],['감사합니다','더 나은 연구를 위한 의견을 듣습니다 · 4조의 최종 발표를 마칩니다']];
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
  const round3NoticePool = [
    ['학사팀','기말고사 일정이 게시되었습니다.',false],['민재','제발 그래프 질문하지 마라',true],
    ['지우','유효 응답 112건 맞아!',false],['뒷담방','교수님 질문 왜 이렇게 많으심',true],
    ['도서관','예약 도서가 도착했습니다.',false],['민재','어제 질문 답변 외우다가 잠들었어',true],
    ['과제 시스템','자료 제출이 완료되었습니다.',false],['친구','너 지금 교수님 표정 봤어?ㅋㅋ',true],
    ['서연','다음은 자료의 한계 설명이야.',false],['민재','나한테 질문 넘기지 마 진짜',true],
    ['학교 공지','강의실 사용 시간 안내',false],['뒷담방','자료 출처 물어보면 심장 멎음',true],
    ['지우','수정 평균 6.1시간 확인했어.',false],['친구','수면 연구하고 밤샌 사람 손',true],
    ['학과 사무실','학기말 설문 참여 안내',false],['민재','방금 질문 처음 듣는데?',true]
  ];
  const round4NoticePool = [
    ['과제 시스템','최종 자료 제출을 확인했습니다.',false],['민재','나 어제 자려고 누웠는데 해 뜨더라',true],
    ['지우','최종 발표 자료 확인했어.',false],['뒷담방','종강 전까지 정상인처럼 행동하자',true],
    ['학교 공지','강의 평가 기간 안내',false],['친구','화면 공유 중인데 카톡 보내도 됨?',true],
    ['민재','112건, 평균 6.1시간 맞아.',false],['지우','잠깐 이거 수정 전 파일 아니지?',true],
    ['도서관','방학 중 운영 시간 안내',false],['친구','발표 끝나자마자 놀러 갈 거지?',true],
    ['서연','최종 결론 부분이야.',false],['뒷담방','교수님 다음 학기에도 수업하신대',true],
    ['학사팀','종강 일정이 게시되었습니다.',false],['민재','수면 연구한 팀이 제일 못 잤을 듯',true],
    ['지우','마지막 질문 대비 완료.',false],['친구','종강하면 단톡방 나갈 거야?ㅋㅋ',true]
  ];
  function buildRoundNotices(pool,counts) {
    const result = [];
    for (let section = 0; section < counts.length; section++) {
      const count = counts[section];
      for (let i = 0; i < count; i++) {
        const time = Math.round((section * 30 + 2 + i * 27 / count) * 10) / 10;
        result.push([time,...pool[result.length % pool.length]]);
      }
    }
    return result;
  }
  const round3Notices = buildRoundNotices(round3NoticePool,[11,13,15,17]);
  const round4Notices = buildRoundNotices(round4NoticePool,[12,14,16,18]);
  const round3Questions = [
    [15.1,'유효 응답 112건의 기준은 무엇인가요?','중복 8건을 제외한 응답입니다.'],
    [37,'평균이 5.8시간에서 바뀐 이유는요?','정리된 112건을 다시 계산해 6.1시간입니다.'],
    [58,'수면과 학습의 인과관계를 확인했나요?','아닙니다. 관련성을 탐색했습니다.'],
    [78,'수면 시간은 어떻게 측정했나요?','응답자가 직접 기록한 자기보고 자료입니다.'],
    [99,'전체 대학생에게 적용해도 되나요?','표본에 한계가 있어 일반화하기 어렵습니다.']
  ];
  const round4Questions = [
    [13,'처음 발표와 달라진 점은 무엇인가요?','중복을 제외하고 해석 범위를 보완했습니다.'],
    [31,'수면 시간만 중요한가요?','규칙성과 생활 여건도 함께 살펴봤습니다.'],
    [48,'실제 생활에 어떻게 적용할 수 있죠?','일정 조율과 생활 리듬 점검을 제안합니다.'],
    [66,'더 보완해야 할 점은 무엇인가요?','다양한 표본과 장기간의 수면 기록이 필요합니다.'],
    [83,'조별과제에서 가장 어려웠던 점은요?','자료 정리 기준을 맞추고 일정을 조율하는 일이었습니다.'],
    [101,'발표를 준비하며 여러분은 충분히 잤나요?','…그 부분은 별도로 조사하지 않았습니다.']
  ];
  const round3Windows = [
    [8,'파일 탐색기','답변_예상_수정전.txt'],
    [27,'검색 창','교수님이 어려운 질문을 하면'],
    [47,'메신저','민재: 저 질문은 나도 모르는데'],
    [67,'메모장','질문 받을 때 안 떠는 법'],
    [88,'브라우저','대학생 조별과제 스트레스'],
    [109,'캘린더','팀 회의 · 새벽 작업 일정']
  ];
  const round4Windows = [
    [5,'파일 탐색기','최종_진짜최종_발표용.pptx'],
    [23,'검색 창','교수님 질문 피하는 법'],
    [40,'메신저','민재: 수면 연구하느라 밤샘ㅋㅋ'],
    [57,'메모장','이번 학기 조별과제 생존 후기'],
    [75,'브라우저','종강까지 남은 시간 계산기'],
    [92,'다운로드','제출금지_발표수정전.pptx'],
    [110,'캘린더','종강 알람 · 기말 보고서 제출 전']
  ];
  const duration = 120, hitWindow = .45, perfectWindow = .16, noticeGrace = 1.5;
  let activeSlides = slides, activeNotices = notices, cueTotal = slides.length - 1, beatTimes = [], beatGaps = [], rhythmCycle = 0;
  const baseGapAt = index => {
    const progress = Math.min(index,cueTotal - 1) / Math.max(1,cueTotal - 1);
    const firstGap = [4.6,3.4,3.1,2.9][state.round - 1];
    const lastGap = [3.2,2.5,2.1,1.8][state.round - 1];
    return Math.round((firstGap - (firstGap - lastGap) * progress) * 10) / 10;
  };
  const gapAt = index => beatGaps[Math.min(index,cueTotal - 1)] ?? baseGapAt(index);
  const fallLeadAt = index => {
    const progress = Math.min(index,cueTotal - 1) / Math.max(1,cueTotal - 1);
    const firstLead = [4.8,4.4,4.1,3.8][state.round - 1];
    const lead = firstLead - progress;
    return state.playMode === 'story' ? lead * ({easy:1.3,normal:1,hard:.72}[state.difficulty]) : lead;
  };
  const directionPattern = ['left','down','up','right','down','left','up','right','left','up','down','right','up','left','right','down'];
  const directionSigns = {left:'←',down:'↓',up:'↑',right:'→'};
  const directionAt = index => directionPattern[index % directionPattern.length];
  const holdDurationAt = index => index >= 4 && index % 7 === 4 ? Math.min(1.25,gapAt(index + 1) * .72) : 0;
  function configureRound(round) {
    state.round = round;
    activeSlides = [slides,round2Slides,round3Slides,round4Slides][round - 1];
    activeNotices = [notices,round2Notices,round3Notices,round4Notices][round - 1];
    cueTotal = activeSlides.length - 1;
    const baseGaps = Array.from({length:cueTotal},(_,i) => baseGapAt(i));
    const total = baseGaps.reduce((sum,gap) => sum + gap,0);
    if (state.playMode === 'story' && state.difficulty === 'easy') {
      beatGaps = baseGaps.map(() => total / cueTotal);
    } else if (state.playMode === 'story' && state.difficulty === 'hard') {
      const varied = baseGaps.map((gap,i) => gap * (i % 4 < 2 ? .72 : 1.28));
      const scale = total / varied.reduce((sum,gap) => sum + gap,0);
      beatGaps = varied.map(gap => gap * scale);
    } else beatGaps = baseGaps;
    beatTimes = [];
    let beatClock = 0;
    for (let i = 0; i < cueTotal; i++) {
      beatClock = Math.round((beatClock + gapAt(i)) * 10) / 10;
      beatTimes.push(beatClock);
    }
    rhythmCycle = beatTimes[beatTimes.length - 1];
  }
  const targetAt = index => index < cueTotal ? beatTimes[index] : rhythmCycle + (index - cueTotal + 1) * gapAt(cueTotal - 1);
  const hasNextSlide = () => state.playMode === 'endless' || state.slide < cueTotal;
  const state = {mode:'title',playMode:'story',difficulty:'normal',round:1,elapsed:0,rumor:0,slide:0,deadline:0,judge:'',judgeUntil:0,reaction:'',musicNote:0,musicStep:0,musicBeat:0,soundOn:true,hits:0,perfect:0,good:0,misses:0,combo:0,maxCombo:0,mistakes:0,notices:[],spawn:0,noticeSerial:0,endlessNoticeAt:176,endlessNoticeIndex:0,endlessPhase:1,nextWindowAt:130,nextQuestionAt:250,seen:[],speed:2,hold:null,windowOpen:false,windowIndex:0,windowAge:0,questionOpen:false,questionIndex:0,questionAge:0,questionDeadline:0,questionMisses:0};
  configureRound(1);
  const heldKeys = new Map(), pointerHeld = new Map();
  const DIRECTION_KEYS = {ArrowLeft:'left',ArrowDown:'down',ArrowUp:'up',ArrowRight:'right',a:'left',s:'down',w:'up',d:'right'};
  let focusBeforePause = null;
  let last = 0, toastTimer = 0, dialogueTimer = 0, audioContext = null, audioMaster = null;
  let rumorBuffer = null, nextRumorAudioAt = 0;
  let upperFeedbackUntil = 0, lowerFeedbackUntil = 0;

  function initAudio() {
    if (audioMaster) return;
    const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
    if (audioContext || Context) try {
      audioContext ??= new Context();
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
  const ROUND3_LEAD = [440,0,523,659,0,587,523,0,392,0,440,0,523,494,392,0,
    349,0,440,523,0,440,349,0,330,0,415,0,494,415,330,0];
  const ROUND3_ROOTS = [110,98,87,82];
  const ROUND4_LEAD = [587,740,880,0,1175,0,880,740,494,587,740,0,988,0,740,587,
    392,494,587,0,784,0,988,784,440,554,659,0,880,1109,1319,0];
  const ROUND4_CHORDS = [[147,370,440],[123,294,370],[98,247,294],[110,277,330]];
  const roots = [131,175,110,147];
  function playGroove(beat) {
    const step = beat % 8;
    if (state.round === 3) {
      const root = ROUND3_ROOTS[Math.floor(beat / 8) % ROUND3_ROOTS.length];
      if (step === 0 || step === 5) playTone(109,.16,.15,'sine',44);
      if (step === 3 || step === 7) playTone(760,.055,.025,'triangle',290);
      if (step === 1 || step === 4 || step === 6) playTone(root * (step === 6 ? 2 : 1),.21,.075,'triangle');
      const melody = ROUND3_LEAD[beat % ROUND3_LEAD.length];
      if (melody) playTone(melody,.28,.06,'sine');
      return;
    }
    if (state.round === 4) {
      const [root,third,fifth] = ROUND4_CHORDS[Math.floor(beat / 8) % ROUND4_CHORDS.length];
      if (step === 0 || step === 3 || step === 4 || step === 7) playTone(165,.15,.19,'sine',43);
      if (step === 2 || step === 6) playTone(290,.095,.045,'sawtooth',95);
      playTone(2100,.026,step % 2 === 0 ? .013 : .007,'square');
      if (step === 0 || step === 4) {
        playTone(root,.24,.075,'triangle');
        playTone(third,.23,.031,'square');
        playTone(fifth,.23,.032,'square');
      }
      const melody = ROUND4_LEAD[beat % ROUND4_LEAD.length];
      if (melody) playTone(melody,.17,.035,'sawtooth');
      return;
    }
    const fast = state.round >= 2 || (state.playMode === 'endless' && state.endlessPhase >= 2);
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
    } else if (kind === 'rumor') {
      if (!state.soundOn || !audioContext || !audioMaster || audioContext.currentTime < nextRumorAudioAt) return;
      try {
        if (!rumorBuffer) {
          const SAMPLE_RATE = 22050;
          const SECONDS = .52;
          rumorBuffer = audioContext.createBuffer(1,SAMPLE_RATE * SECONDS,SAMPLE_RATE);
          const samples = rumorBuffer.getChannelData(0);
          const pitches = [113,157,193];
          let breath = 0;
          // 다른 높낮이와 말 빠르기의 목소리에 숨소리를 섞는다.
          for (let i = 0; i < samples.length; i++) {
            const time = i / SAMPLE_RATE;
            breath += .19 * (Math.random() * 2 - 1 - breath);
            let voices = 0;
            for (let voice = 0; voice < pitches.length; voice++) {
              const phase = 2 * Math.PI * pitches[voice] * time + 3 * Math.sin(time * (17 + voice * 5) + voice);
              const syllable = Math.max(0,Math.sin(time * (33 + voice * 9) + voice * 2));
              voices += syllable * (.025 * Math.sin(phase) + .035 * Math.sin(3 * phase) + .018 * Math.sin(5 * phase) + .08 * breath);
            }
            samples[i] = voices * Math.min(1,time / .045,(SECONDS - time) / .16);
          }
        }
        const sound = audioContext.createBufferSource();
        sound.buffer = rumorBuffer;
        sound.connect(audioMaster);
        sound.start();
        nextRumorAudioAt = audioContext.currentTime + .65;
      } catch (_) {}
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
    return begin + (end - begin) * step / (state.round >= 2 ? 4 : 8);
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
  function showMistakeFeedback(side,line) {
    const panel = $(side === 'upper' ? 'desktop' : 'rhythm-console');
    if (side === 'lower' || state.elapsed >= upperFeedbackUntil) {
      panel.classList.remove('fx-miss');
      void panel.offsetWidth;
      panel.classList.add('fx-miss');
    }
    if (side === 'upper') upperFeedbackUntil = state.elapsed + 1.6;
    else lowerFeedbackUntil = state.elapsed + 1.6;
    const bubble = $(`${side}-feedback`);
    const content = $(`${side}-feedback-text`);
    if (content.textContent !== line) content.textContent = line;
    bubble.hidden = false;
  }
  function clearMistakeFeedback() {
    upperFeedbackUntil = lowerFeedbackUntil = 0;
    $('upper-feedback').hidden = true;
    $('lower-feedback').hidden = true;
    $('desktop').classList.remove('fx-miss');
    $('rhythm-console').classList.remove('fx-miss');
    $('room').classList.remove('reaction-miss');
  }
  function nextDeadline() {
    state.deadline = hasNextSlide() ? targetAt(state.slide) : Infinity;
  }
  function drawSlide() {
    const slideIndex = state.slide % activeSlides.length;
    const [title,detail] = activeSlides[slideIndex];
    $('slide-title').textContent = title;
    $('slide-detail').textContent = detail;
    $('slide-stat').textContent = state.round === 1 ? '5.8' : '6.1';
    $('slide-summary').hidden = slideIndex !== 0;
    $('slide-count').textContent = state.playMode === 'endless' ? `${state.slide + 1} / ∞` : `${state.slide + 1} / ${activeSlides.length}`;
    $('slide-foot-count').textContent = state.playMode === 'endless' ? `${String(state.slide + 1).padStart(2,'0')} / ∞` : `${String(state.slide + 1).padStart(2,'0')} / ${String(activeSlides.length).padStart(2,'0')}`;
  }
  function showJudgement(kind,label) {
    if (kind !== 'miss') playEffect(kind);
    state.judge = label;
    state.judgeUntil = state.elapsed + .9;
    state.reaction = kind;
    const consolePanel = $('rhythm-console');
    consolePanel.classList.remove('fx-perfect','fx-good');
    void consolePanel.offsetWidth;
    if (kind !== 'miss') consolePanel.classList.add(`fx-${kind}`);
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
    const ready = hasNextSlide() && !state.hold && Math.abs(offset) <= hitWindow;
    $('rhythm-console').classList.toggle('is-ready',ready || !!state.hold);
    for (let i = 0; i < 4; i++) {
      const note = $(`rhythm-note-${i}`);
      const target = state.playMode === 'story' && state.slide + i >= cueTotal ? undefined : targetAt(state.slide + i);
      const away = target - state.elapsed;
      const direction = directionAt(state.slide + i);
      const fallLead = fallLeadAt(state.slide + i);
      const holding = i === 0 && state.hold;
      const longDuration = holdDurationAt(state.slide + i);
      note.style.display = target !== undefined && (holding || (away >= -hitWindow && away <= fallLead)) ? 'grid' : 'none';
      note.style.left = `${(Object.keys(directionSigns).indexOf(direction) + .5) * 25}%`;
      note.style.top = holding ? '78%' : `${78 - away / fallLead * 85}%`;
      note.style.setProperty?.('--tail-height',`${Math.round((holding ? Math.max(0,state.hold.endAt - state.elapsed) : longDuration) / fallLead * ($('rhythm-board').clientHeight || 160) * .85)}px`);
      note.textContent = directionSigns[direction];
      note.className = `falling-note ${direction}${i === 0 ? ' current' : ''}${longDuration ? ' long' : ''}${holding ? ' holding' : ''}`;
    }
    const judging = !!state.hold || state.elapsed < state.judgeUntil;
    $('judgement-popup').classList.toggle('visible',judging);
    if (!judging && state.reaction) {
      state.reaction = '';
      $('rhythm-console').classList.remove('fx-perfect','fx-good');
      $('seoyeon').style.backgroundPosition = '0% 0';
      $('professor').style.backgroundPosition = state.rumor >= 70 ? '66.666% 0' : '0% 0';
    }
    $('combo-count').textContent = state.combo;
    $('tempo-display').textContent = state.playMode === 'story' ? `${gapAt(state.slide).toFixed(1)}s BEAT` : `${(state.speed * gapAt(0) / gapAt(state.slide)).toFixed(1)}× SPEED`;
    $('beat-judgement').textContent = state.hold ? 'HOLD · 꼬리 끝까지 누르세요!' : judging ? state.judge : !hasNextSlide() ? '마지막 장' : '노트가 판정선에 닿으면 같은 방향키!';
    $('cue').classList.toggle('active',ready || !!state.hold);
    $('cue').textContent = state.hold ? `HOLD ${directionSigns[state.hold.direction]} · 계속 누르기` : judging ? state.judge : ready ? `지금! ${directionSigns[directionAt(state.slide)]}` : !hasNextSlide() ? '마지막 장 · 발표 마무리' : '← ↓ ↑ → / WASD 노트를 맞춰 슬라이드 넘기기';
    $('suspicion-number').textContent = Math.floor(state.rumor);
    $('suspicion-fill').style.width = `${state.rumor}%`;
    const upperWarning = state.elapsed < upperFeedbackUntil;
    const lowerWarning = state.elapsed < lowerFeedbackUntil;
    const warning = upperWarning || lowerWarning;
    const wasWarning = $('room').classList.contains('reaction-miss');
    $('upper-feedback').hidden = !upperWarning;
    $('lower-feedback').hidden = !lowerWarning;
    $('desktop').classList.toggle('fx-miss',upperWarning);
    $('rhythm-console').classList.toggle('fx-miss',lowerWarning);
    $('room').classList.toggle('reaction-miss',warning);
    $('room').classList.toggle('reaction-perfect',!warning && judging && state.reaction === 'perfect');
    if (warning) {
      $('seoyeon').style.backgroundPosition = '66.666% 0';
      $('professor').style.backgroundPosition = '66.666% 0';
    } else if (wasWarning) {
      $('seoyeon').style.backgroundPosition = state.reaction === 'perfect' ? '100% 0' : state.reaction === 'good' ? '33.333% 0' : '0% 0';
      $('professor').style.backgroundPosition = state.reaction === 'perfect' ? '100% 0' : state.reaction === 'good' ? '33.333% 0' : state.rumor >= 70 ? '66.666% 0' : '0% 0';
    }
    if (!$('debug').hidden) $('debug').textContent = `${state.mode} · ${state.elapsed.toFixed(1)}초 · ${state.speed}배속\n위험 알림 ${state.notices.filter(n => n.risk).length} / ${state.combo} 콤보 / 다음 ${directionSigns[directionAt(state.slide)]}\nF 배속 · 1 알림 · T +15초`;
  }
  function modal(kicker,title,body,button,action) {
    $('game').inert = true;
    $('overlay').hidden = false;
    $('modal').replaceChildren();
    const isReport = typeof body !== 'string';
    $('modal').className = isReport ? 'modal report-card' : 'modal';
    const small = document.createElement('small'), h = document.createElement('h2');
    const content = document.createElement(isReport ? 'div' : 'p');
    const b = document.createElement('button'), home = document.createElement('button');
    small.textContent = kicker; h.textContent = title; b.textContent = button;
    h.id = 'modal-title';
    if (isReport) {
      h.className = title === '학점 F' ? 'report-grade report-grade-f' : 'report-grade';
      content.className = 'report-content';
      if (body.note) {
        const note = document.createElement('p');
        note.className = 'report-warning';
        note.textContent = body.note;
        content.append(note);
      }
      const table = document.createElement('table'), head = document.createElement('thead'), rows = document.createElement('tbody');
      table.className = 'report-table';
      const header = document.createElement('tr');
      for (const label of ['평가 항목','기록']) {
        const cell = document.createElement('th');
        cell.scope = 'col';
        cell.textContent = label;
        header.append(cell);
      }
      head.append(header);
      for (const [label,value] of body.rows) {
        const row = document.createElement('tr'), name = document.createElement('th'), record = document.createElement('td');
        name.scope = 'row';
        name.textContent = label;
        record.textContent = String(value);
        row.append(name,record);
        rows.append(row);
      }
      table.append(head,rows);
      const exposed = document.createElement('div'), label = document.createElement('h3'), list = document.createElement('ul');
      exposed.className = 'report-exposed';
      label.textContent = '들킨 문구';
      for (const message of state.seen.length ? state.seen : ['없음']) {
        const item = document.createElement('li');
        item.textContent = message;
        list.append(item);
      }
      exposed.append(label,list);
      content.append(table,exposed);
    } else {
      content.textContent = body;
      content.style.whiteSpace = 'pre-line';
    }
    b.onclick = action;
    home.textContent = '타이틀로'; home.className = 'secondary'; home.onclick = showTitle;
    $('modal').append(small,h,content,b,home);
    b.focus?.({preventScroll:true});
  }
  function showTitle() {
    state.mode = 'title';
    $('game').inert = true;
    focusBeforePause = null;
    clearMistakeFeedback();
    $('question-bubble').hidden = true;
    $('professor-question').hidden = true;
    $('overlay').hidden = true;
    $('title-screen').hidden = false;
    $('difficulty-screen').hidden = true;
    $('opening-screen').hidden = true;
    $('toast').textContent = '';
    $('story-btn').focus?.({preventScroll:true});
  }
  function showDifficulty() {
    state.mode = 'difficulty';
    state.difficulty = 'normal';
    $('game').inert = true;
    $('title-screen').hidden = true;
    $('difficulty-screen').hidden = false;
    $('opening-screen').hidden = true;
    $('overlay').hidden = true;
    $('difficulty-normal').focus?.({preventScroll:true});
  }
  function chooseDifficulty(difficulty) {
    state.difficulty = difficulty;
    showOpening();
  }
  function renderOpening() {
    const scene = activeScenes[openingStep];
    $('opening-chapter').textContent = scene.chapter;
    $('opening-progress').textContent = `${String(openingStep + 1).padStart(2,'0')} / ${String(activeScenes.length).padStart(2,'0')}`;
    $('opening-speaker').textContent = scene.speaker;
    $('opening-line').textContent = scene.line;
    const nextRound = activeScenes === openingScenes ? 1 : state.round + 1;
    $('opening-next').textContent = openingStep === activeScenes.length - 1 ? activeScenes === endingScenes ? '타이틀로 ▶' : `${roundNames[nextRound - 1]} 발표 시작 ▶` : '계속 ▶';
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
    $('difficulty-screen').hidden = true;
    $('overlay').hidden = true;
    $('opening-screen').hidden = false;
    renderOpening();
    $('opening-next').focus?.({preventScroll:true});
  }
  function nextOpening() {
    if (state.mode !== 'opening') return;
    openingStep++;
    if (openingStep >= activeScenes.length) {
      if (activeScenes === endingScenes) showTitle();
      else start('story',activeScenes === openingScenes ? 1 : state.round + 1);
    }
    else renderOpening();
  }
  function showBetween() {
    state.mode = 'opening';
    activeScenes = [betweenScenes,round3Scenes,round4Scenes,endingScenes][state.round - 1];
    openingStep = 0;
    $('overlay').hidden = true;
    $('title-screen').hidden = true;
    $('difficulty-screen').hidden = true;
    $('opening-screen').hidden = false;
    $('opening-skip').textContent = activeScenes === endingScenes ? '타이틀로 ↗' : `${state.round + 1}라운드 바로 시작 ↗`;
    renderOpening();
    $('opening-next').focus?.({preventScroll:true});
  }
  function start(playMode='story',round=1) {
    Object.assign(state,{mode:'playing',playMode,elapsed:0,rumor:0,slide:0,deadline:0,judge:'',judgeUntil:0,reaction:'',musicNote:0,musicStep:0,musicBeat:0,hits:0,perfect:0,good:0,misses:0,combo:0,maxCombo:0,mistakes:0,notices:[],spawn:0,noticeSerial:0,endlessNoticeIndex:0,endlessNoticeAt:176,endlessPhase:1,nextWindowAt:130,nextQuestionAt:250,seen:[],speed:playMode === 'story' ? 1 : 2,hold:null,windowOpen:false,windowIndex:0,windowAge:0,questionOpen:false,questionIndex:0,questionAge:0,questionDeadline:0,questionMisses:0});
    heldKeys.clear(); pointerHeld.clear();
    configureRound(round);
    clearMistakeFeedback();
    nextRumorAudioAt = 0;
    initAudio();
    audioContext?.resume?.();
    nextDeadline();
    $('notifications').replaceChildren();
    $('stray-window').hidden = true;
    $('question-bubble').hidden = true;
    $('window-control').hidden = playMode !== 'story' || round < 2;
    $('question-control').hidden = playMode !== 'story' || round < 3;
    $('professor-question').hidden = true;
    clearTimeout(toastTimer);
    $('toast').textContent = '';
    $('overlay').hidden = true;
    $('title-screen').hidden = true;
    $('difficulty-screen').hidden = true;
    $('opening-screen').hidden = true;
    $('game').inert = false;
    $('game').focus?.({preventScroll:true});
    $('mode-label').textContent = playMode === 'endless' ? '무한 모드 · 1단계 / 알림' : `스토리 모드 · ${DIFFICULTY_LABELS[state.difficulty]} · ${roundNames[round - 1]} 발표`;
    $('desktop-title').textContent = ['수면과 학습 · 4조','수면과 학습 · 수정 발표 · 4조','수면과 학습 · 결과 검증 · 4조','수면과 학습 · 최종 발표 · 4조'][round - 1];
    $('slide-kicker').textContent = ['사회조사방법론 · 4조','사회조사방법론 · 수정 자료 · 4조','사회조사방법론 · 자료 검증 · 4조','사회조사방법론 · 최종 연구 · 4조'][round - 1];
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
      if (!state.questionOpen) say('교수님','어? 왜 학교 공지를 숨겨요?',4);
      toast(state.playMode === 'story' ? '공지 삭제 · 결과 점수 -9' : '안전 알림을 닫았습니다.');
    } else toast('위험한 알림을 닫았습니다.');
    state.notices = state.notices.filter(x => x.id !== id);
    document.querySelector(`.notice[data-id="${id}"]`)?.remove();
    hud();
  }
  const strayWindows = [
    [13,'검색 창','발표 안 떨리는 법'],
    [35,'파일 탐색기','수정_전_진짜최종.pptx'],
    [57,'브라우저','교수님 질문 예상 답변 검색'],
    [79,'메신저','민재: 아까 그 표 잘못된 거였어?'],
    [101,'다운로드','중복응답_삭제전.csv']
  ];
  function openStrayWindow() {
    const windows = state.playMode === 'endless' || state.round === 2 ? strayWindows : state.round === 3 ? round3Windows : round4Windows;
    const [,title,detail] = windows[state.windowIndex % windows.length];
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
  function openQuestion() {
    const questions = state.round === 3 ? round3Questions : round4Questions;
    const [,question] = questions[state.questionIndex];
    state.questionOpen = true;
    state.questionDeadline = state.elapsed + (state.round === 3 ? 5 : 4.5);
    clearTimeout(dialogueTimer);
    $('dialogue').hidden = true;
    $('question-text').textContent = question;
    $('question-bubble').hidden = false;
    $('question-time').textContent = `${(state.questionDeadline - state.elapsed).toFixed(1)}초 · 클릭하여 답변`;
    playEffect('window');
  }
  function closeQuestion() {
    if (state.mode !== 'playing' || state.playMode !== 'story' || !state.questionOpen || state.elapsed >= state.questionDeadline) return;
    const questions = state.round === 3 ? round3Questions : round4Questions;
    const [,,answer] = questions[state.questionIndex++];
    state.questionOpen = false;
    $('question-bubble').hidden = true;
    toast(`답변: ${answer}`);
    playEffect('close');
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
    clearTimeout(dialogueTimer);
    $('dialogue').hidden = true;
    $('professor-question-text').textContent = professorQuestions[state.questionIndex % professorQuestions.length];
    $('professor-question').hidden = false;
    playEffect('window');
    toast('교수님이 질문했습니다. 말풍선을 클릭해 답하세요!');
  }
  function closeProfessorQuestion() {
    if (state.mode !== 'playing' || state.playMode !== 'endless' || !state.questionOpen) return;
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
    $('window-control').hidden = phase < 2;
    $('question-control').hidden = phase < 3;
    toast(phase === 2 ? '2단계 · 다른 창이 열리기 시작합니다!' : phase === 3 ? '3단계 · 교수님 질문이 등장합니다!' : '4단계 · 창과 질문이 더 자주 겹칩니다!');
    playEffect('window');
  }
  function missNote(label='MISS · 노트를 놓쳤어요') {
    if (!hasNextSlide()) return;
    state.hold = null;
    state.misses++;
    if (state.rumor < 100) {
      state.rumor = Math.min(100,state.rumor + 3);
    }
    showMistakeFeedback('lower',label.includes('방향') ? '다른 방향을 눌렀네요! · 웅성임 +3' : '슬라이드 타이밍을 놓쳤네요! · 웅성임 +3');
    state.combo = 0;
    state.slide++;
    nextDeadline();
    drawSlide();
    showJudgement('miss',label);
    hud();
  }
  const isHeld = direction => [...pointerHeld.values(), ...heldKeys.values()].includes(direction);
  function completeHit(perfect,long=false) {
    state.hits++;
    if (perfect) state.perfect++;
    else state.good++;
    state.combo++;
    state.maxCombo = Math.max(state.maxCombo,state.combo);
    state.slide++;
    nextDeadline();
    drawSlide();
    showJudgement(perfect ? 'perfect' : 'good',perfect ? `PERFECT · ${long ? '롱노트 완료' : '박자 딱 맞음'}` : `GOOD · ${long ? '롱노트 완료' : '슬라이드 넘김'}`);
    hud();
  }
  function releaseHold(direction) {
    if (state.mode === 'playing' && state.hold?.direction === direction && !isHeld(direction) && state.elapsed < state.hold.endAt) {missNote('MISS · 롱노트를 일찍 놓쳤어요'); if (state.rumor >= 100) end(true);}
  }
  function finishHold() {
    if (!state.hold) return;
    const {direction,perfect} = state.hold;
    state.hold = null;
    if (isHeld(direction)) completeHit(perfect,true);
    else missNote('MISS · 롱노트를 놓쳤어요');
  }
  function slideKey(direction) {
    if (state.mode !== 'playing' || !hasNextSlide() || state.hold) return;
    const key = $(`key-${direction}`);
    key.classList.remove('flash');
    void key.offsetWidth;
    key.classList.add('flash');
    const offset = state.elapsed - state.deadline;
    if (Math.abs(offset) > hitWindow) return;
    if (direction !== directionAt(state.slide)) {missNote('MISS · 방향이 달라요'); if (state.rumor >= 100) end(true); return;}
    const perfect = Math.abs(offset) <= perfectWindow;
    const holdDuration = holdDurationAt(state.slide);
    if (holdDuration) {
      state.hold = {direction,perfect,endAt:state.deadline + holdDuration};
      state.judge = 'HOLD · 계속 누르기';
      state.judgeUntil = state.hold.endAt;
      $('judgement-popup').textContent = 'HOLD';
      $('judgement-popup').className = 'judgement-popup good';
      playTone(440,.08,.035);
      hud();
    } else completeHit(perfect);
  }
  function pause() {
    if (state.mode === 'playing') {
      focusBeforePause = document.activeElement;
      state.mode = 'paused';
      audioMaster?.disconnect();
      audioMaster = null;
      modal('잠시 멈춤','발표 일시정지','시간과 웅성임이 멈춰 있습니다.','계속하기',pause);
    } else if (state.mode === 'paused') {
      state.mode = 'playing';
      initAudio();
      audioContext?.resume?.();
      $('overlay').hidden = true;
      $('game').inert = false;
      const target = $('game').contains?.(focusBeforePause) ? focusBeforePause : $('game');
      target.focus?.({preventScroll:true});
      focusBeforePause = null;
    }
  }
  function end(failure) {
    state.mode = failure ? 'failed' : 'result';
    clearMistakeFeedback();
    state.questionOpen = false;
    $('question-bubble').hidden = true;
    $('professor-question').hidden = true;
    for (const n of state.notices) if (n.risk && n.visibleTime >= noticeGrace && !state.seen.includes(n.message)) state.seen.push(n.message);
    const rows = [
      ['최고 콤보',state.maxCombo],
      ['PERFECT',state.perfect],
      ['GOOD',state.good],
      ['MISS',state.misses]
    ];
    if (state.playMode === 'endless') {
      playEffect('fail');
      const survived = Math.floor(state.elapsed);
      const time = `${String(Math.floor(survived / 60)).padStart(2,'0')}:${String(survived % 60).padStart(2,'0')}`;
      rows.unshift(['넘긴 슬라이드',`${state.slide + 1}장`]);
      modal('무한 모드 · 기록 종료',`버틴 시간 ${time}`,{rows},'다시 도전',() => start('endless'));
      return;
    }
    rows.push(['웅성임',`${Math.round(state.rumor)} / 100`],['안전 알림 오처리',`${state.mistakes}회`]);
    if (state.round >= 3) rows.push(['질문 미응답',`${state.questionMisses}회`]);
    if (failure) {
      playEffect('fail');
      const line = state.round === 2 ? '방금 화면에 다른 창이 떴는데요?' : state.round >= 3 ? '잠시 발표를 멈추고 화면을 확인해 주세요.' : '잠깐, 방금 그거 뭐죠?';
      say('교수님',line,0);
      modal(`ROUND 0${state.round} · 발표 중단`,'학점 F',{rows,note:`${line}\n웅성임이 100이 되었습니다.`},'이 발표 다시 하기',() => start('story',state.round));
      return;
    }
    const score = Math.max(0,Math.round(100 - state.rumor * .35 - state.misses * 2 - state.good * .6 - state.mistakes * 9));
    const grade = score >= 95 ? 'A+' : score >= 90 ? 'A0' : score >= 85 ? 'B+' : score >= 75 ? 'B0' : score >= 65 ? 'C+' : score >= 55 ? 'C0' : score >= 45 ? 'D+' : score >= 35 ? 'D0' : 'F';
    playEffect(score >= 55 ? 'finish' : 'fail');
    rows.unshift(['총점',`${score} / 100점`]);
    modal(`ROUND 0${state.round} · 발표 완료`,`학점 ${grade}`,{rows},state.round === 4 ? '엔딩 보기 ▶' : '다음 이야기 ▶',showBetween);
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
        if (state.musicStep >= (state.round >= 2 ? 4 : 8)) {state.musicStep = 0;state.musicNote++;}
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
      if (state.playMode === 'story' && state.round >= 2 && !state.windowOpen) {
        const windows = state.round === 2 ? strayWindows : state.round === 3 ? round3Windows : round4Windows;
        if (state.windowIndex < windows.length && state.elapsed >= windows[state.windowIndex][0]) openStrayWindow();
      }
      if (state.playMode === 'story' && state.round >= 3) {
        const questions = state.round === 3 ? round3Questions : round4Questions;
        if (state.questionOpen) {
          if (state.elapsed >= state.questionDeadline) {
            state.questionOpen = false;
            state.questionIndex++;
            state.questionMisses++;
            if (state.rumor < 100) playEffect('rumor');
            state.rumor = Math.min(100,state.rumor + 8);
            $('question-bubble').hidden = true;
            toast('질문 미응답 · 웅성임 +8');
          } else {
            $('question-time').textContent = `${(state.questionDeadline - state.elapsed).toFixed(1)}초 · 클릭하여 답변`;
          }
        }
        if (!state.questionOpen && state.questionIndex < questions.length && state.elapsed >= questions[state.questionIndex][0] && state.elapsed < duration) openQuestion();
      }
      if (state.playMode === 'endless' && state.endlessPhase >= 2 && !state.windowOpen && state.elapsed >= state.nextWindowAt) openStrayWindow();
      if (state.playMode === 'endless' && state.endlessPhase >= 3 && !state.questionOpen && state.elapsed >= state.nextQuestionAt) openProfessorQuestion();
      if (state.hold && state.elapsed + .000001 >= state.hold.endAt) finishHold();
      while (state.rumor < 100 && !state.hold && hasNextSlide() && state.elapsed + 0.000001 >= state.deadline + hitWindow) {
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
      if (state.playMode === 'endless' && state.questionOpen) {
        state.questionAge += dt * state.speed;
        const question = `교수님: ${$('professor-question-text').textContent}`;
        if (state.questionAge >= 1 && !state.seen.includes(question)) state.seen.push(question);
      }
      const noticeGain = Math.min(10 * dt * state.speed,riskExposureSeconds * 3);
      const windowGain = state.windowOpen ? 4 * dt * state.speed : 0;
      const questionGain = state.playMode === 'endless' && state.questionOpen ? 2.5 * dt * state.speed : 0;
      if (state.rumor < 100 && noticeGain + windowGain + questionGain > 0) {
        if (noticeGain > 0 || windowGain > 0) {
          showMistakeFeedback('upper',noticeGain > 0 && windowGain > 0 ? '알림이랑 다른 창을 빨리 닫아!' : noticeGain > 0 ? '위험한 알림이 보이고 있어!' : '다른 창이 보이고 있어!');
        }
        state.rumor = Math.min(100,state.rumor + noticeGain + windowGain + questionGain);
        playEffect('rumor');
      }
      if (state.rumor >= 70 && !state.reaction) $('professor').style.backgroundPosition = '66.666% 0';
      hud();
      if (state.rumor >= 100) end(true);
      else if (state.playMode === 'story' && state.elapsed >= duration) end(false);
    }
    requestAnimationFrame(tick);
  }
  $('story-btn').onclick = showDifficulty;
  for (const difficulty of DIFFICULTIES) {
    $(`difficulty-${difficulty}`).onclick = () => chooseDifficulty(difficulty);
  }
  $('difficulty-back').onclick = showTitle;
  $('endless-btn').onclick = () => start('endless');
  $('opening-next').onclick = nextOpening;
  $('opening-skip').onclick = () => {
    if (state.mode !== 'opening') return;
    if (activeScenes === endingScenes) showTitle();
    else start('story',activeScenes === openingScenes ? 1 : state.round + 1);
  };
  $('stray-window').onclick = closeStrayWindow;
  $('stray-window').onkeydown = e => {
    if (e.key === 'Enter' || e.key === ' ') {e.preventDefault();closeStrayWindow();}
  };
  $('stray-close').onclick = closeStrayWindow;
  $('question-bubble').onclick = closeQuestion;
  $('professor-question').onclick = closeProfessorQuestion;
  for (const direction of Object.keys(directionSigns)) {
    const button = $(`key-${direction}`);
    button.onpointerdown = e => {
      if (state.mode !== 'playing' || (e.button != null && e.button !== 0)) return;
      pointerHeld.set(e.pointerId,direction);
      e.preventDefault?.();
      button.setPointerCapture?.(e.pointerId);
      slideKey(direction);
    };
    button.onpointerup = button.onpointercancel = button.onlostpointercapture = e => {
      if (pointerHeld.delete(e.pointerId)) releaseHold(direction);
    };
    button.onclick = e => {if (!e || e.detail === 0) slideKey(direction);};
  }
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
    const activation = e.key === 'Enter' || e.key === ' ' || e.code === 'Space';
    if (state.mode === 'difficulty') {
      if (e.key === 'Escape') showTitle();
      return;
    }
    if (state.mode === 'opening') {
      if (activation || e.key === 'ArrowRight') {
        e.preventDefault();
        if (e.repeat) return;
        if (activation && e.target === $('opening-skip')) $('opening-skip').onclick();
        else nextOpening();
      }
      else if (e.key === 'Escape') showTitle();
      return;
    }
    if (e.key === 'Escape') {
      if (!e.repeat) pause();
      return;
    }
    if (state.mode !== 'playing') return;
    const key = e.key?.length === 1 ? e.key.toLowerCase() : e.key;
    let direction = Object.hasOwn(DIRECTION_KEYS,key) ? DIRECTION_KEYS[key] : null;
    if (activation) {
      direction = Object.keys(directionSigns).find(value => e.target === $(`key-${value}`));
    }
    if (direction) {
      e.preventDefault();
      if (e.repeat) return;
      heldKeys.set(e.code || key,direction);
      slideKey(direction);
    }
    if (location.search.includes('debug=1')) {
      if (e.key.toLowerCase() === 'f' && !e.repeat) {state.speed = state.speed === 1 ? 2 : 1; toast(`${state.speed}배속`);}
      if (e.key === '1') addNotice('뒷담방','교수님 오늘도 늦음ㅋㅋ',true);
      if (e.key.toLowerCase() === 't') state.elapsed = state.playMode === 'endless' ? state.elapsed + 15 : Math.min(duration,state.elapsed + 15);
    }
  });
  document.addEventListener('keyup',e => {
    const key = e.code || (e.key?.length === 1 ? e.key.toLowerCase() : e.key);
    const direction = heldKeys.get(key);
    if (!direction) return;
    e.preventDefault();
    heldKeys.delete(key);
    releaseHold(direction);
  });
  document.addEventListener('visibilitychange',() => {
    if (!document.hidden) return;
    heldKeys.clear();
    pointerHeld.clear();
    if (state.mode === 'playing') pause();
  });
  if (location.search.includes('debug=1')) $('debug').hidden = false;
  hud(); requestAnimationFrame(tick);
})();
