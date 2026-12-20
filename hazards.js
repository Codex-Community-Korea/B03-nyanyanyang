window.Hazards = {
  items: [],
  slots: [[24, 23], [52, 23], [24, 48], [52, 48], [24, 68], [52, 68]],
  reset() { this.items = []; Desktop.clear(); },
  spawn(data, slot) {
    if (this.items.some(item => item.slot === slot)) return false;
    const el = document.createElement('div');
    el.className = 'hazard ' + data.type;
    const pos = this.slots[slot];
    el.style.left = pos[0] + '%'; el.style.top = pos[1] + '%';
    const icon = document.createElement('span');
    icon.className = 'hazard-icon';
    icon.textContent = { notification: '●', tab: '▣', file: '▤' }[data.type];
    const label = document.createElement('span'); label.className = 'hazard-label'; label.textContent = data.text;
    el.append(icon, label);
    const item = { el, data, slot, age: 0, exposure: 0, dragging: false };
    if (data.type === 'file') {
      el.setAttribute('aria-label', data.text + ' 파일 드래그');
      el.addEventListener('pointerdown', e => {
        if (e.button !== 0) return;
        e.preventDefault(); item.dragging = true;
        const r = el.getBoundingClientRect();
        item.dx = e.clientX - r.left; item.dy = e.clientY - r.top;
        el.setPointerCapture(e.pointerId); el.classList.add('dragging');
      });
      el.addEventListener('pointermove', e => {
        if (!item.dragging) return;
        const r = Desktop.bounds();
        const x = Math.max(0, Math.min(r.width - el.offsetWidth, e.clientX - r.left - item.dx));
        const y = Math.max(0, Math.min(r.height - el.offsetHeight - 36, e.clientY - r.top - item.dy));
        el.style.left = x + 'px'; el.style.top = y + 'px';
      });
      const finish = () => {
        if (!item.dragging) return;
        item.dragging = false; el.classList.remove('dragging');
        if (Desktop.overlap(el) < 0.2) this.remove(item, true);
      };
      el.addEventListener('pointerup', finish); el.addEventListener('pointercancel', finish);
    } else {
      const button = document.createElement('button');
      button.className = 'dismiss'; button.type = 'button';
      button.textContent = data.type === 'tab' ? '×' : '닫기';
      button.setAttribute('aria-label', data.text + ' 닫기');
      el.append(button);
      if (data.type === 'notification') el.addEventListener('click', () => this.remove(item, true));
      else button.addEventListener('click', () => this.remove(item, true));
    }
    Desktop.layer.append(el); this.items.push(item); return true;
  },
  remove(item, handled) {
    if (!this.items.includes(item)) return;
    if (item.data.risk && item.exposure >= 1) Game.record(item.data.text);
    if (handled) Game.handle(item.data);
    item.el.remove(); this.items = this.items.filter(i => i !== item);
  },
  update(dt) {
    let exposed = false;
    this.items.slice().forEach(item => {
      item.age += dt;
      item.ratio = Desktop.overlap(item.el);
      const visible = item.data.risk && item.ratio >= 0.2;
      item.el.classList.toggle('exposed', visible);
      if (visible) { exposed = true; item.exposure += dt; }
      if (!item.data.risk && item.age >= 8 && !item.dragging) {
        if (item.data.risk && item.exposure >= 1) Game.record(item.data.text);
        this.remove(item, false);
      }
    });
    return exposed;
  }
};
