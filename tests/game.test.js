const assert = require('node:assert/strict');
const Game = require('../game.js');
require('../rounds_data.js');

const { ROUND_DATA } = globalThis;
const ORIGINAL = structuredClone(ROUND_DATA);
const ALERT = { id: 'a', kind: 'notification', text: '알림', spawnAtMs: 1000, visibleMs: 2000, dangerousFor: [3] };
const TAB = { ...ALERT, id: 'b', kind: 'tab', text: '탭', spawnAtMs: 2000 };
const FILE = { ...ALERT, id: 'c', kind: 'file', text: '파일', visibleMs: 8000 };
const OUTSIDE = { ...Game.SPAWN_RECTS.file, x: 860 };

assert.deepEqual(Game.SHARE_RECT, { x: 140, y: 85, width: 720, height: 435 });
assert.deepEqual(Game.SPAWN_RECTS, {
  notification: { x: 550, y: 105, width: 280, height: 68 },
  tab: { x: 165, y: 102, width: 340, height: 48 },
  file: { x: 700, y: 350, width: 128, height: 96 }
});
assert.equal(Game.getOverlapRatio(OUTSIDE, Game.SHARE_RECT), 0);
assert.equal(Game.getOverlapRatio({ ...OUTSIDE, width: 0 }, Game.SHARE_RECT), 0);
assert.equal(Game.getOverlapRatio({ x: 130, y: 75, width: 20, height: 20 }, Game.SHARE_RECT), 0.25);

// 동시 노출 구간은 한 번만 계산하고 최초 노출 순서와 결과 스냅샷을 보존한다.
{
  const hazards = [ALERT, TAB, { ...ALERT, id: 'd', spawnAtMs: 5000 }];
  const state = Game.createGame([ROUND_DATA[0], ROUND_DATA[1], { ...ROUND_DATA[2], hazards }]);
  assert.equal(state.screen, 'start');
  assert.equal(state.roundId, null);
  Game.startRound(state, 3);
  Game.advanceTime(state, 1000);
  assert.deepEqual(state.exposedTexts, ['알림']);
  assert.equal(state.nextHazardIndex, 1);
  assert.equal(state.gauge, 0);
  const snapshot = Game.getRoundResult(state, true);
  Game.advanceTime(state, 1500);
  assert.equal(state.activeHazards.length, 2);
  assert.equal(state.gauge, 15);
  assert.equal(Game.moveHazard(state, 'a', OUTSIDE), false);
  assert.equal(Game.dropHazard(state, 'b'), false);
  assert.equal(Game.dismissHazard(state, 'b'), true);
  Game.advanceTime(state, 1500);
  assert.equal(state.gauge, 20);
  assert.deepEqual(state.activeHazards, []);
  Game.advanceTime(state, 100000);
  assert.equal(state.screen, 'result');
  assert.equal(state.elapsedMs, 75000);
  assert.equal(state.slideAttempts, 5);
  assert.equal(state.slideIndex, 5);
  assert.deepEqual(state.result, {
    passed: true, gauge: 40, accuracy: 0, safeDismissals: 0,
    score: 36, grade: 'C', exposedTexts: ['알림', '탭']
  });
  assert.deepEqual(snapshot.exposedTexts, ['알림']);
}

// 겹침 20%부터 노출되며 0%일 때만 파일을 놓아 제거할 수 있다.
{
  const state = Game.createGame([ROUND_DATA[0], ROUND_DATA[1], { ...ROUND_DATA[2], hazards: [FILE] }]);
  Game.startRound(state, 3);
  Game.advanceTime(state, 1000);
  assert.equal(Game.dismissHazard(state, 'c'), false);
  assert.notEqual(state.activeHazards[0].rect, Game.SPAWN_RECTS.file);
  const edge = { ...OUTSIDE, width: 100, x: 840 };
  assert.equal(Game.moveHazard(state, 'c', edge), true);
  assert.equal(state.activeHazards[0].overlap, 0.2);
  Game.advanceTime(state, 1000);
  assert.equal(state.gauge, 10);
  const partial = { ...edge, x: 841 };
  assert.equal(Game.moveHazard(state, 'c', partial), true);
  assert.equal(Game.dropHazard(state, 'c'), false);
  assert.deepEqual(state.activeHazards[0].rect, partial);
  Game.advanceTime(state, 1000);
  assert.equal(state.gauge, 10);
  assert.equal(Game.moveHazard(state, 'c', OUTSIDE), true);
  assert.equal(Game.dropHazard(state, 'c'), true);
  assert.equal(Game.dropHazard(state, 'c'), false);
  assert.equal(state.safeDismissals, 0);
  assert.deepEqual(state.activeHazards, []);
}

// 같은 알림도 관객에 따라 안전하며 자연 소멸에는 감점이 없다.
{
  const state = Game.createGame([
    { ...ROUND_DATA[0], hazards: [ALERT] },
    ROUND_DATA[1],
    { ...ROUND_DATA[2], hazards: [{ ...FILE, dangerousFor: [] }] }
  ]);
  Game.startRound(state, 1);
  Game.advanceTime(state, 3000);
  assert.deepEqual(state.activeHazards, []);
  assert.equal(state.safeDismissals, 0);
  assert.equal(state.gauge, 0);
  assert.deepEqual(state.exposedTexts, []);
  Game.startRound(state, 1);
  Game.advanceTime(state, 1000);
  assert.equal(Game.dismissHazard(state, 'a'), true);
  assert.equal(Game.dismissHazard(state, 'a'), false);
  assert.equal(Game.getRoundResult(state, true).score, 95);
  Game.startRound(state, 3);
  Game.advanceTime(state, 1000);
  assert.equal(Game.moveHazard(state, 'c', OUTSIDE), true);
  assert.equal(Game.dropHazard(state, 'c'), true);
  assert.equal(state.safeDismissals, 1);
  assert.equal(Game.getRoundResult(state, true).score, 95);
}

// 신호 시작과 만료의 경계 및 연속 입력을 검사한다.
{
  const state = Game.createGame([{ ...ROUND_DATA[0], hazards: [] }]);
  Game.startRound(state, 1);
  Game.advanceTime(state, 8999);
  assert.equal(Game.advanceSlide(state), false);
  Game.advanceTime(state, 1);
  assert.equal(state.slideAttempts, 1);
  assert.equal(state.cueOpenedAtMs, 9000);
  assert.equal(Game.advanceSlide(state), true);
  assert.equal(Game.advanceSlide(state), false);
  Game.advanceTime(state, 12999);
  assert.equal(Game.advanceSlide(state), true);
  Game.advanceTime(state, 12001);
  assert.equal(Game.advanceSlide(state), false);
  assert.equal(state.cueOpenedAtMs, null);
  assert.equal(state.slideIndex, 3);
  assert.equal(state.slideHits, 2);
  assert.equal(state.slideAttempts, 3);
  const result = Game.getRoundResult(state, true);
  assert.equal(result.accuracy, 2 / 3);
  assert.equal(result.score, 87);
  assert.equal(result.grade, 'A');
}

// 게이지 100과 종료가 동시에 발생해도 실패하며 남은 시간과 입력은 무시한다.
for (const durationMs of [11000, 12000]) {
  const hazards = [{ ...ALERT, dangerousFor: [1], visibleMs: 10000 }];
  const slides = [ROUND_DATA[0].slides[0], ROUND_DATA[0].slides.at(-1)];
  const state = Game.createGame([{ ...ROUND_DATA[0], durationMs, hazards, slides }]);
  Game.startRound(state, 1);
  const initial = structuredClone(state);
  Game.advanceTime(state, -1);
  Game.advanceTime(state, 0);
  assert.deepEqual(state, initial);
  Game.advanceTime(state, 20000);
  assert.equal(state.screen, 'failure');
  for (const stepMs of [1, 16]) {
    const split = structuredClone(initial);
    Game.advanceTime(split, 1000);
    for (let elapsed = 0; elapsed < 10000; elapsed += stepMs) {
      Game.advanceTime(split, stepMs);
    }
    assert.deepEqual(split, state);
  }
  assert.equal(state.gauge, 100);
  assert.equal(state.elapsedMs, 11000);
  const failed = structuredClone(state);
  Game.advanceTime(state, 2000);
  assert.equal(Game.advanceSlide(state), false);
  assert.equal(Game.dismissHazard(state, 'a'), false);
  Game.retryRound(state);
  assert.deepEqual(state, failed);
  Game.confirmFailure(state);
  assert.equal(state.screen, 'result');
  assert.equal(state.result.passed, false);
  assert.equal(state.result.grade, 'F');
  Game.continueGame(state);
  assert.equal(state.screen, 'result');
  Game.retryRound(state);
  assert.deepEqual(state, initial);
}

// 등급 경계 및 점수 하한을 확인한다.
{
  const state = Game.createGame(ROUND_DATA);
  Game.startRound(state, 1);
  for (const [safeDismissals, score, grade] of [[2, 90, 'S'], [4, 80, 'A'], [6, 70, 'B'], [7, 65, 'C'], [21, 0, 'C']]) {
    state.safeDismissals = safeDismissals;
    const result = Game.getRoundResult(state, true);
    assert.equal(result.score, score);
    assert.equal(result.grade, grade);
  }
}

// 실제 라운드별 신호와 방해 요소 구성을 검사하고 방치와 정상 조작을 비교한다.
const CUES = [[9000, 20000, 32000], [10000, 22000, 35000, 48000], [10000, 23000, 37000, 51000, 65000]];
const KINDS = ['notification', 'tab', 'file'];
const state = Game.createGame(ROUND_DATA);
Game.startRound(state, 1);
assert.equal(ROUND_DATA.length, 3);
for (const [index, round] of ROUND_DATA.entries()) {
  assert.equal(round.id, index + 1);
  assert.equal(round.durationMs, [45000, 60000, 75000][index]);
  for (const key of ['name', 'audience', 'setting', 'failureSpeaker', 'failureLine']) {
    assert.equal(typeof round[key], 'string');
    assert.ok(round[key].trim().length > 0);
  }
  assert.deepEqual(round.slides.map(slide => slide.cueAtMs), [...CUES[index], null]);
  for (const slide of round.slides) {
    assert.equal(typeof slide.title, 'string');
    assert.equal(typeof slide.body, 'string');
  }
  const endByKind = new Map();
  const risks = new Set();
  let previousMs = 0;
  for (const hazard of round.hazards) {
    assert.equal(typeof hazard.id, 'string');
    assert.equal(typeof hazard.text, 'string');
    assert.ok(Array.isArray(hazard.dangerousFor));
    assert.ok(hazard.dangerousFor.every(id => [1, 2, 3].includes(id)));
    assert.ok(Number.isFinite(hazard.spawnAtMs));
    assert.ok(Number.isFinite(hazard.visibleMs));
    assert.ok(hazard.spawnAtMs >= previousMs && hazard.spawnAtMs < round.durationMs);
    assert.ok(hazard.spawnAtMs >= (endByKind.get(hazard.kind) ?? 0));
    assert.ok(hazard.visibleMs > 0);
    previousMs = hazard.spawnAtMs;
    endByKind.set(hazard.kind, hazard.spawnAtMs + hazard.visibleMs);
    risks.add(hazard.dangerousFor.includes(round.id));
  }
  assert.deepEqual(new Set(endByKind.keys()), new Set(KINDS.slice(0, round.id)));
  assert.deepEqual(risks, new Set([true, false]));

  const idle = Game.createGame(ROUND_DATA);
  Game.startRound(idle, round.id);
  Game.advanceTime(idle, round.durationMs);
  assert.equal(idle.screen, 'failure');
  assert.equal(idle.gauge, 100);

  assert.equal(state.screen, 'round');
  assert.equal(state.roundId, round.id);
  assert.equal(state.elapsedMs, 0);
  const events = [...CUES[index], ...round.hazards.map(hazard => hazard.spawnAtMs)];
  for (const time of events.sort((a, b) => a - b)) {
    Game.advanceTime(state, time - state.elapsedMs);
    if (state.cueOpenedAtMs !== null) {
      assert.equal(Game.advanceSlide(state), true);
    }
    for (const { config } of [...state.activeHazards]) {
      if (!config.dangerousFor.includes(round.id)) continue;
      if (config.kind === 'file') {
        assert.equal(Game.moveHazard(state, config.id, OUTSIDE), true);
        assert.equal(Game.dropHazard(state, config.id), true);
      } else {
        assert.equal(Game.dismissHazard(state, config.id), true);
      }
    }
  }
  Game.advanceTime(state, round.durationMs - state.elapsedMs);
  assert.equal(state.screen, 'result');
  assert.equal(state.result.passed, true);
  assert.equal(state.result.score, 100);
  assert.equal(state.result.grade, 'S');
  assert.equal(state.slideHits, CUES[index].length);
  Game.continueGame(state);
}
assert.equal(state.screen, 'ending');

// 실제 대본에서 반응 시간과 위험 요소 한 번을 놓쳤을 때의 여유를 검사한다.
for (const [index, round] of ROUND_DATA.entries()) {
  const risks = round.hazards.filter(hazard => hazard.dangerousFor.includes(round.id));
  const scenarios = [
    { delayMs: 1000, expectedGauge: [40, 60, 70][index] },
    { delayMs: 1250, expectedGauge: [50, 75, 87.5][index] },
    { delayMs: 1500, expectedGauge: [60, 90, 100][index] },
    ...risks.map(missed => ({ delayMs: 1000, missed }))
  ];
  for (const { delayMs, expectedGauge, missed } of scenarios) {
    const attempt = Game.createGame(ROUND_DATA);
    Game.startRound(attempt, round.id);
    const actions = [
      ...CUES[index].map(time => ({ time: time + 500 })),
      ...risks.filter(hazard => hazard !== missed).map(hazard => ({
        time: hazard.spawnAtMs + delayMs,
        hazard
      }))
    ].sort((a, b) => a.time - b.time);
    for (const { time, hazard } of actions) {
      Game.advanceTime(attempt, time - attempt.elapsedMs);
      if (attempt.screen !== 'round') break;
      if (!hazard) {
        assert.equal(Game.advanceSlide(attempt), true);
      } else if (hazard.kind === 'file') {
        assert.equal(Game.moveHazard(attempt, hazard.id, OUTSIDE), true);
        assert.equal(Game.dropHazard(attempt, hazard.id), true);
      } else {
        assert.equal(Game.dismissHazard(attempt, hazard.id), true);
      }
    }
    Game.advanceTime(attempt, round.durationMs - attempt.elapsedMs);
    assert.equal(attempt.screen, expectedGauge === 100 ? 'failure' : 'result');
    if (missed) {
      assert.ok(attempt.gauge < 100, missed.id);
      assert.equal(attempt.result.accuracy, 1);
    } else {
      assert.equal(attempt.gauge, expectedGauge);
    }
  }
}

assert.deepEqual(ROUND_DATA, ORIGINAL);
console.log('게임 엔진과 세 라운드 검증 통과');
