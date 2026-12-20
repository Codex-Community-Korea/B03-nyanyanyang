const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const elements = new Map();
const listeners = {};
const makeElement = () => ({
  style:{},dataset:{},hidden:false,textContent:'',children:[],
  classList:{add(){},remove(){},toggle(){},contains(){return false}},
  append(...items){this.children.push(...items)},prepend(...items){this.children.unshift(...items)},
  replaceChildren(){this.children=[]},remove(){},setAttribute(){},focus(){}
});
const document = {
  getElementById(id){if(!elements.has(id))elements.set(id,makeElement());return elements.get(id)},
  createElement:makeElement,querySelector(){return null},
  addEventListener(name,callback){listeners[name]=callback}
};
let frame, clock = 0;
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../game.js'),'utf8'),{
  document,location:{search:'?debug=1'},requestAnimationFrame(callback){frame=callback},
  setTimeout(){return 1},clearTimeout(){}
});
const el = id => document.getElementById(id);
const advance = count => {for(let i=0;i<count;i++)frame(clock += 50)};
const select = difficulty => {
  el('story-btn').onclick();
  assert.equal(el('difficulty-screen').hidden,false);
  el(`difficulty-${difficulty}`).onclick();
  assert.equal(el('opening-screen').hidden,false);
  el('opening-skip').onclick();
};

el('story-btn').onclick();
assert.equal(el('difficulty-screen').hidden,false);
el('difficulty-back').onclick();
assert.equal(el('title-screen').hidden,false);

const firstBeats = {};
for (const difficulty of ['easy','normal','hard']) {
  select(difficulty);
  assert.match(el('mode-label').textContent,new RegExp(difficulty[0].toUpperCase()+difficulty.slice(1)));
  firstBeats[difficulty] = el('tempo-display').textContent;
  advance(40);
  assert.equal(el('time').textContent,'01:58',`${difficulty} must last two real minutes`);
  el('pause-btn').onclick();
  el('modal').children[4].onclick();
}
assert.notEqual(firstBeats.easy,firstBeats.normal);
assert.notEqual(firstBeats.normal,firstBeats.hard);

select('hard');
for(let i=0;i<8 && el('overlay').hidden;i++){
  listeners.keydown({key:'t',code:'KeyT',repeat:false,preventDefault(){}});
  advance(1);
}
assert.match(el('modal').children[0].textContent,/발표 완료/);
el('modal').children[3].onclick();
el('opening-skip').onclick();
assert.match(el('mode-label').textContent,/Hard · 두 번째 발표/);
assert.equal(el('time').textContent,'02:00');
el('pause-btn').onclick();
el('modal').children[4].onclick();

el('endless-btn').onclick();
assert.equal(el('tempo-display').textContent,'2.0× SPEED');
console.log(JSON.stringify({fixedDuration:'2:00',firstBeats,hardPersists:true,endless:'2.0×'}));
