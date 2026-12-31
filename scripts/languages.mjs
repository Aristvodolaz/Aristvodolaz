import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import { github } from './github.mjs';

const fields = `edges { size node { name } } pageInfo { hasNextPage endCursor }`;
const repositories = `query Languages($login: String!, $after: String) {
  user(login: $login) {
    repositories(first: 50, after: $after, privacy: PUBLIC, isFork: false, ownerAffiliations: [OWNER]) {
      totalCount
      pageInfo { hasNextPage endCursor }
      nodes { id languages(first: 100) { ${fields} } }
    }
  }
}`;
const moreLanguages = `query MoreLanguages($id: ID!, $after: String!) {
  node(id: $id) { ... on Repository { languages(first: 100, after: $after) { ${fields} } } }
}`;

function next({ hasNextPage, endCursor }, previous) {
  if (!hasNextPage) return null;
  if (!endCursor || endCursor === previous) throw new Error('Invalid GitHub cursor');
  return endCursor;
}

export async function collect(login, request = github) {
  const bytes = new Map(), seen = new Set();
  let after = null;
  do {
    const { user } = await request(repositories, { login, after });
    const page = user.repositories;
    for (const repo of page.nodes) {
      if (!repo.id || seen.has(repo.id)) throw new Error('Invalid or duplicate repository');
      seen.add(repo.id);
      let languages = repo.languages, cursor = null;
      do {
        for (const { size, node: { name } } of languages.edges) {
          if (!Number.isSafeInteger(size) || size < 0 || !name) throw new Error('Invalid language data');
          if (size) bytes.set(name, (bytes.get(name) ?? 0) + size);
        }
        cursor = next(languages.pageInfo, cursor);
        if (cursor) languages = (await request(moreLanguages, { id: repo.id, after: cursor })).node.languages;
      } while (cursor);
    }
    after = next(page.pageInfo, after);
    if (!after && seen.size !== page.totalCount) throw new Error('Incomplete repository list');
  } while (after);
  if (!bytes.size) throw new Error('No language data received');
  return bytes;
}

export function shares(bytes) {
  const rows = [...bytes].map(([name, size]) => ({ name, size }))
    .sort((a, b) => b.size - a.size || a.name.localeCompare(b.name, 'en'));
  const total = rows.reduce((sum, row) => sum + row.size, 0);
  if (!Number.isSafeInteger(total) || total < 1) throw new Error('Invalid byte total');
  if (rows.length > 8) {
    const rest = rows.splice(7);
    rows.push({ name: 'Other', size: rest.reduce((sum, row) => sum + row.size, 0) });
  }
  // Distribute remaining tenths by largest remainder so labels sum to exactly 100.0%.
  for (const row of rows) row.units = Math.floor(row.size * 1000 / total);
  const remaining = 1000 - rows.reduce((sum, row) => sum + row.units, 0);
  const remainder = row => row.size * 1000 % total;
  const ranked = [...rows].sort((a, b) => remainder(b) - remainder(a));
  for (let i = 0; i < remaining; i++) ranked[i].units++;
  return rows;
}

const escape = s => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
const palette = ['#6bf0c4','#66baff','#c0a3ff','#ffb580','#ff86ab','#f5d875','#78dbe6','#90a3be'];
const percent = row => (row.units / 10).toFixed(1) + '%';

export function renderLanguages(bytes) {
  const rows = shares(bytes);
  const circumference = 2 * Math.PI * 87;
  let offset = 0;
  const arcs = rows.map((row, i) => {
    const length = row.units * circumference / 1000;
    const arc = `    <circle r="87" stroke="${palette[i]}" stroke-dasharray="${length} ${circumference}" stroke-dashoffset="${-offset}"/>`;
    offset += length;
    return arc;
  });
  const labels = rows.map((row, i) => {
    const x = i < 4 ? 299 : 646;
    const y = 52 + i % 4 * 53;
    const fit = row.name.length > 15 ? ' textLength="183" lengthAdjust="spacingAndGlyphs"' : '';
    return `    <g transform="translate(${x} ${y})">
      <circle r="7" fill="${palette[i]}"/>
      <text x="20" y="7" fill="#e1edfa" font-size="21"${fit}>${escape(row.name)}</text>
      <text x="306" y="7" fill="${palette[i]}" font-size="22" font-weight="700" text-anchor="end">${percent(row)}</text>
    </g>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="264" viewBox="0 0 1000 264" role="img" aria-labelledby="title detail">
  <title id="title">Languages by code size</title>
  <desc id="detail">${rows.map(row => escape(row.name) + ' ' + percent(row)).join(', ')}</desc>
  <rect width="1000" height="264" rx="22" fill="#0b192a"/>
  <g transform="translate(137 132) rotate(-90)" fill="none" stroke-width="24">
${arcs.join('\n')}
  </g>
  <g font-family="Segoe UI,Arial,sans-serif">
    <g text-anchor="middle">
      <text x="137" y="137" font-size="49" font-weight="700" fill="#f3f8ff">${bytes.size}</text>
      <text x="137" y="164" font-size="19" fill="#b9cedf">languages</text>
    </g>
    <path d="M265 38V226" stroke="#28425b"/>
${labels.join('\n')}
  </g>
</svg>\n`;
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const bytes = await collect(process.env.GITHUB_REPOSITORY_OWNER);
  await writeFile(new URL('../assets/languages.svg', import.meta.url), renderLanguages(bytes));
}
