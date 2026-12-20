window.Desktop = {
  share: document.getElementById('share'),
  layer: document.getElementById('hazards'),
  bounds() { return document.getElementById('desktop').getBoundingClientRect(); },
  overlap(element) {
    const a = element.getBoundingClientRect(), b = this.share.getBoundingClientRect();
    const w = Math.max(0, Math.min(a.right, b.right) - Math.max(a.left, b.left));
    const h = Math.max(0, Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
    return a.width * a.height ? w * h / (a.width * a.height) : 0;
  },
  clear() { this.layer.replaceChildren(); }
};
