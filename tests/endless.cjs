const fs = require('fs');
const vm = require('vm');
const elements = new Map();
const listeners = {};
const makeElement = () => ({
  style:{}, dataset:{}, hidden:false, textContent:'', children:[],
  classList:{add(){},remove(){},toggle(){},contains(){return false}},
  append(...items){this.children.push(...items)},
  prepend(...items){this.children.unshift(...items)},
  replaceChildren(){this.children=[]},
  remove(){},setAttribute(){}
});
const document = {
  getElementById(id){if(!elements.has(id))elements.set(id,makeElement());return elements.get(id)},
  createElement:makeElement,
  querySelector(){return null},
  addEventListener(name,callback){listeners[name]=callback}
};
let frame;
vm.runInNewContext(fs.readFileSync(require('path').join(__dirname,'../game.js'),'utf8'),{
  document,location:{search:''},
  requestAnimationFrame(callback){frame=callback},
  setTimeout(){return 1},clearTimeout(){}
});
elements.get('endless-btn').onclick();
const clicked = new Set();
const arrows = {'←':'left','↓':'down','↑':'up','→':'right'};
let heldButton = null;
function hitNote() {
  const note = elements.get('rhythm-note-0');
  if (heldButton && !note.className.includes('holding')) {
    heldButton.onpointerup({pointerId:1});
    heldButton = null;
  }
  if (!heldButton && note.style.display === 'grid' && Math.abs(parseFloat(note.style.top) - 78) <= 2) {
    const button = elements.get("key-" + arrows[note.textContent]);
    if (note.className.includes('long')) {
      heldButton = button;
      button.onpointerdown({preventDefault(){},pointerId:1});
    } else button.onclick();
  }
}
let checkedSafeNotice = false;
for(let i=1;i<=1900;i++){
  frame(i*50);
  hitNote();
  if (!checkedSafeNotice) {
    const safeNotice = elements.get('notifications').children.find(item => item.className === 'notice safe');
    if (safeNotice) {
      const gaugeBefore = elements.get('suspicion-number').textContent;
      safeNotice.onclick();
      const gaugeAfter = elements.get('suspicion-number').textContent;
      const safeToast = elements.get('toast').textContent;
      if (safeToast !== '안전 알림을 닫았습니다.' || gaugeAfter !== gaugeBefore) {
        throw new Error(JSON.stringify({safeToast,gaugeBefore,gaugeAfter}));
      }
      checkedSafeNotice = true;
    }
  }
  for(const item of elements.get('notifications').children){
    if(item.className==='notice risk'&&item.onclick&&!clicked.has(item)){clicked.add(item);item.onclick()}
  }
  if(!elements.get('stray-window').hidden)elements.get('stray-close').onclick();
  if(!elements.get('professor-question').hidden)elements.get('professor-question').onclick();
}
if (!checkedSafeNotice) throw new Error('무한 모드 안전 알림 확인 실패');
const time=elements.get('time').textContent;
const count=elements.get('slide-count').textContent;
const mode=elements.get('mode-label').textContent;
const titleHidden=elements.get('title-screen').hidden;
if(time!=='03:10'||!count.endsWith('/ ∞')||mode!=='무한 모드 · 2단계 / 다른 창'||!titleHidden){
  throw new Error(JSON.stringify({time,count,mode,titleHidden}));
}
console.log(JSON.stringify({time,count,mode,titleHidden}));
elements.get('story-btn').onclick();elements.get('difficulty-normal').onclick();
if (!elements.get('opening-line').textContent.includes('새 학기')) throw new Error('스토리 오프닝 진입 실패');
elements.get('opening-skip').onclick();
for(let i=1901;i<=3102;i++){
  frame(i*100);
  hitNote();
  for(const item of elements.get('notifications').children){
    if(item.className==='notice risk'&&item.onclick&&!clicked.has(item)){clicked.add(item);item.onclick()}
  }
}
const resultTitle=elements.get('modal').children[1]?.textContent;
const storyClock=elements.get('time').textContent;
const finalTempo=elements.get('tempo-display').textContent;
if(elements.get('overlay').hidden||!resultTitle?.startsWith('학점 ')||storyClock!=='00:00'||finalTempo!=='3.2s BEAT'||elements.get('slide-count').textContent!=='31 / 31'){
  throw new Error(JSON.stringify({overlayHidden:elements.get('overlay').hidden,resultTitle,storyClock,finalTempo}));
}
console.log(JSON.stringify({storyResult:resultTitle}));
elements.get('modal').children[4].onclick();
if(elements.get('title-screen').hidden||!elements.get('overlay').hidden){
  throw new Error('타이틀로 돌아가기 실패');
}
console.log('타이틀로 돌아가기 확인');
