window.Presentation = {
  reset(round) { this.round = round; this.index = 0; this.pending = 0; this.hits = 0; this.total = 0; this.next = 8; this.render(); },
  render() {
    const slide = document.getElementById('slide');
    slide.replaceChildren();
    const tag = document.createElement('div'); tag.className = 'slide-tag'; tag.textContent = 'PRESENTATION / ' + String(this.index + 1).padStart(2, '0');
    const title = document.createElement('h2'); title.textContent = this.round.subject;
    const subtitle = document.createElement('p'); subtitle.textContent = this.round.slides[this.index];
    const dots = document.createElement('div'); dots.className = 'slide-dots';
    this.round.slides.forEach((_, i) => { const dot = document.createElement('i'); if (i <= this.index) dot.className = 'filled'; dots.append(dot); });
    slide.append(tag, title, subtitle, dots);
  },
  advance() { this.index = (this.index + 1) % this.round.slides.length; this.render(); },
  update(elapsed) {
    if (this.pending && elapsed >= this.pending + 2) {
      this.pending = 0; this.total++; this.advance(); FX.message('슬라이드 자동 전환 · 정확도 감소');
    }
    if (!this.pending && elapsed >= this.next) {
      this.pending = elapsed; this.next += 10;
      FX.message('다음 장 보시면 → 지금 → 또는 Space');
    }
  },
  press() {
    if (!this.pending) return;
    this.pending = 0; this.hits++; this.total++; this.advance(); FX.message('슬라이드 전환 성공');
  },
  accuracy() { return this.total ? this.hits / this.total : 1; }
};
