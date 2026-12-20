const fs = require('fs');
const vm = require('vm');
const path = require('path');
const elements = new Map();
const listeners = {};
const makeElement = () => ({
  style:{},dataset:{},hidden:false,textContent:'',children:[],
  classList:{add(){},remove(){},toggle(){},contains(){return false}},
  append(...items){this.children.push(...items)},prepend(...items){this.children.unshift(...items)},
  replaceChildren(){this.children=[]},remove(){},setAttribute(){}
});
const document = {
  getElementById(id){if(!elements.has(id))elements.set(id,makeElement());return elements.get(id)},
  createElement:makeElement,querySelector(){return null},
  addEventListener(name,callback){listeners[name]=callback}
};
let frame;
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../game.js'),'utf8'),{
  document,location:{search:''},requestAnimationFrame(callback){frame=callback},
  setTimeout(){return 1},clearTimeout(){}
});
const el = id => elements.get(id);
const clicked = new Set();
const arrows = {'←':'left','↓':'down','↑':'up','→':'right'};
function closeNotices(){for(const item of el('notifications').children)if(item.className==='notice risk'&&item.onclick&&!clicked.has(item)){clicked.add(item);item.onclick()}}
let heldButton = null;
function hitNote() {
  const note = el('rhythm-note-0');
  if (heldButton && !note.className.includes('holding')) {
    heldButton.onpointerup({pointerId:1});
    heldButton = null;
  }
  if (!heldButton && note.style.display === 'grid' && Math.abs(parseFloat(note.style.top) - 78) <= 2) {
    const button = el("key-" + arrows[note.textContent]);
    if (note.className.includes('long')) {
      heldButton = button;
      button.onpointerdown({preventDefault(){},pointerId:1});
    } else button.onclick();
  }
}
el('story-btn').onclick();el('difficulty-normal').onclick();
el('opening-skip').onclick();
for(let i=1;i<=1201;i++){frame(i*100);closeNotices();hitNote()}
if(el('slide-count').textContent!=='31 / 31'||!el('modal').children[1]?.textContent.startsWith('학점 ')||el('modal').children[3]?.textContent!=='다음 이야기 ▶')throw new Error('1라운드 학점/중간 스토리 진입 버튼 실패');
el('modal').children[3].onclick();
if(!el('opening-line').textContent.includes('첫 발표가 끝났다'))throw new Error('중간 스토리 시작 실패');
for(let i=0;i<9;i++)el('opening-next').onclick();
if(!el('opening-line').textContent.includes('수정한 자료'))throw new Error('중간 스토리 마지막 장면 실패');
el('opening-next').onclick();
if(el('mode-label').textContent!=='스토리 모드 · Normal · 두 번째 발표'||el('slide-count').textContent!=='1 / 41'||el('slide-stat').textContent!=='6.1'||el('tempo-display').textContent!=='3.4s BEAT')throw new Error(JSON.stringify({mode:el('mode-label').textContent,slide:el('slide-count').textContent,stat:el('slide-stat').textContent,tempo:el('tempo-display').textContent}));
for(let i=1202;i<=1235;i++){frame(i*100);closeNotices()}
listeners.keydown({key:'ArrowLeft',code:'ArrowLeft',repeat:false,preventDefault(){}});
if(el('slide-count').textContent!=='2 / 41'||!el('beat-judgement').textContent.startsWith('PERFECT'))throw new Error('2라운드 첫 3.4초 노트 판정 실패');
for(let i=1236;i<=1342;i++){frame(i*100);closeNotices();hitNote()}
if(el('stray-window').hidden||!el('stray-detail').textContent.includes('발표 안 떨리는 법'))throw new Error('다른 창 등장 실패');
const gaugeBefore=Number(el('suspicion-number').textContent);
for(let i=1343;i<=1352;i++){frame(i*100);closeNotices();hitNote()}
const gaugeAfter=Number(el('suspicion-number').textContent);
if(gaugeAfter-gaugeBefore!==4)throw new Error('다른 창 노출 게이지 판정 실패');
if(el('upper-feedback').hidden || !el('upper-feedback-text').textContent.includes('다른 창') ||
    !el('lower-feedback').hidden) throw new Error('다른 창 노출 반응 표시 실패');
el('stray-window').onclick();
if(!el('stray-window').hidden)throw new Error('다른 창 전체 클릭 닫기 실패');
for(let i=1353;i<=2403;i++){
  frame(i*100);closeNotices();hitNote();
  if(!el('stray-window').hidden)el('stray-close').onclick();
}
if(!el('modal').children[1]?.textContent.startsWith('학점 ')||el('time').textContent!=='00:00'||el('tempo-display').textContent!=='2.5s BEAT'||el('slide-count').textContent!=='41 / 41')throw new Error('2라운드 2분 종료/최종 가속/학점 실패');
console.log(JSON.stringify({round2:true,firstNote:'3.4s',windowGauge:gaugeAfter-gaugeBefore,finalTempo:el('tempo-display').textContent,grade:el('modal').children[1].textContent}));
