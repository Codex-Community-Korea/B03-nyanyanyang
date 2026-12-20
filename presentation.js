'use strict';

globalThis.Presentation = {
  render(state) {
    const round = state.rounds.find(item => item.id === state.roundId);
    const slide = state.screen === 'round' ? round?.slides[state.slideIndex] : null;
    const cue = state.screen === 'round' && state.cueOpenedAtMs !== null;
    const fields = {
      'slide-title': slide?.title ?? '',
      'slide-body': slide?.body ?? '',
      subtitle: cue ? '다음 장 보시면' : ''
    };
    for (const [id, text] of Object.entries(fields)) {
      const element = document.getElementById(id);
      if (element.textContent !== text) element.textContent = text;
    }
  },

  bind(onAdvance) {
    document.addEventListener('keydown', event => {
      if (document.getElementById('round-screen').hidden) return;
      if (event.key !== 'ArrowRight' && event.key !== ' ' && event.code !== 'Space') return;
      event.preventDefault();
      if (!event.repeat) onAdvance();
    });
  }
};
