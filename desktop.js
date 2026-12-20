'use strict';

{
  const DEBUG = new URLSearchParams(location.search).get('debug') === '1';
  const SCREENS = ['start', 'round', 'failure', 'result', 'ending'];
  const FEEDBACK_MS = 1500;
  const layer = document.getElementById('hazard-layer');
  const debugPanel = document.getElementById('debug-panel');
  const main = document.querySelector('main');
  let initialized = false;
  let speed = 1;
  let previousHazards = null;
  let previousScreen = null;
  let previousDismissals = 0;
  let feedbackUntilMs = 0;

  globalThis.Desktop = {
    init() {
      if (initialized) return;
      initialized = true;
      Fx.init();
      let state = Game.createGame(ROUND_DATA);
      let lastTime = null;

      // 캡처 단계에서 각 입력의 시각까지 먼저 진행하고, 숨겨진 시간은 제외한다.
      for (const type of ['click', 'pointerdown', 'pointermove', 'pointerup', 'pointercancel', 'keydown']) {
        document.addEventListener(type, event => {
          if (document.hidden) return;
          const time = event.timeStamp;
          if (lastTime !== null && time <= lastTime) return;
          if (state.screen === 'round' && lastTime !== null) {
            Game.advanceTime(state, (time - lastTime) * speed);
            if (state.screen !== 'round') Desktop.render(state);
          }
          lastTime = time;
        }, true);
      }
      document.addEventListener('visibilitychange', event => {
        if (document.hidden && lastTime !== null) {
          Game.advanceTime(state, (event.timeStamp - lastTime) * speed);
          Desktop.render(state);
        }
        lastTime = document.hidden ? null : event.timeStamp;
      });

      const actions = {
        'start-button': () => Game.startRound(state, 1),
        'failure-confirm': () => Game.confirmFailure(state),
        'retry-button': () => Game.retryRound(state),
        'next-button': () => Game.continueGame(state),
        'ending-restart': () => { state = Game.createGame(ROUND_DATA); }
      };
      for (const [id, action] of Object.entries(actions)) {
        document.getElementById(id).addEventListener('click', () => {
          action();
          Desktop.render(state);
        });
      }

      Hazards.bind(layer, {
        onDismiss(hazardId) {
          if (Game.dismissHazard(state, hazardId)) Fx.playTone('dismissed');
          Desktop.render(state);
        },
        onMove(hazardId, rect) {
          Game.moveHazard(state, hazardId, rect);
          Desktop.render(state);
        },
        onDrop(hazardId) {
          if (Game.dropHazard(state, hazardId)) Fx.playTone('dismissed');
          Desktop.render(state);
        }
      });
      Presentation.bind(() => {
        Game.advanceSlide(state);
        Desktop.render(state);
      });

      debugPanel.hidden = !DEBUG;
      if (DEBUG) {
        document.addEventListener('keydown', event => {
          if (event.repeat || event.altKey || event.ctrlKey || event.metaKey) return;
          if (['1', '2', '3'].includes(event.key)) {
            Game.startRound(state, Number(event.key));
          } else if (event.key.toLowerCase() === 'f') {
            speed = speed === 1 ? 2 : 1;
          } else {
            return;
          }
          Desktop.render(state);
        });
      }

      Desktop.render(state);
      requestAnimationFrame(function frame(time) {
        // 입력 시각보다 이른 프레임에서는 기준 시각을 되돌리지 않는다.
        if (!document.hidden) {
          if (lastTime !== null && state.screen === 'round') {
            Game.advanceTime(state, (time - lastTime) * speed);
            Desktop.render(state);
          }
          lastTime = Math.max(lastTime ?? time, time);
        }
        requestAnimationFrame(frame);
      });
    },

    render(state) {
      for (const screen of SCREENS) {
        const element = document.getElementById(screen + '-screen');
        if (element.hidden !== (state.screen !== screen)) element.hidden = state.screen !== screen;
      }
      if (previousScreen !== state.screen) {
        main.scrollTop = 0;
        previousScreen = state.screen;
      }

      const round = state.rounds.find(item => item.id === state.roundId);
      if (previousHazards !== state.activeHazards) {
        previousHazards = state.activeHazards;
        previousDismissals = 0;
        feedbackUntilMs = 0;
      }
      if (state.safeDismissals > previousDismissals) {
        feedbackUntilMs = state.elapsedMs + FEEDBACK_MS;
        previousDismissals = state.safeDismissals;
      }

      const feedback = document.getElementById('audience-feedback');
      const message = state.screen === 'round' && state.elapsedMs < feedbackUntilMs ? '어? 왜 숨겨요?' : '';
      if (feedback.textContent !== message) feedback.textContent = message;

      if (state.screen === 'round') {
        const seconds = Math.ceil((round.durationMs - state.elapsedMs) / 1000);
        const minutesText = String(Math.floor(seconds / 60)).padStart(2, '0');
        const secondsText = String(seconds % 60).padStart(2, '0');
        const hud = {
          'round-label': `${round.id}라운드 ${round.name} · ${round.audience}`,
          'round-timer': minutesText + ':' + secondsText,
          'gauge-value': String(Math.floor(state.gauge))
        };
        for (const [id, value] of Object.entries(hud)) {
          const field = document.getElementById(id);
          if (field.textContent !== value) field.textContent = value;
        }
        const gauge = document.getElementById('gauge');
        if (gauge.value !== state.gauge) gauge.value = state.gauge;
      } else if (state.screen === 'failure') {
        document.getElementById('failure-line').textContent = `${round.failureSpeaker} “${round.failureLine}”`;
      } else if (state.screen === 'result') {
        const { grade, score, gauge, accuracy, safeDismissals, exposedTexts, passed } = state.result;
        document.getElementById('result-grade').textContent = grade;
        document.getElementById('result-stats').textContent =
          `${score}점 · 웅성임 ${Math.floor(gauge)} · 슬라이드 정확도 ${Math.round(accuracy * 100)}% · 안전 항목 제거 ${safeDismissals}회`;
        const list = document.getElementById('exposed-list');
        list.replaceChildren();
        for (const text of exposedTexts.length ? exposedTexts : ['없음']) {
          const item = document.createElement('li');
          item.textContent = text;
          list.append(item);
        }
        const next = document.getElementById('next-button');
        next.hidden = !passed;
        next.textContent = state.roundId === 3 ? '엔딩 보기' : '다음 라운드';
      }

      Hazards.render(layer, state);
      Presentation.render(state);
      Fx.render(state);
      if (DEBUG) {
        const lines = [
          `경과 ${(state.elapsedMs / 1000).toFixed(2)}초 · 게이지 ${state.gauge.toFixed(2)} · ${speed}배속`
        ];
        for (const { config, overlap } of state.activeHazards) {
          lines.push(`${config.id} ${(overlap * 100).toFixed(1)}%`);
        }
        debugPanel.textContent = lines.join('\n');
      }
    }
  };

  Desktop.init();
}
