const assert = require('node:assert/strict');
const { toDatePlan } = require('../src/utils/datePlan.ts');

// Example responses, deliberately offline. The app requests the refinement from its API.
const day = new Date('2026-05-16T00:00:00+09:00');
const original = [
  { time: '13:00', emoji: '🍜', place: '골목 국수집', activity: '점심 먹기', tip: '창가 자리에 앉아 보세요.' },
  { time: '15:00', emoji: '🌳', place: '강변 공원', activity: '산책하기', tip: '강변길을 따라 걸어보세요.' },
  { time: '17:00', emoji: '☕', place: '노을 카페', activity: '커피 마시기', tip: '디저트를 나눠 드세요.' },
];
const indoorStop = {
  time: '15:00', emoji: '🎨', place: '작은 미술관', activity: '전시 보기', tip: '서로 좋아하는 그림을 한 점씩 골라보세요.',
};
const revised = original.map((stop, index) => index === 1 ? indoorStop : stop);
const plans = revised.map(stop => toDatePlan(stop, day, 'course'));
const single = toDatePlan(indoorStop, day, 'single');

assert.equal(plans.length, 3);
assert.equal(plans[0].title, original[0].activity);
assert.equal(plans[2].title, original[2].activity);
assert.equal(plans[1].memo, '[AI코스] 15:00 · 작은 미술관 — 서로 좋아하는 그림을 한 점씩 골라보세요.');
assert.equal(single.memo, '[AI 추천] 15:00 · 작은 미술관 — 서로 좋아하는 그림을 한 점씩 골라보세요.');
assert.ok(plans.every(plan => plan.dateAt === day.toISOString()));
console.log('Rain forecast · 15:00 outdoor walk → gallery visit\n');
for (const plan of plans) console.log(plan.memo);
