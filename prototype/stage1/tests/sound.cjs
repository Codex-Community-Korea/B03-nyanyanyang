const fs = require('fs');
const vm = require('vm');
const path = require('path');
const elements = new Map(), listeners = {}, tones = [], murmurs = [];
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
let audioContext;
class FakeAudioContext {
  currentTime = 0;
  destination = {};
  constructor(){audioContext = this;}
  createGain(){return {gain:{value:0,setValueAtTime(){},linearRampToValueAtTime(){},exponentialRampToValueAtTime(){}},connect(){}}}
  createBuffer(channels,length){
    const samples = new Float32Array(length);
    return {getChannelData(){return samples;}};
  }
  createBufferSource(){
    return {buffer:null,connect(){},start(){murmurs.push({time:audioContext.currentTime,buffer:this.buffer});}};
  }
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
let now = 0;
function advanceFrames(count) {
  for (let i = 0; i < count; i++) {
    now += 50;
    audioContext.currentTime = now / 1000;
    frame(now);
  }
}
el('story-btn').onclick();el('opening-skip').onclick();
advanceFrames(1);
const first = tones.map(t => t.frequency);
if(!first.includes(125)||!first.includes(1450)||!first.includes(523))throw new Error(`1라운드 반주 실패: ${first}`);
el('beat-sound').onclick();
const mutedAt = tones.length;
advanceFrames(1);
if(tones.length!==mutedAt||el('beat-sound').textContent!=='×')throw new Error('음소거 실패');
const arrows = {'←':'left','↓':'down','↑':'up','→':'right'};
const closed = new Set();
let heldButton = null;
function hitNote() {
  const note = el('rhythm-note-0');
  if (heldButton && !note.className.includes('holding')) {
    heldButton.onpointerup();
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
for (let i = 2; i < 1201; i++) {
  advanceFrames(1);
  for (const notice of el('notifications').children) {
    if (notice.className === 'notice risk' && !closed.has(notice)) {
      closed.add(notice);
      notice.onclick();
    }
  }
  hitNote()
}
if(!el('modal').children[1]?.textContent.startsWith('학점 '))throw new Error('1라운드 종료 실패');
el('modal').children[3].onclick();el('opening-skip').onclick();
el('beat-sound').onclick();
tones.length=0;
advanceFrames(1);
const second = tones.map(t => t.frequency);
if(!second.includes(150)||!second.includes(1800)||!second.includes(392))throw new Error(`2라운드 반주 실패: ${second}`);
if(second.includes(1450))throw new Error('1라운드 패턴이 2라운드에 남았습니다.');
function addRisk() {
  listeners.keydown({key:'1',code:'Digit1',repeat:false,preventDefault(){}});
}
el('endless-btn').onclick();
addRisk();
advanceFrames(4);
el('notifications').children[0].onclick();
addRisk();
advanceFrames(14);
if (murmurs.length) throw new Error('발견 지연 중 웅성임 소리가 재생됐습니다.');
advanceFrames(3);
if (murmurs.length !== 1 || !murmurs[0].buffer.getChannelData(0).some(sample => Math.abs(sample) > .01)) {
  throw new Error('위험 알림이 웅성임을 올렸을 때 소리가 재생되지 않았습니다.');
}
advanceFrames(13);
if (murmurs.length !== 2 || murmurs[1].time - murmurs[0].time < .65) throw new Error('연속 노출 중 웅성임 재생 간격이 잘못됐습니다.');
el('pause-btn').onclick();
advanceFrames(9);
if (murmurs.length !== 2) throw new Error('일시정지 중 웅성임 소리가 재생됐습니다.');
el('pause-btn').onclick();
el('beat-sound').onclick();
advanceFrames(5);
if (murmurs.length !== 2) throw new Error('음소거 중 웅성임 소리가 재생됐습니다.');
el('notifications').children[0].onclick();
el('beat-sound').onclick();
advanceFrames(10);
if (murmurs.length !== 2) throw new Error('게이지가 멈췄는데 웅성임 소리가 재생됐습니다.');
advanceFrames(10);
if (murmurs.length !== 2) throw new Error('리듬 MISS 때 웅성임 소리가 재생됐습니다.');
if (tones.some(tone => tone.frequency === 185 && tone.type === 'sawtooth')) throw new Error('리듬 MISS 효과음이 재생됐습니다.');
console.log(JSON.stringify({round1:first,round2:second,mute:true,murmurPlaybacks:murmurs.length}));
