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
for(let i=1;i<=1900;i++){
  frame(i*100);
  for(const item of elements.get('notifications').children){
    if(item.onclick&&!clicked.has(item)){clicked.add(item);item.onclick()}
  }
  if(elements.get('mic-state').textContent.includes('꺼짐'))elements.get('mic').onclick();
  if(elements.get('cable-state').textContent.includes('빠짐'))elements.get('cable').onclick();
}
const time=elements.get('time').textContent;
const count=elements.get('slide-count').textContent;
const mode=elements.get('mode-label').textContent;
const titleHidden=elements.get('title-screen').hidden;
if(time!=='03:10'||!count.endsWith('/ ∞')||mode!=='무한 모드 · 기록 도전'||!titleHidden){
  throw new Error(JSON.stringify({time,count,mode,titleHidden}));
}
console.log(JSON.stringify({time,count,mode,titleHidden}));
elements.get('story-btn').onclick();
if (!elements.get('opening-line').textContent.includes('새 학기')) throw new Error('스토리 오프닝 진입 실패');
elements.get('opening-skip').onclick();
for(let i=1901;i<=3702;i++){
  frame(i*100);
  for(const item of elements.get('notifications').children){
    if(item.onclick&&!clicked.has(item)){clicked.add(item);item.onclick()}
  }
  if(elements.get('mic-state').textContent.includes('꺼짐'))elements.get('mic').onclick();
  if(elements.get('cable-state').textContent.includes('빠짐'))elements.get('cable').onclick();
}
const resultTitle=elements.get('modal').children[1]?.textContent;
if(elements.get('overlay').hidden||!resultTitle?.startsWith('등급 ')){
  throw new Error(JSON.stringify({overlayHidden:elements.get('overlay').hidden,resultTitle}));
}
console.log(JSON.stringify({storyResult:resultTitle}));
elements.get('modal').children[4].onclick();
if(elements.get('title-screen').hidden||!elements.get('overlay').hidden){
  throw new Error('타이틀로 돌아가기 실패');
}
console.log('타이틀로 돌아가기 확인');
