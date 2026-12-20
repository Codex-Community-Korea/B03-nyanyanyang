'use strict';

{
  const SHARE_RECT = { x: 140, y: 85, width: 720, height: 435 };
  const SPAWN_RECTS = {
    notification: { x: 550, y: 105, width: 280, height: 68 },
    tab: { x: 165, y: 102, width: 340, height: 48 },
    file: { x: 700, y: 350, width: 128, height: 96 }
  };
  const EXPOSURE_THRESHOLD = 0.2;
  const CUE_DURATION_MS = 2000;
  const MS_PER_GAUGE_POINT = 100;
  const TIME_EPSILON_MS = 1e-7;

  function createGame(rounds) {
    return {
      rounds,
      screen: 'start',
      roundId: null,
      elapsedMs: 0,
      gauge: 0,
      activeHazards: [],
      nextHazardIndex: 0,
      exposedTexts: [],
      safeDismissals: 0,
      slideIndex: 0,
      cueOpenedAtMs: null,
      slideHits: 0,
      slideAttempts: 0,
      result: null
    };
  }

  function startRound(state, roundId) {
    if (!state.rounds.some(round => round.id === roundId)) return;
    Object.assign(state, createGame(state.rounds), { screen: 'round', roundId });
    // 0초에 등장하는 요소와 신호는 첫 입력 전에 적용한다.
    advanceTime(state, 0);
  }

  function advanceTime(state, deltaMs) {
    if (state.screen !== 'round' || !Number.isFinite(deltaMs) || deltaMs < 0) return;
    const round = state.rounds.find(item => item.id === state.roundId);
    const targetMs = Math.min(state.elapsedMs + deltaMs, round.durationMs);

    while (true) {
      const now = state.elapsedMs;
      let nextMs = targetMs;
      for (let i = state.activeHazards.length - 1; i >= 0; i--) {
        const { config } = state.activeHazards[i];
        const endMs = config.spawnAtMs + config.visibleMs;
        if (endMs <= now) {
          state.activeHazards.splice(i, 1);
        } else {
          nextMs = Math.min(nextMs, endMs);
        }
      }

      let hazard = round.hazards[state.nextHazardIndex];
      while (hazard && hazard.spawnAtMs <= now) {
        const rect = { ...SPAWN_RECTS[hazard.kind] };
        const overlap = getOverlapRatio(rect, SHARE_RECT);
        state.activeHazards.push({ config: hazard, rect, overlap });
        nextMs = Math.min(nextMs, hazard.spawnAtMs + hazard.visibleMs);
        state.nextHazardIndex++;
        hazard = round.hazards[state.nextHazardIndex];
      }
      if (hazard) nextMs = Math.min(nextMs, hazard.spawnAtMs);

      if (state.cueOpenedAtMs !== null && now >= state.cueOpenedAtMs + CUE_DURATION_MS) {
        state.slideIndex++;
        state.cueOpenedAtMs = null;
      }
      const cueAtMs = round.slides[state.slideIndex]?.cueAtMs;
      if (cueAtMs != null) {
        if (state.cueOpenedAtMs === null && cueAtMs <= now) {
          state.cueOpenedAtMs = cueAtMs;
          state.slideAttempts++;
        }
        nextMs = Math.min(nextMs, state.cueOpenedAtMs === null ? cueAtMs : cueAtMs + CUE_DURATION_MS);
      }

      // 동시에 노출된 문구를 모두 기록하되 게이지에는 한 구간만 반영한다.
      let exposed = false;
      for (const { config, overlap } of state.activeHazards) {
        if (overlap >= EXPOSURE_THRESHOLD && config.dangerousFor.includes(state.roundId)) {
          exposed = true;
          if (!state.exposedTexts.includes(config.text)) state.exposedTexts.push(config.text);
        }
      }

      if (state.gauge >= 100 || now >= round.durationMs) {
        const passed = state.gauge < 100;
        state.screen = passed ? 'result' : 'failure';
        state.result = getRoundResult(state, passed);
        return;
      }
      if (now >= targetMs) return;

      if (exposed) {
        // 누적 비노출 시간을 기준으로 계산해 프레임마다 게이지의 오차가 쌓이지 않게 한다.
        const safeMs = now - state.gauge * MS_PER_GAUGE_POINT;
        const baseMs = Math.abs(safeMs - Math.round(safeMs)) < TIME_EPSILON_MS ? Math.round(safeMs) : safeMs;
        const failureMs = baseMs + 100 * MS_PER_GAUGE_POINT;
        if (failureMs <= nextMs + TIME_EPSILON_MS) {
          if (failureMs < nextMs - TIME_EPSILON_MS) nextMs = failureMs;
          state.gauge = 100;
        } else {
          state.gauge = (nextMs - baseMs) / MS_PER_GAUGE_POINT;
        }
      }
      state.elapsedMs = nextMs;
    }
  }

  function getOverlapRatio(itemRect, shareRect) {
    const { x, y, width, height } = itemRect;
    if (width <= 0 || height <= 0 || shareRect.width <= 0 || shareRect.height <= 0) return 0;
    const right = Math.min(x + width, shareRect.x + shareRect.width);
    const bottom = Math.min(y + height, shareRect.y + shareRect.height);
    const overlapWidth = Math.max(0, right - Math.max(x, shareRect.x));
    const overlapHeight = Math.max(0, bottom - Math.max(y, shareRect.y));
    const ratio = Math.min(1, overlapWidth * overlapHeight / (width * height));
    // 소수 좌표에서 경계의 어느 쪽으로 드래그해도 정확히 20%인 지점을 동일하게 판정한다.
    return Math.abs(ratio - EXPOSURE_THRESHOLD) < 1e-14 ? EXPOSURE_THRESHOLD : ratio;
  }

  function dismissHazard(state, hazardId) {
    if (state.screen !== 'round') return false;
    const index = state.activeHazards.findIndex(item => item.config.id === hazardId);
    if (index < 0 || state.activeHazards[index].config.kind === 'file') return false;
    const [item] = state.activeHazards.splice(index, 1);
    if (!item.config.dangerousFor.includes(state.roundId)) state.safeDismissals++;
    return true;
  }

  function moveHazard(state, hazardId, rect) {
    if (state.screen !== 'round') return false;
    const item = state.activeHazards.find(active => active.config.id === hazardId);
    if (!item || item.config.kind !== 'file') return false;
    item.rect = { ...rect };
    item.overlap = getOverlapRatio(item.rect, SHARE_RECT);
    const { dangerousFor, text } = item.config;
    if (item.overlap >= EXPOSURE_THRESHOLD && dangerousFor.includes(state.roundId)
        && !state.exposedTexts.includes(text)) {
      state.exposedTexts.push(text);
    }
    return true;
  }

  function dropHazard(state, hazardId) {
    if (state.screen !== 'round') return false;
    const index = state.activeHazards.findIndex(item => item.config.id === hazardId);
    const item = state.activeHazards[index];
    if (!item || item.config.kind !== 'file' || item.overlap !== 0) return false;
    state.activeHazards.splice(index, 1);
    if (!item.config.dangerousFor.includes(state.roundId)) state.safeDismissals++;
    return true;
  }

  function advanceSlide(state) {
    if (state.screen !== 'round' || state.cueOpenedAtMs === null) return false;
    state.slideHits++;
    state.slideIndex++;
    state.cueOpenedAtMs = null;
    return true;
  }

  function getRoundResult(state, passed) {
    const { gauge, slideHits, slideAttempts, safeDismissals } = state;
    const accuracy = slideAttempts === 0 ? 1 : slideHits / slideAttempts;
    const points = Math.round(0.6 * (100 - gauge) + 40 * accuracy - 5 * safeDismissals);
    const score = Math.max(0, Math.min(100, points));
    const grade = !passed ? 'F' : score >= 90 ? 'S' : score >= 80 ? 'A' : score >= 70 ? 'B' : 'C';
    return { passed, gauge, accuracy, safeDismissals, score, grade, exposedTexts: [...state.exposedTexts] };
  }

  function confirmFailure(state) {
    if (state.screen === 'failure') state.screen = 'result';
  }

  function retryRound(state) {
    if (state.screen === 'result') startRound(state, state.roundId);
  }

  function continueGame(state) {
    if (state.screen !== 'result' || !state.result.passed) return;
    if (state.roundId === 3) {
      state.screen = 'ending';
    } else {
      startRound(state, state.roundId + 1);
    }
  }

  globalThis.Game = {
    SHARE_RECT,
    SPAWN_RECTS,
    createGame,
    startRound,
    advanceTime,
    getOverlapRatio,
    dismissHazard,
    moveHazard,
    dropHazard,
    advanceSlide,
    getRoundResult,
    confirmFailure,
    retryRound,
    continueGame
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = globalThis.Game;
}
