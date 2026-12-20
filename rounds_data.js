window.ROUNDS = [
  {
    title: '학교 발표', audience: '교수님과 수강생', duration: 45, types: ['notification'],
    subject: '대학생의 하루와 학습 습관', slides: ['연구 배경', '학습 시간 분석', '주요 발견', '결론'],
    items: [
      { type: 'notification', text: '야 교수 오늘도 늦음ㅋㅋ', risk: true },
      { type: 'notification', text: '학교 공지: 도서관 운영 시간 변경', risk: false },
      { type: 'notification', text: '조별방: 발표 대충 넘기자', risk: true },
      { type: 'notification', text: '학사팀: 과제 제출 완료', risk: false }
    ], failure: '교수님 “잠깐, 방금 그거 뭐죠?”'
  },
  {
    title: '회사 주간 보고', audience: '팀장님과 상무님', duration: 60, types: ['notification', 'tab'],
    subject: '주간 업무 진행 보고', slides: ['이번 주 목표', '진행 현황', '이슈와 대응', '다음 주 계획'],
    items: [
      { type: 'tab', text: '사람인 - 이직 준비', risk: true },
      { type: 'notification', text: '팀장님: 보고서 확인했습니다', risk: false },
      { type: 'tab', text: '프로젝트 일정표', risk: false },
      { type: 'notification', text: '친구: 퇴사 계획은 잘돼 감?', risk: true }
    ], failure: '팀장님 “OO씨, 그 탭 뭐예요?”'
  },
  {
    title: '명절 거실 TV', audience: '할머니와 친척들', duration: 75, types: ['notification', 'tab', 'file'],
    subject: '가족 여행 사진 모음', slides: ['여행 첫날', '바닷가 산책', '가족 식사', '여행 마무리'],
    items: [
      { type: 'file', text: '전남친_사진모음', risk: true },
      { type: 'notification', text: '삼촌 또 결혼 얘기함', risk: true },
      { type: 'notification', text: '회사 메신저: 주간 업무 확인', risk: false },
      { type: 'tab', text: '가족 여행 숙소 예약', risk: false },
      { type: 'file', text: '친척_연애상담.txt', risk: true },
      { type: 'file', text: '여행_사진.zip', risk: false }
    ], failure: '할머니 “얘, 방금 그 사람 누구니?”'
  }
];
