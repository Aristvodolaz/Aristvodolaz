import test from 'node:test';
import assert from 'node:assert/strict';
import { collect, shares, renderLanguages } from './languages.mjs';

const pageInfo = (cursor = null) => ({ hasNextPage: !!cursor, endCursor: cursor });
const languages = (name, size, cursor) => ({ edges: [{ node: { name }, size }], pageInfo: pageInfo(cursor) });
const page = (id, entries, cursor) => ({ user: { repositories: {
  totalCount: 2, pageInfo: pageInfo(cursor), nodes: [{ id, languages: entries }]
} } });

test('all pages contribute bytes, not repository counts', async () => {
  const request = async (q, vars) => {
    if (vars.id) {
      assert.equal(vars.after, 'more-languages');
      return { node: { languages: languages('Swift', 10) } };
    }
    assert.match(q, /privacy: PUBLIC, isFork: false, ownerAffiliations: \[OWNER\]/);
    return vars.after === 'more-repos' ? page('b', languages('Kotlin', 1))
      : page('a', languages('Kotlin', 89, 'more-languages'), 'more-repos');
  };
  const rows = shares(await collect('user', request));
  assert.deepEqual(rows.map(row => row.units), [900, 100]);
});

test('rounding and grouped languages preserve all bytes and exactly 100%', () => {
  const equal = new Map([['A', 1], ['B', 1], ['C', 1]]);
  assert.deepEqual(shares(equal).map(r => r.units), [334,333,333]);
  const rows = shares(new Map(Array.from({length: 10}, (_, i) => ['Lang' + i, i + 1])));
  assert.equal(rows.length, 8);
  assert.equal(rows.at(-1).name, 'Other');
  assert.equal(rows.at(-1).size, 6);
  assert.equal(rows.reduce((a, r) => a + r.units, 0), 1000);
  assert.match(renderLanguages(new Map([['A&B', 3]])), /A&amp;B 100.0%/);
});

test('rejects broken input before publishing', async () => {
  await assert.rejects(collect('u', async () => page('a', languages('Kotlin', -1))), /Invalid/);
  await assert.rejects(collect('u', async () => page('a', languages('Kotlin', 1))), /Incomplete/);
  assert.throws(() => shares(new Map()), /Invalid/);
});
