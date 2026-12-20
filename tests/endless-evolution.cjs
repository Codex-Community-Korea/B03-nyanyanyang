const fs = require('fs');
const vm = require('vm');
const path = require('path');
const elements = new Map(), listeners = {};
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
el('endless-btn').onclick();
const clicked = new Set();
const arrows = {'←':'left','↓':'down','↑':'up','→':'right'};
let heldButton = null;
function hitNote() {
  const note = el('rhythm-note-0');
  if (heldButton && !note.className.includes('holding')) {
    heldButton.onpointerup({pointerId:1});
    heldButton = null;
  }
  if (!heldButton && note.style.display === 'grid' && Math.abs(parseFloat(note.style.top) - 78) <= 5) {
    const button = el("key-" + arrows[note.textContent]);
    if (note.className.includes('long')) {
      heldButton = button;
      button.onpointerdown({preventDefault(){},pointerId:1});
    } else button.onclick();
  }
}
let sawWindow = false, sawQuestion = false, bothVisible = false, gaugeBefore = 0, gaugeAfter = 0;
for(let i=1;i<=3800;i++){
  frame(i*50);
  hitNote();
  if(i===1200&&el('mode-label').textContent!=='무한 모드 · 2단계 / 다른 창')throw new Error('2분 단계 전환 실패');
  if(i===2400&&el('mode-label').textContent!=='무한 모드 · 3단계 / 교수님 질문')throw new Error('4분 단계 전환 실패');
  if(i===3600&&el('mode-label').textContent!=='무한 모드 · 4단계 / 종합 발표')throw new Error('6분 단계 전환 실패');
  for(const item of el('notifications').children)if(item.onclick&&!clicked.has(item)){clicked.add(item);item.onclick()}
  if(!el('stray-window').hidden){sawWindow=true;if(i<3600||i>3650)el('stray-close').onclick()}
  if(!el('professor-question').hidden){sawQuestion=true;if(i<3600||i>3650)el('professor-question').onclick()}
  if(i===3600)gaugeBefore=Number(el('suspicion-number').textContent);
  if(i>=3600&&i<=3650&&!el('stray-window').hidden&&!el('professor-question').hidden)bothVisible=true;
  if(i===3650){
    gaugeAfter=Number(el('suspicion-number').textContent);
    if(!el('stray-window').hidden)el('stray-close').onclick();
    if(!el('professor-question').hidden)el('professor-question').onclick();
  }
}
if(!sawWindow||!sawQuestion||!bothVisible||gaugeAfter<=gaugeBefore||el('mode-label').textContent!=='무한 모드 · 4단계 / 종합 발표'||el('time').textContent!=='06:20'||!el('overlay').hidden){
  throw new Error(JSON.stringify({sawWindow,sawQuestion,bothVisible,gaugeBefore,gaugeAfter,mode:el('mode-label').textContent,time:el('time').textContent,overlay:el('overlay').hidden}));
}
console.log(JSON.stringify({phases:'1→2→3→4',sawWindow,sawQuestion,bothVisible,gaugeGain:gaugeAfter-gaugeBefore,time:el('time').textContent}));

for(let i=3801;i<=5000&&el('overlay').hidden;i++)frame(i*50);
if(el('overlay').hidden||!el('modal').children[1].textContent.startsWith('버틴 시간 '))throw new Error('무한 모드 결과 화면 표시 실패');
const report=el('modal').children[2];
const records=Object.fromEntries(report.children[0].children[1].children.map(row=>row.children.map(cell=>cell.textContent)));
if(!['넘긴 슬라이드','최고 콤보','PERFECT','GOOD','MISS'].every(label=>label in records))throw new Error('무한 모드 기록 표 누락');
if(report.children[1].children[0].textContent!=='들킨 문구'||!report.children[1].children[1].children.length)throw new Error('무한 모드 노출 목록 누락');
el('modal').children[3].onclick();
el('pause-btn').onclick();
if(el('modal').className!=='modal'||el('modal').children[2].textContent!=='시간과 웅성임이 멈춰 있습니다.')throw new Error('일시정지 창 스타일 초기화 실패');
