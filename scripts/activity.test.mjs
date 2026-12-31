import test from 'node:test';
import assert from 'node:assert/strict';
import { monthsFor, summarize, render } from './activity.mjs';

const now = new Date('2025-01-02T04:23:00Z');
function fixture() {
  const contributionDays = [];
  for (const day = new Date('2024-02-01'); day <= now; day.setUTCDate(day.getUTCDate() + 1)) {
    const date = day.toISOString().slice(0, 10);
    const n = { '2024-02-29': 7, '2024-12-31': 1, '2025-01-01': 3, '2025-01-02': 2 }[date];
    contributionDays.push({ date, contributionCount: n ?? 0 });
  }
  const user = { repositories: { totalCount: 9 },
    contributionsCollection: { contributionCalendar: { weeks: [{ contributionDays }] } } };
  return { user, contributionDays };
}

test('retains the previous year, leap day and current day exactly once', () => {
  const { user, contributionDays } = fixture();
  contributionDays.push({ date: '2024-01-31', contributionCount: 99 });
  const result = summarize(user, now);
  assert.equal(monthsFor(now)[0].toISOString(), '2024-02-01T00:00:00.000Z');
  assert.deepEqual(result.totals, [7,0,0,0,0,0,0,0,0,0,1,5]);
  assert.deepEqual([result.active, result.peak, result.repos], [4,7,9]);
  assert.match(render(result), /13 contributions on 4 days/);
});

test('zero activity is valid and produces finite chart coordinates', () => {
  const { user, contributionDays } = fixture();
  for (const day of contributionDays) day.contributionCount = 0;
  const svg = render(summarize(user, now));
  assert.doesNotMatch(svg, /NaN|Infinity|undefined/);
  assert.match(svg, /0 contributions on 0 days/);
});

test('refuses partial, duplicated or invalid data', () => {
  const { user, contributionDays } = fixture();
  const last = contributionDays.pop();
  assert.throws(() => summarize(user, now), /Incomplete/);
  contributionDays.push(last, last);
  assert.throws(() => summarize(user, now), /Duplicate/);
  contributionDays.pop();
  last.contributionCount = -1;
  assert.throws(() => summarize(user, now), /Invalid/);
});
