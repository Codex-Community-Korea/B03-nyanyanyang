const assert = require('node:assert/strict');
const fs = require('fs');
const vm = require('vm');
const path = require('path');
const elements = new Map();
const listeners = {};
const makeElement = () => ({
  style: {}, dataset: {}, hidden: false, textContent: '', children: [],
  classList: {add(){}, remove(){}, toggle(){}, contains(){return false}},
  append(...items){this.children.push(...items);}, prepend(...items){this.children.unshift(...items);},
  replaceChildren(){this.children=[];}, remove(){}, setAttribute(){}
});
const document = {
  getElementById(id){if(!elements.has(id)) elements.set(id,makeElement());return elements.get(id);},
  createElement: makeElement, querySelector(){return null;},
  addEventListener(name,callback){listeners[name]=callback;}
};
let frame;
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../game.js'),'utf8'),{
  document,location:{search:''},requestAnimationFrame(callback){frame=callback;},
  setTimeout(){return 1;},clearTimeout(){}
});
const el = id => elements.get(id);
const clicked = new Set();
const arrows = {'←':'left','↓':'down','↑':'up','→':'right'};
let clock = 0;
let heldButton = null;
function advanceFrame({dismiss=true,hit=true,window=true}={}) {
  frame(clock += 100);
  if (!el('overlay').hidden) return;
  if (heldButton && !el('rhythm-note-0').className.includes('holding')) {heldButton.onpointerup({pointerId:1});heldButton=null;}
  if (dismiss) for (const item of el('notifications').children) {
    if (item.className === 'notice risk' && !clicked.has(item)) {clicked.add(item);item.onclick();}
  }
  if (window && !el('stray-window').hidden) el('stray-close').onclick();
  const note = el('rhythm-note-0');
  if (hit && !heldButton && note.style.display === 'grid' && Math.abs(parseFloat(note.style.top)-78) <= 5) {
    const button = el(`key-${arrows[note.textContent]}`);
    if (note.className.includes('long')) {heldButton=button;button.onpointerdown({preventDefault(){},pointerId:1});}
    else button.onclick();
  }
}
function finishRound() {
  for (let i=0;i<1205 && el('overlay').hidden;i++) advanceFrame();
  assert.match(el('modal').children[0].textContent,/발표 완료/);
  assert.equal(el('time').textContent,'00:00');
}
function nextRound() {
  el('modal').children[3].onclick();
  assert.equal(el('opening-screen').hidden,false);
  el('opening-skip').onclick();
}
el('story-btn').onclick();el('difficulty-normal').onclick();
el('opening-skip').onclick();
finishRound();
nextRound();
finishRound();
nextRound();
assert.equal(el('mode-label').textContent,'스토리 모드 · Normal · 세 번째 발표');
assert.equal(el('slide-count').textContent,'1 / 46');
assert.equal(el('tempo-display').textContent,'3.1s BEAT');
assert.equal(el('slide-stat').textContent,'6.1');
assert.equal(el('question-bubble').hidden,true);
assert.equal(el('window-control').hidden,false);
assert.equal(el('question-control').hidden,false);

// 이전 발표에서 배운 창 조작은 유지되고 X를 누를 때만 닫힌다.
const round3Windows=new Set();
for(let i=0;i<100 && el('stray-window').hidden;i++) advanceFrame({window:false});
assert.equal(el('stray-window').hidden,false);
round3Windows.add(el('stray-detail').textContent);
const beforeWindow=Number(el('suspicion-number').textContent);
for(let i=0;i<10;i++) advanceFrame({window:false});
assert.equal(el('stray-window').hidden,false);
assert.ok(Number(el('suspicion-number').textContent)>beforeWindow);
el('stray-close').onclick();
assert.equal(el('stray-window').hidden,true);

// 질문의 기한은 일시정지 중에 흐르지 않고 중복 클릭은 무시된다.
for(let i=0;i<170 && el('question-bubble').hidden;i++) advanceFrame();
assert.equal(el('question-bubble').hidden,false);
const firstQuestion=el('question-text').textContent;
const questionTime=el('question-time').textContent;
el('pause-btn').onclick();
for(let i=0;i<60;i++) advanceFrame();
assert.equal(el('question-time').textContent,questionTime);
el('question-bubble').onclick();
assert.equal(el('question-bubble').hidden,false);
el('pause-btn').onclick();
const safe=el('notifications').children.find(item=>item.className==='notice safe'&&!clicked.has(item));
assert.ok(safe);
safe.onclick();
assert.equal(el('question-text').textContent,firstQuestion);
el('question-bubble').onclick();
assert.equal(el('question-bubble').hidden,true);
assert.match(el('toast').textContent,/중복 8건/);
el('question-bubble').onclick();

// 두 번째 질문만 미응답 처리하고 나머지는 즉시 답변한다.
const seenQuestions = new Set([firstQuestion]);
let secondQuestion='';
let expired=false;
let beforeExpiry=0;
for(let i=0;i<1205 && el('overlay').hidden;i++) {
  advanceFrame({window:false});
  if (!el('stray-window').hidden) {
    round3Windows.add(el('stray-detail').textContent);
    el('stray-close').onclick();
  }
  if (!el('question-bubble').hidden) {
    const question=el('question-text').textContent;
    if (!seenQuestions.has(question)) {
      seenQuestions.add(question);
      if (!secondQuestion) {secondQuestion=question;beforeExpiry=Number(el('suspicion-number').textContent);}
    }
    if (question!==secondQuestion) el('question-bubble').onclick();
  } else if (secondQuestion && !expired) {
    const afterExpiry=Number(el('suspicion-number').textContent);
    assert.ok(afterExpiry>=beforeExpiry+8);
    expired=true;
  }
}
assert.equal(seenQuestions.size,5);
assert.equal(round3Windows.size,6);
assert.equal(expired,true);
assert.match(el('modal').children[0].textContent,/ROUND 03 · 발표 완료/);
const thirdReport = el('modal').children[2];
const thirdRows = Object.fromEntries(thirdReport.children[0].children[1].children.map(row => row.children.map(cell => cell.textContent)));
assert.equal(el('modal').className,'modal report-card');
assert.equal(thirdRows['질문 미응답'],'1회');
assert.match(thirdRows['총점'],/^\d+ \/ 100점$/);
assert.ok(['최고 콤보','PERFECT','GOOD','MISS','웅성임','안전 알림 오처리'].every(label => label in thirdRows));
assert.equal(thirdReport.children[1].children[0].textContent,'들킨 문구');
assert.ok(thirdReport.children[1].children[1].children.length > 0);
assert.equal(el('slide-count').textContent,'46 / 46');
assert.equal(el('tempo-display').textContent,'2.1s BEAT');
nextRound();
assert.equal(el('mode-label').textContent,'스토리 모드 · Normal · 최종 발표');
assert.equal(el('slide-count').textContent,'1 / 51');
assert.equal(el('tempo-display').textContent,'2.9s BEAT');
assert.equal(el('window-control').hidden,false);
assert.equal(el('question-control').hidden,false);

// 최종 발표 실패 후 같은 라운드를 재시작하면 방해 요소가 초기화된다.
for(let i=0;i<1205 && el('overlay').hidden;i++) advanceFrame({dismiss:false,hit:false,window:false});
assert.match(el('modal').children[0].textContent,/ROUND 04 · 발표 중단/);
assert.equal(el('modal').children[1].textContent,'학점 F');
const failedReport = el('modal').children[2];
assert.match(failedReport.children[0].textContent,/잠시 발표를 멈추고 화면을 확인해 주세요\./);
assert.match(failedReport.children[0].textContent,/웅성임이 100이 되었습니다/);
assert.equal(el('modal').children[1].className,'report-grade report-grade-f');
assert.equal(failedReport.children[2].children[0].textContent,'들킨 문구');
el('modal').children[3].onclick();
assert.equal(el('slide-count').textContent,'1 / 51');
assert.equal(el('tempo-display').textContent,'2.9s BEAT');
assert.equal(el('suspicion-number').textContent,0);
assert.equal(el('question-bubble').hidden,true);
assert.equal(el('stray-window').hidden,true);

const finalQuestions=new Set();
const finalWindows=new Set();
for(let i=0;i<1205 && el('overlay').hidden;i++) {
  advanceFrame({window:false});
  if (!el('question-bubble').hidden) {
    finalQuestions.add(el('question-text').textContent);
    el('question-bubble').onclick();
  }
  if (!el('stray-window').hidden) {
    finalWindows.add(el('stray-detail').textContent);
    el('stray-close').onclick();
  }
}
assert.equal(finalQuestions.size,6);
assert.equal(finalWindows.size,7);
assert.equal(el('slide-count').textContent,'51 / 51');
assert.equal(el('tempo-display').textContent,'1.8s BEAT');
assert.match(el('modal').children[0].textContent,/ROUND 04 · 발표 완료/);
const finalRows = Object.fromEntries(el('modal').children[2].children[0].children[1].children.map(row => row.children.map(cell => cell.textContent)));
assert.equal(finalRows['질문 미응답'],'0회');
assert.equal(el('modal').children[3].textContent,'엔딩 보기 ▶');
const grade=el('modal').children[1].textContent;
el('modal').children[3].onclick();
assert.equal(el('opening-screen').hidden,false);
for(let i=0;i<8;i++)el('opening-next').onclick();
assert.match(el('opening-line').textContent,/기말 보고서/);
el('opening-next').onclick();
assert.equal(el('title-screen').hidden,false);
console.log(JSON.stringify({round3Questions:seenQuestions.size,round3Windows:round3Windows.size,round4Questions:finalQuestions.size,round4Windows:finalWindows.size,grade,ending:true}));
