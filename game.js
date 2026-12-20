window.Game = {
  state: 'start', round: 0, elapsed: 0, gauge: 0, mistakes: 0, seen: [], speed: 1,
  nextSpawn: 0, serial: 0, last: 0,
  init() {
    const params = new URLSearchParams(location.search);
    this.debug = params.get('debug') === '1';
    document.getElementById('debug').hidden = !this.debug;
    document.addEventListener('keydown', e => {
      if (this.debug && ['1', '2', '3'].includes(e.key)) { this.start(Number(e.key) - 1); return; }
      if (this.debug && e.key.toLowerCase() === 'f' && !e.repeat) { this.speed = this.speed === 1 ? 2 : 1; FX.message(this.speed + '배속'); return; }
      if (this.state === 'playing' && (e.key === 'ArrowRight' || e.code === 'Space')) {
        e.preventDefault(); if (!e.repeat) Presentation.press();
      }
    });
    this.startScreen(); requestAnimationFrame(t => this.tick(t));
  },
  panel(html, actions) {
    const overlay = document.getElementById('overlay');
    const panel = document.getElementById('panel');
    panel.innerHTML = html;
    const row = document.createElement('div'); row.className = 'actions';
    actions.forEach(([label, fn]) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = label; b.addEventListener('click', fn); row.append(b); });
    panel.append(row); overlay.hidden = false;
  },
  startScreen() {
    this.state = 'start'; this.round = 0; this.elapsed = 0; this.gauge = 0;
    Hazards.reset(); Presentation.reset(ROUNDS[0]);
    this.panel('<div class="eyebrow">SCREEN SHARE / 01</div><h2>화면 공유 중입니다</h2><p>공유 영역에 뜬 위험한 내용을 치우고 발표를 마치세요. 안전한 내용은 그대로 두세요.</p>', [['발표 시작', () => this.start(0)]]);
    this.hud();
  },
  start(index) {
    this.round = index; this.state = 'playing'; this.elapsed = 0; this.gauge = 0; this.mistakes = 0;
    this.seen = []; this.nextSpawn = 1; this.serial = 0; this.speed = 1;
    Hazards.reset(); Presentation.reset(ROUNDS[index]);
    document.getElementById('overlay').hidden = true;
    FX.message('관객 · ' + ROUNDS[index].audience); this.hud();
  },
  record(text) { if (!this.seen.includes(text)) this.seen.push(text); },
  handle(data) {
    if (this.state !== 'playing') return;
    if (!data.risk) { this.mistakes++; FX.message('어? 왜 숨겨요? · 감점'); }
    else FX.message('위험 요소 처리 완료');
  },
  grade() {
    const score = Math.max(0, 100 - this.gauge * 0.5 - (1 - Presentation.accuracy()) * 30 - this.mistakes * 8);
    return { score: Math.round(score), letter: score >= 90 ? 'S' : score >= 75 ? 'A' : score >= 60 ? 'B' : 'C' };
  },
  end(failed) {
    this.state = failed ? 'failed' : 'result';
    Hazards.items.forEach(i => { if (i.data.risk && i.exposure >= 1) this.record(i.data.text); });
    if (failed) {
      FX.shake(); FX.message(ROUNDS[this.round].failure);
      this.panel('<div class="eyebrow">SESSION INTERRUPTED</div><h2>발표 중단</h2><p>' + ROUNDS[this.round].failure + '</p>', [['라운드 다시 시작', () => this.start(this.round)]]);
      return;
    }
    const grade = this.grade();
    const panel = '<div class="eyebrow">SESSION RESULT</div><h2>등급 ' + grade.letter + ' · ' + grade.score + '점</h2><p>웅성임 ' + Math.round(this.gauge) + ' / 100 · 슬라이드 정확도 ' + Math.round(Presentation.accuracy() * 100) + '% · 오처리 ' + this.mistakes + '회</p><p>들킨 문구</p>';
    const actions = [['다시 하기', () => this.start(this.round)]];
    if (this.round < 2) actions.unshift(['다음 라운드', () => this.start(this.round + 1)]);
    else actions.unshift(['엔딩 보기', () => this.ending()]);
    this.panel(panel, actions);
    const list = document.createElement('p'); list.className = 'seen-list';
    list.textContent = this.seen.length ? this.seen.join(' / ') : '없음';
    document.getElementById('panel').insertBefore(list, document.querySelector('#panel .actions'));
  },
  ending() {
    this.state = 'ending';
    this.panel('<div class="eyebrow">SESSION COMPLETE</div><h2>공유 종료</h2><p>세 번의 발표를 모두 마쳤습니다.</p>', [['처음으로', () => this.startScreen()]]);
  },
  hud() {
    const r = ROUNDS[this.round];
    document.getElementById('round-label').textContent = this.state === 'start' ? 'SESSION 00 / 03' : 'SESSION 0' + (this.round + 1) + ' / 03';
    document.getElementById('round-title').textContent = this.state === 'start' ? '화면 공유 중입니다' : r.title;
    const seconds = this.state === 'start' ? 0 : Math.max(0, Math.ceil(r.duration - this.elapsed));
    document.getElementById('timer').textContent = String(Math.floor(seconds / 60)).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0');
    document.getElementById('meter-value').textContent = Math.floor(this.gauge);
    document.getElementById('meter-fill').style.width = this.gauge + '%';
    document.getElementById('live').textContent = this.state === 'playing' ? '● 공유 중' : '● 공유 대기';
    document.getElementById('desktop-status').textContent = this.state === 'playing' ? '공유 중 · ' + r.audience : '공유 대기';
    Desktop.share.classList.toggle('danger', this.gauge > 0 && this.state === 'playing');
    if (this.debug) document.getElementById('debug').textContent = '시간 ' + this.elapsed.toFixed(1) + 's | 게이지 ' + this.gauge.toFixed(1) + ' | ' + this.speed + 'x\n' + Hazards.items.map(i => i.data.type + ': ' + Math.round((i.ratio || 0) * 100) + '%').join('\n');
  },
  tick(time) {
    const dt = this.last ? Math.min(0.1, (time - this.last) / 1000) * this.speed : 0;
    this.last = time;
    if (this.state === 'playing') {
      this.elapsed += dt;
      const r = ROUNDS[this.round];
      if (this.elapsed >= this.nextSpawn) {
        const slot = Hazards.slots.findIndex((_, n) => !Hazards.items.some(i => i.slot === n));
        if (slot >= 0) { Hazards.spawn(r.items[this.serial % r.items.length], slot); this.serial++; }
        this.nextSpawn = this.elapsed + 5;
      }
      if (Hazards.update(dt)) this.gauge = Math.min(100, this.gauge + 10 * dt);
      Presentation.update(this.elapsed);
      if (this.gauge >= 100) this.end(true);
      else if (this.elapsed >= r.duration) this.end(false);
    }
    this.hud(); requestAnimationFrame(t => this.tick(t));
  }
};
Game.init();
