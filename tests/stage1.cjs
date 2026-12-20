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
let timerId = 0;
const timers = new Map();
vm.runInNewContext(fs.readFileSync(require('path').join(__dirname,'../game.js'),'utf8'),{
  document,
  location:{search:''},
  requestAnimationFrame(callback){frame = callback},
  setTimeout(callback,delay){timers.set(++timerId,{callback,delay});return timerId},
  clearTimeout(id){timers.delete(id)},
  console
});
elements.get('story-btn').onclick();elements.get('difficulty-normal').onclick();
if (elements.get('opening-screen').hidden || !elements.get('title-screen').hidden || !elements.get('opening-line').textContent.includes('새 학기')) {
  throw new Error('조 편성 오프닝이 열리지 않았습니다.');
}
let openingKeyPrevented = false;
listeners.keydown({key:' ',code:'Space',repeat:false,preventDefault(){openingKeyPrevented = true;}});
if (!openingKeyPrevented || elements.get('opening-progress').textContent !== '02 / 12') throw new Error('오프닝 Space 진행 실패');
for (let i = 0; i < 11; i++) elements.get('opening-next').onclick();
if (!elements.get('opening-screen').hidden || !elements.get('title-screen').hidden) {
  throw new Error('오프닝 후 첫 발표로 전환되지 않았습니다.');
}
if (!elements.get('dialogue').hidden) throw new Error('발표 중 기본 말풍선이 표시됩니다.');
for(let i=1;i<=41;i++) frame(i*100);
const before = elements.get('slide-count').textContent;
if(elements.get('time').textContent !== '01:56' || elements.get('tempo-display').textContent !== '4.6s BEAT') throw new Error('2분 시작/초기 속도 표시 실패');
frame(4200);
listeners.keydown({key:'ArrowLeft',code:'ArrowLeft',repeat:false,preventDefault(){}});
const good = elements.get('slide-count').textContent;
const comboAfterGood = elements.get('combo-count').textContent;
for(let i=43;i<=51;i++) frame(i*100);
const gaugeBeforeSafe = elements.get('suspicion-number').textContent;
const safeClass = elements.get('notifications').children[0].className;
elements.get('notifications').children[0].onclick();
const gaugeAfterSafe = elements.get('suspicion-number').textContent;
const safeToast = elements.get('toast').textContent;
if (elements.get('dialogue').hidden || elements.get('speaker').textContent !== '교수님') throw new Error('교수님 반응 말풍선 표시 실패');
const professorTimer = [...timers.values()].find(timer => timer.delay === 4000);
if (!professorTimer) throw new Error('교수님 말풍선 종료 타이머 누락');
professorTimer.callback();
if (!elements.get('dialogue').hidden) throw new Error('교수님 반응 이후 말풍선 숨김 실패');
for(let i=52;i<=105;i++) frame(i*100);
const riskClass = elements.get('notifications').children[0].className;
const miss = elements.get('slide-count').textContent;
if (elements.get('lower-feedback').hidden || !elements.get('lower-feedback-text').textContent.includes('타이밍') || Number(elements.get('suspicion-number').textContent) < 3) {
  throw new Error('자동 MISS 웅성임 및 교수님 피드백 실패');
}
for(let i=106;i<=135;i++) frame(i*100);
listeners.keydown({key:'ArrowUp',code:'ArrowUp',repeat:false,preventDefault(){}});
const perfect = elements.get('slide-count').textContent;
const comboAfterPerfect = elements.get('combo-count').textContent;
if(before !== '1 / 31' || good !== '2 / 31' || miss !== '3 / 31' || perfect !== '4 / 31' || comboAfterGood !== 1 || comboAfterPerfect !== 1 || gaugeBeforeSafe !== gaugeAfterSafe || safeClass !== 'notice safe' || riskClass !== 'notice risk' || !safeToast.includes('-9')) {
  throw new Error(JSON.stringify({before,good,miss,perfect,comboAfterGood,comboAfterPerfect,gaugeBeforeSafe,gaugeAfterSafe,safeClass,riskClass,safeToast}));
}
console.log(JSON.stringify({before,good,miss,perfect,comboAfterGood,comboAfterPerfect,gaugeBeforeSafe,gaugeAfterSafe,safeClass,riskClass,safeToast,judge:elements.get('beat-judgement').textContent}));
for(let i=136;i<=179;i++) frame(i*100);
const beforeWrong = parseFloat(elements.get('suspicion-fill').style.width);
listeners.keydown({key:'ArrowLeft',code:'ArrowLeft',repeat:false,preventDefault(){}});
if(elements.get('slide-count').textContent !== '5 / 31' || elements.get('combo-count').textContent !== 0 || !elements.get('beat-judgement').textContent.startsWith('MISS') || elements.get('professor').style.backgroundPosition !== '66.666% 0') {
  throw new Error('틀린 방향의 MISS·콤보 초기화·교수 표정 반응 실패');
}
const afterWrong = parseFloat(elements.get('suspicion-fill').style.width);
if (Math.abs(afterWrong - beforeWrong - 3) > .000001 || elements.get('lower-feedback').hidden) throw new Error('틀린 방향 MISS +3 및 교수님 말풍선 실패');
