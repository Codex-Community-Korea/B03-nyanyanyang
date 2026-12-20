globalThis.ROUND_DATA = [
  {
    id: 1,
    name: '학교',
    audience: '교수님과 수강생',
    setting: '조별과제 발표',
    durationMs: 45000,
    failureSpeaker: '교수님',
    failureLine: '잠깐, 방금 그거 뭐죠?',
    slides: [
      { title: '공강 시간, 다들 뭐 할까?', body: '안녕하세요, 3조입니다. 저희 과 학생 50명에게 공강 때 뭘 하는지 물어봤습니다.', cueAtMs: 9000 },
      { title: '한 시간 비면 어디로 갈까?', body: '한 시간 공강에는 32명이 밥을 먹거나 카페에 간다고 했습니다. 두 번 세어 봤습니다.', cueAtMs: 20000 },
      { title: '두 시간 비면 달라지는 답', body: '공강이 두 시간이면 도서관에서 과제한다는 답이 8명에서 27명으로 늘었습니다. 왜 그럴까요?', cueAtMs: 32000 },
      { title: '강의실 옆에 쉴 곳을', body: '“밥 먹고 올라오면 바로 수업이에요.” 그래서 강의실 옆에 밥 먹고 쉴 곳을 제안합니다. 질문 받겠습니다.', cueAtMs: null }
    ],
    hazards: [
      { id: 'school-1', kind: 'notification', text: '야 교수 오늘도 늦음ㅋㅋ', spawnAtMs: 3000, visibleMs: 4000, dangerousFor: [1] },
      { id: 'school-2', kind: 'notification', text: '학교 공지: 도서관 운영 시간 변경', spawnAtMs: 8000, visibleMs: 4000, dangerousFor: [] },
      { id: 'school-3', kind: 'notification', text: '조별방: 근데 저 숫자 누가 지어냄?', spawnAtMs: 14000, visibleMs: 4000, dangerousFor: [1] },
      { id: 'school-4', kind: 'notification', text: '학사팀: 과제 제출 완료', spawnAtMs: 20000, visibleMs: 4000, dangerousFor: [] },
      { id: 'school-5', kind: 'notification', text: '주간 보고 수정본 먼저 공유해요', spawnAtMs: 26000, visibleMs: 4000, dangerousFor: [1] },
      { id: 'school-6', kind: 'notification', text: '과대표: 강의실에 우산 두고 간 분?', spawnAtMs: 31000, visibleMs: 4000, dangerousFor: [] },
      { id: 'school-7', kind: 'notification', text: '조별방: 질문 받기 전에 끝내자', spawnAtMs: 38000, visibleMs: 4000, dangerousFor: [1] }
    ]
  },
  {
    id: 2,
    name: '회사',
    audience: '팀장님과 상무님',
    setting: '신입 첫 주간 보고 화상회의',
    durationMs: 60000,
    failureSpeaker: '팀장님',
    failureLine: 'OO씨, 그 탭 뭐예요?',
    slides: [
      { title: '신입의 첫 주간 보고', body: '안녕하세요. 입사 첫 주에 제가 제일 오래 찾아다닌 건 운송장 번호였습니다.', cueAtMs: 10000 },
      { title: '배송 문의 60건 중 42건', body: '“운송장 번호가 어디 있죠?” 이번 주에만 마흔두 번 들어온 질문입니다. 어디에 숨었을까요?', cueAtMs: 22000 },
      { title: '세 번 눌러야 보이는 번호', body: '주문 내역, 상세 보기, 배송 조회. 이렇게 세 번을 눌러야 나옵니다. 저는 두 번째 화면에서 한참 헤맸습니다.', cueAtMs: 35000 },
      { title: '주문 내역에서 바로 복사', body: '그래서 상품명 바로 밑에 번호를 넣어 봤습니다. 옆에 있는 복사 버튼까지 한 화면에 보입니다.', cueAtMs: 48000 },
      { title: '다음 주 일정', body: '다음 주엔 고객 다섯 분께 두 화면을 보여 드리고, 번호를 찾는 시간을 비교하겠습니다. 감사합니다.', cueAtMs: null }
    ],
    hazards: [
      { id: 'office-1', kind: 'tab', text: '사람인 - 이직 준비', spawnAtMs: 3000, visibleMs: 4500, dangerousFor: [2] },
      { id: 'office-2', kind: 'notification', text: '팀장님: 보고서 확인했습니다', spawnAtMs: 7000, visibleMs: 4000, dangerousFor: [] },
      { id: 'office-3', kind: 'notification', text: '친구: 퇴사 계획은 잘돼 감?', spawnAtMs: 14000, visibleMs: 4000, dangerousFor: [2] },
      { id: 'office-4', kind: 'tab', text: '프로젝트 일정표', spawnAtMs: 16000, visibleMs: 4000, dangerousFor: [] },
      { id: 'office-5', kind: 'tab', text: '팀장님 몰래 부업하는 법', spawnAtMs: 21000, visibleMs: 4500, dangerousFor: [2] },
      { id: 'office-6', kind: 'notification', text: '주간 보고 수정본 먼저 공유해요', spawnAtMs: 28000, visibleMs: 4000, dangerousFor: [1] },
      { id: 'office-7', kind: 'tab', text: '회의 중 몰래 게임하는 법', spawnAtMs: 30000, visibleMs: 4500, dangerousFor: [2] },
      { id: 'office-8', kind: 'tab', text: '배송 조회 화면 시안', spawnAtMs: 39000, visibleMs: 5000, dangerousFor: [] },
      { id: 'office-9', kind: 'notification', text: '동기: 상무님 또 라떼 얘기 시작함', spawnAtMs: 42000, visibleMs: 4000, dangerousFor: [2] },
      { id: 'office-10', kind: 'notification', text: '디자인팀: 시안 전달드렸습니다', spawnAtMs: 49000, visibleMs: 4000, dangerousFor: [] },
      { id: 'office-11', kind: 'tab', text: '면접 일정 확인 - 채용 포털', spawnAtMs: 54000, visibleMs: 4500, dangerousFor: [2] }
    ]
  },
  {
    id: 3,
    name: '명절 거실 TV',
    audience: '할머니와 친척들',
    setting: '가족 여행 사진 소개',
    durationMs: 75000,
    failureSpeaker: '할머니',
    failureLine: '얘, 방금 그 사람 누구니?',
    slides: [
      { title: '우리 가족 강릉 여행', body: '할머니, TV 잘 보여요? 새벽 다섯 시에 제일 먼저 차에 타신 분, 우리 할머니예요.', cueAtMs: 10000 },
      { title: '사라진 호두과자 한 봉지', body: '아빠가 휴게소에서 호두과자 사 오셨죠? 삼촌이 저한테 질문 하나 하시는 사이에 한 봉지가 다 비었어요.', cueAtMs: 23000 },
      { title: '발만 담근다던 삼촌', body: '삼촌, 아까 그 질문은 제가 나중에 답할게요. 일단 여기 보세요. 바지 색이 달라진 데까지 파도가 온 거예요.', cueAtMs: 37000 },
      { title: '강릉 중앙시장 닭강정', body: '큰이모가 한 시간이나 줄 서서 사 오신 닭강정이에요. 큰이모, 저희 먹으라고 제일 큰 걸로 사 오셨죠?', cueAtMs: 51000 },
      { title: '할머니가 찍은 일출', body: '이건 다들 자는 사이에 할머니가 찍으셨어요. 가족 단톡방에 사진이랑 같이 딱 세 글자 보내셨잖아요. “일어나.”', cueAtMs: 65000 },
      { title: '열 번째 단체 사진', body: '드디어 다 눈 떴다! 엄마, 이거 한 장만 보낼게. 딱 한 장만.', cueAtMs: null }
    ],
    hazards: [
      { id: 'family-1', kind: 'file', text: '전남친_사진모음', spawnAtMs: 4000, visibleMs: 3800, dangerousFor: [3] },
      { id: 'family-2', kind: 'notification', text: '주간 보고 수정본 먼저 공유해요', spawnAtMs: 7000, visibleMs: 4000, dangerousFor: [1] },
      { id: 'family-3', kind: 'notification', text: '삼촌 또 결혼 얘기함', spawnAtMs: 14000, visibleMs: 3800, dangerousFor: [3] },
      { id: 'family-4', kind: 'tab', text: '가족 여행 숙소 예약', spawnAtMs: 16000, visibleMs: 5000, dangerousFor: [] },
      { id: 'family-5', kind: 'file', text: '여행_사진.zip', spawnAtMs: 22000, visibleMs: 6000, dangerousFor: [] },
      { id: 'family-6', kind: 'tab', text: '명절 잔소리 피하는 법', spawnAtMs: 26000, visibleMs: 3800, dangerousFor: [3] },
      { id: 'family-7', kind: 'notification', text: '회사 메신저: 주간 업무 확인', spawnAtMs: 32000, visibleMs: 4000, dangerousFor: [] },
      { id: 'family-8', kind: 'file', text: '친척_뒷담화.txt', spawnAtMs: 35000, visibleMs: 3800, dangerousFor: [3] },
      { id: 'family-9', kind: 'tab', text: '강릉 중앙시장 지도', spawnAtMs: 39000, visibleMs: 5000, dangerousFor: [] },
      { id: 'family-10', kind: 'notification', text: '사촌: 큰이모 용돈 너무 짜다', spawnAtMs: 45000, visibleMs: 3800, dangerousFor: [3] },
      { id: 'family-11', kind: 'tab', text: '명절에 일찍 집에 가는 핑계', spawnAtMs: 48000, visibleMs: 3800, dangerousFor: [3] },
      { id: 'family-12', kind: 'file', text: '일출.jpg', spawnAtMs: 55000, visibleMs: 6000, dangerousFor: [] },
      { id: 'family-13', kind: 'notification', text: '엄마: 단체 사진도 보내줘', spawnAtMs: 62000, visibleMs: 4000, dangerousFor: [] },
      { id: 'family-14', kind: 'file', text: '비밀연애_100일', spawnAtMs: 68000, visibleMs: 3800, dangerousFor: [3] }
    ]
  }
];
