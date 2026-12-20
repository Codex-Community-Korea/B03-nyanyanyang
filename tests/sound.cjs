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
  createGain(){
    const node = {gain:{value:0,setValueAtTime(){},linearRampToValueAtTime(volume){node.volume=volume},exponentialRampToValueAtTime(){}},connect(output){this.output=output},disconnect(){this.output=null}};
    return node;
  }
  createBuffer(channels,length){
    const samples = new Float32Array(length);
    return {getChannelData(){return samples;}};
  }
  createBufferSource(){
    return {buffer:null,connect(){},start(){murmurs.push({time:audioContext.currentTime,buffer:this.buffer});}};
  }
  createOscillator(){
    return {
      type:'',
      frequency:{setValueAtTime(value){this.startValue=value},exponentialRampToValueAtTime(){}},
      connect(gain){this.gain=gain},
      start(time){tones.push({time,frequency:this.frequency.startValue,type:this.type,volume:this.gain.volume,master:this.gain.output})},
      stop(){}
    };
  }
  resume(){}
}
let frame;
vm.runInNewContext(fs.readFileSync(path.join(__dirname,'../game.js'),'utf8'),{
  document,location:{search:'?debug=1'},AudioContext:FakeAudioContext,
  requestAnimationFrame(callback){frame=callback},setTimeout(){return 1},clearTimeout(){}
});
const el = id => elements.get(id);
let now = 0, frameMs = 100;
function advanceFrames(count) {
  for (let i = 0; i < count; i++) {
    now += frameMs;
    audioContext.currentTime = now / 1000;
    frame(now);
  }
}
el('story-btn').onclick();el('difficulty-normal').onclick();el('opening-skip').onclick();
advanceFrames(1);
const first = tones.map(t => t.frequency);
if(!first.includes(125)||!first.includes(1450)||!first.includes(523))throw new Error(`1라운드 반주 실패: ${first}`);
advanceFrames(69);
const leads = [
  {type:'triangle', volume:.032, notes:[523,659,784,659,587,698], beats:[0,2,4,5,6,8], gap:4.6},
  {type:'square', volume:.027, notes:[392,523,587,784,440,587,659,880,349], beats:[0,1,2,3,4,5,6,7,8], gap:3.4},
  {type:'sine', volume:.06, notes:[440,523,659,587,523,392], beats:[0,2,3,5,6,8], gap:3.1},
  {type:'sawtooth', volume:.035, notes:[587,740,880,1175,880,740,494], beats:[0,1,2,4,6,7,8], gap:2.9}
];
function checkLead(round, startedAt, pauseDuration = 0) {
  const {type, volume, notes, beats, gap} = leads[round - 1];
  const lead = tones.filter(tone => tone.type === type && tone.volume === volume).slice(0,notes.length);
  if (lead.length !== notes.length || lead.some((tone,index) => tone.frequency !== notes[index])) {
    throw new Error(`${round}라운드 멜로디 실패: ${lead.map(tone => tone.frequency)}`);
  }
  const steps = round === 1 ? 8 : 4;
  const stepSeconds = gap / steps;
  for (const [index,tone] of lead.entries()) {
    const beat = beats[index];
    // 두 번째 노트까지는 간격이 첫 노트와 같다.
    const expectedTime = startedAt + beat * stepSeconds + (beat === 0 ? 0 : pauseDuration);
    if (Math.abs(tone.time - expectedTime) > .12) {
      throw new Error(`${round}라운드 반주 박자 실패: ${beat}번째 박자 ${tone.time}, 예상 ${expectedTime}`);
    }
  }
}
checkLead(1,0);
el('beat-sound').onclick();
const mutedAt = tones.length;
advanceFrames(20);
if(tones.length!==mutedAt||el('beat-sound').textContent!=='×')throw new Error('음소거 실패');
const arrows = {'←':'left','↓':'down','↑':'up','→':'right'};
const closed = new Set();
let heldButton = null;
function hitNote() {
  const note = el('rhythm-note-0');
  if (heldButton && !note.className.includes('holding')) {
    heldButton.onpointerup({pointerId:1});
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
function finishRound(round, framesPlayed) {
  for (let i = framesPlayed; i < 1201; i++) {
    advanceFrames(1);
    for (const notice of el('notifications').children) {
      if (notice.className === 'notice risk' && !closed.has(notice)) {
        closed.add(notice);
        notice.onclick();
      }
    }
    el('stray-close').onclick();
    el('question-bubble').onclick();
    hitNote();
  }
  if (!el('modal').children[1]?.textContent.startsWith('학점 ')) throw new Error(`${round}라운드 종료 실패`);
}
finishRound(1,90);
const openingTones = [first];
for (let round = 2; round <= 4; round++) {
  el('modal').children[3].onclick();
  el('opening-skip').onclick();
  if (round === 2) el('beat-sound').onclick();
  tones.length = 0;
  const startedAt = now / 1000;
  advanceFrames(1);
  openingTones.push(tones.map(tone => tone.frequency));
  if (round === 4) {
    const previousMaster = tones[0].master;
    if (previousMaster.output !== audioContext.destination) throw new Error('재생 중 오디오 출력이 연결되지 않았습니다.');
    el('pause-btn').onclick();
    if (previousMaster.output) throw new Error('일시정지 후 이전 음원이 연결되어 있습니다.');
    const pausedAt = tones.length;
    advanceFrames(20);
    if (tones.length !== pausedAt) throw new Error('일시정지 중 반주가 진행됐습니다.');
    el('modal').children[3].onclick();
    if (previousMaster.output) throw new Error('재개할 때 일시정지 전 음원이 다시 연결됐습니다.');
  }
  advanceFrames(69);
  checkLead(round,startedAt,round === 4 ? 2 : 0);
  if (round < 4) {
    finishRound(round,70);
  }
}
const [,second,third,fourth] = openingTones;
if(!second.includes(150)||!second.includes(1800)||!second.includes(392))throw new Error(`2라운드 반주 실패: ${second}`);
if(second.includes(1450))throw new Error('1라운드 패턴이 2라운드에 남았습니다.');
if (!third.includes(109) || third.includes(1800)) throw new Error(`3라운드 드럼 실패: ${third}`);
if (!fourth.includes(165) || !fourth.includes(2100) || !fourth.includes(370) || !fourth.includes(440)) {
  throw new Error(`4라운드 드럼과 화음 실패: ${fourth}`);
}
function addRisk() {
  listeners.keydown({key:'1',code:'Digit1',repeat:false,preventDefault(){}});
}
el('endless-btn').onclick();
frameMs = 50;
tones.length = 0;
murmurs.length = 0;
addRisk();
advanceFrames(4);
if (!tones.some(tone => tone.frequency === 523 && tone.volume === .032)) throw new Error('무한 모드 시작 반주 실패');
el('notifications').children[0].onclick();
addRisk();
advanceFrames(14);
if (murmurs.length) throw new Error('발견 지연 중 웅성임 소리가 재생됐습니다.');
advanceFrames(3);
if (murmurs.length !== 1 || !murmurs[0].buffer.getChannelData(0).some(sample => Math.abs(sample) > .01)) {
  throw new Error('위험 알림이 웅성임을 올렸을 때 소리가 재생되지 않았습니다.');
}
advanceFrames(13);
if (murmurs.length !== 2 || murmurs[1].time - murmurs[0].time < .649) throw new Error(`연속 노출 중 웅성임 재생 간격이 잘못됐습니다: ${murmurs.map(m => m.time)}`);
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
console.log(JSON.stringify({rounds:openingTones,mute:true,pause:true,murmurPlaybacks:murmurs.length}));
