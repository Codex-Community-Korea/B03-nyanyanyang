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
  document,location:{search:'?debug=1'},requestAnimationFrame(callback){frame=callback},
  setTimeout(){return 1},clearTimeout(){}
});
const el = id => elements.get(id);
const addRisk = () => listeners.keydown({key:'1',code:'Digit1',repeat:false,preventDefault(){}});
el('story-btn').onclick();el('opening-skip').onclick();
addRisk();
for(let i=1;i<=10;i++)frame(i*100);
if(Number(el('suspicion-number').textContent)!==0)throw new Error('알림이 뜨자마자 웅성임이 올랐습니다.');
el('notifications').children[0].onclick();
for(let i=11;i<=30;i++)frame(i*100);
if(Number(el('suspicion-number').textContent)!==0)throw new Error('1.5초 안에 닫은 알림이 웅성임을 올렸습니다.');
addRisk();
for(let i=31;i<=44;i++)frame(i*100);
const warning = el('notifications').children[0].children[1].textContent;
if(Number(el('suspicion-number').textContent)!==0||!warning.startsWith('발견까지'))throw new Error(`발견 지연 표시 실패: ${warning}`);
for(let i=45;i<=49;i++)frame(i*100);
const exposed = el('notifications').children[0].children[1].textContent;
const gauge = Number(el('suspicion-number').textContent);
if(gauge<=0||gauge>=2||exposed!=='노출 중')throw new Error(JSON.stringify({gauge,exposed}));
console.log(JSON.stringify({earlyDismissGauge:0,warning,exposed,gauge}));
