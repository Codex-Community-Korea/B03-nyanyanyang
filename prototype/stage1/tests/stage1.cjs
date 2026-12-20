const fs = require('fs');
const vm = require('vm');
const elements = new Map();
const listeners = {};
const makeElement = () => ({
  style: {}, dataset: {}, hidden: false, textContent: '', children: [],
  classList: {add(){}, remove(){}, toggle(){}, contains(){return false}},
  append(...items){this.children.push(...items)}, prepend(...items){this.children.unshift(...items)}, replaceChildren(){this.children=[]}, remove(){}, setAttribute(){}
});
const document = {
  getElementById(id) {
    if (!elements.has(id)) elements.set(id, makeElement());
    return elements.get(id);
  },
  createElement: makeElement,
  querySelector(){return null},
  addEventListener(name,callback){listeners[name] = callback}
};
let frame;
vm.runInNewContext(fs.readFileSync(require('path').join(__dirname,'../game.js'),'utf8'),{
  document,
  location:{search:''},
  requestAnimationFrame(callback){frame = callback},
  setTimeout(){return 1},
  clearTimeout(){},
  console
});
elements.get('story-btn').onclick();
for(let i=1;i<=35;i++) frame(i*100);
const before = elements.get('slide-count').textContent;
frame(3600);
elements.get('advance-key').onclick();
const good = elements.get('slide-count').textContent;
for(let i=37;i<=51;i++) frame(i*100);
const gaugeBeforeSafe = elements.get('suspicion-number').textContent;
const safeClass = elements.get('notifications').children[0].className;
elements.get('notifications').children[0].onclick();
const gaugeAfterSafe = elements.get('suspicion-number').textContent;
const safeToast = elements.get('toast').textContent;
for(let i=52;i<=105;i++) frame(i*100);
const riskClass = elements.get('notifications').children[0].className;
const miss = elements.get('slide-count').textContent;
for(let i=106;i<=150;i++) frame(i*100);
listeners.keydown({key:'ArrowRight',code:'ArrowRight',repeat:false,preventDefault(){}});
const perfect = elements.get('slide-count').textContent;
if(before !== '1 / 36' || good !== '2 / 36' || miss !== '3 / 36' || perfect !== '4 / 36' || gaugeBeforeSafe !== gaugeAfterSafe || safeClass !== 'notice safe' || riskClass !== 'notice risk' || !safeToast.includes('-9')) {
  throw new Error(JSON.stringify({before,good,miss,perfect,gaugeBeforeSafe,gaugeAfterSafe,safeClass,riskClass,safeToast}));
}
console.log(JSON.stringify({before,good,miss,perfect,gaugeBeforeSafe,gaugeAfterSafe,safeClass,riskClass,safeToast,judge:elements.get('beat-judgement').textContent}));
