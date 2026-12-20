const fs = require('fs');
const vm = require('vm');
const path = require('path');
const elements = new Map(), listeners = {};
const makeElement = () => {
  const classes = new Set();
  return {
    style:{},dataset:{},hidden:false,textContent:'',children:[],
    classList:{
      add(...names){for (const name of names) classes.add(name);},
      remove(...names){for (const name of names) classes.delete(name);},
      toggle(name,enabled){if (enabled) classes.add(name); else classes.delete(name);},
      contains(name){return classes.has(name);}
    },
    append(...items){this.children.push(...items)},prepend(...items){this.children.unshift(...items)},
    replaceChildren(){this.children=[]},remove(){},setAttribute(){}
  };
};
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
el('story-btn').onclick();el('difficulty-normal').onclick();el('opening-skip').onclick();
addRisk();
for(let i=1;i<=10;i++)frame(i*100);
if(Number(el('suspicion-number').textContent)!==0)throw new Error('알림이 뜨자마자 웅성임이 올랐습니다.');
if(!el('upper-feedback').hidden || el('desktop').classList.contains('fx-miss') || el('room').classList.contains('reaction-miss'))throw new Error('발견 지연 중 상단 경고가 표시됐습니다.');
el('notifications').children[0].onclick();
for(let i=11;i<=30;i++)frame(i*100);
if(Number(el('suspicion-number').textContent)!==0)throw new Error('1.5초 안에 닫은 알림이 웅성임을 올렸습니다.');
addRisk();
for(let i=31;i<=44;i++)frame(i*100);
const warning = el('notifications').children[0].children[1].textContent;
if(Number(el('suspicion-number').textContent)!==0||!warning.startsWith('발견까지'))throw new Error(`발견 지연 표시 실패: ${warning}`);
const arrows = {'←':'left','↓':'down','↑':'up','→':'right'};
for(let i=45;i<=49;i++) {
  frame(i*100);
  const note = el('rhythm-note-0');
  if (note.style.display === 'grid' && Math.abs(parseFloat(note.style.top) - 78) <= 5) {
    el(`key-${arrows[note.textContent]}`).onclick();
  }
}
const exposed = el('notifications').children[0].children[1].textContent;
const gauge = Number(el('suspicion-number').textContent);
if(gauge<=0||gauge>=2||exposed!=='노출 중')throw new Error(JSON.stringify({gauge,exposed}));
if(el('upper-feedback').hidden || !el('upper-feedback-text').textContent.includes('위험한 알림') ||
    !el('desktop').classList.contains('fx-miss') || !el('room').classList.contains('reaction-miss') ||
    el('rhythm-console').classList.contains('fx-miss') || !el('lower-feedback').hidden ||
    el('professor').style.backgroundPosition !== '66.666% 0' || el('seoyeon').style.backgroundPosition !== '66.666% 0') {
  throw new Error('알림 노출 반응이 상단에 표시되지 않았습니다.');
}
const clicked = new Set();
for(let i=50;i<=66;i++) {
  for (const item of el('notifications').children) {
    if (item.className === 'notice risk' && !clicked.has(item)) {
      clicked.add(item);
      item.onclick();
    }
  }
  frame(i*100);
}
if(!el('upper-feedback').hidden || el('desktop').classList.contains('fx-miss') || el('room').classList.contains('reaction-miss'))throw new Error('알림 노출 반응이 끝나지 않았습니다.');
addRisk();
for(let i=67;i<=105;i++)frame(i*100);
if(el('upper-feedback').hidden || el('lower-feedback').hidden || !el('desktop').classList.contains('fx-miss') ||
    !el('rhythm-console').classList.contains('fx-miss') || !el('room').classList.contains('reaction-miss')) {
  throw new Error('상하단 실수가 겹칠 때 공통 경고 및 양쪽 말풍선 표시 실패');
}
for(let i=106;i<=122;i++) {
  for(const item of el('notifications').children) {
    if(item.className === 'notice risk' && !clicked.has(item)) {clicked.add(item);item.onclick();}
  }
  frame(i*100);
  if(i===115 && (!el('lower-feedback').hidden || !el('room').classList.contains('reaction-miss')))throw new Error('하단 경고 종료 시 상단 경고 유지 실패');
}
if(el('room').classList.contains('reaction-miss') || el('desktop').classList.contains('fx-miss') || el('rhythm-console').classList.contains('fx-miss'))throw new Error('동시 경고 종료 후 효과 초기화 실패');
console.log(JSON.stringify({earlyDismissGauge:0,warning,exposed,gauge}));
