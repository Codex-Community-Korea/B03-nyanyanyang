const fs = require('fs');
const vm = require('vm');
const path = require('path');
const elements = new Map(), listeners = {}, tones = [];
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
class FakeAudioContext {
  currentTime = 0;
  destination = {};
  createGain(){return {gain:{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}}
  createOscillator(){
    const voice = {type:'',frequency:{setValueAtTime(value){voice.firstFrequency=value},exponentialRampToValueAtTime(){}},connect(){},start(){tones.push({frequency:voice.firstFrequency,type:voice.type})},stop(){}};
    return voice;
  }
  resume(){}
}
let frame;
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../game.js'),'utf8'),{
  document,location:{search:'?debug=1'},AudioContext:FakeAudioContext,
  requestAnimationFrame(callback){frame=callback},setTimeout(){return 1},clearTimeout(){}
});
const el = id => elements.get(id);
el('story-btn').onclick();el('opening-skip').onclick();
frame(100);
const first = tones.map(t => t.frequency);
if(!first.includes(125)||!first.includes(1450)||!first.includes(523))throw new Error(`1라운드 반주 실패: ${first}`);
el('beat-sound').onclick();
const mutedAt = tones.length;
frame(1000);
if(tones.length!==mutedAt||el('beat-sound').textContent!=='×')throw new Error('음소거 실패');
for(let i=0;i<8;i++)listeners.keydown({key:'t',code:'KeyT',repeat:false,preventDefault(){}});
frame(1100);
if(!el('modal').children[1]?.textContent.startsWith('학점 '))throw new Error('1라운드 종료 실패');
el('modal').children[3].onclick();el('opening-skip').onclick();
el('beat-sound').onclick();
tones.length=0;
frame(1200);
const second = tones.map(t => t.frequency);
if(!second.includes(150)||!second.includes(1800)||!second.includes(392))throw new Error(`2라운드 반주 실패: ${second}`);
if(second.includes(1450))throw new Error('1라운드 패턴이 2라운드에 남았습니다.');
console.log(JSON.stringify({round1:first,round2:second,mute:true}));
