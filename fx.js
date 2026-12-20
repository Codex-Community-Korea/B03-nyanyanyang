'use strict';

{
  const THRESHOLDS = [30, 60, 85];
  const REACTIONS = {
    1: ['방금 알림 왔어요.', '발표 자료 맞나요?', '교수님도 보셨어요?'],
    2: ['화면에 뭐가 떴네요.', '지금 공유 중이에요.', '잠시 화면 공유를 멈출까요?'],
    3: ['사진 위에 뭐가 떴네.', '저 글씨 좀 읽어 봐.', '얘, 저건 무슨 사진이니?']
  };
  const TONES = {
    exposed: [440, 660, 0.15],
    dismissed: [660, 880, 0.09],
    failure: [260, 110, 0.27]
  };
  const BUBBLE_MS = 2000;
  let audioContext;
  let soundEnabled = true;
  let desktop;
  let failureScreen;
  let audienceBubble;
  let audienceFeedback;
  let familyPhoto;
  let photos;
  let previousHazards;
  let previousGauge = 0;
  let previousScreen;
  let wasExposed = false;
  let bubbleUntilMs = 0;
  let bubbleText = '';

  globalThis.Fx = {
    init() {
      desktop = document.getElementById('desktop');
      failureScreen = document.getElementById('failure-screen');
      audienceBubble = document.getElementById('audience-bubble');
      audienceFeedback = document.getElementById('audience-feedback');
      familyPhoto = document.getElementById('family-photo');
      photos = document.querySelectorAll('#family-photo > svg');
      const toggle = document.getElementById('sound-toggle');

      const unlockAudio = event => {
        if (!event.isTrusted || !soundEnabled) return;
        const Audio = globalThis.AudioContext || globalThis.webkitAudioContext;
        if (!Audio) return;
        try {
          audioContext ??= new Audio();
          if (audioContext.state !== 'running') audioContext.resume().catch(() => {});
        } catch {
          // 소리를 시작할 수 없어도 게임은 진행한다.
        }
      };
      document.addEventListener('click', unlockAudio, true);
      document.addEventListener('keydown', unlockAudio, true);
      toggle.textContent = '소리 켜짐';
      toggle.setAttribute('aria-pressed', 'true');
      toggle.addEventListener('click', event => {
        soundEnabled = !soundEnabled;
        toggle.textContent = soundEnabled ? '소리 켜짐' : '소리 꺼짐';
        toggle.setAttribute('aria-pressed', String(soundEnabled));
        if (soundEnabled) unlockAudio(event);
      });
    },

    render(state) {
      if (previousHazards !== state.activeHazards) {
        previousHazards = state.activeHazards;
        previousGauge = 0;
        wasExposed = false;
        bubbleUntilMs = 0;
        bubbleText = '';
      }

      const inRound = state.screen === 'round';
      const exposed = inRound && state.activeHazards.some(({ config, overlap }) =>
        overlap >= 0.2 && config.dangerousFor.includes(state.roundId));
      const failed = state.screen === 'failure';
      const showPhoto = inRound && state.roundId === 3;
      if (exposed && !wasExposed) Fx.playTone('exposed');
      if (failed && previousScreen !== 'failure') Fx.playTone('failure');
      wasExposed = exposed;
      previousScreen = state.screen;

      if (inRound) {
        THRESHOLDS.forEach((threshold, index) => {
          if (previousGauge < threshold && state.gauge >= threshold) {
            bubbleText = REACTIONS[state.roundId][index];
            bubbleUntilMs = state.elapsedMs + BUBBLE_MS;
          }
        });
      }
      previousGauge = state.gauge;
      const message = inRound && state.elapsedMs < bubbleUntilMs && !audienceFeedback.textContent
        ? bubbleText : '';
      if (audienceBubble.textContent !== message) audienceBubble.textContent = message;
      desktop.classList.toggle('is-exposed', exposed);
      desktop.classList.toggle('is-tv', showPhoto);
      failureScreen.classList.toggle('is-shaking', failed);

      if (showPhoto && familyPhoto.hasAttribute('hidden')) familyPhoto.removeAttribute('hidden');
      if (!showPhoto && !familyPhoto.hasAttribute('hidden')) familyPhoto.setAttribute('hidden', '');
      photos.forEach((photo, index) => {
        const show = showPhoto && index === state.slideIndex;
        if (show && photo.hasAttribute('hidden')) photo.removeAttribute('hidden');
        if (!show && !photo.hasAttribute('hidden')) photo.setAttribute('hidden', '');
      });
    },

    playTone(kind) {
      if (!soundEnabled || audioContext?.state !== 'running') return;
      const [startFrequency, endFrequency, duration] = TONES[kind];
      const startTime = audioContext.currentTime;
      const endTime = startTime + duration;
      const oscillator = audioContext.createOscillator();
      const gain = audioContext.createGain();
      oscillator.frequency.setValueAtTime(startFrequency, startTime);
      oscillator.frequency.exponentialRampToValueAtTime(endFrequency, endTime);
      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.linearRampToValueAtTime(0.1, startTime + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, endTime);
      oscillator.connect(gain);
      gain.connect(audioContext.destination);
      oscillator.addEventListener('ended', () => gain.disconnect(), { once: true });
      oscillator.start(startTime);
      oscillator.stop(endTime);
    }
  };
}
