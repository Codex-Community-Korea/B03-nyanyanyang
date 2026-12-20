const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const elements = new Map(), listeners = {};
const makeElement = () => ({
  style:{},dataset:{},hidden:false,textContent:'',children:[],
  classList:{add(){},remove(){},toggle(){},contains(){return false}},
  append(...items){this.children.push(...items)},prepend(...items){this.children.unshift(...items)},
  replaceChildren(){this.children=[]},remove(){},setAttribute(){},
  focus(){document.activeElement=this}
});
const document = {
  activeElement:null,hidden:false,
  getElementById(id){if(!elements.has(id))elements.set(id,makeElement());return elements.get(id)},
  createElement:makeElement,querySelector(){return null},
  addEventListener(name,callback){listeners[name]=callback}
};
let frame, clock=0;
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../game.js'),'utf8'),{
  document,location:{search:''},requestAnimationFrame(callback){frame=callback},
  setTimeout(){return 1},clearTimeout(){}
});
const el = id => document.getElementById(id);
const clicked = new Set();
const step = () => {
  frame(clock += 50);
  for(const item of el('notifications').children){
    if(item.className === 'notice risk' && !clicked.has(item)){clicked.add(item);item.onclick()}
  }
  assert.equal(el('overlay').hidden,true,'롱노트 확인 전에 라운드가 끝나면 안 됩니다');
};
const press = (key,code,target,repeat=false) => listeners.keydown({key,code,target,repeat,preventDefault(){}});
const release = (key,code) => listeners.keyup({key,code,preventDefault(){}});
const start = () => {el('story-btn').onclick();el('difficulty-normal').onclick();press('Enter','Enter',el('opening-skip'))};
const untilLong = () => {
  for(let i=0;i<650;i++){
    step();
    const note=el('rhythm-note-0');
    if(note.className.includes('long') && note.style.display==='grid' && Math.abs(parseFloat(note.style.top)-78)<3)return;
  }
  throw new Error('첫 롱노트가 판정선에 오지 않았습니다');
};
el('story-btn').onclick();
assert.equal(document.activeElement,el('difficulty-normal'));
el('difficulty-normal').onclick();
assert.equal(document.activeElement,el('opening-next'));
press(' ','Space',el('opening-skip'));
assert.equal(el('opening-screen').hidden,true);
assert.equal(el('game').inert,false);
assert.equal(el('tempo-display').textContent,'4.6s BEAT');
step();assert.equal(el('time').textContent,'02:00');
const keys={'←':['a','KeyA'],'↓':['s','KeyS'],'↑':['w','KeyW'],'→':['d','KeyD']};
let hit=0;
for(let i=0;i<550 && hit<4;i++){
  step();
  const note=el('rhythm-note-0');
  if(note.style.display==='grid' && Math.abs(parseFloat(note.style.top)-78)<3){
    const [key,code]=keys[note.textContent];
    press(key,code);release(key,code);hit++;
  }
}
assert.equal(hit,4,'WASD로 네 방향을 모두 맞춰야 합니다');
assert.equal(el('slide-count').textContent,'5 / 31');
untilLong();
assert.match(el('rhythm-note-0').className,/long/);
press('s','KeyS');
assert.match(el('beat-judgement').textContent,/HOLD/);
for(let i=0;i<4;i++)step();
release('s','KeyS');
assert.match(el('cue').textContent,/일찍 놓쳤어요/);
assert.equal(el('slide-count').textContent,'6 / 31');
start();
untilLong();
press('s','Semicolon');
for(let i=0;i<30 && el('slide-count').textContent==='5 / 31';i++)step();
assert.equal(el('slide-count').textContent,'6 / 31','롱노트 끝까지 누르면 성공해야 합니다');
assert.match(el('cue').textContent,/롱노트 완료/);
release('s','Semicolon');
start();
untilLong();
el('key-down').focus();
press(' ','Space',document.activeElement);
assert.match(el('beat-judgement').textContent,/HOLD/);
for(let i=0;i<30 && el('slide-count').textContent==='5 / 31';i++)step();
assert.match(el('cue').textContent,/롱노트 완료/);
release(' ','Space');

start();
untilLong();
const down = el('key-down');
down.onpointerdown({pointerId:1});
down.onpointerdown({pointerId:2});
down.onpointerup({pointerId:2});
assert.match(el('beat-judgement').textContent,/HOLD/);
for(let i=0;i<30 && el('slide-count').textContent==='5 / 31';i++)step();
assert.match(el('cue').textContent,/롱노트 완료/);
down.onpointerup({pointerId:1});

start();
untilLong();
press('s','KeyS');
press('Escape','Escape');
assert.equal(el('game').inert,true);
assert.equal(document.activeElement,el('modal').children[3]);
press('Escape','Escape',document.activeElement,true);
assert.equal(el('overlay').hidden,false);
document.hidden = true;
listeners.visibilitychange();
document.hidden = false;
el('modal').children[3].onclick();
assert.equal(el('overlay').hidden,true);
assert.equal(el('game').inert,false);
for(let i=0;i<30 && el('slide-count').textContent==='5 / 31';i++)step();
assert.match(el('cue').textContent,/롱노트를 놓쳤어요/);
console.log(JSON.stringify({wasd:'4방향',earlyRelease:'MISS',heldToEnd:'성공',initialTempo:'4.6s BEAT'}));
