import { writeFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const query = `query Profile($login: String!, $from: DateTime!, $to: DateTime!) {
  user(login: $login) {
    repositories(privacy: PUBLIC, ownerAffiliations: [OWNER]) { totalCount }
    contributionsCollection(from: $from, to: $to) {
      contributionCalendar { weeks { contributionDays { date contributionCount } } }
    }
  }
}`;

const isoDay = date => date.toISOString().slice(0, 10);
const monthLabel = date => date.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });

// Eleven previous calendar months plus the current month to date.
export function monthsFor(now) {
  return Array.from({ length: 12 }, (_, i) =>
    new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 11 + i, 1)));
}

function count(value) {
  if (!Number.isSafeInteger(value) || value < 0) throw new Error('Invalid GitHub count');
  return value;
}

export function summarize(user, now) {
  const months = monthsFor(now);
  const end = isoDay(now);
  const days = new Map();
  for (const week of user.contributionsCollection.contributionCalendar.weeks) {
    for (const { date, contributionCount } of week.contributionDays) {
      if (days.has(date)) throw new Error('Duplicate calendar day');
      days.set(date, count(contributionCount));
    }
  }
  const totals = months.map(() => 0);
  let active = 0, peak = 0;
  for (const day = new Date(months[0]); isoDay(day) <= end; day.setUTCDate(day.getUTCDate() + 1)) {
    const n = days.get(isoDay(day));
    if (n === undefined) throw new Error('Incomplete calendar at ' + isoDay(day));
    totals[(12 + day.getUTCMonth() - months[0].getUTCMonth()) % 12] += n;
    if (n) active++;
    peak = Math.max(peak, n);
  }
  return { months, totals, active, peak, repos: count(user.repositories.totalCount), end };
}

export function render({ months, totals, active, peak, repos, end }) {
  const sum = totals.reduce((a, b) => a + b, 0);
  const max = Math.max(...totals);
  const stats = [[sum, 'contributions'], [active, 'active days'], [peak, 'best day'], [repos, 'public repos']];
  const start = monthLabel(months[0]) + ' ' + months[0].getUTCFullYear();
  const metrics = stats.map(([n, label], i) => `    <g transform="translate(${125 + 250 * i} 0)">
      <text y="61" font-size="46" font-weight="700" fill="${i ? '#f3f8ff' : '#75f4cc'}">${n}</text>
      <text y="92" font-size="21" fill="#b9cedf">${label}</text>
    </g>`).join('\n');
  const bars = totals.map((n, i) => {
    const h = n ? Math.max(3, Math.round(115 * n / max)) : 0;
    const best = max > 0 && n === max;
    return `    <g transform="translate(${82 + i * 76} 0)">
      <text y="${266 - h}" font-size="18" font-weight="600" fill="${best ? '#7df6ce' : '#c6def2'}">${n}</text>
      <rect x="-22" y="${276 - h}" width="44" height="${h}" rx="5" fill="url(#${best ? 'peak' : 'bar'})"/>
      <text y="305" font-size="18" fill="#b9cedf">${monthLabel(months[i])}</text>
    </g>`;
  }).join('\n');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1000" height="360" viewBox="0 0 1000 360" role="img" aria-labelledby="title detail">
  <title id="title">GitHub activity from ${start} through ${end}</title>
  <desc id="detail">${sum} contributions on ${active} days. Peak of ${peak} contributions in a day. ${repos} public repositories.</desc>
  <defs>
    <linearGradient id="bar" x2="0" y2="1"><stop stop-color="#65c6ff"/><stop offset="1" stop-color="#3077cc"/></linearGradient>
    <linearGradient id="peak" x2="0" y2="1"><stop stop-color="#8ffcd6"/><stop offset="1" stop-color="#22bead"/></linearGradient>
  </defs>
  <rect width="1000" height="360" rx="22" fill="#0b192a"/>
  <g font-family="Segoe UI,Arial,sans-serif" text-anchor="middle">
    <path d="M250 28V92 M500 28V92 M750 28V92 M40 116H960 M40 277H960" stroke="#28425b"/>
${metrics}
${bars}
    <text x="500" y="338" font-size="17" fill="#97b1c6">Monthly contributions · ${start} – ${end} UTC</text>
  </g>
</svg>\n`;
}

async function update() {
  const now = new Date();
  const { GITHUB_TOKEN: token, GITHUB_REPOSITORY_OWNER: login } = process.env;
  if (!token || !login) throw new Error('Missing GitHub token or repository owner');
  const variables = { login, from: monthsFor(now)[0].toISOString(), to: now.toISOString() };
  const response = await fetch('https://api.github.com/graphql', {
    method: 'POST',
    headers: { authorization: 'Bearer ' + token, 'content-type': 'application/json' },
    body: JSON.stringify({ query, variables }),
    signal: AbortSignal.timeout(30000)
  });
  if (!response.ok) throw new Error('GitHub API status ' + response.status);
  const { data, errors } = await response.json();
  if (errors?.length || !data?.user) throw new Error(errors?.[0]?.message ?? 'Missing user');
  const svg = render(summarize(data.user, now));
  await writeFile(new URL('../assets/activity.svg', import.meta.url), svg);
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) await update();
