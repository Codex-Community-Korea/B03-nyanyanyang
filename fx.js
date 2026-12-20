window.FX = {
  message(text) {
    const signal = document.getElementById('signal');
    signal.textContent = text;
    signal.classList.remove('flash');
    void signal.offsetWidth;
    signal.classList.add('flash');
  },
  shake() {
    const desktop = document.getElementById('desktop');
    desktop.classList.remove('shake');
    void desktop.offsetWidth;
    desktop.classList.add('shake');
  }
};
