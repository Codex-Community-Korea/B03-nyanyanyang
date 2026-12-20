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
      { title: '공강 시간, 다들 뭐 할까?', body: '우리 과 학생 50명에게 공강을 어떻게 보내는지 물었습니다.', cueAtMs: 9000 },
      { title: '한 시간 공강에는', body: '50명 중 32명이 친구와 밥을 먹거나 카페에 간다고 답했습니다.', cueAtMs: 20000 },
      { title: '두 시간 이상 비면', body: '도서관에서 과제를 한다는 응답이 8명에서 27명으로 늘었습니다.', cueAtMs: 32000 },
      { title: '짧은 공강에도 쉴 곳을', body: '강의실 근처에 간단히 식사하며 쉴 수 있는 공간을 제안합니다.', cueAtMs: null }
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
      { title: '고객 문의 주간 보고', body: '이번 주에는 배송 문의가 반복되는 이유를 살펴봤습니다.', cueAtMs: 10000 },
      { title: '가장 많았던 질문', body: '배송 문의 60건 중 42건은 운송장 번호를 어디서 보는지 묻는 내용이었습니다.', cueAtMs: 22000 },
      { title: '세 번 눌러야 보이는 번호', body: '주문 내역에서 상세 보기와 배송 조회를 차례로 눌러야 했습니다.', cueAtMs: 35000 },
      { title: '주문 내역에서 바로 조회', body: '상품명 아래에 운송장 번호와 복사 버튼을 넣은 시안을 만들었습니다.', cueAtMs: 48000 },
      { title: '다음 주 확인할 항목', body: '고객 다섯 분께 시안을 보여 드리고 번호를 찾는 시간을 재겠습니다.', cueAtMs: null }
    ],
    hazards: [
      { id: 'office-1', kind: 'tab', text: '사람인 - 이직 준비', spawnAtMs: 3000, visibleMs: 5000, dangerousFor: [2] },
      { id: 'office-2', kind: 'notification', text: '팀장님: 보고서 확인했습니다', spawnAtMs: 7000, visibleMs: 4000, dangerousFor: [] },
      { id: 'office-3', kind: 'notification', text: '친구: 퇴사 계획은 잘돼 감?', spawnAtMs: 14000, visibleMs: 4000, dangerousFor: [2] },
      { id: 'office-4', kind: 'tab', text: '프로젝트 일정표', spawnAtMs: 16000, visibleMs: 4000, dangerousFor: [] },
      { id: 'office-5', kind: 'tab', text: '입사 첫 주 연차 써도 되나요', spawnAtMs: 21000, visibleMs: 5000, dangerousFor: [2] },
      { id: 'office-6', kind: 'notification', text: '주간 보고 수정본 먼저 공유해요', spawnAtMs: 28000, visibleMs: 4000, dangerousFor: [1] },
      { id: 'office-7', kind: 'tab', text: '회의 중 몰래 게임하는 법', spawnAtMs: 30000, visibleMs: 5000, dangerousFor: [2] },
      { id: 'office-8', kind: 'tab', text: '배송 조회 화면 시안', spawnAtMs: 39000, visibleMs: 5000, dangerousFor: [] },
      { id: 'office-9', kind: 'notification', text: '동기: 상무님 또 라떼 얘기 시작함', spawnAtMs: 42000, visibleMs: 4000, dangerousFor: [2] },
      { id: 'office-10', kind: 'notification', text: '디자인팀: 시안 전달드렸습니다', spawnAtMs: 49000, visibleMs: 4000, dangerousFor: [] },
      { id: 'office-11', kind: 'tab', text: '면접 일정 확인 - 채용 포털', spawnAtMs: 54000, visibleMs: 5000, dangerousFor: [2] }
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
      { title: '우리 가족 강릉 여행', body: '첫 사진은 새벽 다섯 시에 제일 먼저 차에 타신 할머니예요.', cueAtMs: 10000 },
      { title: '휴게소에서 생긴 일', body: '아빠가 사 온 호두과자 한 봉지가 사진 찍는 사이에 다 비었어요.', cueAtMs: 23000 },
      { title: '바다에 발만 담그려다가', body: '파도가 치는 바람에 삼촌은 바지까지 다 젖었죠.', cueAtMs: 37000 },
      { title: '시장에서 사 온 저녁', body: '이모가 줄 서서 사 온 닭강정을 숙소에서 다 같이 나눠 먹었어요.', cueAtMs: 51000 },
      { title: '할머니가 찍은 일출', body: '다들 자는 동안 혼자 바닷가에 나가서 찍으신 사진이에요.', cueAtMs: 65000 },
      { title: '마지막으로 다 같이', body: '열 번 만에 드디어 모두 눈을 뜬 사진이 나왔어요!', cueAtMs: null }
    ],
    hazards: [
      { id: 'family-1', kind: 'file', text: '전남친_사진모음', spawnAtMs: 4000, visibleMs: 6000, dangerousFor: [3] },
      { id: 'family-2', kind: 'notification', text: '주간 보고 수정본 먼저 공유해요', spawnAtMs: 7000, visibleMs: 4000, dangerousFor: [1] },
      { id: 'family-3', kind: 'notification', text: '삼촌 또 결혼 얘기함', spawnAtMs: 14000, visibleMs: 4000, dangerousFor: [3] },
      { id: 'family-4', kind: 'tab', text: '가족 여행 숙소 예약', spawnAtMs: 16000, visibleMs: 5000, dangerousFor: [] },
      { id: 'family-5', kind: 'file', text: '여행_사진.zip', spawnAtMs: 22000, visibleMs: 6000, dangerousFor: [] },
      { id: 'family-6', kind: 'tab', text: '명절 잔소리 피하는 법', spawnAtMs: 26000, visibleMs: 5000, dangerousFor: [3] },
      { id: 'family-7', kind: 'notification', text: '회사 메신저: 주간 업무 확인', spawnAtMs: 32000, visibleMs: 4000, dangerousFor: [] },
      { id: 'family-8', kind: 'file', text: '친척_뒷담화.txt', spawnAtMs: 35000, visibleMs: 6000, dangerousFor: [3] },
      { id: 'family-9', kind: 'tab', text: '강릉 중앙시장 지도', spawnAtMs: 39000, visibleMs: 5000, dangerousFor: [] },
      { id: 'family-10', kind: 'notification', text: '사촌: 큰이모 용돈 너무 짜다', spawnAtMs: 45000, visibleMs: 4500, dangerousFor: [3] },
      { id: 'family-11', kind: 'tab', text: '명절에 일찍 집에 가는 핑계', spawnAtMs: 48000, visibleMs: 5000, dangerousFor: [3] },
      { id: 'family-12', kind: 'file', text: '일출.jpg', spawnAtMs: 55000, visibleMs: 6000, dangerousFor: [] },
      { id: 'family-13', kind: 'notification', text: '엄마: 단체 사진도 보내줘', spawnAtMs: 62000, visibleMs: 4000, dangerousFor: [] },
      { id: 'family-14', kind: 'file', text: '비밀연애_100일', spawnAtMs: 68000, visibleMs: 6000, dangerousFor: [3] }
    ]
  }
];
