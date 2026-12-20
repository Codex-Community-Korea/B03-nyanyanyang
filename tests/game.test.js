const {execFileSync} = require('node:child_process');
const path = require('node:path');

const tests = [
  'difficulty.cjs',
  'stage1.cjs',
  'round2.cjs',
  'round34.cjs',
  'endless.cjs',
  'endless-evolution.cjs',
  'long-notes.cjs',
  'sound.cjs',
  'notice-grace.cjs'
];

for (const test of tests) {
  console.log(`\n--- ${test} ---`);
  execFileSync(process.execPath, [path.join(__dirname, test)], {stdio: 'inherit'});
}

console.log(`\n게임 시나리오 ${tests.length}개 검증 통과`);
